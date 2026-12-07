import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'GreenHR — HRMS & Payroll Software for Indian Businesses';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The card shown when the site is shared on WhatsApp, LinkedIn or Facebook. */
export default async function OpengraphImage() {
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), 'public/brand/greenhr-logo.png'))).toString('base64')}`;
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72,
      background: 'linear-gradient(120deg, #0a1f44 0%, #0c605d 100%)', color: '#fff', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', alignSelf: 'flex-start', background: '#fff', borderRadius: 20, padding: '18px 26px' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={280} height={50} alt="" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>HRMS & Payroll Software for Indian Businesses</div>
        <div style={{ fontSize: 30, color: 'rgba(255,255,255,0.8)' }}>Face attendance · Geo-fencing · One-click payroll · PF · ESIC · TDS</div>
      </div>
      <div style={{ display: 'flex', fontSize: 24, color: 'rgba(255,255,255,0.75)' }}>Book a free demo · greenhr.in</div>
    </div>,
    size,
  );
}
