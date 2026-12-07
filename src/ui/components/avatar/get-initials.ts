export function getInitials(name: string): string {
  const names = name.trim().split(" ").filter(Boolean);

  if (names.length === 1) return names[0].substring(0, 2).toUpperCase();

  return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
}
