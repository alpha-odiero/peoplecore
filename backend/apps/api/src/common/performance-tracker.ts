import { performance } from 'node:perf_hooks';

export class PerformanceTracker {
  private readonly startedAt = performance.now();
  private readonly stages: Record<string, number> = {};

  async measure<T>(stage: string, operation: () => Promise<T>): Promise<T> {
    const startedAt = performance.now();
    try {
      return await operation();
    } finally {
      this.stages[`${stage}Ms`] = round(performance.now() - startedAt);
    }
  }

  snapshot(): Record<string, number> {
    return {
      totalMs: round(performance.now() - this.startedAt),
      ...this.stages,
    };
  }
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}
