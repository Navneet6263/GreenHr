// Voice input helpers for the demo form. Uses the browser's own speech recognition (Web Speech API): free, no key,
// works in Chrome, Edge, Android and most of Safari. Pure parsing functions are tested in voice.test.ts.

const DIGIT_WORDS: Record<string, string> = {
  zero: '0', oh: '0', o: '0', one: '1', two: '2', three: '3', four: '4', for: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9',
  // Hindi in Latin script, as Indian users often say it
  shunya: '0', sunya: '0', ek: '1', do: '2', teen: '3', tin: '3', char: '4', chaar: '4', paanch: '5', panch: '5', chhe: '6', che: '6', chhah: '6',
  saat: '7', sat: '7', aath: '8', aat: '8', nau: '9', no: '9',
  // Devanagari
  'शून्य': '0', 'ज़ीरो': '0', 'जीरो': '0', 'एक': '1', 'दो': '2', 'तीन': '3', 'चार': '4', 'पांच': '5', 'पाँच': '5', 'छह': '6', 'छः': '6', 'छे': '6',
  'सात': '7', 'आठ': '8', 'नौ': '9',
};
const REPEAT: Record<string, number> = { double: 2, triple: 3, 'डबल': 2, 'ट्रिपल': 3 };

/** "nine eight double seven 6 5 ..." / "नौ आठ सात ..." / "९८७..." → "98776 5..." digits only. */
export function spokenToDigits(text: string): string {
  const normalised = text.toLowerCase().replace(/[०-९]/g, (d) => String('०१२३४५६७८९'.indexOf(d))).replace(/[,.\-+]/g, ' ');
  let digits = '';
  let repeat = 1;
  for (const token of normalised.split(/\s+/).filter(Boolean)) {
    if (REPEAT[token]) { repeat = REPEAT[token]; continue; }
    const value = /^\d+$/.test(token) ? token : DIGIT_WORDS[token];
    if (value === undefined) continue;
    digits += repeat > 1 && value.length === 1 ? value.repeat(repeat) : value;
    repeat = 1;
  }
  return digits;
}

/** Tidies a spoken name or company: drops filler like "my name is" / "mera naam … hai", capitalises Latin words. */
export function cleanSpokenText(text: string): string {
  const trimmed = text.trim()
    .replace(/^(my name is|i am|i'm|this is|name is|company name is|my company is|company is|it's|it is)\s+/i, '')
    .replace(/^(mera naam|meri company|hamari company|company ka naam|मेरा नाम|मेरी कंपनी|हमारी कंपनी|कंपनी का नाम)\s+/i, '')
    .replace(/\s+(hai|he|h|है)\.?$/i, '')
    .replace(/[.。]+$/, '');
  return trimmed.replace(/\b([a-z])([a-z]*)/g, (_, first: string, rest: string) => first.toUpperCase() + rest);
}

// Minimal typing for the Web Speech API (not in TypeScript's DOM library).
type Recognition = {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void; stop: () => void;
};
type RecognitionCtor = new () => Recognition;

export function speechSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

/** Listens once and returns what was said. Rejects on "not-allowed" (mic blocked), "no-speech" and other errors. */
export function listenOnce(lang: 'en-IN' | 'hi-IN'): { result: Promise<string>; stop: () => void } {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) return { result: Promise.reject(new Error('unsupported')), stop: () => {} };
  const recognition = new Ctor();
  recognition.lang = lang;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;
  const result = new Promise<string>((resolve, reject) => {
    let heard = '';
    recognition.onresult = (event) => { heard = Array.from(event.results).map((r) => r[0]?.transcript ?? '').join(' '); };
    recognition.onerror = (event) => reject(new Error(event.error));
    recognition.onend = () => (heard ? resolve(heard) : reject(new Error('no-speech')));
  });
  recognition.start();
  return { result, stop: () => recognition.stop() };
}
