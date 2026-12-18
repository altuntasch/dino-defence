"""PNG -> WebP dönüştürücü (derleme için). Girdi: stdin'den JSON [[kaynak, hedef, "lossless"|kalite], ...].
Hedef zaten varsa atlanır (hedef adı içerik özetini taşıdığı için önbellek görevi görür)."""
import json, os, sys
from PIL import Image

jobs = json.load(sys.stdin)
n = 0
for src, dst, mode in jobs:
    if os.path.exists(dst):
        continue
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im = Image.open(src).convert("RGBA")
    if mode == "lossless":
        im.save(dst, "WEBP", lossless=True, method=6)
    else:
        im.save(dst, "WEBP", quality=int(mode), alpha_quality=100, method=6)
    n += 1
print(n)
