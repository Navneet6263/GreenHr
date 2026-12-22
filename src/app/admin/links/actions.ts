'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/adminAuth';
import { dbConfigured } from '@/lib/db';
import { buildTarget, cleanSlug, randomSlug, validSlug } from '@/lib/shortLinks';
import { SlugTakenError, createLink, setLinkActive, updateLink } from '@/lib/shortLinksDb';

// Server actions are public endpoints: every one checks the admin session first.

export type LinkFormState = { error?: string; created?: string; values?: Record<string, string> } | undefined;

const field = (form: FormData, name: string, max: number) => String(form.get(name) ?? '').trim().slice(0, max);
const noteOf = (form: FormData) => field(form, 'note', 200) || null;

export async function createLinkAction(_state: LinkFormState, form: FormData): Promise<LinkFormState> {
  const admin = await requireAdmin();
  const values = {
    target: field(form, 'target', 1000), slug: field(form, 'slug', 60), note: field(form, 'note', 200),
    source: field(form, 'source', 60), medium: field(form, 'medium', 60), campaign: field(form, 'campaign', 80),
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
      revalidatePath('/admin/links');
      return { created: slug };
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
