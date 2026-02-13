# Academic Data Migration

This script migrates academic data (courses, invited lectures, public lectures) to Sanity CMS.

## Setup

1. Get your Sanity project ID and create a token with write permissions:
   - Go to https://www.sanity.io/manage
   - Select your project
   - Go to API settings
   - Create a new token with "Editor" permissions

2. Update the script with your credentials:
   - Open `scripts/migrate-academic.ts`
   - Replace `'your-project-id'` with your actual project ID
   - Replace `'your-token'` with your token

## Run Migration

```bash
cd ccml
npm install @sanity/client
npx tsx scripts/migrate-academic.ts
```

This will upload:
- 11 courses
- 137 invited lectures
- 5 public lectures

All data will be available in your Sanity Studio.
