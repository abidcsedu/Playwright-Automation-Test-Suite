export function generateUniqueEmail(prefix = "test"): string {
  const timestamp = Date.now();
  const rand = Math.random().toString(36).substring(2, 8);
  return `${prefix}_${timestamp}_${rand}@example.com`;
}
