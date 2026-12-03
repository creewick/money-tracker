export type NodeStyleCallback<T> = (error: string | null, result?: T) => unknown;

type Run<T> = (done: NodeStyleCallback<T>) => void;
type Settle<T> = { resolve: (value: T | undefined) => void; reject: (error: Error) => void };
type Timer = ReturnType<typeof setTimeout>;

const TIMEOUT_SECONDS = 15;
const MS_PER_SECOND = 1000;

export function fromCallback<T>(operation: string, run: Run<T>): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    run(settleOnce(startTimeout(operation, reject), { resolve, reject }));
  });
}

function startTimeout(operation: string, reject: (error: Error) => void): Timer {
  const message = `Telegram не ответил на ${operation} за ${String(TIMEOUT_SECONDS)} с`;
  return setTimeout(() => {
    reject(new Error(message));
  }, TIMEOUT_SECONDS * MS_PER_SECOND);
}

function settleOnce<T>(timer: Timer, { resolve, reject }: Settle<T>): NodeStyleCallback<T> {
  return (error, result) => {
    clearTimeout(timer);
    if (error === null) resolve(result);
    else reject(new Error(`Telegram CloudStorage: ${error}`));
  };
}
