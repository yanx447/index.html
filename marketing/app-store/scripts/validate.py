#!/usr/bin/env python3
"""Validation report for the App Store collection and the social set.

    python3 scripts/validate.py
Writes reports/validation-report.md and reports/validation-report.json. Exit code 1 if any check fails.

Checks per file: PNG format, exact pixel size for its slot, RGB with no alpha channel, 8 bits per channel,
an embedded sRGB profile, sharpness (variance of a Laplacian, to catch blurry scaling), no fully transparent or
blank image, and at most 10 screenshots per slot. Per set: the raw captures came from build 1.1.1 (2).
"""
import glob, hashlib, json, os, sys
from PIL import Image, ImageFilter, ImageStat, ImageCms

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
copy = json.load(open(os.path.join(ROOT, 'source/copy.json')))
SLOTS = {t: (v['W'], v['H']) for t, v in copy['targets'].items()}
APPLE = {  # accepted portrait sizes (App Store Connect screenshot specifications, checked 2026-11-29)
    'iphone-6.9': [(1260, 2736), (1290, 2796), (1320, 2868)],
    'iphone-6.5': [(1242, 2688), (1284, 2778)],
    'ipad-13': [(2064, 2752), (2048, 2732)],
}
SOCIAL = {'launch-poster': (3000, 4000), 'facebook-cover': (1640, 624), 'instagram-portrait': (1080, 1350),
          'instagram-story': (1080, 1920), 'website-hero': (2880, 1200)}


def contrast(a, b):
    def lum(h):
        c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
        c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]
        return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
    l1, l2 = sorted((lum(a), lum(b)), reverse=True)
    return (l1 + .05) / (l2 + .05)


def check(path, expect):
    r = {'file': os.path.relpath(path, ROOT), 'bytes': os.path.getsize(path), 'checks': {}}
    im = Image.open(path)
    r.update(format=im.format, mode=im.mode, width=im.width, height=im.height)
    c = r['checks']
    c['png'] = im.format == 'PNG'
    c['size'] = (im.width, im.height) == expect
    c['rgb_no_alpha'] = im.mode == 'RGB' and 'transparency' not in im.info
    c['8bit'] = im.mode == 'RGB'
    icc = im.info.get('icc_profile')
    desc = ImageCms.getProfileDescription(ImageCms.ImageCmsProfile(__import__('io').BytesIO(icc))).strip() if icc else ''
    r['icc'] = desc
    c['srgb_profile'] = 'srgb' in desc.lower()
    g = im.convert('L')
    small = g.resize((g.width // 2, g.height // 2))
    lap = ImageStat.Stat(small.filter(ImageFilter.FIND_EDGES)).var[0]
    r['sharpness'] = round(lap, 1)
    c['sharp'] = lap > 40
    c['not_blank'] = ImageStat.Stat(small).stddev[0] > 8
    r['sha256'] = hashlib.sha256(open(path, 'rb').read()).hexdigest()[:16]
    r['pass'] = all(c.values())
    return r


def main():
    report = {'appstore': [], 'social': [], 'sets': [], 'raw': [], 'contrast': {}}
    for lang_dir in ('en-US', 'ka'):
        for target, size in SLOTS.items():
            files = sorted(glob.glob(os.path.join(ROOT, 'exports', lang_dir, target, '*.png')))
            rows = [check(f, size) for f in files]
            report['appstore'] += rows
            report['sets'].append({'set': f'{lang_dir}/{target}', 'count': len(files), 'apple_size_ok': size in APPLE[target],
                                   'count_ok': 1 <= len(files) <= 10, 'pass': size in APPLE[target] and 1 <= len(files) <= 10 and all(x['pass'] for x in rows)})
    for f in sorted(glob.glob(os.path.join(ROOT, 'social-media', '*', '*', '*.png'))):
        name = os.path.splitext(os.path.basename(f))[0]
        if name in SOCIAL:
            report['social'].append(check(f, SOCIAL[name]))
    for f in sorted(glob.glob(os.path.join(ROOT, 'social-media', 'contact-sheet-*.png'))):
        im = Image.open(f)
        report['social'].append(check(f, im.size))
    for log in sorted(glob.glob(os.path.join(ROOT, 'raw-screenshots', '*', 'capture-log.json'))):
        L = json.load(open(log))
        folder = os.path.dirname(log)
        pngs = sorted(glob.glob(os.path.join(folder, '*.png')))
        report['raw'].append({'folder': os.path.relpath(folder, ROOT), 'build': L['build'], 'simulator': L['simulator'], 'lang': L['lang'],
                              'shots': len(pngs), 'sizes': sorted({'%d×%d' % Image.open(p).size for p in pngs}), 'pass': L['build'] == '1.1.1 (2)'})
    t = copy['theme']
    report['contrast'] = {'headline #FFFFFF on #080808': round(contrast(t['fg'], t['bg']), 2),
                          'subtitle #A9A29B on #080808': round(contrast(t['fg2'], t['bg']), 2),
                          'copper #DFB58C on #080808': round(contrast(t['cu-light'], t['bg']), 2)}
    ok = all(x['pass'] for x in report['appstore'] + report['social'] + report['sets'] + report['raw']) and min(report['contrast'].values()) >= 4.5
    report['pass'] = ok
    os.makedirs(os.path.join(ROOT, 'reports'), exist_ok=True)
    json.dump(report, open(os.path.join(ROOT, 'reports/validation-report.json'), 'w'), indent=2, ensure_ascii=False)

    yes = lambda b: 'pass' if b else '**FAIL**'
    md = ['# PANDURI — validation report', '',
          f'Generated by `scripts/validate.py`. Overall: **{"PASS" if ok else "FAIL"}**.', '',
          '## App Store sets', '', '| Set | Files | Size accepted by Apple | ≤ 10 | Result |', '|---|---|---|---|---|']
    for s in report['sets']:
        md.append(f"| {s['set']} | {s['count']} | {yes(s['apple_size_ok'])} | {yes(s['count_ok'])} | {yes(s['pass'])} |")
    md += ['', '## Raw simulator captures', '', '| Folder | Build | Simulator | Shots | Pixel size | Result |', '|---|---|---|---|---|---|']
    for s in report['raw']:
        md.append(f"| {s['folder']} | {s['build']} | {s['simulator']} | {s['shots']} | {', '.join(s['sizes'])} | {yes(s['pass'])} |")
    md += ['', '## Text contrast (WCAG, AA needs 4.5)', '']
    md += [f'- {k}: {v}:1' for k, v in report['contrast'].items()]
    md += ['', '## Every file', '', '| File | Pixels | Mode | Profile | KB | Sharpness | Result |', '|---|---|---|---|---|---|---|']
    for x in report['appstore'] + report['social']:
        md.append(f"| {x['file']} | {x['width']}×{x['height']} | {x['mode']} | {x['icc'] or '—'} | {x['bytes'] // 1024} | {x['sharpness']} | "
                  + ('pass' if x['pass'] else '**FAIL** ' + ', '.join(k for k, v in x['checks'].items() if not v)) + ' |')
    open(os.path.join(ROOT, 'reports/validation-report.md'), 'w').write('\n'.join(md) + '\n')
    print(('PASS' if ok else 'FAIL'), len(report['appstore']), 'App Store files,', len(report['social']), 'social files')
    for s in report['sets']:
        print(' ', s['set'], s['count'], 'pass' if s['pass'] else 'FAIL')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
