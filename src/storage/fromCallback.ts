export type NodeStyleCallback<T> = (error: string | null, result?: T) => unknown;

export function fromCallback<T>(run: (done: NodeStyleCallback<T>) => void): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    run((error, result) => {
      if (error === null) resolve(result);
      else reject(new Error(`Telegram CloudStorage: ${error}`));
    });
  });
}
