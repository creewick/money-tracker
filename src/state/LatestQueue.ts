type Task = () => Promise<void>;

export class LatestQueue {
  private pending: Task | null = null;
  private running = false;
  private readonly onError: (error: unknown) => void;

  constructor(onError: (error: unknown) => void) {
    this.onError = onError;
  }

  push(task: Task): void {
    this.pending = task;
    if (!this.running) void this.drain();
  }

  private async drain(): Promise<void> {
    this.running = true;
    for (let task = this.takePending(); task !== null; task = this.takePending()) {
      await task().catch(this.onError);
    }
    this.running = false;
  }

  private takePending(): Task | null {
    const task = this.pending;
    this.pending = null;
    return task;
  }
}
