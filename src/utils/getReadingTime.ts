/**
 * Approximate reading time in minutes for a markdown/MDX body.
 * Strips frontmatter-ish noise (code fences, math, import lines) before
 * counting, then assumes ~220 words per minute. Always at least 1.
 */
export function getReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const text = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/^import\s.*$/gm, " ")
    .replace(/<[^>]+>/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
