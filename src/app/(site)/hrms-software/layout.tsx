import { Noto_Sans_Bengali, Noto_Sans_Gujarati, Noto_Sans_Gurmukhi, Noto_Sans_Kannada, Noto_Sans_Malayalam, Noto_Sans_Oriya, Noto_Sans_Tamil } from 'next/font/google';
import localFont from 'next/font/local';

// Regional scripts for the native-language sections. Each font has a unicode-range, so a page only downloads the script it shows.
// next/font needs literal options in every call (no shared object or spread).
const bengali = Noto_Sans_Bengali({ subsets: ['bengali'], variable: '--font-bn', display: 'swap', preload: false, weight: ['400', '600'] });
const gujarati = Noto_Sans_Gujarati({ subsets: ['gujarati'], variable: '--font-gu', display: 'swap', preload: false, weight: ['400', '600'] });
const gurmukhi = Noto_Sans_Gurmukhi({ subsets: ['gurmukhi'], variable: '--font-pa', display: 'swap', preload: false, weight: ['400', '600'] });
const kannada = Noto_Sans_Kannada({ subsets: ['kannada'], variable: '--font-kn', display: 'swap', preload: false, weight: ['400', '600'] });
const malayalam = Noto_Sans_Malayalam({ subsets: ['malayalam'], variable: '--font-ml', display: 'swap', preload: false, weight: ['400', '600'] });
const oriya = Noto_Sans_Oriya({ subsets: ['oriya'], variable: '--font-or', display: 'swap', preload: false, weight: ['400', '600'] });
const tamil = Noto_Sans_Tamil({ subsets: ['tamil'], variable: '--font-ta', display: 'swap', preload: false, weight: ['400', '600'] });
// Telugu is self-hosted: next/font/google fails to build this one font (Dec 2026). Same file and unicode-range Google serves.
const telugu = localFont({
  src: '../../../fonts/NotoSansTelugu-Telugu.woff2', weight: '400 600', variable: '--font-te', display: 'swap', preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0951-0952, U+0964-0965, U+0B83, U+0C00-0C7F, U+1CD5-1CD6, U+1CD8, U+1CDA, U+1CF2, U+200C-200D, U+25CC' }],
});

const fonts = [bengali, gujarati, gurmukhi, kannada, malayalam, oriya, tamil, telugu];
const stack = 'var(--font-figtree), var(--font-devanagari), var(--font-bn), var(--font-gu), var(--font-pa), var(--font-kn), var(--font-ml), var(--font-or), var(--font-ta), var(--font-te), ui-sans-serif, system-ui, sans-serif';

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return <div className={fonts.map((font) => font.variable).join(' ')} style={{ fontFamily: stack }}>{children}</div>;
}
