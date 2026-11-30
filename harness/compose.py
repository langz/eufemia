import sys
from PIL import Image, ImageDraw, ImageFont
pr, kind, scale = sys.argv[1], sys.argv[2], int(sys.argv[3])  # kind: zoom|full
eng = [('chromium', 'Chromium 157'), ('firefox', 'Firefox 158'), ('webkit', 'Safari (WebKit 27.2)')]
try: font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 22); bold = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 22)
except Exception: font = bold = ImageFont.load_default()
cells = {(e, s): Image.open(f'shots/{pr}-{e}-{s}-{kind}.png').convert('RGB') for e, _ in eng for s in ('before', 'after')}
cells = {k: v.resize((v.width * scale, v.height * scale), Image.NEAREST) for k, v in cells.items()}
cw = max(v.width for v in cells.values()); ch = max(v.height for v in cells.values())
lw, th, gap = 230, 40, 16
W = lw + 2 * cw + 3 * gap; H = th + 3 * (ch + gap) + gap
img = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(img)
d.text((lw + gap, 8), 'Before (main)', fill='black', font=bold); d.text((lw + 2 * gap + cw, 8), 'After (this PR)', fill='black', font=bold)
for i, (e, label) in enumerate(eng):
    y = th + i * (ch + gap)
    d.text((10, y + ch // 2 - 12), label, fill='black', font=bold if e == 'firefox' else font)
    for j, s in enumerate(('before', 'after')):
        x = lw + gap + j * (cw + gap); c = cells[(e, s)]
        img.paste(c, (x, y)); d.rectangle([x - 1, y - 1, x + c.width, y + c.height], outline=(200, 200, 200))
img.save(f'shots/{pr}-compare-{kind}.png'); print(pr, kind, img.size)
