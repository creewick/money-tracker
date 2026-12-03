const PAD = 2;

export function localToday(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(PAD, '0');
  const day = String(now.getDate()).padStart(PAD, '0');
  return `${String(now.getFullYear())}-${month}-${day}`;
}
