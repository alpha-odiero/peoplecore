#!/bin/sh
set -e

export DIRECT_URL="${DIRECT_URL:-$DATABASE_URL}"

if [ "$RUN_MIGRATIONS" != "false" ]; then
  ./node_modules/.bin/prisma migrate deploy --schema apps/api/prisma/schema.prisma
fi

exec "$@"
