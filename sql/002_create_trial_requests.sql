-- GreenHR website: "Start free trial" requests. Safe to run more than once.
-- Run in SQL Server Management Studio on the database named in DB_NAME (or: npm run db:setup).

IF OBJECT_ID(N'dbo.TrialRequests', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.TrialRequests (
    TrialId        BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_TrialRequests PRIMARY KEY,
    -- Company
    Company        NVARCHAR(150)  NOT NULL,
    Industry       NVARCHAR(100)  NOT NULL,
    Employees      VARCHAR(20)    NOT NULL,          -- '1-50', '51-200', ...
    City           NVARCHAR(100)  NOT NULL,
    State          NVARCHAR(100)  NOT NULL,
    Website        NVARCHAR(200)  NULL,
    -- Contact person
    Name           NVARCHAR(100)  NOT NULL,
    Designation    NVARCHAR(100)  NULL,
    Email          NVARCHAR(150)  NOT NULL,
    Phone          VARCHAR(20)    NOT NULL,          -- +91XXXXXXXXXX
    -- Trial setup
    Modules        NVARCHAR(600)  NOT NULL,          -- comma-separated module names
    PayrollToday   NVARCHAR(50)   NULL,              -- how they run payroll now
    PreferredDate  DATE           NOT NULL,          -- setup call date (India)
    PreferredSlot  VARCHAR(20)    NOT NULL,          -- '10:00-11:00' IST
    CallLanguage   VARCHAR(5)     NOT NULL,          -- 'en' or 'hi'
    Notes          NVARCHAR(1000) NULL,
    -- Where the visitor came from
    SourcePage     NVARCHAR(300)  NULL,
    LandingPage    NVARCHAR(300)  NULL,
    Referrer       NVARCHAR(300)  NULL,
    UtmSource      NVARCHAR(100)  NULL,
    UtmMedium      NVARCHAR(100)  NULL,
    UtmCampaign    NVARCHAR(150)  NULL,
    UtmTerm        NVARCHAR(150)  NULL,
    UtmContent     NVARCHAR(150)  NULL,
    CreatedAt      DATETIME2(0)   NOT NULL CONSTRAINT DF_TrialRequests_CreatedAt DEFAULT SYSUTCDATETIME()
  );

  CREATE INDEX IX_TrialRequests_CreatedAt ON dbo.TrialRequests (CreatedAt DESC);
  CREATE INDEX IX_TrialRequests_PreferredDate ON dbo.TrialRequests (PreferredDate, PreferredSlot);
  CREATE INDEX IX_TrialRequests_Phone_CreatedAt ON dbo.TrialRequests (Phone, CreatedAt);
END
GO

-- The website login needs only INSERT and SELECT on this table, same as dbo.Leads.
-- GRANT INSERT, SELECT ON dbo.TrialRequests TO greenhr_web;
