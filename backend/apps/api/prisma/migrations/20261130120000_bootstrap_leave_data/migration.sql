INSERT INTO "Employee" (
  "id", "tenantId", "employeeNumber", "firstName", "lastName", "workEmail",
  "status", "hireDate", "createdAt", "updatedAt", "createdById", "updatedById"
)
SELECT
  gen_random_uuid(),
  t."id",
  'EMP-000001',
  COALESCE(u."firstName", split_part(u."email", '@', 1)),
  COALESCE(u."lastName", ''),
  u."email",
  'active',
  CURRENT_DATE,
  now(),
  now(),
  u."id",
  u."id"
FROM "Tenant" t
JOIN LATERAL (
  SELECT u."id", u."email", u."firstName", u."lastName"
  FROM "User" u
  WHERE u."tenantId" = t."id" AND u."status" = 'active'
  ORDER BY u."createdAt" ASC
  LIMIT 1
) u ON true
WHERE EXISTS (
  SELECT 1
  FROM "UserRole" ur
  JOIN "Role" r ON r."id" = ur."roleId"
  WHERE ur."tenantId" = t."id"
    AND ur."userId" = u."id"
    AND r."key" = 'tenant_admin'
)
ON CONFLICT ("tenantId", "employeeNumber") DO NOTHING;

UPDATE "User" u
SET "employeeId" = e."id", "updatedAt" = now()
FROM "Employee" e
WHERE e."tenantId" = u."tenantId"
  AND e."employeeNumber" = 'EMP-000001'
  AND e."workEmail" = u."email"
  AND u."employeeId" IS NULL;

INSERT INTO "LeaveType" (
  "id", "tenantId", "code", "name", "annualAllowanceDays",
  "accrualPerMonthDays", "carryOverAllowed", "isActive", "createdAt", "updatedAt"
)
SELECT
  gen_random_uuid(),
  t."id",
  v."code",
  v."name",
  v."allowance",
  v."accrual",
  v."carry",
  true,
  now(),
  now()
FROM "Tenant" t
CROSS JOIN (
  VALUES
    ('ANNUAL', 'Annual leave', 20::numeric(6, 2), 1.67::numeric(6, 2), true),
    ('SICK', 'Sick leave', 10::numeric(6, 2), 0.83::numeric(6, 2), false)
) AS v("code", "name", "allowance", "accrual", "carry")
ON CONFLICT ("tenantId", "code") DO NOTHING;

INSERT INTO "LeaveBalance" (
  "id", "tenantId", "employeeId", "leaveTypeId", "year",
  "allowanceDays", "usedDays", "pendingDays", "createdAt", "updatedAt"
)
SELECT
  gen_random_uuid(),
  e."tenantId",
  e."id",
  lt."id",
  EXTRACT(YEAR FROM CURRENT_DATE)::int,
  lt."annualAllowanceDays",
  0::numeric,
  0::numeric,
  now(),
  now()
FROM "Employee" e
JOIN "LeaveType" lt ON lt."tenantId" = e."tenantId"
WHERE e."employeeNumber" = 'EMP-000001'
ON CONFLICT ("tenantId", "employeeId", "leaveTypeId", "year") DO NOTHING;
