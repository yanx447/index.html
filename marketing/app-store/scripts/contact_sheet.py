#!/usr/bin/env python3
"""App Store contact sheets: every slide of a set on one page, in order, with its file name.

    python3 scripts/contact_sheet.py            # en-US and ka, iPhone 6.9" and iPad 13"
Output: social-media/contact-sheet-<lang>-<target>.png
"""
import json, os
from PIL import Image, ImageDraw, ImageFont, ImageCms

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = '/System/Library/Fonts/Supplemental/Arial.ttf'
SRGB = ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()
copy = json.load(open(os.path.join(ROOT, 'source/copy.json')))


def font(size):
    for f in (FONT, '/System/Library/Fonts/Helvetica.ttc', '/Library/Fonts/Arial.ttf'):
        if os.path.exists(f):
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def sheet(lang_dir, target, cols):
    files = [os.path.join(ROOT, 'exports', lang_dir, target, s['file'] + '.png') for s in copy['slides']]
    files = [f for f in files if os.path.exists(f)]
    if not files:
        return None
    first = Image.open(files[0])
    tw = 560 if target.startswith('iphone') else 720
    th = round(first.height * tw / first.width)
    gap, margin, label, head = 56, 120, 70, 260
    rows = (len(files) + cols - 1) // cols
    W = margin * 2 + cols * tw + (cols - 1) * gap
    H = head + margin + rows * (th + label) + (rows - 1) * gap
    im = Image.new('RGB', (W, H), (8, 8, 8))
    d = ImageDraw.Draw(im)
    d.text((margin, 90), 'PANDURI  ·  App Store screenshots', font=font(64), fill=(255, 255, 255))
    d.text((margin, 175), f'{lang_dir}  ·  {target}  ·  {first.width} × {first.height}  ·  version 1.1.1 (2)', font=font(36), fill=(223, 181, 140))
    for i, f in enumerate(files):
        r, c = divmod(i, cols)
        x = margin + c * (tw + gap)
        y = head + r * (th + label + gap)
        t = Image.open(f).convert('RGB').resize((tw, th), Image.LANCZOS)
        im.paste(t, (x, y))
        d.rectangle([x - 1, y - 1, x + tw, y + th], outline=(60, 46, 36))
        d.text((x, y + th + 18), os.path.basename(f), font=font(32), fill=(169, 162, 155))
    out = os.path.join(ROOT, 'social-media', f'contact-sheet-{lang_dir}-{target}.png')
    im.save(out, 'PNG', icc_profile=SRGB, optimize=True)
    return out


if __name__ == '__main__':
    for lang_dir in ('en-US', 'ka'):
        for target, cols in (('iphone-6.9', 5), ('ipad-13', 5)):
            o = sheet(lang_dir, target, cols)
            if o:
                print('wrote', os.path.relpath(o, ROOT))
