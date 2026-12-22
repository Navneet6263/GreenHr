-- GreenHR website: a second short address for a link that does not show greenhr.in (an is.gd link that points to
-- www.greenhr.in/go/<slug>, so clicks are still counted here). Safe to run more than once.

IF COL_LENGTH(N'dbo.greenhr_web_links', N'PublicUrl') IS NULL
  ALTER TABLE dbo.greenhr_web_links ADD PublicUrl NVARCHAR(100) NULL;
GO
