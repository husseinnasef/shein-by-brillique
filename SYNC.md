# Brillique catalogue sync

Every new post on `@shein_by_brillique` and `@brillique9` goes onto the site by itself.

## The command

```
python3 sync_instagram.py
```

Run it from the repository root. Nothing else is needed: no account, no cookies, no
API key. It reads the profiles logged out.

Useful variants:

```
python3 sync_instagram.py --dry-run     # show what would be added, write nothing
python3 sync_instagram.py --limit 12    # only look at the newest 12 posts per account
```

Exit code `0` means the catalogue is up to date. Exit code `1` means a fetch failed or a
file could not be written; the message names the account and the route that failed, so a
daily job can alert on it instead of silently skipping a day.

## What it does

1. Reads `docs/catalogue.json`, the one record per post that the shop is built from.
2. Opens both profiles logged out and lists the posts it can see.
3. Keeps only shortcodes that are not already in the catalogue. Nothing is ever added
   twice, and no existing record is rewritten or dropped.
4. Files each new post into a department: `clothes`, `makeup`, `accessories`,
   `electronics` or `cameras`. Caption keywords decide first (camera words, then gadget
   words, then makeup words); a post with none of them goes to `accessories` if it came
   from `@brillique9` and to `clothes` if it came from `@shein_by_brillique`.
5. Downloads the post's cover image to `docs/img/<shortcode>.jpg`.
6. Rewrites `docs/data5.js`, the file the page loads, from the catalogue.

Price lines and hashtags are stripped from the stored text; the shop never shows a price.

## When Instagram refuses the machine

A plain fetch from a server address is often refused: the profile API answers 429, the
HTML route returns nothing, and headless Chrome gets a login wall. The same profile opens
fine in a normal browser, logged out, so let that browser do the reading and this script
do the rest.

1. Open `instagram.com/<account>/` in a normal browser, logged out, and scroll the grid.
2. Collect one record per post you can see: `code`, `date` (the date in the image alt
   text, `YYYY-MM-DD`), and `cap` and `img` when you have them. Save it as `nodes.json`:
   `{"shein_by_brillique": [...], "brillique9": [...]}`.
3. Run `python3 sync_instagram.py --nodes-file nodes.json`.

Everything after that is identical: the same dedupe, the same department rules, the same
two files written in order, the same exit codes. A logged-out grid shows only the newest
posts, which is what a sync needs. A new post arrives with whatever caption you supplied;
with none, its department falls back to the account rule and the piece sits on the shelf
without a title, like the other caption-less posts.

## After a sync

Commit what changed:

```
git add docs/catalogue.json docs/data5.js docs/img && git commit -m "catalogue sync" && git push
```

GitHub Pages then serves it. Pages caches HTML and JS for about ten minutes, so a change
can take a few minutes to appear.

## Notes

- Logged out is the only mode. The script never signs in to any account.
- Instagram sometimes refuses logged-out reads for a whole day, from a given address, or
  with a login wall. That is a loud failure (`exit 1`), never a silent skip.
- Posts that were already on the site keep their place in the sprite sheets under
  `docs/c*.webp`. Only new posts use `docs/img/`, one small file each, so a sync never
  has to repack a sprite sheet.
- The department of a new post is a guess from its caption. If one lands on the wrong
  shelf, change `dept` in `docs/catalogue.json` and run the script again: it rewrites
  `docs/data5.js` from the catalogue without touching the post itself.
