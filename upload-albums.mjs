import { createClient } from "@sanity/client";
import { readFileSync, readdirSync } from "fs";
import { join } from "path";

const token = process.env.SANITY_TOKEN;
if (!token) throw new Error("Set SANITY_TOKEN in env before running");

const client = createClient({
  projectId: "m2fbgni0",
  dataset: "production",
  apiVersion: "2025-02-06",
  token,
  useCdn: false,
});

const ROOT = "/private/tmp/claude-501/-Volumes-Asta-rbs-website/022d5a8a-1c7a-4dbf-b90e-32358a91a4fb/scratchpad/gallery-download/lab_website";
const IMG_EXT = /\.(jpg|jpeg|png)$/i;

async function uploadDir(dir) {
  const files = readdirSync(dir).filter((f) => IMG_EXT.test(f)).sort();
  const refs = [];
  for (const f of files) {
    const buf = readFileSync(join(dir, f));
    const asset = await client.assets.upload("image", buf, { filename: f });
    refs.push({ _type: "image", _key: asset._id, asset: { _type: "reference", _ref: asset._id } });
    console.log(`uploaded ${f}`);
  }
  return refs;
}

async function main() {
  const mainPhotos = await uploadDir(ROOT);
  const sirPhotos = await uploadDir(join(ROOT, "sir's pic"));

  const albumMain = await client.create({
    _type: "album",
    title: "Lab Group Photos",
    description: "Group gatherings and lab moments",
    photos: mainPhotos,
    order: 2,
  });
  console.log("created album:", albumMain._id, mainPhotos.length, "photos");

  const albumSir = await client.create({
    _type: "album",
    title: "Faculty Photos",
    description: "",
    photos: sirPhotos,
    order: 3,
  });
  console.log("created album:", albumSir._id, sirPhotos.length, "photos");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
