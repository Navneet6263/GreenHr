# GreenHR short videos plan

Every feature page already has a looping CSS animation (`src/components/demos`) that tells the story below. Real screen recordings make the pages stronger: they build trust, keep visitors on the page longer, and can rank in Google video results and on YouTube.

## Recording rules (for all videos)
- **Length:** 15–30 seconds. No intro, no logo sting. The result should be on screen within 3 seconds.
- **Format:** record the phone at 1080×1920 for Reels, Shorts and WhatsApp. Record the web app at 1920×1080 for the website and YouTube.
- **Data:** use a demo company only. Blur real names, faces, phone numbers and salaries.
- **Captions:** put them on screen (most people watch muted). Make one Hinglish version for social media and one English version for the website.
- **One idea per video.** End on one line, for example: "GreenHR — HR on autopilot. Book a free demo: greenhr.in".
- **Files:** MP4 (H.264), under 8 MB for the website, with a poster image (the first frame showing the result).

## The videos, in priority order

| # | Video | Goes on | Story (shot by shot) | On-screen line |
|---|---|---|---|---|
| 1 | Face attendance in 5 seconds | `/features/face-recognition-attendance`, home hero | Employee opens the app → face in the frame → green tick, time and "inside office" → cut to the manager's phone, where the employee's row turns Present | "Face scan. Attendance done. Manager already knows." |
| 2 | Geo-fence: no proxy punches | `/features/geo-fencing-attendance` | Map with the office fence → punch from outside is blocked → walk in → punch accepted | "Punch only where work happens." |
| 3 | One-click payroll | `/features/payroll-software` | Month-end screen → open the provisional payroll, fix one wrong row → click Finalise → payslips arrive on an employee's phone | "Check first. Then one click." |
| 4 | Leave that credits itself | `/features/leave-management-system` | 1st of the month: balances tick up by themselves → create a "Comp off" type → set the carry-forward cap → grant 2 extra days to one person | "Your leave policy, exactly. Automated." |
| 5 | Monthly KPI rating | `/features/performance-management-system` | Manager gets a reminder → rates 4 KPIs with stars in 30 seconds → the employee's yearly trend chart | "12 months of data at appraisal time." |
| 6 | Form A–D in one click | `/features/statutory-compliance-software` | "Inspection tomorrow?" text → click Registers → Forms A, B, C and D download | "Labour-code ready. Always." |
| 7 | Field team day on a map | `/features/field-employee-tracking-app` | Route drawing across the city, visit pins with times, km total | "See the day, not just the claim." |
| 8 | Offer letter in a minute | `/features/recruitment-onboarding-software` | Pick candidate → pick salary structure → letter generated → joining link sent → candidate fills details on the phone | "Offer to onboarded, without paper." |
| 9 | Salary calculator walkthrough (Hindi) | `/hi/salary-calculator`, YouTube | Type a CTC, explain each deduction in plain Hindi, show the in-hand amount | "CTC ₹12 लाख, हाथ में कितना?" |

## After a video is ready (developer)
1. Put the MP4 and poster image in `public/videos/` (or on YouTube).
2. On the feature page, show the video next to the CSS demo, or in its place. Use `preload="none"`, `muted`, `playsInline` and a poster, so page speed doesn't drop.
3. Add `VideoObject` schema to the page (name, description, thumbnailUrl, uploadDate, duration, contentUrl). This makes the page eligible for video results in Google.
4. Upload the same clip to YouTube with the page's main keyword in the title, and link back to the page in the description.

## Marketing use
- Videos 1–3 are the strongest ads, made for Reels and Shorts aimed at HR managers and business owners.
- Send them as WhatsApp follow-ups after a demo inquiry (they are under 8 MB).
- LinkedIn: one video a week from the founder's profile, with a short story in the post text.
