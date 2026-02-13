import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "m2fbgni0",
  dataset: "production",
  useCdn: false,
  token: 'skTyDphqptbLPs6rVlVd0y5DrcI9EeJDF07iwieIrgetUZ2CAok5nfk6CD5kAGcrE8R1evdDAJxGmpCnBuHwlFgEImYBiQldp7hdavOQ0XHnD2afDQVdZtLVZZOAvbwbDtTZ02yo67mpf4TJCxEyioSILUxIjMpoxM8ljltTS8xaZd4YLCuu',
  apiVersion: "2026-02-12",
});

async function deleteLectures() {
  console.log("🚀 Deleting all lectures...");

  await client.delete({
    query: '*[_type == "lecture"]',
  });

  console.log("✅ All lectures deleted successfully!");
}

deleteLectures().catch(console.error);
