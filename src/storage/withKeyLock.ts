const pending = new Map<string, Promise<void>>();

export async function withKeyLock(key: string, task: () => Promise<void>): Promise<void> {
  const previous = pending.get(key) ?? Promise.resolve();
  const current = previous.catch(() => undefined).then(task);
  pending.set(key, current);
  try {
    await current;
  } finally {
    if (pending.get(key) === current) pending.delete(key);
  }
}
