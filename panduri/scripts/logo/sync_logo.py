#!/usr/bin/env python3
"""PANDURI's official logo — the single source of truth (panduri/assets/brand/) and its guard.

The owner's final logo (made on 2026-11-28) is panduri/assets/brand/panduri-logo-master.png. The platform renditions
approved with it live in panduri/assets/brand/renditions/ and are copied from there to every place a build reads them
(Capacitor's assets/ for iOS + Android icons and splash, the PWA icons, the desktop installers' artwork, Google Play).
logo-lock.json holds the SHA-256 of every one of them.

    python3 scripts/logo/sync_logo.py --write   restore every target from the renditions (run by every build)
    python3 scripts/logo/sync_logo.py --check   fail (exit 1) if the master, a rendition or a target differs

The logo is a protected design asset: never redraw, simplify, recolour or replace it without the owner's explicit
permission (CLAUDE.md). Changing the lock itself needs PANDURI_LOGO_APPROVED=1 and the owner's word:
    PANDURI_LOGO_APPROVED=1 python3 scripts/logo/sync_logo.py --relock
"""
import hashlib, json, os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))   # panduri/
BRAND = os.path.join(ROOT, 'assets', 'brand')
LOCK = os.path.join(BRAND, 'logo-lock.json')


def sha(path):
    with open(path, 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()


def targets_of(name):
    """renditions/<dir>_<dir>_<file> → panduri/<dir>/<dir>/<file> (no file name has an underscore);
    the PWA icons also live in the deployed app/icons"""
    rel = name.replace('_', '/')
    return [rel] + (['app/icons/' + rel.rsplit('/', 1)[1]] if rel.startswith('source/pwa/icons/') else [])


def load():
    with open(LOCK) as f:
        return json.load(f)


def relock():
    if os.environ.get('PANDURI_LOGO_APPROVED') != '1':
        sys.exit('The logo lock changes only with the owner\'s explicit permission (PANDURI_LOGO_APPROVED=1).')
    lock = {'note': 'PANDURI official logo — protected. Do not change without the owner\'s explicit permission. See CLAUDE.md.',
            'master': {'file': 'assets/brand/panduri-logo-master.png', 'sha256': sha(os.path.join(BRAND, 'panduri-logo-master.png')),
                       'origin': 'ChatGPT, 2026-11-28 (generated_images/exec-22235878-41e7-4239-b312-b0af7512bdbc.png), 1254x1254'},
            'renditions': []}
    for name in sorted(os.listdir(os.path.join(BRAND, 'renditions'))):
        lock['renditions'].append({'file': 'assets/brand/renditions/' + name, 'sha256': sha(os.path.join(BRAND, 'renditions', name)),
                                   'targets': targets_of(name)})
    with open(LOCK, 'w') as f:
        json.dump(lock, f, indent=2, ensure_ascii=False)
        f.write('\n')
    print('logo lock written:', len(lock['renditions']), 'renditions')


def run(write):
    lock, bad = load(), []
    master = os.path.join(ROOT, lock['master']['file'])
    if not os.path.exists(master) or sha(master) != lock['master']['sha256']:
        bad.append('MASTER changed or missing: ' + lock['master']['file'])
    for r in lock['renditions']:
        src = os.path.join(ROOT, r['file'])
        if not os.path.exists(src) or sha(src) != r['sha256']:
            bad.append('rendition changed or missing: ' + r['file'])
            continue
        for t in r['targets']:
            dst = os.path.join(ROOT, t)
            if t.startswith('app/') and not os.path.isdir(os.path.dirname(dst)):
                continue   # a checkout without the deployed app
            if os.path.exists(dst) and sha(dst) == r['sha256']:
                continue
            if write:
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                shutil.copyfile(src, dst)
                print('logo: restored', t)
            else:
                bad.append('target differs from the official logo: ' + t)
    if bad:
        print('\n'.join(bad), file=sys.stderr)
        print('The PANDURI logo is protected (CLAUDE.md). Restore it with: python3 scripts/logo/sync_logo.py --write', file=sys.stderr)
        sys.exit(1)
    if not write:
        print('logo: master + %d renditions + all targets match the lock' % len(lock['renditions']))


if __name__ == '__main__':
    arg = (sys.argv[1:] or ['--check'])[0]
    if arg == '--relock':
        relock()
    elif arg in ('--write', '--check'):
        run(arg == '--write')
    else:
        sys.exit(__doc__)
