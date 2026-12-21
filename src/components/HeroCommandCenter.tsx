'use client';

import { useEffect, useState } from 'react';
import { CalendarCheck, Check, Clock, Fingerprint, IndianRupee, MapPin, Pause, Play, ShieldCheck } from 'lucide-react';

type Mode = 'attendance' | 'payroll' | 'leave' | 'field';

const MODES: { id: Mode; label: string; icon: React.ReactNode }[] = [
  { id: 'attendance', label: 'Attendance', icon: <Fingerprint className="h-3.5 w-3.5" aria-hidden /> },
  { id: 'payroll', label: '1-Click Payroll', icon: <IndianRupee className="h-3.5 w-3.5" aria-hidden /> },
  { id: 'leave', label: 'Leave & ESS', icon: <CalendarCheck className="h-3.5 w-3.5" aria-hidden /> },
  { id: 'field', label: 'Field & Geo', icon: <MapPin className="h-3.5 w-3.5" aria-hidden /> },
];

const PAYROLL_STEPS = [
  { label: 'Attendance & shift overtime synced', meta: 'Every employee, every branch' },
  { label: 'PF · ESIC · PT · TDS computed', meta: 'New labour codes applied' },
  { label: 'Provisional payroll verified', meta: 'Checked against last month' },
  { label: 'Payslips shared', meta: 'On the employee app' },
];

/**
 * Hero preview that cycles through four workflows (attendance, payroll, leave, field) every 5.4s.
 * All four scenes sit in the same grid cell, so the card is always as tall as the tallest scene and the page
 * never jumps when a scene changes (no layout shift / CLS). Hover, the pause button or reduced motion stop it.
 */
export function HeroCommandCenter() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [payrollStep, setPayrollStep] = useState(1);

  const mode = MODES[index].id;

  // Respect the visitor's reduced-motion setting: start paused, scenes still change on click.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  // Only the active scene is visible; it is remounted when it becomes active so its CSS animations start from 0.
  const scene = (id: Mode, className: string, children: React.ReactNode) => {
    const on = id === mode;
    return (
      <div key={`${id}-${on ? 'on' : 'off'}`} data-active={on} aria-hidden={!on} className={`hm-scene self-center [grid-area:1/1] ${on ? 'hm-fade-in' : 'invisible'} ${className}`}>
        {children}
      </div>
    );
  };

  // Auto-advance scenes every 5.4s unless paused or hovered
  useEffect(() => {
    if (paused || hovered) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % MODES.length);
    }, 5400);
    return () => clearInterval(id);
  }, [paused, hovered]);

  // Animate payroll stages sequentially whenever Payroll scene activates
  useEffect(() => {
    if (mode !== 'payroll') return;
    setPayrollStep(1);
    const timers = [2, 3, 4].map((step, i) =>
      window.setTimeout(() => setPayrollStep(step), (i + 1) * 850)
    );
    return () => timers.forEach(clearTimeout);
  }, [mode, index]);

  return (
    <div
      className="relative mx-auto w-full max-w-[590px] min-w-0 select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div aria-hidden className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-linear-to-tr from-brand/15 via-teal-300/15 to-slate-200/40 blur-2xl" />

      <div className="overflow-hidden rounded-3xl border border-brand/15 bg-white/95 p-3 shadow-2xl shadow-navy/10 backdrop-blur-xl sm:p-4">
        {/* Top corporate window chrome + scene switcher */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-line pb-3">
          <div role="group" aria-label="Live GreenHR workflows" className="contents">
            {MODES.map((item, idx) => {
              const active = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setIndex(idx)}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-brand text-white shadow-md shadow-brand/20'
                      : 'bg-canvas text-ink-soft hover:bg-brand-soft/60 hover:text-brand-dark'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {active && !paused && !hovered && (
                    <span
                      key={`prog-${index}`}
                      aria-hidden
                      className="hm-progress absolute right-0 bottom-0 left-0 h-[2.5px] bg-teal-300"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="ml-auto grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink-soft transition hover:border-brand/40 hover:text-brand-dark"
            aria-label={paused ? 'Resume auto preview' : 'Pause auto preview'}
          >
            {paused ? <Play className="h-3 w-3" aria-hidden /> : <Pause className="h-3 w-3" aria-hidden />}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1">
        {/* Scene 1: phone punch-in + today's attendance */}
        {scene('attendance', 'grid items-center gap-4 sm:grid-cols-[224px_minmax(0,1fr)]', <>
            {/* Sleek Corporate Mobile App */}
            <div className="relative mx-auto w-[224px] rounded-[32px] border-[5px] border-navy bg-navy p-1 shadow-xl shadow-navy/20">
              <div className="relative flex h-[358px] flex-col overflow-hidden rounded-[25px] bg-linear-to-b from-slate-50 to-white px-3 pt-2.5 pb-3 text-ink">
                <div className="flex items-center justify-between px-1 text-[10px] font-semibold text-ink-soft">
                  <span>09:02</span>
                  <span className="h-3 w-14 rounded-full bg-navy" />
                  <span className="text-brand-dark">5G</span>
                </div>

                {/* Toast notification sliding in */}
                <div className="hm-toast pointer-events-none absolute inset-x-2.5 top-8 z-20 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-white px-2.5 py-2 shadow-lg">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="text-[10px] font-bold text-emerald-700">Attendance Marked</p>
                    <p className="truncate text-[9px] text-ink-soft">09:02 AM · Face &amp; Geo Verified</p>
                  </div>
                </div>

                {/* Employee Profile Header */}
                <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-line bg-white p-2.5 shadow-sm">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand text-xs font-bold text-white">PS</span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-ink">Priya Sharma</p>
                    <p className="truncate text-[10px] text-ink-soft">Noida office</p>
                  </div>
                </div>

                {/* Shift & Geo verification card */}
                <div className="mt-3 rounded-2xl border border-line bg-canvas p-3">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-ink-soft">Shift A</span>
                    <span className="font-semibold text-ink">09:00 – 18:00</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-brand-soft/80 px-2 py-1.5 text-[10px] font-medium text-brand-dark">
                    <MapPin className="h-3 w-3 shrink-0 text-brand" aria-hidden />
                    <span className="truncate">Inside office geo-fence</span>
                  </div>

                  {/* Biometric match bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-ink-soft">Face &amp; Liveness</span>
                      <span className="relative h-3.5 w-16 text-right font-semibold">
                        <span className="hm-before absolute right-0 text-amber-600">Checking…</span>
                        <span className="hm-done absolute right-0 text-emerald-700">Matched</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                      <span className="hm-scan-bar block h-full w-full rounded-full bg-linear-to-r from-brand to-emerald-500" />
                    </div>
                  </div>
                </div>

                {/* Interactive Punch Button */}
                <div className="relative mt-auto pt-3">
                  <div className="hm-tap relative h-11 overflow-hidden rounded-xl bg-brand text-white shadow-md shadow-brand/25">
                    <div className="hm-before absolute inset-0 flex items-center justify-center gap-1.5 text-xs font-semibold">
                      <Fingerprint className="h-4 w-4" aria-hidden />
                      <span>Tap to Punch In</span>
                    </div>
                    <div className="hm-done absolute inset-0 flex items-center justify-center gap-1.5 bg-emerald-600 text-xs font-bold">
                      <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                      <span>Checked In · 09:02 AM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: today's attendance (tablet and up) */}
            <div className="hidden space-y-3 sm:block">
              <div className="rounded-2xl border border-line bg-white p-4 shadow-lg shadow-navy/5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-ink">Today’s attendance</p>
                    <p className="text-[11px] text-ink-soft">All branches · live</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    Live
                  </span>
                </div>

                <ul className="mt-3 space-y-1.5 text-[11px]">
                  <li className="hm-row-3 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/75 px-2.5 py-2">
                    <div>
                      <p className="font-semibold text-ink">Priya Sharma · Noida HQ</p>
                      <p className="text-[10px] text-ink-soft">Face + Geo verified</p>
                    </div>
                    <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">09:02 AM</span>
                  </li>
                  <li className="hm-row-1 flex items-center justify-between rounded-xl border border-line/70 px-2.5 py-1.5">
                    <div>
                      <p className="font-medium text-ink">Rahul Kumar · Plant B</p>
                      <p className="text-[10px] text-ink-soft">Biometric + Shift A</p>
                    </div>
                    <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand-dark">08:55 AM</span>
                  </li>
                  <li className="hm-row-2 flex items-center justify-between rounded-xl border border-line/70 px-2.5 py-1.5">
                    <div>
                      <p className="font-medium text-ink">Vikram Rao · Client Site</p>
                      <p className="text-[10px] text-ink-soft">Inside client geo-fence</p>
                    </div>
                    <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand-dark">09:00 AM</span>
                  </li>
                </ul>
              </div>

              <div className="hm-done flex items-center gap-3 rounded-2xl border border-brand/25 bg-brand-soft/80 px-4 py-2.5 text-ink">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand text-white">
                  <ShieldCheck className="h-4 w-4" aria-hidden />
                </span>
                <p className="truncate text-xs font-semibold text-brand-dark">Synced directly to monthly payroll &amp; overtime</p>
              </div>
            </div>
          </>)}

        {/* Scene 2: one-click payroll run */}
        {scene('payroll', 'rounded-2xl border border-line bg-canvas/70 p-4 text-ink sm:p-5', <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-wider text-brand uppercase">1-Click Payroll Engine</p>
                <p className="text-base font-bold text-ink">Monthly salary run · all branches</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-brand/20">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {payrollStep >= 4 ? 'Completed' : 'Running…'}
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-linear-to-r from-brand to-emerald-500 transition-all duration-500"
                style={{ width: `${(payrollStep / 4) * 100}%` }}
              />
            </div>

            <ul className="mt-4 space-y-2">
              {PAYROLL_STEPS.map((item, idx) => {
                const done = payrollStep >= idx + 1;
                return (
                  <li
                    key={item.label}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
                      done ? 'border-brand/30 bg-white shadow-sm' : 'border-line bg-white/50 opacity-55'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold transition ${
                          done ? 'bg-brand text-white' : 'bg-canvas text-ink-soft ring-1 ring-line'
                        }`}
                      >
                        {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> : idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-ink">{item.label}</p>
                        <p className="hidden truncate text-[11px] text-ink-soft sm:block">{item.meta}</p>
                      </div>
                    </div>
                    <span className={`text-[11px] font-semibold ${done ? 'text-brand-dark' : 'text-ink-soft'}`}>
                      {done ? 'Done' : 'Pending'}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand/25 bg-brand-soft/80 px-4 py-3">
              <div>
                <p className="text-xs font-bold text-brand-dark">
                  {payrollStep >= 4 ? 'Payroll finalised · payslips ready' : 'Computing statutory deductions…'}
                </p>
                <p className="text-[11px] text-ink-soft">Every payslip shared on the employee app</p>
              </div>
              <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-brand-dark ring-1 ring-brand/20">PF · ESIC · PT · TDS</span>
            </div>
          </>)}

        {/* Scene 3: leave request on the app */}
        {scene('leave', 'grid items-center gap-4 sm:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]', <>
            <div className="rounded-2xl border border-line bg-canvas/80 p-4">
              <div className="flex items-center justify-between border-b border-line pb-2.5">
                <div>
                  <p className="text-xs font-bold text-ink">Employee ESS &amp; WhatsApp</p>
                  <p className="text-[10px] text-ink-soft">Instant self-service workflow</p>
                </div>
                <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-dark">Automated</span>
              </div>

              <div className="mt-3 space-y-2.5 text-xs">
                <div className="hm-row-1 ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand px-3.5 py-2 text-white shadow-sm">
                  <p className="font-medium">Casual leave for Friday, please</p>
                  <p className="mt-0.5 text-[10px] text-white/75">Sent via GreenHR App · 10:14 AM</p>
                </div>

                <div className="hm-row-2 max-w-[90%] rounded-2xl rounded-tl-sm border border-line bg-white px-3.5 py-2 text-ink shadow-sm">
                  <p className="font-semibold text-brand-dark">Policy &amp; balance checked</p>
                  <p className="mt-0.5 text-[11px] text-ink-soft">Balance available · sent to manager</p>
                </div>

                <div className="hm-row-3 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-emerald-900">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold">Leave approved</p>
                    <p className="text-[10px] text-emerald-800">Attendance &amp; payroll updated automatically</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden space-y-2.5 rounded-2xl border border-line bg-white p-4 shadow-sm sm:block">
              <p className="text-xs font-bold text-ink">Leave balance</p>
              {[
                { label: 'Casual Leave (CL)', width: '42%' },
                { label: 'Earned Leave (EL)', width: '78%' },
                { label: 'Sick Leave (SL)', width: '100%' },
              ].map((row) => (
                <div key={row.label} className="rounded-xl bg-canvas p-2.5">
                  <p className="text-[11px] font-semibold text-ink">{row.label}</p>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                    <div className="h-full rounded-full bg-brand" style={{ width: row.width }} />
                  </div>
                </div>
              ))}
              <p className="pt-1 text-[11px] text-ink-soft">Balances update on their own every month.</p>
            </div>
          </>)}

        {/* Scene 4: field route and geo-fence */}
        {scene('field', 'grid items-center gap-4 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]', <>
            <div className="relative h-[268px] overflow-hidden rounded-2xl border border-line bg-[#f4f8f9] p-3">
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:26px_26px] opacity-70"
              />
              <svg viewBox="0 0 280 180" className="relative h-full w-full" aria-hidden>
                <path
                  d="M 38 140 C 85 135, 95 65, 145 75 C 195 85, 200 35, 242 42"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M 38 140 C 85 135, 95 65, 145 75 C 195 85, 200 35, 242 42"
                  fill="none"
                  stroke="#0c605d"
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength={1}
                  className="hm-route"
                />
                <circle cx="38" cy="140" r="7" fill="#0a1f44" />
                <circle cx="145" cy="75" r="7" fill="#0c605d" />
                <circle cx="242" cy="42" r="8" fill="#10b981" />
              </svg>

              <span className="hm-row-1 absolute bottom-4 left-3 rounded-lg bg-white px-2.5 py-1 text-[10px] font-semibold text-ink shadow ring-1 ring-line">
                09:30 AM · Noida HQ
              </span>
              <span className="hm-row-2 absolute top-14 left-24 rounded-lg bg-white px-2.5 py-1 text-[10px] font-semibold text-brand-dark shadow ring-1 ring-brand/20">
                11:15 AM · Client Site
              </span>
              <span className="hm-row-3 absolute top-3 right-3 rounded-lg bg-brand px-2.5 py-1 text-[10px] font-bold text-white shadow">
                02:10 PM · Plant Visit ✓
              </span>
            </div>

            <div className="hidden space-y-2.5 sm:block">
              <div className="rounded-2xl border border-line bg-white p-3.5 shadow-sm">
                <p className="text-xs font-bold text-ink">Geo-fenced attendance</p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
                  Locks check-ins to approved office, warehouse or client site boundaries.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-white p-3.5 shadow-sm">
                <p className="text-xs font-bold text-ink">Field route &amp; distance log</p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
                  Every client visit is time-stamped and geo-tagged for transparent travel claims.
                </p>
              </div>
              <div className="rounded-2xl border border-brand/25 bg-brand-soft/75 px-3.5 py-2.5 text-[11px] font-semibold text-brand-dark">
                Works on Android and iOS, no extra hardware
              </div>
            </div>
          </>)}
        </div>
      </div>
    </div>
  );
}
