import { Noto_Sans_Bengali, Noto_Sans_Gujarati, Noto_Sans_Gurmukhi, Noto_Sans_Kannada, Noto_Sans_Malayalam, Noto_Sans_Oriya, Noto_Sans_Tamil, Noto_Sans_Telugu } from 'next/font/google';

// Regional scripts for the native-language sections. Each font has a unicode-range, so a page only downloads the script it shows.
// next/font needs literal options in every call (no shared object or spread).
const bengali = Noto_Sans_Bengali({ subsets: ['bengali'], variable: '--font-bn', display: 'swap', preload: false, weight: ['400', '600'] });
const gujarati = Noto_Sans_Gujarati({ subsets: ['gujarati'], variable: '--font-gu', display: 'swap', preload: false, weight: ['400', '600'] });
const gurmukhi = Noto_Sans_Gurmukhi({ subsets: ['gurmukhi'], variable: '--font-pa', display: 'swap', preload: false, weight: ['400', '600'] });
const kannada = Noto_Sans_Kannada({ subsets: ['kannada'], variable: '--font-kn', display: 'swap', preload: false, weight: ['400', '600'] });
const malayalam = Noto_Sans_Malayalam({ subsets: ['malayalam'], variable: '--font-ml', display: 'swap', preload: false, weight: ['400', '600'] });
const oriya = Noto_Sans_Oriya({ subsets: ['oriya'], variable: '--font-or', display: 'swap', preload: false, weight: ['400', '600'] });
const tamil = Noto_Sans_Tamil({ subsets: ['tamil'], variable: '--font-ta', display: 'swap', preload: false, weight: ['400', '600'] });
const telugu = Noto_Sans_Telugu({ subsets: ['telugu'], variable: '--font-te', display: 'swap', preload: false, weight: ['400', '600'] });

const fonts = [bengali, gujarati, gurmukhi, kannada, malayalam, oriya, tamil, telugu];
const stack = 'var(--font-figtree), var(--font-devanagari), var(--font-bn), var(--font-gu), var(--font-pa), var(--font-kn), var(--font-ml), var(--font-or), var(--font-ta), var(--font-te), ui-sans-serif, system-ui, sans-serif';

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return <div className={fonts.map((font) => font.variable).join(' ')} style={{ fontFamily: stack }}>{children}</div>;
}
