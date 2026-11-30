#!/usr/bin/env python3
"""Flatten rendered PNGs for the stores: RGB (no alpha), an embedded sRGB profile, lossless PNG.

    python3 scripts/finalize.py file.png [file.png ...]
"""
import io, sys
from PIL import Image, ImageCms

SRGB = ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()

for path in sys.argv[1:]:
    im = Image.open(path)
    im.load()
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        flat = Image.new('RGB', im.size, (8, 8, 8))
        flat.paste(im, mask=im.split()[-1])
        im = flat
    elif im.mode != 'RGB':
        im = im.convert('RGB')
    im.save(path, 'PNG', icc_profile=SRGB, optimize=True)
