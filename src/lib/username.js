/**
 * Accept the forms people paste into `username=`:
 * `octocat`, `@octocat`, `https://github.com/octocat/`, `octocat.svg`.
 * Returns the bare login; validation (regex) stays in the handlers.
 */
export function normalizeUsername(raw) {
  return String(raw ?? "")
    .trim()
    .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
    .replace(/^@/, "")
    .replace(/\/+$/, "")
    .replace(/\.svg$/i, "");
}
