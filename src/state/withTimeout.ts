export function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(reject, ms, new Error(message));
  });
  return Promise.race([promise, timeout]).finally(() => {
    clearTimeout(timer);
  });
}
