# Content Migration

This script migrates hardcoded data from sunoj-labs to Sanity CMS.

## Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Sanity credentials in `.env`:
   - `SANITY_STUDIO_PROJECT_ID`: Your Sanity project ID
   - `SANITY_STUDIO_DATASET`: Dataset name (usually 'production')
   - `SANITY_TOKEN`: Write token from sanity.io/manage

3. Install dependencies:
   ```bash
   npm install
   ```

## Run Migration

```bash
npm run migrate:content
```

## What Gets Migrated

- **Hero Slides**: 3 slides for homepage carousel
- **Research Areas**: 3 research focus areas
- **News Items**: 15 news updates (2012-2024)
- **Publications**: 9 key publications

## After Migration

Remove fallback data from:
- `/sunoj-labs/src/pages/Research.tsx`
- `/sunoj-labs/src/pages/News.tsx`
- `/sunoj-labs/src/pages/Publications.tsx`
