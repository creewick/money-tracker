export class Debouncer {
  private timer = 0;
  private readonly run: () => void;
  private readonly delayMs: number;

  constructor(run: () => void, delayMs: number) {
    this.run = run;
    this.delayMs = delayMs;
  }

  readonly call = (): void => {
    this.cancel();
    this.timer = window.setTimeout(this.run, this.delayMs);
  };

  readonly cancel = (): void => {
    window.clearTimeout(this.timer);
  };
}
