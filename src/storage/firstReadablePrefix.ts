type Read<T> = (text: string) => Promise<T>;

export async function firstReadablePrefix<T>(parts: readonly string[], read: Read<T>): Promise<T> {
  return read(parts.join('')).catch((error: unknown) => shorterPrefix(parts, read, error));
}

function shorterPrefix<T>(parts: readonly string[], read: Read<T>, error: unknown): Promise<T> {
  const reason = error instanceof Error ? error : new Error(String(error));
  const prefixes = parts.slice(1).map((_, cut) => parts.slice(0, parts.length - 1 - cut).join(''));
  const attempts = prefixes.reduce<Promise<T>>(
    (tried, text) => tried.catch(() => read(text)),
    Promise.reject(reason),
  );
  return attempts.catch(() => Promise.reject(reason));
}
