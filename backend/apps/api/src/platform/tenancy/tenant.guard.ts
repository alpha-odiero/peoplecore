import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { AppError } from '../../common/app-error';
import { IS_PUBLIC_KEY } from '../../common/decorators/metadata-keys';
import { PerformanceTracker } from '../../common/performance-tracker';
import { PinoLogger } from '../../common/pino-logger.service';
import { getRequestContext } from '../../common/request-context.storage';
import { PrismaService } from '../../prisma/prisma.service';

const TENANT_CACHE_TTL_MS = 30_000;
const TENANT_CACHE_MAX_ENTRIES = 200;

interface CachedTenant {
  id: string;
  slug: string;
  status: string;
  expiresAt: number;
}

@Injectable()
export class TenantGuard implements CanActivate {
  private readonly tenantCache = new Map<string, CachedTenant>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly reflector: Reflector,
    private readonly logger: PinoLogger,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    if (request.path.startsWith('/health') || request.path.startsWith('/metrics')) return true;

    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    const requestContext = getRequestContext();
    const tracker = new PerformanceTracker();
    let outcome = 'failed';

    try {
      const rawBodySlug = (request.body as { tenantSlug?: unknown } | undefined)?.tenantSlug;
      const bodySlug = typeof rawBodySlug === 'string' ? rawBodySlug.trim().toLowerCase() : undefined;
      const headerSlug = request.header('x-tenant-slug')?.trim().toLowerCase();
      const path = (request.originalUrl.split('?')[0] ?? request.path).replace(/\/+$/, '');
      const publicAuthSlug =
        isPublic && (path.endsWith('/auth/login') || path.endsWith('/auth/forgot-password'));
      let slug = publicAuthSlug
        ? bodySlug || headerSlug || requestContext.tenantSlug
        : requestContext.tenantSlug || headerSlug || bodySlug;

      if (!slug && process.env.NODE_ENV !== 'production') {
        slug = process.env.PC_DEFAULT_TENANT_SLUG ?? 'demo';
      }
      if (!slug) {
        if (isPublic) return true;
        throw new AppError(400, 'TENANT_REQUIRED', 'A tenant slug is required');
      }

      const resolvedSlug = slug;
      const tenant = await tracker.measure('tenantLookup', () =>
        this.resolveTenant(resolvedSlug),
      );
      if (!tenant || tenant.status !== 'active') {
        if (isPublic) return true;
        throw new AppError(404, 'TENANT_NOT_FOUND', 'Tenant was not found');
      }

      requestContext.tenantId = tenant.id;
      requestContext.tenantSlug = tenant.slug;
      await tracker.measure('tenantContextWrite', () => this.prisma.setTenantContext(tenant.id));
      outcome = 'success';
      return true;
    } finally {
      this.logger.structured(
        'info',
        {
          event: 'tenant.resolution.performance',
          requestId: requestContext.requestId,
          isPublic,
          outcome,
          ...tracker.snapshot(),
        },
        'tenant resolution performance',
      );
    }
  }

  private async resolveTenant(slug: string): Promise<CachedTenant | null> {
    const cacheKey = slug.toLowerCase();
    const cached = this.tenantCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) return cached;
    if (cached) this.tenantCache.delete(cacheKey);

    const tenant = await this.prisma.tenant.findUnique({
      where: { slug },
      select: { id: true, slug: true, status: true },
    });
    if (!tenant) return null;

    const entry: CachedTenant = {
      id: tenant.id,
      slug: tenant.slug,
      status: String(tenant.status),
      expiresAt: Date.now() + TENANT_CACHE_TTL_MS,
    };
    if (this.tenantCache.size >= TENANT_CACHE_MAX_ENTRIES) {
      const oldestKey = this.tenantCache.keys().next().value;
      if (oldestKey) this.tenantCache.delete(oldestKey);
    }
    this.tenantCache.set(cacheKey, entry);
    return entry;
  }
}
