'use client';

import { useActionState, useState } from 'react';
import { Check, Copy, EyeOff, Link2 } from 'lucide-react';
import { createLinkAction, makePublicUrlAction, updateLinkAction } from './actions';

const input = 'mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20';
const label = 'text-sm font-medium text-ink';

export function CopyButton({ text, compact = false }: { text: string; compact?: boolean }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch { /* clipboard blocked (http): the link is still on screen to copy by hand */ }
  };
  return (
    <button type="button" onClick={copy} aria-label={`Copy ${text}`}
      className={`inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-white text-xs font-medium text-ink hover:border-brand hover:text-brand ${compact ? 'p-1.5' : 'px-2.5 py-1.5'}`}>
      {done ? <Check className="h-3.5 w-3.5 text-brand" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      {!compact && (done ? 'Copied' : 'Copy')}
    </button>
  );
}

export function CreateLinkForm({ shortBase }: { shortBase: string }) {
  const [state, action, pending] = useActionState(createLinkAction, undefined);
  const values = state?.values ?? {};
  // Key on the result so the form clears after a link is made but keeps what was typed after an error.
  return (
    <form key={state?.created ?? 'form'} action={action} className="rounded-2xl border border-line bg-white p-5">
      <h2 className="flex items-center gap-2 font-semibold text-ink"><Link2 className="h-4 w-4 text-brand" aria-hidden />New short link</h2>
      <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <label className="block">
          <span className={label}>Long link</span>
          <input name="target" required defaultValue={values.target} placeholder="https://www.greenhr.in/features/payroll-software" className={input} />
        </label>
        <label className="block">
          <span className={label}>Short name <span className="font-normal text-ink-soft">(optional)</span></span>
          <div className="mt-1.5 flex items-stretch overflow-hidden rounded-lg border border-line focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
            <span className="flex items-center bg-canvas px-2.5 text-xs text-ink-soft">/go/</span>
            <input name="slug" defaultValue={values.slug} placeholder="payroll-linkedin" className="w-full min-w-0 px-3 py-2 text-sm text-ink outline-none" />
          </div>
        </label>
      </div>
      <fieldset className="mt-4">
        <legend className={label}>Tracking tags <span className="font-normal text-ink-soft">(optional, added to the long link so leads show where they came from)</span></legend>
        <div className="mt-1 grid gap-3 sm:grid-cols-3">
          <label className="block"><span className="text-xs text-ink-soft">Source: linkedin, whatsapp, qr</span><input name="source" defaultValue={values.source} className={input} /></label>
          <label className="block"><span className="text-xs text-ink-soft">Medium: post, message, card</span><input name="medium" defaultValue={values.medium} className={input} /></label>
          <label className="block"><span className="text-xs text-ink-soft">Campaign: payroll_dec</span><input name="campaign" defaultValue={values.campaign} className={input} /></label>
        </div>
      </fieldset>
      <label className="mt-4 block">
        <span className={label}>Note <span className="font-normal text-ink-soft">(only you see this)</span></span>
        <input name="note" defaultValue={values.note} placeholder="LinkedIn post about payroll, December" maxLength={200} className={input} />
      </label>
      <label className="mt-4 flex items-start gap-2.5 rounded-lg border border-line bg-canvas p-3">
        <input type="checkbox" name="public" defaultChecked={values.public !== 'off'} className="mt-0.5 h-4 w-4 accent-brand" />
        <span className="text-sm text-ink">
          <span className="font-medium">Also make a link without GreenHR in it</span> <span className="text-ink-soft">(is.gd/your_name, for job posts and the like). Clicks on it are counted here too.</span>
        </span>
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">{pending ? 'Making…' : 'Make short link'}</button>
        {state?.error && <p role="alert" className="rounded-lg bg-accent-soft px-3 py-1.5 text-sm text-accent">{state.error}</p>}
      </div>
      {state?.created && (
        <div role="status" className="mt-4 space-y-2 rounded-xl bg-brand-soft p-3 text-sm">
          {state.publicUrl && (
            <p className="flex flex-wrap items-center gap-2 text-ink">
              <EyeOff className="h-4 w-4 text-brand" aria-hidden /><span className="text-ink-soft">Without GreenHR:</span>
              <strong className="break-all">{state.publicUrl}</strong><CopyButton text={state.publicUrl} compact />
            </p>
          )}
          <p className="flex flex-wrap items-center gap-2 text-ink">
            <Link2 className="h-4 w-4 text-brand" aria-hidden /><span className="text-ink-soft">GreenHR link:</span>
            <strong className="break-all">{shortBase}{state.created}</strong><CopyButton text={`${shortBase}${state.created}`} compact />
          </p>
          {state.warning && <p className="text-accent">{state.warning}</p>}
        </div>
      )}
    </form>
  );
}

export function EditLinkForm({ linkId, target, note }: { linkId: number; target: string; note: string | null }) {
  const [state, action, pending] = useActionState(updateLinkAction, undefined);
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="linkId" value={linkId} />
      <label className="block"><span className={label}>Sends people to</span><input name="target" required defaultValue={target} className={input} /></label>
      <label className="block"><span className={label}>Note</span><input name="note" defaultValue={note ?? ''} maxLength={200} className={input} /></label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="btn-primary py-1.5 disabled:opacity-60">{pending ? 'Saving…' : 'Save'}</button>
        {state?.error && <p role="alert" className="text-sm text-accent">{state.error}</p>}
        {state?.created === 'saved' && !pending && <p role="status" className="text-sm text-brand">Saved. The same short link now opens the new page.</p>}
      </div>
    </form>
  );
}

/** The link's is.gd address with a copy button, or a button to make one. */
export function PublicLink({ linkId, url }: { linkId: number; url: string | null }) {
  const [state, action, pending] = useActionState(makePublicUrlAction, undefined);
  const shown = url ?? state?.publicUrl;
  if (shown) {
    return (
      <span className="inline-flex max-w-full items-center gap-1.5 text-xs text-ink" title="Link without GreenHR in it">
        <EyeOff className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden /><span className="break-all">{shown.replace(/^https:\/\//, '')}</span><CopyButton text={shown} compact />
      </span>
    );
  }
  return (
    <form action={action} className="inline-flex flex-wrap items-center gap-2">
      <input type="hidden" name="linkId" value={linkId} />
      <button type="submit" disabled={pending} className="inline-flex items-center gap-1 rounded-md border border-dashed border-line px-2 py-1 text-xs text-ink-soft hover:border-brand hover:text-brand disabled:opacity-60">
        <EyeOff className="h-3 w-3" aria-hidden />{pending ? 'Making…' : 'Make link without GreenHR'}
      </button>
      {state?.error && <span role="alert" className="text-xs text-accent">{state.error}</span>}
    </form>
  );
}
