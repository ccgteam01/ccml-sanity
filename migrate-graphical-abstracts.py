#!/usr/bin/env python3
"""
Download each publication's external graphicalAbstractUrl, upload it to Sanity as
a real image asset, set the publication's `image` field to it, and unset the old
graphicalAbstractUrl string.

Run:  SANITY_TOKEN=sk... python3 migrate-graphical-abstracts.py
(token needs Editor / write access)
"""
import json, os, time, urllib.parse, urllib.request

TOKEN = os.environ.get("SANITY_TOKEN")
if not TOKEN:
    raise SystemExit("Set SANITY_TOKEN=sk... (Editor token) and re-run.")
PID = "m2fbgni0"
API = f"https://{PID}.api.sanity.io/v2025-02-06"
UA = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/125.0 Safari/537.36",
    "Accept": "image/avif,image/webp,image/*,*/*",
}

def q(query):
    u = API + "/data/query/production?query=" + urllib.parse.quote(query)
    r = urllib.request.Request(u, headers={"Authorization": "Bearer " + TOKEN})
    return json.load(urllib.request.urlopen(r))["result"]

docs = q('*[_type=="publication" && defined(graphicalAbstractUrl) '
         '&& !(graphicalAbstractUrl match "*cdn.sanity.io*")]{_id,graphicalAbstractUrl}')
print(f"to process: {len(docs)}")
ok, fail = 0, []

for i, d in enumerate(docs, 1):
    url = d["graphicalAbstractUrl"]
    try:
        parts = urllib.parse.urlparse(url)
        hdrs = {**UA, "Referer": f"{parts.scheme}://{parts.netloc}/"}
        resp = urllib.request.urlopen(urllib.request.Request(url, headers=hdrs), timeout=30)
        data = resp.read()
        ct = (resp.headers.get("Content-Type", "").split(";")[0].strip() or "image/jpeg")
        if not ct.startswith("image/") or len(data) < 200:
            raise ValueError(f"not an image ({ct}, {len(data)} bytes)")

        # upload as image asset
        up = urllib.request.Request(
            API + f"/assets/images/production?filename=ga-{i}",
            data=data, method="POST",
            headers={"Authorization": "Bearer " + TOKEN, "Content-Type": ct},
        )
        adoc = json.load(urllib.request.urlopen(up, timeout=60))
        asset_id = adoc.get("document", adoc).get("_id")
        if not asset_id:
            raise ValueError(f"no asset id back: {str(adoc)[:120]}")

        # set image field, remove old string field
        mut = {"mutations": [{"patch": {
            "id": d["_id"],
            "set": {"image": {"_type": "image", "asset": {"_type": "reference", "_ref": asset_id}}},
            "unset": ["graphicalAbstractUrl"],
        }}]}
        pr = urllib.request.Request(
            API + "/data/mutate/production", data=json.dumps(mut).encode(), method="POST",
            headers={"Authorization": "Bearer " + TOKEN, "Content-Type": "application/json"},
        )
        urllib.request.urlopen(pr, timeout=30).read()
        ok += 1
        print(f"  ok  {i:2d}/{len(docs)}  {ct}")
    except Exception as e:
        fail.append((d["_id"], url, str(e)[:90]))
        print(f"  FAIL {i:2d}/{len(docs)}  {str(e)[:90]}")
    time.sleep(0.3)

print(f"\nDONE: {ok} ok, {len(fail)} failed")
for _id, url, err in fail:
    print("  FAIL", _id, "|", url[:70], "|", err)
