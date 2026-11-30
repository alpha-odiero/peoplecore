CREATE TABLE IF NOT EXISTS "LoginDirectory" (
    "email" CITEXT NOT NULL,
    "tenant_ref" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
    CONSTRAINT "LoginDirectory_pkey" PRIMARY KEY ("email", "tenant_ref")
);

CREATE INDEX IF NOT EXISTS "LoginDirectory_email_idx" ON "LoginDirectory"("email");

ALTER TABLE "User" DISABLE ROW LEVEL SECURITY;

INSERT INTO "LoginDirectory" ("email", "tenant_ref", "userId")
SELECT u."email", u."tenantId", u."id"
FROM "User" u
WHERE u."status" = 'active'
ON CONFLICT DO NOTHING;

ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
