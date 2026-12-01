import './runtime-env';
import { performance } from 'node:perf_hooks';
import { ConfigService } from '@nestjs/config';
import { createApp } from './app.factory';

async function bootstrap(): Promise<void> {
  const startedAt = performance.now();
  const app = await createApp();
  const config = app.get(ConfigService);
  const port = config.get<number>('PC_API_PORT') ?? 3000;
  const host = config.get<string>('PC_API_HOST') ?? '0.0.0.0';
  await app.listen(port, host);
  process.stdout.write(
    `[startup-performance] ${JSON.stringify({
      event: 'api.startup',
      totalMs: Math.round((performance.now() - startedAt) * 100) / 100,
    })}\n`,
  );
}

void bootstrap().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Fatal startup error: ${redactConnectionStrings(message)}\n`);
  process.exit(1);
});

function redactConnectionStrings(message: string): string {
  return message.replace(/postgres(?:ql)?:\/\/[^\s]+/gi, '[database URL redacted]');
}
