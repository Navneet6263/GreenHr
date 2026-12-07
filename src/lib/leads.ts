import { getPool, sql } from './db';

// Lead validation and storage. The website writes leads only; nothing else goes to the database.

export const EMPLOYEE_BANDS = ['1-50', '51-200', '201-500', '501-1000', '1000+'] as const;

export type Lead = {
  name: string; phone: string; email: string | null; company: string; employees: string | null; interest: string | null; message: string | null;
  sourcePage: string | null; landingPage: string | null; referrer: string | null;
  utmSource: string | null; utmMedium: string | null; utmCampaign: string | null; utmTerm: string | null; utmContent: string | null;
  language: 'en' | 'hi';
};

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const optional = (value: unknown, max: number) => text(value, max) || null;

/** Indian mobile or landline → +91XXXXXXXXXX. Returns null when it doesn't look like a real number. */
export function normalisePhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (digits.length !== 10 || /^(\d)\1{9}$/.test(digits)) return null;
  return `+91${digits}`;
}

export function validateLead(body: Record<string, unknown>, interests: string[]): { lead: Lead } | { error: string } {
  const name = text(body.name, 100);
  const company = text(body.company, 150);
  const phone = normalisePhone(text(body.phone, 20));
  const email = optional(body.email, 150);
  if (name.length < 2) return { error: 'name' };
  if (!phone) return { error: 'phone' };
  if (company.length < 2) return { error: 'company' };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: 'email' };
  const employees = text(body.employees, 20);
  const interest = text(body.interest, 100);
  return {
    lead: {
      name, phone, email, company,
      employees: (EMPLOYEE_BANDS as readonly string[]).includes(employees) ? employees : null,
      interest: interests.includes(interest) ? interest : null,
      message: optional(body.message, 1000),
      sourcePage: optional(body.sourcePage, 300), landingPage: optional(body.landingPage, 300), referrer: optional(body.referrer, 300),
      utmSource: optional(body.utmSource, 100), utmMedium: optional(body.utmMedium, 100), utmCampaign: optional(body.utmCampaign, 150),
      utmTerm: optional(body.utmTerm, 150), utmContent: optional(body.utmContent, 150),
      language: body.language === 'hi' ? 'hi' : 'en',
    },
  };
}

/** True if the same phone already sent a lead in the last 10 minutes (double clicks, refreshes). */
export async function isRecentDuplicate(phone: string): Promise<boolean> {
  const pool = await getPool();
  const result = await pool.request().input('phone', sql.VarChar(20), phone)
    .query('SELECT TOP 1 1 AS found FROM dbo.Leads WHERE Phone = @phone AND CreatedAt > DATEADD(MINUTE, -10, SYSUTCDATETIME())');
  return result.recordset.length > 0;
}

export async function insertLead(lead: Lead): Promise<void> {
  const pool = await getPool();
  await pool.request()
    .input('Name', sql.NVarChar(100), lead.name)
    .input('Phone', sql.VarChar(20), lead.phone)
    .input('Email', sql.NVarChar(150), lead.email)
    .input('Company', sql.NVarChar(150), lead.company)
    .input('Employees', sql.VarChar(20), lead.employees)
    .input('Interest', sql.NVarChar(100), lead.interest)
    .input('Message', sql.NVarChar(1000), lead.message)
    .input('SourcePage', sql.NVarChar(300), lead.sourcePage)
    .input('LandingPage', sql.NVarChar(300), lead.landingPage)
    .input('Referrer', sql.NVarChar(300), lead.referrer)
    .input('UtmSource', sql.NVarChar(100), lead.utmSource)
    .input('UtmMedium', sql.NVarChar(100), lead.utmMedium)
    .input('UtmCampaign', sql.NVarChar(150), lead.utmCampaign)
    .input('UtmTerm', sql.NVarChar(150), lead.utmTerm)
    .input('UtmContent', sql.NVarChar(150), lead.utmContent)
    .input('Language', sql.VarChar(5), lead.language)
    .query(`INSERT INTO dbo.Leads (Name, Phone, Email, Company, Employees, Interest, Message, SourcePage, LandingPage, Referrer,
      UtmSource, UtmMedium, UtmCampaign, UtmTerm, UtmContent, Language)
      VALUES (@Name, @Phone, @Email, @Company, @Employees, @Interest, @Message, @SourcePage, @LandingPage, @Referrer,
      @UtmSource, @UtmMedium, @UtmCampaign, @UtmTerm, @UtmContent, @Language)`);
}
