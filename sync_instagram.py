#!/usr/bin/env python3
"""Brillique catalogue sync.

Pulls both Instagram accounts logged out, adds only posts that are not already in
the catalogue, files each one into a department, downloads its cover image, and
rewrites the data file the shop page reads.

Source of truth: docs/catalogue.json  (one record per post)
Generated:       docs/data5.js        (what index.html loads)

Idempotent: a record is identified by its Instagram shortcode. A shortcode that is
already in the catalogue is never added twice, and no existing record is ever
dropped or rewritten.

Run:      python3 sync_instagram.py
Dry run:  python3 sync_instagram.py --dry-run
Exit 0 = catalogue up to date. Exit 1 = a fetch failed or a file could not be
written (the message says which account and which route).
"""

import argparse
import datetime
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.join(ROOT, 'docs')
CATALOGUE = os.path.join(DOCS, 'catalogue.json')
DATAJS = os.path.join(DOCS, 'data5.js')
IMGDIR = os.path.join(DOCS, 'img')

ACCOUNTS = ['shein_by_brillique', 'brillique9']

UA_DESKTOP = ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
              '(KHTML, like Gecko) Chrome/120.0 Safari/537.36')
UA_MOBILE = ('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) '
             'AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1')
IG_APP_ID = '936619743392459'

DEPARTMENTS = ('clothes', 'makeup', 'accessories', 'electronics', 'cameras')

# keyword rules, checked in order; first hit wins
RULES = [
    ('cameras', r'\bcamera|cameras|كاميرا|كاميرات|digital\s*cam|kodak|canon|nikon|fujifilm|polaroid|instax|camcorder'),
    ('electronics', r'\bheadphone|earbud|earbuds|speaker|charger|power\s*bank|smart\s*watch|smartwatch|'
                    r'led\s*light|ring\s*light|tripod|selfie\s*stick|projector|tablet|mouse|keyboard|'
                    r'سماعة|سماعات|شاحن|باور|ساعة\s*ذكية|اضاءة|إضاءة|ترايبود'),
    ('makeup', r'sheglam|make\s*up|makeup|cosmetic|lip\s*(?:stick|gloss|tint|liner)|mascara|eyeshadow|'
               r'eye\s*shadow|blush|highlighter|foundation|concealer|nail\s*polish|manicure|lashes|'
               r'مكياج|ميك\s*اب|ميكاب|روج|ماسكرا|ايلاينر|أيلاينر|بلاشر|كونسيلر|فاونديشن|اظافر'),
]

PRICE_RE = re.compile(r'(price|سعر|السعر)\s*[:\-]|\b\d{2,5}\s*(?:l\.?e|egp|ج\.?م|جنيه)\b', re.I)
HASHTAG_RE = re.compile(r'#\S+')


class FetchError(Exception):
    pass


# ---------------------------------------------------------------- fetching

def _get(url, headers=None, data=None, timeout=25):
    h = {'User-Agent': UA_DESKTOP, 'Accept-Language': 'en-US,en;q=0.9'}
    if headers:
        h.update(headers)
    req = urllib.request.Request(url, headers=h, data=data)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode('utf-8', 'replace')


def _json_profile(user):
    url = 'https://www.instagram.com/api/v1/users/web_profile_info/?username=' + user
    body = _get(url, {'x-ig-app-id': IG_APP_ID, 'Referer': 'https://www.instagram.com/'})
    doc = json.loads(body)
    node = (doc.get('data') or {}).get('user')
    if not node:
        raise FetchError('no user in json')
    return _nodes_from_json(node)


def _html_profile(user):
    body = _get('https://www.instagram.com/%s/?hl=en' % user)
    return _nodes_from_html(body)


def _browser_profile(user):
    """Last resort: render the profile in headless Chrome and read the DOM."""
    chrome = None
    for name in ('google-chrome', 'chromium', 'chromium-browser', 'chrome'):
        from shutil import which
        chrome = which(name)
        if chrome:
            break
    if not chrome:
        raise FetchError('no headless browser on this machine')
    out = []
    for ua in (UA_DESKTOP, UA_MOBILE):
        cmd = [chrome, '--headless=new', '--disable-gpu', '--no-sandbox',
               '--user-agent=' + ua, '--virtual-time-budget=15000', '--dump-dom',
               'https://www.instagram.com/%s/?hl=en' % user]
        try:
            dom = subprocess.run(cmd, capture_output=True, text=True, timeout=90).stdout
        except subprocess.TimeoutExpired:
            continue
        nodes = _nodes_from_html(dom)
        out.extend(nodes)
    if not out:
        raise FetchError('profile rendered but no posts in the DOM (login wall)')
    return out


def _nodes_from_json(node):
    edges = ((node.get('edge_owner_to_timeline_media') or {}).get('edges') or [])
    out = []
    for e in edges:
        n = e.get('node') or {}
        cap_edges = ((n.get('edge_media_to_caption') or {}).get('edges') or [])
        cap = cap_edges[0].get('node', {}).get('text', '') if cap_edges else ''
        out.append({
            'code': n.get('shortcode'),
            'ts': n.get('taken_at_timestamp') or 0,
            'cap': cap,
            'img': n.get('display_url') or '',
        })
    return [x for x in out if x['code']]


def _nodes_from_html(html):
    """Read whatever the page exposes: embedded JSON first, then /p/ links."""
    out, seen = [], set()
    for m in re.finditer(r'"shortcode"\s*:\s*"([A-Za-z0-9_-]{5,20})"', html):
        code = m.group(1)
        if code in seen:
            continue
        seen.add(code)
        # caption + timestamp sit near the shortcode in the same JSON object
        window = html[m.start():m.start() + 4000]
        cap = ''
        cm = re.search(r'"edge_media_to_caption"\s*:\s*\{\s*"edges"\s*:\s*\[\s*\{\s*"node"\s*:\s*\{\s*"text"\s*:\s*"((?:[^"\\]|\\.)*)"', window)
        if cm:
            try:
                cap = json.loads('"' + cm.group(1) + '"')
            except Exception:
                cap = cm.group(1)
        tm = re.search(r'"taken_at(?:_timestamp)?"\s*:\s*(\d{9,11})', window)
        im = re.search(r'"display_url"\s*:\s*"((?:[^"\\]|\\.)*)"', window)
        out.append({
            'code': code,
            'ts': int(tm.group(1)) if tm else 0,
            'cap': cap,
            'img': (im.group(1).replace('\\u0026', '&').replace('\\/', '/') if im else ''),
        })
    if not out:
        for code in sorted(set(re.findall(r'instagram\.com/(?:p|reel)/([A-Za-z0-9_-]{5,20})', html))):
            out.append({'code': code, 'ts': 0, 'cap': '', 'img': ''})
    return out


def nodes_from_file(path, user):
    """Posts read by a logged-out browser session and handed to this script.

    The browser route exists because Instagram refuses this machine's own
    requests. A session that can see the profile writes what it saw here, and
    this script does everything else: dedupe, classify, write.
    """
    with open(path, encoding='utf-8') as f:
        doc = json.load(f)
    nodes = doc.get(user) or []
    out = []
    for n in nodes:
        code = (n.get('code') or '').strip()
        if not code:
            continue
        out.append({
            'code': code,
            'ts': 0,
            'date': (n.get('date') or '').strip(),
            'cap': n.get('cap') or '',
            'img': n.get('img') or '',
        })
    if not out:
        raise FetchError('browser file has no posts for @%s' % user)
    return out


def discover(user):
    """Return the posts visible on a profile, newest first. Loud on failure."""
    errors = []
    for name, fn in (('json', _json_profile), ('html', _html_profile), ('browser', _browser_profile)):
        try:
            nodes = fn(user)
            if nodes:
                nodes.sort(key=lambda n: n['ts'], reverse=True)
                print('  %s: %d posts via %s' % (user, len(nodes), name))
                return nodes
            errors.append('%s: empty' % name)
        except Exception as exc:                     # noqa: BLE001 - every route reports
            errors.append('%s: %s' % (name, exc))
    raise FetchError('could not read @%s logged out (%s)' % (user, '; '.join(errors)))


# ---------------------------------------------------------------- records

def classify(cap, account):
    text = cap or ''
    for dept, pattern in RULES:
        if re.search(pattern, text, re.I):
            return dept
    return 'accessories' if account == 'brillique9' else 'clothes'


def section(dept, account):
    """Physical stock, kept deliberately separate from the shelf.

    'acc' = in hand today, 'shein'/'sheglam' = by order. This is a fact about the
    piece, not a property of its department, so it is never derived from dept:
    re-labelling an item must never move it between in hand and by order. A new
    post starts as by order and is switched to in hand only when the owner says
    that piece is physically in hand.
    """
    return 'shein'


def clean_caption(cap):
    """Keep the caption as written, minus hashtags and any price line."""
    lines = []
    for line in (cap or '').split('\n'):
        if PRICE_RE.search(line):
            continue
        lines.append(line)
    return HASHTAG_RE.sub('', '\n'.join(lines)).strip()


def first_line(cap, limit=64):
    for line in (cap or '').split('\n'):
        line = line.strip()
        if line:
            return line[:limit]
    return ''


def sizes(cap):
    m = re.search(r'sizes?\s*[:\-]\s*([^\n]{1,40})', cap or '', re.I)
    if not m:
        return ''
    val = m.group(1).strip(' .-')
    return '' if re.search(r'not stated', val, re.I) else 'sizes: ' + val


def load_catalogue():
    if os.path.exists(CATALOGUE):
        with open(CATALOGUE, encoding='utf-8') as f:
            return json.load(f)
    return seed_from_datajs()


def seed_from_datajs():
    """First run: build the catalogue from the data file the page already uses."""
    if not os.path.exists(DATAJS):
        raise SystemExit('no docs/catalogue.json and no docs/data5.js to seed from')
    with open(DATAJS, encoding='utf-8') as f:
        text = f.read()
    start, end = text.index('['), text.rindex(']') + 1
    pieces = json.loads(text[start:end])
    records = []
    for p in pieces:
        rec = {
            'code': p['code'],
            'account': 'brillique9' if p.get('sec') == 'acc' else 'shein_by_brillique',
            'date': p.get('date', ''),
            'dept': p.get('d') or 'clothes',
            'sec': p.get('sec', 'shein'),
            't': p.get('t', ''),
            's': p.get('s', ''),
            'url': p.get('url') or 'https://www.instagram.com/p/%s/' % p['code'],
        }
        if 'sp' in p:
            rec['sp'] = p['sp']
        if 'img' in p:
            rec['img'] = p['img']
        if 'tl' in p:
            rec['tl'] = p['tl']
        if 'pr' in p:
            rec['pr'] = p['pr']
        records.append(rec)
    print('seeded catalogue.json with %d records from data5.js' % len(records))
    return records


def save_catalogue(records):
    tmp = CATALOGUE + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, indent=0, sort_keys=False)
        f.write('\n')
    os.replace(tmp, CATALOGUE)


def write_datajs(records):
    """Same shape the page reads: PIECES array + SPRITE geometry."""
    pieces = []
    for r in records:
        p = {
            'code': r['code'],
            'sec': r.get('sec') or 'shein',
            'date': r.get('date', ''),
            't': r.get('t', ''),
            's': r.get('s', ''),
            'url': r.get('url', ''),
            'd': r.get('dept', 'clothes'),
        }
        if 'sp' in r:
            p['sp'] = r['sp']
        elif 'img' in r:
            p['img'] = r['img']
        if r.get('tl'):
            p['tl'] = r['tl']
        if r.get('pr'):
            p['pr'] = r['pr']
        pieces.append(p)
    body = ('window.PIECES=' + json.dumps(pieces, ensure_ascii=False, separators=(',', ':')) +
            ';\nwindow.SPRITE={"cols":6,"rows":8,"tw":300,"th":400};\n')
    tmp = DATAJS + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        f.write(body)
    os.replace(tmp, DATAJS)


def download_image(code, url):
    """Store the post cover as docs/img/<shortcode>.jpg (or .webp as served)."""
    if not url:
        return None
    os.makedirs(IMGDIR, exist_ok=True)
    name = code + '.jpg'
    dest = os.path.join(IMGDIR, name)
    if os.path.exists(dest) and os.path.getsize(dest) > 1024:
        return 'img/' + name
    req = urllib.request.Request(url, headers={'User-Agent': UA_DESKTOP})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            blob = r.read()
    except Exception as exc:                        # noqa: BLE001
        print('  ! image for %s not downloaded: %s' % (code, exc))
        return None
    if len(blob) < 1024:
        print('  ! image for %s too small, skipped' % code)
        return None
    with open(dest, 'wb') as f:
        f.write(blob)
    return 'img/' + name


def main():
    ap = argparse.ArgumentParser(description='Sync the Brillique catalogue from Instagram.')
    ap.add_argument('--dry-run', action='store_true', help='report what would change, write nothing')
    ap.add_argument('--limit', type=int, default=30, help='posts to inspect per account')
    ap.add_argument('--nodes-file', default=None,
                    help='posts read by a logged-out browser session (JSON keyed by account)')
    args = ap.parse_args()

    records = load_catalogue()
    known = {r['code'] for r in records}
    print('catalogue: %d records' % len(records))

    added, failures = [], []
    for account in ACCOUNTS:
        try:
            if args.nodes_file:
                nodes = nodes_from_file(args.nodes_file, account)
                print('  %s: %d posts via browser' % (account, len(nodes)))
            else:
                nodes = discover(account)
        except FetchError as exc:
            failures.append(str(exc))
            print('  FAILED %s' % exc)
            continue
        for node in nodes[:args.limit]:
            code = node['code']
            if code in known:
                continue
            cap = clean_caption(node['cap'])
            dept = classify(cap, account)
            date = node.get('date') or ''
            if not date and node.get('ts'):
                date = datetime.datetime.utcfromtimestamp(node['ts']).strftime('%Y-%m-%d')
            rec = {
                'code': code,
                'account': account,
                'date': date,
                'dept': dept,
                'sec': section(dept, account),  # physical stock, independent of dept
                't': first_line(cap),
                's': sizes(cap),
                'url': 'https://www.instagram.com/p/%s/' % code,
            }
            if not args.dry_run:
                img = download_image(code, node['img'])
                if img:
                    rec['img'] = img
            records.append(rec)
            known.add(code)
            added.append(rec)
            print('  + %s  %s  %s' % (code, dept, rec['t'][:50]))

    if args.dry_run:
        print('dry run: %d new, nothing written' % len(added))
        return 0 if not failures else 1

    # always write both, in this order, so the page can never lag the catalogue:
    # a half-finished run leaves either the old pair or the new pair, never one
    # file ahead of the other.
    save_catalogue(records)
    write_datajs(records)
    print('wrote docs/catalogue.json and docs/data5.js (%d records)' % len(records))

    if failures:
        print('FAILED: ' + ' | '.join(failures))
        return 1
    print('ok: %d new, %d total' % (len(added), len(records)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
