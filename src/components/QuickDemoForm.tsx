'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CircleCheck, MessageCircle, Mic, Square } from 'lucide-react';
import { firstTouch, track } from './Analytics';
import { EMPLOYEE_BANDS, normalisePhone } from '@/lib/phone';
import { cleanSpokenText, listenOnce, speechSupported, spokenToDigits } from '@/lib/voice';

// "One question at a time" demo form. Tap answers first, the phone number last: people finish short steps,
// and leave long forms half-filled. Saves to /api/leads like the old form.

type Lang = 'en' | 'hi';
const NEEDS: { value: string; en: string; hi: string }[] = [
  { value: 'Complete HRMS', en: 'Complete HRMS', hi: 'पूरा HRMS' },
  { value: 'Payroll', en: 'Payroll & compliance', hi: 'पेरोल और कंप्लायंस' },
  { value: 'Face Attendance', en: 'Face attendance', hi: 'फेस अटेंडेंस' },
  { value: 'Leave', en: 'Leave management', hi: 'छुट्टी प्रबंधन' },
  { value: 'Field Tracking', en: 'Field staff tracking', hi: 'फील्ड स्टाफ ट्रैकिंग' },
  { value: 'Performance (PMS)', en: 'Performance (KPIs)', hi: 'परफॉर्मेंस (KPI)' },
];

const T = {
  en: {
    eyebrow: 'One question at a time', step: (n: number, of: number) => `Step ${n} of ${of}`,
    q: ['What do you need help with?', 'How many employees do you have?', 'Who should we ask for?', 'Your WhatsApp number'],
    hint: ['Tap one.', 'Tap one.', 'So the demo is set up for your company.', 'We’ll confirm the demo here. No spam.'],
    name: 'Your name', company: 'Company name', phone: 'WhatsApp number', next: 'Next', back: 'Back', submit: 'Book my free demo', sending: 'Booking…',
    errName: 'Please enter your name.', errCompany: 'Please enter your company name.', errPhone: 'Please enter a valid 10-digit mobile number.',
    fail: 'Could not send right now. Please call or email us.', doneTitle: 'Demo request received', doneText: (p: string) => `The GreenHR team will contact you on +91 ${p} to fix a time.`,
    wa: 'Chat with us on WhatsApp now', waText: (need: string, size: string, name: string, company: string) => `Hi GreenHR, I just booked a demo.\nNeed: ${need}\nEmployees: ${size}\nName: ${name}\nCompany: ${company}`,
    about: 'About', change: 'change',
    voiceHint: 'Tap the mic and say it instead of typing.', voiceAhead: 'No typing needed: you can speak your name and number in the next steps.', listening: 'Listening… speak now', micBlocked: 'Microphone is blocked. Please type instead.', micFail: 'Didn’t catch that. Tap the mic and try again.', speak: (f: string) => `Speak ${f}`,
  },
  hi: {
    eyebrow: 'एक बार में एक सवाल', step: (n: number, of: number) => `स्टेप ${n} / ${of}`,
    q: ['आपको किसमें मदद चाहिए?', 'आपके यहाँ कितने कर्मचारी हैं?', 'हम किससे बात करें?', 'आपका WhatsApp नंबर'],
    hint: ['एक चुनें।', 'एक चुनें।', 'ताकि डेमो आपकी कंपनी के हिसाब से तैयार हो।', 'डेमो का समय यहीं कन्फर्म करेंगे। कोई स्पैम नहीं।'],
    name: 'आपका नाम', company: 'कंपनी का नाम', phone: 'WhatsApp नंबर', next: 'आगे', back: 'पीछे', submit: 'फ्री डेमो बुक करें', sending: 'भेज रहे हैं…',
    errName: 'कृपया अपना नाम लिखें।', errCompany: 'कृपया कंपनी का नाम लिखें।', errPhone: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।',
    fail: 'अभी भेजा नहीं जा सका। कृपया कॉल या ईमेल करें।', doneTitle: 'डेमो अनुरोध मिल गया', doneText: (p: string) => `GreenHR टीम समय तय करने के लिए +91 ${p} पर संपर्क करेगी।`,
    wa: 'अभी WhatsApp पर बात करें', waText: (need: string, size: string, name: string, company: string) => `नमस्ते GreenHR, मैंने अभी डेमो बुक किया है।\nज़रूरत: ${need}\nकर्मचारी: ${size}\nनाम: ${name}\nकंपनी: ${company}`,
    about: 'विषय', change: 'बदलें',
    voiceHint: 'टाइप करने की जगह माइक दबाकर बोलें।', voiceAhead: 'टाइप करने की ज़रूरत नहीं: अगले स्टेप में नाम और नंबर बोलकर भरें।', listening: 'सुन रहे हैं… अब बोलें', micBlocked: 'माइक की अनुमति बंद है। कृपया टाइप करें।', micFail: 'सुनाई नहीं दिया। माइक दबाकर फिर से बोलें।', speak: (f: string) => `${f} बोलें`,
  },
};

const STEPS = 4;
const chip = (on: boolean) =>
  `rounded-xl border px-3 py-3 text-sm font-medium transition focus-visible:ring-4 focus-visible:ring-brand/20 ${on ? 'border-brand bg-brand text-white shadow-md shadow-brand/20' : 'border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-sm'}`;
const input = 'w-full rounded-xl border border-line bg-white px-3.5 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10';

/** Mic button inside a text field. Fills the field with what the person says; hidden where the browser can't do speech. */
function MicButton({ lang, label, onText, onState }: { lang: Lang; label: string; onText: (text: string) => void; onState: (state: 'listening' | 'idle' | 'blocked' | 'failed') => void }) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const stop = useRef<() => void>(() => {});
  useEffect(() => { setSupported(speechSupported()); return () => stop.current(); }, []);
  if (!supported) return null;
  return (
    <button type="button" aria-label={label} aria-pressed={listening}
      onClick={() => {
        if (listening) { stop.current(); return; }
        const session = listenOnce(lang === 'hi' ? 'hi-IN' : 'en-IN');
        stop.current = session.stop;
        setListening(true); onState('listening'); track('voice_input', { field: label });
        session.result
          .then((text) => { onText(text); onState('idle'); })
          .catch((error: Error) => onState(error.message === 'not-allowed' || error.message === 'service-not-allowed' ? 'blocked' : 'failed'))
          .finally(() => setListening(false));
      }}
      className={`absolute top-1/2 right-1.5 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg transition ${listening ? 'animate-pulse bg-accent text-white' : 'text-brand hover:bg-brand-soft'}`}>
      {listening ? <Square className="h-3.5 w-3.5 fill-current" aria-hidden /> : <Mic className="h-4.5 w-4.5" aria-hidden />}
    </button>
  );
}

export function QuickDemoForm({ defaultInterest, lang = 'en', whatsapp = '' }: { defaultInterest?: string; lang?: Lang; whatsapp?: string }) {
  const t = T[lang];
  // On a feature page the first question is already answered (e.g. "Payroll"), so the form starts at team size.
  const [step, setStep] = useState(defaultInterest ? 1 : 0);
  const [need, setNeed] = useState(defaultInterest ?? '');
  const [size, setSize] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [voice, setVoice] = useState<'listening' | 'idle' | 'blocked' | 'failed'>('idle');
  const [canSpeak, setCanSpeak] = useState(false);
  useEffect(() => { setCanSpeak(speechSupported()); }, []);
  const voiceState = (state: typeof voice) => { setVoice(state); if (state === 'listening') setError(''); };
  const honeypot = useRef<HTMLInputElement>(null);

  const label = (value: string) => NEEDS.find((item) => item.value === value)?.[lang] ?? value;
  const go = (next: number) => { setError(''); setStep(next); track('demo_step', { step: next + 1 }); };

  function details() {
    if (name.trim().length < 2) { setError(t.errName); return; }
    if (company.trim().length < 2) { setError(t.errCompany); return; }
    go(3);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (step === 2) { details(); return; }
    if (step !== 3) return;
    if (!normalisePhone(phone)) { setError(t.errPhone); return; }
    setStatus('sending'); setError('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...firstTouch(), name, company, phone, interest: need, employees: size, message: 'Booked with the quick demo form',
          website: honeypot.current?.value ?? '', sourcePage: location.pathname, language: lang,
        }),
      });
      const result = await response.json();
      if (result.ok) { track('generate_lead', { form: 'quick_demo', interest: need, employees: size }); setStatus('done'); return; }
      setStatus('idle');
      setError(result.error ?? t.fail);
      if (result.field === 'name' || result.field === 'company') setStep(2);
    } catch {
      setStatus('idle'); setError(t.fail);
    }
  }

  if (status === 'done') {
    const digits = phone.replace(/\D/g, '').slice(-10);
    const waLink = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(t.waText(label(need), size, name.trim(), company.trim()))}` : '';
    return (
      <div role="status" className="rounded-3xl border border-brand/30 bg-white p-8 text-center shadow-2xl shadow-navy/10">
        <CircleCheck className="mx-auto h-14 w-14 text-brand" aria-hidden />
        <p className="mt-4 text-xl font-bold text-ink">{t.doneTitle}</p>
        <p className="mt-1 text-sm text-ink-soft">{t.doneText(digits)}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
          {[label(need), size, company.trim()].filter(Boolean).map((item) => <span key={item} className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand-dark">{item}</span>)}
        </div>
        {waLink && (
          <a href={waLink} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition hover:brightness-95">
            <MessageCircle className="h-5 w-5" aria-hidden />{t.wa}
          </a>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="overflow-hidden rounded-3xl border border-line bg-white text-ink shadow-2xl shadow-navy/10">
      <div className="px-6 pt-5 sm:px-7">
        <p className="text-center text-[11px] font-semibold tracking-[0.2em] text-ink-soft uppercase">{t.eyebrow}</p>
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {Array.from({ length: STEPS }, (_, index) => <span key={index} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${index <= step ? 'bg-brand' : 'bg-line'}`} />)}
        </div>
        <p className="mt-2 text-xs text-ink-soft">{t.step(step + 1, STEPS)}</p>
      </div>

      <div key={step} className="animate-[fade-up_.3s_ease-out] px-6 pt-4 pb-6 sm:px-7">
        <h3 className="text-xl font-bold tracking-tight">{t.q[step]}</h3>
        <p className="mt-1 text-sm text-ink-soft">{t.hint[step]}</p>
        {need && step > 0 && (
          <p className="mt-3 text-xs text-ink-soft">{t.about}: <span className="font-semibold text-ink">{label(need)}</span>{size && step > 1 && <> · <span className="font-semibold text-ink">{size}</span></>} · <button type="button" onClick={() => go(0)} className="font-semibold text-brand">{t.change}</button></p>
        )}

        {step === 0 && (
          <div className="mt-5 grid grid-cols-2 gap-2">
            {NEEDS.map((item) => <button key={item.value} type="button" aria-pressed={need === item.value} onClick={() => { setNeed(item.value); go(1); }} className={chip(need === item.value)}>{item[lang]}</button>)}
          </div>
        )}
        {step === 1 && (
          <div className="mt-5 grid grid-cols-3 gap-2">
            {EMPLOYEE_BANDS.map((band) => <button key={band} type="button" aria-pressed={size === band} onClick={() => { setSize(band); go(2); }} className={chip(size === band)}>{band}</button>)}
          </div>
        )}
        {step === 2 && (
          <div className="mt-5 space-y-3">
            <label className="block text-xs font-medium text-ink-soft">{t.name}
              <span className="relative mt-1 block"><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" autoFocus className={`${input} pr-12`} />
                <MicButton lang={lang} label={t.speak(t.name)} onText={(text) => setName(cleanSpokenText(text))} onState={voiceState} /></span>
            </label>
            <label className="block text-xs font-medium text-ink-soft">{t.company}
              <span className="relative mt-1 block"><input value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" className={`${input} pr-12`} />
                <MicButton lang={lang} label={t.speak(t.company)} onText={(text) => setCompany(cleanSpokenText(text))} onState={voiceState} /></span>
            </label>
          </div>
        )}
        {step === 3 && (
          <div className="mt-5">
            <label className="block text-xs font-medium text-ink-soft">{t.phone}
              <span className="mt-1 flex overflow-hidden rounded-xl border border-line bg-white transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10">
                <span className="grid place-items-center border-r border-line bg-canvas px-3 text-sm text-ink-soft">+91</span>
                <span className="relative block w-full">
                  <input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel-national" autoFocus placeholder="98XXXXXXXX" className="w-full px-3.5 py-3 pr-12 text-base outline-none" />
                  <MicButton lang={lang} label={t.speak(t.phone)} onText={(text) => { const digits = spokenToDigits(text); setPhone(digits.length > 10 ? digits.slice(-10) : digits); }} onState={voiceState} />
                </span>
              </span>
            </label>
          </div>
        )}

        {canSpeak && step < 2 && (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-2 text-xs text-brand-dark"><Mic className="h-4 w-4 shrink-0" aria-hidden />{t.voiceAhead}</p>
        )}
        {canSpeak && (step === 2 || step === 3) && (
          <p className={`mt-3 flex items-center gap-1.5 text-xs ${voice === 'listening' ? 'font-semibold text-accent' : 'text-ink-soft'}`}>
            <Mic className="h-3.5 w-3.5 shrink-0" aria-hidden />{voice === 'listening' ? t.listening : voice === 'blocked' ? t.micBlocked : voice === 'failed' ? t.micFail : t.voiceHint}
          </p>
        )}
        <input ref={honeypot} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}

        <div className="mt-6 flex items-center justify-between gap-3">
          {step > 0 ? <button type="button" onClick={() => go(step - 1)} className="btn-ghost px-0 text-ink-soft"><ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden />{t.back}</button> : <span />}
          {step === 2 && <button type="submit" className="btn-primary px-6 py-3">{t.next}<ArrowRight className="ml-1.5 h-4 w-4" aria-hidden /></button>}
          {step === 3 && <button type="submit" disabled={status === 'sending'} className="btn-primary px-6 py-3 disabled:opacity-60" data-track="demo_submit">{status === 'sending' ? t.sending : t.submit}</button>}
        </div>
      </div>
    </form>
  );
}
