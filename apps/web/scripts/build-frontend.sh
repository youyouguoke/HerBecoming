#!/bin/bash
set -e

cd /root/projects/HerBecoming/apps/web

# Save server config
cp next.config.mjs next.config.server.mjs

# Use static export config
cp next.config.static.mjs next.config.mjs

# Static export cannot build API routes, but api.herbecoming.app handles them.
# Temporarily move app/api out of the app directory.
mkdir -p /tmp/herbecoming-api-backup
rm -rf /tmp/herbecoming-api-backup/app-api
mv app/api /tmp/herbecoming-api-backup/app-api

# Build static export
NEXT_PUBLIC_API_URL=https://api.herbecoming.app npx next build

# Restore server config and API routes
cp next.config.server.mjs next.config.mjs
rm next.config.server.mjs
mv /tmp/herbecoming-api-backup/app-api app/api
