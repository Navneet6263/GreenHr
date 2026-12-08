import { getPool, sql } from './db';
import type { TrialRequest } from './trialOptions.ts';

/** If the same phone or email sent a trial request in the last 10 minutes (double clicks, refreshes), its id. */
export async function recentTrialId(phone: string, email: string): Promise<number | null> {
  const pool = await getPool();
  const result = await pool.request().input('phone', sql.VarChar(20), phone).input('email', sql.NVarChar(150), email)
    .query<{ TrialId: number }>(`SELECT TOP 1 TrialId FROM dbo.greenhr_web_trials
      WHERE (Phone = @phone OR Email = @email) AND CreatedAt > DATEADD(MINUTE, -10, SYSUTCDATETIME()) ORDER BY TrialId DESC`);
  return result.recordset[0]?.TrialId ?? null;
}

/** Saves the request and returns its id (shown to the visitor as a reference number). */
export async function insertTrial(trial: TrialRequest): Promise<number> {
  const pool = await getPool();
  const result = await pool.request()
    .input('Company', sql.NVarChar(150), trial.company)
    .input('Industry', sql.NVarChar(100), trial.industry)
    .input('Employees', sql.VarChar(20), trial.employees)
    .input('City', sql.NVarChar(100), trial.city)
    .input('State', sql.NVarChar(100), trial.state)
    .input('Website', sql.NVarChar(200), trial.website)
    .input('Name', sql.NVarChar(100), trial.name)
    .input('Designation', sql.NVarChar(100), trial.designation)
    .input('Email', sql.NVarChar(150), trial.email)
    .input('Phone', sql.VarChar(20), trial.phone)
    .input('Modules', sql.NVarChar(600), trial.modules.join(', ').slice(0, 600))
    .input('PayrollToday', sql.NVarChar(50), trial.payrollToday)
    .input('PreferredDate', sql.Date, new Date(`${trial.preferredDate}T00:00:00Z`))
    .input('PreferredSlot', sql.VarChar(20), trial.preferredSlot)
    .input('CallLanguage', sql.VarChar(5), trial.callLanguage)
    .input('Notes', sql.NVarChar(1000), trial.notes)
    .input('SourcePage', sql.NVarChar(300), trial.sourcePage)
    .input('LandingPage', sql.NVarChar(300), trial.landingPage)
    .input('Referrer', sql.NVarChar(300), trial.referrer)
    .input('UtmSource', sql.NVarChar(100), trial.utmSource)
    .input('UtmMedium', sql.NVarChar(100), trial.utmMedium)
    .input('UtmCampaign', sql.NVarChar(150), trial.utmCampaign)
    .input('UtmTerm', sql.NVarChar(150), trial.utmTerm)
    .input('UtmContent', sql.NVarChar(150), trial.utmContent)
    .query<{ TrialId: number }>(`INSERT INTO dbo.greenhr_web_trials (Company, Industry, Employees, City, State, Website, Name, Designation, Email, Phone,
      Modules, PayrollToday, PreferredDate, PreferredSlot, CallLanguage, Notes, SourcePage, LandingPage, Referrer,
      UtmSource, UtmMedium, UtmCampaign, UtmTerm, UtmContent)
      OUTPUT INSERTED.TrialId
      VALUES (@Company, @Industry, @Employees, @City, @State, @Website, @Name, @Designation, @Email, @Phone,
      @Modules, @PayrollToday, @PreferredDate, @PreferredSlot, @CallLanguage, @Notes, @SourcePage, @LandingPage, @Referrer,
      @UtmSource, @UtmMedium, @UtmCampaign, @UtmTerm, @UtmContent)`);
  return result.recordset[0].TrialId;
}
