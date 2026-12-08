// Small helpers shared by the server (lead/trial APIs) and the browser forms. No database code here.

export const EMPLOYEE_BANDS = ['1-50', '51-200', '201-500', '501-1000', '1000+'] as const;

/** Indian mobile or landline → +91XXXXXXXXXX. Returns null when it doesn't look like a real number. */
export function normalisePhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (digits.length !== 10 || /^(\d)\1{9}$/.test(digits)) return null;
  return `+91${digits}`;
}
