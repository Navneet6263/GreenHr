-- GreenHR website: inquiry leads only. Safe to run more than once.
-- Run in SQL Server Management Studio on the database named in DB_NAME.

IF OBJECT_ID(N'dbo.greenhr_web_leads', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.greenhr_web_leads (
    LeadId       BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_greenhr_web_leads PRIMARY KEY,
    Name         NVARCHAR(100)  NOT NULL,
    Phone        VARCHAR(20)    NOT NULL,          -- stored as +91XXXXXXXXXX
    Email        NVARCHAR(150)  NULL,
    Company      NVARCHAR(150)  NOT NULL,
    Employees    VARCHAR(20)    NULL,              -- '1-50', '51-200', ...
    Interest     NVARCHAR(100)  NULL,              -- module the lead asked about
    Message      NVARCHAR(1000) NULL,
    SourcePage   NVARCHAR(300)  NULL,              -- page the form was sent from
    LandingPage  NVARCHAR(300)  NULL,              -- first page of the visit
    Referrer     NVARCHAR(300)  NULL,
    UtmSource    NVARCHAR(100)  NULL,
    UtmMedium    NVARCHAR(100)  NULL,
    UtmCampaign  NVARCHAR(150)  NULL,
    UtmTerm      NVARCHAR(150)  NULL,
    UtmContent   NVARCHAR(150)  NULL,
    Language     VARCHAR(5)     NULL,              -- 'en' or 'hi'
    CreatedAt    DATETIME2(0)   NOT NULL CONSTRAINT DF_greenhr_web_leads_CreatedAt DEFAULT SYSUTCDATETIME()
  );

  CREATE INDEX IX_greenhr_web_leads_CreatedAt ON dbo.greenhr_web_leads (CreatedAt DESC);
  CREATE INDEX IX_greenhr_web_leads_Phone_CreatedAt ON dbo.greenhr_web_leads (Phone, CreatedAt);
END
GO

-- The website login needs only INSERT and SELECT on this one table (SELECT is used to skip duplicate submissions).
-- CREATE LOGIN greenhr_web WITH PASSWORD = '<strong password>';
-- CREATE USER greenhr_web FOR LOGIN greenhr_web;
-- GRANT INSERT, SELECT ON dbo.greenhr_web_leads TO greenhr_web;
