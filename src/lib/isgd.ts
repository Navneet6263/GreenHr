import { isgdAlias, randomSlug } from './shortLinks';

// is.gd: free short links with no account and no monthly limit (https://is.gd/apishorteningreference.php).
// We shorten our own www.greenhr.in/go/<slug> address, so the visitor never sees greenhr.in in the link
// but every click still passes through /go/ and is counted in the admin.

async function ask(longUrl: string, alias: string | null): Promise<{ url: string } | { error: string; nameProblem?: boolean }> {
  const query = new URLSearchParams({ format: 'json', logstats: '0', url: longUrl });
  if (alias) query.set('shorturl', alias);
  try {
    const response = await fetch(`https://is.gd/create.php?${query}`, { signal: AbortSignal.timeout(8000), cache: 'no-store' });
    const data = (await response.json()) as { shorturl?: string; errorcode?: number; errormessage?: string };
    if (data.shorturl?.startsWith('https://is.gd/')) return { url: data.shorturl };
    // errorcode 2 = problem with the name we asked for (taken or not allowed): another name may work.
    return { error: data.errormessage || 'is.gd did not make the link.', nameProblem: data.errorcode === 2 };
  } catch {
    return { error: 'is.gd did not answer. Try again in a minute.' };
  }
}

/** Makes https://is.gd/<name> for the long URL: the wanted name, then that name with 3 random letters, then any free name. */
export async function makeIsgdLink(longUrl: string, slug: string): Promise<{ url: string } | { error: string }> {
  const alias = isgdAlias(slug);
  const tries = alias ? [alias, `${alias.slice(0, 26)}_${randomSlug(3)}`, null] : [null];
  let last: { error: string } = { error: 'is.gd did not make the link.' };
  for (const name of tries) {
    const result = await ask(longUrl, name);
    if ('url' in result) return result;
    last = { error: result.error };
    if (!result.nameProblem) break;
  }
  return last;
}
