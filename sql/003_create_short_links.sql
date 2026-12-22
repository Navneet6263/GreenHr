-- GreenHR website: short links (www.greenhr.in/go/<slug>) and their clicks. Safe to run more than once.
-- Run in SQL Server Management Studio on the database named in DB_NAME (or: npm run db:setup).

IF OBJECT_ID(N'dbo.greenhr_web_links', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.greenhr_web_links (
    LinkId     INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_greenhr_web_links PRIMARY KEY,
    Slug       VARCHAR(40)    NOT NULL,          -- the part after /go/, lowercase a-z 0-9 and -
    TargetUrl  NVARCHAR(1000) NOT NULL,          -- where the click is sent
    Note       NVARCHAR(200)  NULL,              -- e.g. "LinkedIn post, payroll, Dec"
    IsActive   BIT            NOT NULL CONSTRAINT DF_greenhr_web_links_IsActive DEFAULT 1,
    CreatedBy  NVARCHAR(100)  NULL,
    CreatedAt  DATETIME2(0)   NOT NULL CONSTRAINT DF_greenhr_web_links_CreatedAt DEFAULT SYSUTCDATETIME(),
    UpdatedAt  DATETIME2(0)   NULL,
    CONSTRAINT UQ_greenhr_web_links_Slug UNIQUE (Slug)
  );
END
GO

IF OBJECT_ID(N'dbo.greenhr_web_link_clicks', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.greenhr_web_link_clicks (
    ClickId    BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_greenhr_web_link_clicks PRIMARY KEY,
    LinkId     INT            NOT NULL CONSTRAINT FK_greenhr_web_link_clicks_Link REFERENCES dbo.greenhr_web_links (LinkId),
    ClickedAt  DATETIME2(0)   NOT NULL CONSTRAINT DF_greenhr_web_link_clicks_ClickedAt DEFAULT SYSUTCDATETIME(),
    Device     VARCHAR(10)    NOT NULL,          -- 'mobile', 'tablet' or 'desktop' (bots are not saved)
    RefHost    NVARCHAR(150)  NULL,              -- site the click came from, e.g. www.linkedin.com (often empty in apps)
    VisitorKey CHAR(32)       NOT NULL           -- one-way hash of IP + browser, to count unique people; the IP itself is not stored
  );

  CREATE INDEX IX_greenhr_web_link_clicks_Link_ClickedAt ON dbo.greenhr_web_link_clicks (LinkId, ClickedAt) INCLUDE (Device, VisitorKey);
END
GO

-- The website login needs these rights on the live server (UPDATE is for pausing a link or changing where it goes):
-- GRANT SELECT, INSERT, UPDATE ON dbo.greenhr_web_links TO greenhr_web;
-- GRANT SELECT, INSERT ON dbo.greenhr_web_link_clicks TO greenhr_web;
