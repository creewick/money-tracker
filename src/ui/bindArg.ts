export function bindArg<T>(handler: (value: T) => void, value: T): () => void {
  return () => {
    handler(value);
  };
}
