"""Usage: python3 add_photo.py <source_url_or_file> <rel_path e.g. sanfrancisco/gallery/x.jpg> [max_px]
Saves optimized JPG locally, uploads JPG + WebP to Object Storage, adds to webp manifest."""
import sys, io, json, urllib.request
sys.path.insert(0, '/app/backend')
import server
from PIL import Image, ImageOps

src, rel = sys.argv[1], sys.argv[2]
max_px = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
raw = urllib.request.urlopen(src).read() if src.startswith('http') else open(src, 'rb').read()
im = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert('RGB')
im.thumbnail((max_px, max_px))
jpg = io.BytesIO(); im.save(jpg, 'JPEG', quality=74, optimize=True, progressive=True)
webp = io.BytesIO(); im.save(webp, 'WEBP', quality=68, method=6)
open(f'/app/frontend/public/images/{rel}', 'wb').write(jpg.getvalue())
server.put_object(f"{server.APP_NAME}/images/{rel}", jpg.getvalue(), 'image/jpeg')
server.put_object(f"{server.APP_NAME}/webp/{rel}.webp", webp.getvalue(), 'image/webp')
m = '/app/backend/webp_manifest.json'
s = set(json.load(open(m))); s.add(rel); json.dump(sorted(s), open(m, 'w'))
print(im.size, 'jpg', len(jpg.getvalue()), 'webp', len(webp.getvalue()))
