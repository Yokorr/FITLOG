export function parseDuration(input: string): number | null {
  const trimmed = input.trim();

  if (!/^\d+$/.test(trimmed)) {
    return null;
  }

  const minutes = Number(trimmed);

  if (!Number.isSafeInteger(minutes) || minutes < 1 || minutes > 600) {
    return null;
  }

  return minutes;
}