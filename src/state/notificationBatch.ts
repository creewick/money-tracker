type Listeners = ReadonlySet<() => void>;

const held = new Set<Listeners>();
let depth = 0;

export const notificationBatch = {
  notify(listeners: Listeners): void {
    if (depth > 0) held.add(listeners);
    else callAll(listeners);
  },
  async run(task: () => Promise<void>): Promise<void> {
    depth += 1;
    try {
      await task();
    } finally {
      release();
    }
  },
};

function release(): void {
  depth -= 1;
  if (depth > 0) return;
  const waiting = [...held];
  held.clear();
  waiting.forEach(callAll);
}

function callAll(listeners: Listeners): void {
  listeners.forEach((listener) => {
    listener();
  });
}
