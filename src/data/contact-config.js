// Published Google Forms respondent URL (synced from origin/main).
// Never put a Sheet edit URL or private form URL here.
export const contactFormUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSfN_QfJvja1X2VpqET4McYl9vZLvxGwf-PFRWOWHbpLtBr-qA/viewform';

// Only public Google respondent forms are allowed.
export function googleFormLinks(raw) {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.hostname !== 'docs.google.com' || url.port || url.username || url.password) {
      return null;
    }
    if (!/^\/forms\/d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname)) return null;
    const direct = new URL(url.origin + url.pathname.replace(/\/$/, ''));
    const embedded = new URL(direct);
    embedded.searchParams.set('embedded', 'true');
    return { direct: direct.href, embedded: embedded.href };
  } catch {
    return null;
  }
}
