import { PerformanceTracker } from './performance-tracker';

describe('PerformanceTracker', () => {
  it('records stage durations and a total duration', async () => {
    const tracker = new PerformanceTracker();

    await tracker.measure('database', async () => {
      await Promise.resolve();
    });

    const snapshot = tracker.snapshot();
    expect(snapshot).toHaveProperty('totalMs');
    expect(snapshot).toHaveProperty('databaseMs');
    expect(snapshot.totalMs).toBeGreaterThanOrEqual(0);
    expect(snapshot.databaseMs).toBeGreaterThanOrEqual(0);
  });
});
