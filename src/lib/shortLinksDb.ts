import { getPool, sql } from './db';
import { startOfIstDay } from './leadsAdmin';
import { ownLandingPage } from './shortLinks';

// Database side of short links. All values go in as parameters, never into the SQL text.

export type LinkRow = {
  LinkId: number; Slug: string; TargetUrl: string; PublicUrl: string | null; Note: string | null; IsActive: boolean; CreatedBy: string | null; CreatedAt: Date;
  Total: number; Unique: number; Today: number; Week: number; Month: number; LastClick: Date | null; Leads: number | null;
};

/** The target of an active link, for the /go/ redirect. */
export async function findActiveLink(slug: string): Promise<{ LinkId: number; TargetUrl: string } | null> {
  const pool = await getPool();
  const result = await pool.request().input('slug', sql.VarChar(40), slug)
    .query<{ LinkId: number; TargetUrl: string }>('SELECT LinkId, TargetUrl FROM dbo.greenhr_web_links WHERE Slug = @slug AND IsActive = 1');
  return result.recordset[0] ?? null;
}

export async function recordClick(click: { linkId: number; device: string; refHost: string | null; visitorKey: string }): Promise<void> {
  const pool = await getPool();
  await pool.request()
    .input('LinkId', sql.Int, click.linkId)
    .input('Device', sql.VarChar(10), click.device)
    .input('RefHost', sql.NVarChar(150), click.refHost)
    .input('VisitorKey', sql.Char(32), click.visitorKey)
    .query('INSERT INTO dbo.greenhr_web_link_clicks (LinkId, Device, RefHost, VisitorKey) VALUES (@LinkId, @Device, @RefHost, @VisitorKey)');
}

/** Thrown by createLink when the short name is already used. */
export class SlugTakenError extends Error {}

export async function createLink(link: { slug: string; targetUrl: string; note: string | null; createdBy: string }): Promise<void> {
  const pool = await getPool();
  try {
    await pool.request()
      .input('Slug', sql.VarChar(40), link.slug)
      .input('TargetUrl', sql.NVarChar(1000), link.targetUrl)
      .input('Note', sql.NVarChar(200), link.note)
      .input('CreatedBy', sql.NVarChar(100), link.createdBy)
      .query('INSERT INTO dbo.greenhr_web_links (Slug, TargetUrl, Note, CreatedBy) VALUES (@Slug, @TargetUrl, @Note, @CreatedBy)');
  } catch (error) {
    // 2627 / 2601: unique key violation on Slug.
    const number = (error as { number?: number; originalError?: { info?: { number?: number } } }).number ?? (error as { originalError?: { info?: { number?: number } } }).originalError?.info?.number;
    if (number === 2627 || number === 2601) throw new SlugTakenError();
    throw error;
  }
}

export async function updateLink(linkId: number, change: { targetUrl: string; note: string | null }): Promise<void> {
  const pool = await getPool();
  await pool.request()
    .input('LinkId', sql.Int, linkId)
    .input('TargetUrl', sql.NVarChar(1000), change.targetUrl)
    .input('Note', sql.NVarChar(200), change.note)
    .query('UPDATE dbo.greenhr_web_links SET TargetUrl = @TargetUrl, Note = @Note, UpdatedAt = SYSUTCDATETIME() WHERE LinkId = @LinkId');
}

/** The is.gd (or other) address that hides greenhr.in, saved once it is made. */
export async function setPublicUrl(slug: string, url: string): Promise<void> {
  const pool = await getPool();
  await pool.request().input('Slug', sql.VarChar(40), slug).input('PublicUrl', sql.NVarChar(100), url)
    .query('UPDATE dbo.greenhr_web_links SET PublicUrl = @PublicUrl, UpdatedAt = SYSUTCDATETIME() WHERE Slug = @Slug');
}

export async function getLinkSlug(linkId: number): Promise<{ Slug: string; PublicUrl: string | null } | null> {
  const pool = await getPool();
  const result = await pool.request().input('LinkId', sql.Int, linkId)
    .query<{ Slug: string; PublicUrl: string | null }>('SELECT Slug, PublicUrl FROM dbo.greenhr_web_links WHERE LinkId = @LinkId');
  return result.recordset[0] ?? null;
}

export async function setLinkActive(linkId: number, active: boolean): Promise<void> {
  const pool = await getPool();
  await pool.request().input('LinkId', sql.Int, linkId).input('IsActive', sql.Bit, active)
    .query('UPDATE dbo.greenhr_web_links SET IsActive = @IsActive, UpdatedAt = SYSUTCDATETIME() WHERE LinkId = @LinkId');
}

const LINK_STATS = `SELECT l.LinkId, l.Slug, l.TargetUrl, l.PublicUrl, l.Note, l.IsActive, l.CreatedBy, l.CreatedAt,
    COUNT(c.ClickId) AS Total,
    COUNT(DISTINCT c.VisitorKey) AS [Unique],
    SUM(CASE WHEN c.ClickedAt >= @today THEN 1 ELSE 0 END) AS Today,
    SUM(CASE WHEN c.ClickedAt >= @week THEN 1 ELSE 0 END) AS Week,
    SUM(CASE WHEN c.ClickedAt >= @month THEN 1 ELSE 0 END) AS Month,
    MAX(c.ClickedAt) AS LastClick
  FROM dbo.greenhr_web_links l LEFT JOIN dbo.greenhr_web_link_clicks c ON c.LinkId = l.LinkId`;
const LINK_GROUP = 'GROUP BY l.LinkId, l.Slug, l.TargetUrl, l.PublicUrl, l.Note, l.IsActive, l.CreatedBy, l.CreatedAt';

function statsRequest(request: sql.Request, now: number): sql.Request {
  return request
    .input('today', sql.DateTime2(0), startOfIstDay(now))
    .input('week', sql.DateTime2(0), new Date(now - 7 * 86_400_000))
    .input('month', sql.DateTime2(0), new Date(now - 30 * 86_400_000));
}

/**
 * Demo leads + trial requests whose first page was this link's destination, counted from the day the link was made.
 * Works only for links to our own site, because the website saves the first page of the visit (with its UTM tags).
 */
async function attachLeads(rows: Omit<LinkRow, 'Leads'>[]): Promise<LinkRow[]> {
  const withPage = rows.map((row) => ({ row, page: ownLandingPage(row.TargetUrl) }));
  const own = withPage.filter((item) => item.page);
  if (own.length === 0) return rows.map((row) => ({ ...row, Leads: null }));
  const pool = await getPool();
  const request = pool.request();
  const values = own.map((item, index) => {
    request.input(`p${index}`, sql.NVarChar(300), item.page).input(`d${index}`, sql.DateTime2(0), item.row.CreatedAt);
    return `(${index}, @p${index}, @d${index})`;
  });
  const result = await request.query<{ i: number; leads: number }>(`SELECT v.i,
      (SELECT COUNT(*) FROM dbo.greenhr_web_leads WHERE LandingPage = v.page AND CreatedAt >= v.since)
      + (SELECT COUNT(*) FROM dbo.greenhr_web_trials WHERE LandingPage = v.page AND CreatedAt >= v.since) AS leads
    FROM (VALUES ${values.join(', ')}) AS v(i, page, since)`);
  const leadsByIndex = new Map(result.recordset.map((item) => [item.i, item.leads]));
  const leadsByRow = new Map(own.map((item, index) => [item.row, leadsByIndex.get(index) ?? 0]));
  return withPage.map(({ row }) => ({ ...row, Leads: leadsByRow.get(row) ?? null }));
}

export async function listLinks(now = Date.now()): Promise<LinkRow[]> {
  const pool = await getPool();
  const result = await statsRequest(pool.request(), now).query<Omit<LinkRow, 'Leads'>>(`${LINK_STATS} ${LINK_GROUP} ORDER BY l.IsActive DESC, l.CreatedAt DESC, l.LinkId DESC`);
  return attachLeads(result.recordset);
}

export type LinkDetail = {
  link: LinkRow;
  days: { day: string; clicks: number }[];
  devices: { device: string; clicks: number }[];
  sources: { source: string; clicks: number }[];
  recent: { ClickedAt: Date; Device: string; RefHost: string | null }[];
};

/** Everything the per-link report shows: last 30 days by India date, device split, where clicks came from, latest clicks. */
export async function linkDetail(linkId: number, now = Date.now()): Promise<LinkDetail | null> {
  const pool = await getPool();
  const head = await statsRequest(pool.request().input('id', sql.Int, linkId), now).query<Omit<LinkRow, 'Leads'>>(`${LINK_STATS} WHERE l.LinkId = @id ${LINK_GROUP}`);
  if (!head.recordset[0]) return null;
  const [link] = await attachLeads(head.recordset);
  const since = new Date(now - 30 * 86_400_000);
  const [days, devices, sources, recent] = await Promise.all([
    pool.request().input('id', sql.Int, linkId).input('since', sql.DateTime2(0), since).query<{ day: Date; clicks: number }>(
      `SELECT CAST(DATEADD(minute, 330, ClickedAt) AS date) AS day, COUNT(*) AS clicks FROM dbo.greenhr_web_link_clicks
       WHERE LinkId = @id AND ClickedAt >= @since GROUP BY CAST(DATEADD(minute, 330, ClickedAt) AS date)`),
    pool.request().input('id', sql.Int, linkId).query<{ device: string; clicks: number }>(
      'SELECT Device AS device, COUNT(*) AS clicks FROM dbo.greenhr_web_link_clicks WHERE LinkId = @id GROUP BY Device ORDER BY clicks DESC'),
    pool.request().input('id', sql.Int, linkId).query<{ source: string; clicks: number }>(
      `SELECT TOP 10 COALESCE(RefHost, '') AS source, COUNT(*) AS clicks FROM dbo.greenhr_web_link_clicks WHERE LinkId = @id
       GROUP BY COALESCE(RefHost, '') ORDER BY clicks DESC`),
    pool.request().input('id', sql.Int, linkId).query<{ ClickedAt: Date; Device: string; RefHost: string | null }>(
      'SELECT TOP 20 ClickedAt, Device, RefHost FROM dbo.greenhr_web_link_clicks WHERE LinkId = @id ORDER BY ClickId DESC'),
  ]);
  return {
    link,
    days: days.recordset.map((row) => ({ day: row.day.toISOString().slice(0, 10), clicks: row.clicks })),
    devices: devices.recordset,
    sources: sources.recordset,
    recent: recent.recordset,
  };
}
