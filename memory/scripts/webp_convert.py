import sys, io, json
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, '/app/backend')
import server
from PIL import Image

ROOT = Path('/app/frontend/public/images')
DONE_FILE = Path('/app/memory/scripts/webp_done.json')
done = set(json.loads(DONE_FILE.read_text())) if DONE_FILE.exists() else set()
files = [p for p in ROOT.rglob('*') if p.suffix.lower() in ('.jpg', '.jpeg', '.png') and p.is_file()]
MANIFEST = Path('/app/backend/webp_manifest.json')
converted = set(json.loads(MANIFEST.read_text())) if MANIFEST.exists() else set()
stats = {'ok': 0, 'skip': 0, 'err': 0, 'before': 0, 'after': 0}


def convert(p):
    rel = str(p.relative_to(ROOT))
    if rel in done:
        return
    try:
        im = Image.open(p)
        has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
        im = im.convert('RGBA' if has_alpha else 'RGB')
        im.thumbnail((1920, 1920))
        buf = io.BytesIO()
        im.save(buf, 'WEBP', quality=85 if has_alpha else 78, method=5)
        data = buf.getvalue()
        orig = p.stat().st_size
        if len(data) >= orig * 0.9:
            stats['skip'] += 1
        else:
            server.put_object(f"{server.APP_NAME}/webp/{rel}.webp", data, 'image/webp')
            converted.add(rel)
            stats['ok'] += 1
            stats['before'] += orig
            stats['after'] += len(data)
        done.add(rel)
    except Exception as e:
        stats['err'] += 1
        print('ERR', rel, e, flush=True)


with ThreadPoolExecutor(8) as ex:
    for i, _ in enumerate(ex.map(convert, files)):
        if i % 50 == 0:
            print(i, len(files), stats, flush=True)
            DONE_FILE.write_text(json.dumps(sorted(done)))
            MANIFEST.write_text(json.dumps(sorted(converted)))
DONE_FILE.write_text(json.dumps(sorted(done)))
MANIFEST.write_text(json.dumps(sorted(converted)))
print('FINISHED', stats, flush=True)
