export function isConfiguredUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.length > 0 && !trimmed.startsWith("[");
}
