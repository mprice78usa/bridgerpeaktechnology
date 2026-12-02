# Editing content

Page text (including FAQs), page photos, industries and the SiteConnect packages can be edited in a browser with
[Pages CMS](https://pagescms.org). Every save is a commit to the repository, and Cloudflare
rebuilds the site when the change reaches `main`.

## One-time setup

1. Open https://app.pagescms.org and sign in with GitHub.
2. Install the Pages CMS GitHub app on `bridgerpeaktechnology` only when asked.
3. Open the repository. Pick the branch to edit (see below).

## What you can edit

| Section | What it controls |
|---|---|
| **Page text** | One entry per page (including Business satellite internet, Wi-Fi site surveys and Managed firewalls), plus **Shared across pages** (the closing "Ready to get connected?" band). Each page has its search title and description, the top-of-page heading and intro, and its sections by name. FAQs are under **Jobsite connectivity → Common questions**. |
| **Page photos** | Each place a photo appears (for example "About: top of page"). Choose a new photo and update its description. Slots can't be added or removed here. |
| **Industries** | The sections on `/industries`: name, order, summary, lists and photo. Construction is always shown first with its "What sites need" list. |
| **SiteConnect packages** | The package table on the homepage and `/jobsite-connectivity`. |

Writing text: leave a blank line between paragraphs. To link to another page, write
`[link text](/page-address)`, for example `[managed infrastructure](/managed-infrastructure)`.
Button labels, menus, form questions and the legal pages are not editable here.

Rules that still apply: no prices, guaranteed speeds, uptime figures or "24/7" claims; blur
third-party company signage in photos unless that company has approved it; every photo needs a
one-sentence description.

## Publishing

Safest: create a branch in Pages CMS (or edit on a working branch), then open a pull request on
GitHub and merge it. The build checks every entry, so a missing photo or field stops the build
instead of breaking the live site. Editing `main` directly publishes on save.
