'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/adminAuth';
import { dbConfigured } from '@/lib/db';
import { buildTarget, cleanSlug, randomSlug, validSlug } from '@/lib/shortLinks';
import { makeIsgdLink } from '@/lib/isgd';
import { SlugTakenError, createLink, getLinkSlug, setLinkActive, setPublicUrl, updateLink } from '@/lib/shortLinksDb';
import { SITE_URL } from '@/lib/site';

// Server actions are public endpoints: every one checks the admin session first.

export type LinkFormState = { error?: string; created?: string; publicUrl?: string; warning?: string; values?: Record<string, string> } | undefined;

/** is.gd address for www.greenhr.in/go/<slug>, saved on the link. Never throws: the /go/ link works either way. */
async function addPublicUrl(slug: string): Promise<{ publicUrl?: string; warning?: string }> {
  const made = await makeIsgdLink(`${SITE_URL}/go/${slug}`, slug);
  if ('error' in made) return { warning: `Link without GreenHR not made (${made.error}). Try again from the link's report.` };
  try {
    await setPublicUrl(slug, made.url);
  } catch (error) {
    console.error('[admin/links] public url not saved:', (error as Error).message);
    return { publicUrl: made.url, warning: 'Made, but not saved in the database: copy it now (run npm run db:setup on the server).' };
  }
  return { publicUrl: made.url };
}

const field = (form: FormData, name: string, max: number) => String(form.get(name) ?? '').trim().slice(0, max);
const noteOf = (form: FormData) => field(form, 'note', 200) || null;

export async function createLinkAction(_state: LinkFormState, form: FormData): Promise<LinkFormState> {
  const admin = await requireAdmin();
  const values = {
    target: field(form, 'target', 1000), slug: field(form, 'slug', 60), note: field(form, 'note', 200),
    source: field(form, 'source', 60), medium: field(form, 'medium', 60), campaign: field(form, 'campaign', 80),
    public: form.get('public') === 'on' ? 'on' : 'off',
  };
  if (!dbConfigured()) return { error: 'Database is not connected.', values };
  if (!values.target) return { error: 'Paste the long link first.', values };

  const target = buildTarget(values.target, values);
  if ('error' in target) return { error: target.error, values };

  const typed = cleanSlug(values.slug);
  if (values.slug && !validSlug(typed)) return { error: 'Short name: use letters, numbers and -, like payroll-linkedin.', values };

  // A typed name is used as is; otherwise try a few random ones in case one is taken.
  for (let attempt = 0; attempt < (typed ? 1 : 5); attempt += 1) {
    const slug = typed || randomSlug();
    try {
      await createLink({ slug, targetUrl: target.url, note: values.note || null, createdBy: admin.username });
      const extra = form.get('public') === 'on' ? await addPublicUrl(slug) : {};
      revalidatePath('/admin/links');
      return { created: slug, ...extra };
    } catch (error) {
      if (error instanceof SlugTakenError) {
        if (typed) return { error: `"${typed}" is already used. Pick another short name.`, values };
        continue;
      }
      console.error('[admin/links] create failed:', (error as Error).message);
      return { error: 'Could not save the link. Check the database (npm run db:check).', values };
    }
  }
  return { error: 'Could not find a free short name. Try again or type one.', values };
}

export async function updateLinkAction(_state: LinkFormState, form: FormData): Promise<LinkFormState> {
  await requireAdmin();
  const linkId = Number(form.get('linkId'));
  if (!Number.isInteger(linkId) || linkId <= 0) return { error: 'Unknown link.' };
  const target = buildTarget(field(form, 'target', 1000));
  if ('error' in target) return { error: target.error };
  try {
    await updateLink(linkId, { targetUrl: target.url, note: noteOf(form) });
  } catch (error) {
    console.error('[admin/links] update failed:', (error as Error).message);
    return { error: 'Could not save. Check the database (npm run db:check).' };
  }
  revalidatePath('/admin/links');
  revalidatePath(`/admin/links/${linkId}`);
  return { created: 'saved' };
}

export async function toggleLinkAction(form: FormData): Promise<void> {
  await requireAdmin();
  const linkId = Number(form.get('linkId'));
  if (!Number.isInteger(linkId) || linkId <= 0) return;
  await setLinkActive(linkId, form.get('active') === '1');
  revalidatePath('/admin/links');
  revalidatePath(`/admin/links/${linkId}`);
}

/** For a link made earlier: make its is.gd address now. */
export async function makePublicUrlAction(_state: LinkFormState, form: FormData): Promise<LinkFormState> {
  await requireAdmin();
  const linkId = Number(form.get('linkId'));
  if (!Number.isInteger(linkId) || linkId <= 0) return { error: 'Unknown link.' };
  const link = await getLinkSlug(linkId);
  if (!link) return { error: 'Unknown link.' };
  if (link.PublicUrl) return { publicUrl: link.PublicUrl };
  const result = await addPublicUrl(link.Slug);
  revalidatePath('/admin/links');
  revalidatePath(`/admin/links/${linkId}`);
  return result.publicUrl ? result : { error: result.warning };
}
