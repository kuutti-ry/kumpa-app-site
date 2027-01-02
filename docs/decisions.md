# Decisions

What was decided for the site, and why. Newest last.

## 1. A repository of its own (2026-09-28)

The placeholder page lived in the app's repository under `site/`, served by Amplify Hosting from there (the app's ADR-001). The site now has pages, three languages and legal texts that change on their own schedule and are read by other people than the app's code. It moves to a repository of its own, public like the app's, under the same rules. The maintainer's decision.

Until Amplify Hosting is connected to this repository, the placeholder in the app's repository stays where it is and is what kuutti.app shows. The move is done in that order: this repository published, Amplify connected to it, the site seen at kuutti.app, and only then `site/` and `amplify.yml` removed from the app's repository.

On 28/09/2026, the repository was published, a new Amplify app was connected to it, `kuutti.app` was moved to it, and the site was seen there. The subsequent removal from the app repository is tracked in kuutti-ry/kumpa-app#109.

## 2. Astro, and no script (2026-09-28)

The site is documents: a few pages and three long legal texts, in three languages. It needs templates, Markdown, routes per language and checks at build time, and it needs nothing in the browser.

**Astro** gives that and ships no JavaScript unless asked to: what is deployed is HTML and one style sheet. It is MIT-licensed and widely used, its content collections check every text's front matter against a schema (zod, as in the app), and its routing knows about languages.

Considered and not taken: Eleventy (as light, but untyped templates and no schema for content); Next.js and other React frameworks (a runtime in the browser for a site that has nothing to run); a hand-written set of HTML files (three languages of everything, by hand).

## 3. No CSS framework, and the app's tokens (2026-09-28)

The look is one style sheet on the app's design tokens (TD-9): the same colours, light and dark by the system's setting, the high-contrast pair by the system's "increase contrast". Sizes are fluid (`clamp`), the text column is as wide as a line should be long, the navigation wraps, a table scrolls by itself. That is what makes the site read well on a phone and on a desk, and a CSS framework would add its weight and its look without adding to it.

Set aside in one respect by 9: the site is light only.

## 4. The system's typeface (2026-09-28)

The placeholder loaded Inter from Google Fonts, which tells Google the address of everybody who opens the page. The site names Inter first and the system's typeface after it, and loads no font file: whoever has Inter sees it, everybody else sees their system's own.

Serving Inter from the site itself is possible and needs a decision: its licence (OFL-1.1) is not in the allow-list of the app's licence policy.

Superseded by 9: Inter is served by the site.

## 5. Finnish without a prefix, English slugs (2026-09-28)

Finnish is the association's official language (bylaws, 1) and lives at the root; Swedish and English live under `/sv/` and `/en/`. The pages have the same English names in every language (`/legal/privacy/`, `/sv/legal/privacy/`): the app and the stores link to them, and one name per page is one thing to keep stable.

Set aside by 8 while the site is English only: English lives at the root.

## 6. Legal texts in the languages they were written in (2026-09-28)

The app's rule for its consent texts holds for the site: a legal text is never translated by a machine, and the Finnish text binds. The bylaws exist in Finnish and are shown in Finnish, from every language's legal page. The terms of use and the privacy policy exist as English drafts, written from what the app's code does; their Finnish texts are written by people before the app opens, and the drafts say so.

A draft carries a notice on the page and `noindex` for search engines.

Holds under 8 too: the bylaws, which exist in Finnish, are read in Finnish at `/legal/bylaws/` under the English pages, with the article marked as Finnish. A legal text may be written in a language the site does not speak (`TEXT_LANGUAGES`), and is then read as it is under every language of the site that has no version of its own.

Set aside in part by 29 (16/11/2026): the terms of use, the privacy policy and the consents are a model's texts, in force, and their English binds, on the maintainer's word. The bylaws stand as here, and no legal text is translated by a machine into a language it did not exist in.

## 7. The logo as lines on nothing (2026-09-28)

The logo file is black lines on an off-white square, which shows as a square on every background but its own. `public/logo.png` is the same drawing with the background made transparent; in the dark theme it is turned over to white. `public/kuutti.png` and `public/favicon.png` are the original, for the icon and for link previews.

On 21/10/2026 the maintainer gave the site a new logo, a seal pup's face above a wave, in place of the tail, for the header and the home page. The files are made from the drawing the same way: `public/logo.png` is the drawing cropped to its lines, in its own ink (#232323) on transparency, at 840 x 572 px; `public/kuutti.png` and `public/favicon.png` are a square around it on white, 392 px. The header shows it 40 px high and the home page at most 280 px wide, which keeps the page shorter than the tail did at every width (decisions 8 and 13).

On 23/10/2026 the maintainer gave the same face with a thicker stroke. The three files are made from it the same way and keep their sizes, the lines 7 to 8 px from the edges of `public/logo.png` and the face 384 px wide in the 392 px square: the strokes are wider, and nothing else moved, so no page changes an image's size.

On 24/10/2026, a link to kuutti.app shared on Telegram still showed the tail: Telegram keeps a preview's image by its address, and `kuutti.png` had kept its name through both changes. Since then the share image and the icon are named with a fingerprint of the file (`/kuutti.png?v=…`, `src/lib/fingerprint.ts`): the files keep their names, and the address changes whenever a file does, so a messenger or a browser fetches the new one by itself. A preview already kept under the old address is refreshed by sending the link to Telegram's @WebpageBot.

## 8. English only, two tabs, and the home page as the placeholder had it (2026-09-28)

The maintainer's word, the day the site was made: one language for now, English; two pages in the navigation, "App" and "About Us"; the home page with only what the placeholder page shows (the logo, the name, "Coming soon..."), and no button; the footer one line, "Kuutti ry, Espoo, Finland." (first asked with the name in front, then without, the same evening). On 01/10/2026 the maintainer asked for the business ID in it, once the association had one: "Kuutti ry, Espoo, Finland. Business ID 3659478-7." On 03/10/2026, links to the association's LinkedIn and GitHub beside it, by their marks, as other services' sites have them; the marks are drawn in the page, so nothing is loaded from either service (rule 1). On 04/10/2026, TikTok and Instagram beside them, once the accounts existed. On 16/11/2026 the maintainer gave the addresses of Kumpa's LinkedIn, TikTok and Instagram (`kumpa-fi`, `@kumpa_fi`, `kumpa_fi`) to replace the association's; Kumpa is the app's name and Kuutti ry the association's, and GitHub's stays `kuutti-ry`. The footer and "Contact" name the same addresses, and a test holds that.

So English lives at the root (`/app/`, `/about/`), and the Finnish and Swedish pages and the language switcher are out of the site for now. They are in the history (424c56f) and come back as a language in `src/i18n/locales.ts`, its words in `src/i18n/ui.ts` and its pages under `src/content`; the code stays written for any number of languages. The legal texts stay where they were, reached by links from the pages and not from the navigation, the bylaws in Finnish under the English pages as the maintainer asked the same evening (decision 6); "Help", "Support us" and "Deleting your account" likewise, by their addresses and the links that name them. Decision 5 is set aside while this holds.

Set aside in part by 15 (23/10/2026): the home page also says what Kuutti is, and the footer gives the association's postal address.

## 9. White, Inter served by the site, and the logo alone in the header (2026-09-28)

The maintainer's word, on seeing the site: white like the placeholder page at kuutti.app, not dark by the system's setting; the same typeface as the placeholder; and in the header the logo alone, without the name.

So the site is light only: `color-scheme: light`, the dark tokens are gone, and the high-contrast pair stays for the system's "increase contrast". Inter is served by the site itself from `public/fonts/`: the variable font, Latin subset, taken from the npm package `@fontsource-variable/inter` (the version is in the README), under the SIL Open Font License 1.1, whose text lies beside the file. The content security policy allows `font-src 'self'` and nothing else changes: nothing is loaded from Google, which is why the placeholder's way was not taken (decision 4). The link in the header is the logo, and the name is the image's alternative text, so the link keeps its name for a screen reader.

## 10. "Made in Finland for Finland", with the flag drawn (2026-09-28)

The maintainer's line, in the first sentence of the App page ("Kuutti is an app made in Finland 🇫🇮 for Finland 🇫🇮."; it stood on the home page for an hour first, then with the volunteers on the association's page), the flag of Finland after each "Finland". The flag is drawn as SVG in the official proportions and blue, and sizes with the text: an emoji flag is a flag on Apple and Android and two letters on Windows, which has no flag emoji. It is decorative for a screen reader; the words say Finland.

The rule that a text carries no HTML and no image stands: the author writes the emoji, and the page template draws the flag in its place in the HTML the content layer rendered (`src/lib/flag.ts`, one replacement, no dependency; a Markdown plugin would have needed a package in Astro 7). It holds for every page and every flag to come.

## 11. A sitemap, and no machine versions (2026-10-06)

`/sitemap.xml` names every page a search engine may index, which is every page but a draft (a draft tells search engines to leave it alone, rule 3 of `CLAUDE.md`), and `robots.txt` names it. A legal text carries `<lastmod>`, the date of its wording; a page has no reliable date and carries none, as a guessed one is worse than none; `changefreq` and `priority` are left out, as search engines ignore them. `src/lib/sitemap.ts` makes it from the same routes as the pages, and `pnpm check:site` holds that it names exactly the pages without `noindex` and that `robots.txt` names it.

A "human / machine" switch after niro.ai was built the same day (a Markdown version of every page at its path with `.md`, an index at `/llms.txt`, and two links in the header) and taken out before it was merged, on the maintainer's word: the switch sat out of line with the navigation, and Kuutti is not an AI product. It is in the history of pull request 11 if it is ever wanted.

## 12. No postal address on the site (2026-10-06)

The maintainer's word, the day the association was registered: the association's postal address is not published on the site, and no text promises it. The Register of Associations shows it to whoever looks there; the site does not repeat it. The privacy policy names the controller by name, business ID and registration; a contact address for questions and requests about personal data is a separate matter, still promised before the app opens.

Set aside by 15 (23/10/2026): the address is in the footer and on "About Us".

## 13. The stores' badges on the home page, dimmed until the app is there (2026-10-06)

The maintainer's word, after a site seen at Hilma's (shortsync.app): instead of "Coming soon..." alone, the home page shows the App Store and Google Play badges, dimmed and not links, with "Coming soon..." under them. The badges are the stores' own, as Apple and Google publish them (Apple's SVG from its marketing toolbox, Google's PNG from its badge page), kept in `public/badges/` so the page still loads nothing from either. When the app is published, `SITE.stores` takes the listing's address and that badge becomes a link at full strength; "Coming soon..." goes when both are there.

Apple licenses its badge artwork for apps that are on the App Store, and both stores have a badge for an app not yet out (Apple's "Pre-order on the App Store", Google's "Pre-register on Google Play"). Showing the download badges dimmed before the app is out goes beyond what their guidelines describe; the maintainer chose them over badges drawn by the site or plain buttons. The image's alternative text says that the app is coming to that store, so a screen reader does not hear a download that is not there. Decision 8's "no button" stands: a dimmed badge is not a link.

Since 15 (23/10/2026), the line under the badges says "Not in the stores yet." instead of "Coming soon...".

## 14. One version per kind, pinned by a fingerprint, and /legal/versions.json (2026-10-17)

kuutti-ry/kumpa-app#208, as the maintainer decided it there: the four texts a person agrees to in the app (the terms, the privacy policy, the research opt-in, the sensitive answers) have one version each, shown in two renderings: the app's summary, which is what the person accepts on the screen, and the site's full text, which binds. The version is a person's bump, never a hash: every bump asks everybody again in the app, so a typo fix is a new version too, or no change.

- **The site pins its text to the version.** A legal text of a kind the app records carries `consent_version` in its front matter, by the app's name for it (`"2026-09-draft-1"`, quoted, since YAML reads `2026-11-1` as a day). The build fingerprints the Finnish text, its heading and body, and for the terms and the privacy policy their status and whether the language binds, so that neither a heading nor a draft coming into force changes under a version people agreed to (`pinnedText` in `src/lib/consent.ts`: the first 16 hex digits of the SHA-256, the app's digest format over another input, so the two values are not comparable). It refuses a text whose fingerprint is not its version's row in `src/consent-versions.ts`, and says so when a new version's text is the previous one's unchanged. That file is the history: a row per version, added at the end, never changed or removed, which `pnpm check:pinned` holds against `main`'s table in CI's `lint` job. Every row's version keeps its anchor on its page (`pnpm check:site`): production records consents to a version until the next release of the API and the stores, and their builds link to it, so the text of a version stays on the site when a new one comes. Today each kind has one row; the first new version fails the check until the page keeps the earlier text under its anchor. While the terms and the privacy policy exist only as English drafts, the fingerprint is of the draft, and `versions.json` says `"language": "en"`; the Finnish text, when people have written it, moves the fingerprint and takes a new version, as it should.
- **The research opt-in and the sensitive answers are on the privacy page.** The app asks for them apart and had them alone; their wording is now `src/content/consents/<language>/<kind>.md`, copied from the app's `messages.yaml` as it is, in Finnish and English, the languages it is written in, and shown after the privacy policy's text with its version and the day of its wording. The Finnish is marked as the one that counts, and carries `lang="fi"` on the page; nothing is translated. Their pinned text is the app's Finnish `legal.<kind>.title` and summary as they are, so the app's check computes the same fingerprint from its own wording and fails when the hash `versions.json` publishes is another: the two copies cannot part under one version.
- **The two repositories agree through one file.** The build writes `https://kuutti.app/legal/versions.json`: per kind, the version, the fingerprint, the language of the fingerprinted text, the address of the text at the anchor of its version (`/legal/privacy/#research-2026-09-draft-1`), and the day of the wording. The app's CI reads it and fails when its `CONSENT_VERSIONS` differs; this site's CI reads the app's generated `packages/i18n/src/generated/consent.ts` on `main` from GitHub (`pnpm check:app-versions`, in the `site` job) and fails on a version the site never published or on a kind either side lacks. It reads `CONSENT_VERSIONS` out of that TypeScript module, which exists on `main` today, so the site's pull request can go first; the app's `src/consent.test.ts` reads its module the same way, so a change of the app's generator fails there before it fails here. Each check tries three times when the network fails or the server answers 5xx, then fails: nothing passes unread. No build pulls the other repository's text.
- **The site leads.** Its Finnish text is the one that binds, so a new version lands here first: the site's check lets the app be at an earlier row of the history while the app's pull request follows, and once the site is deployed the app's own check fails until the app has the new version: on every app pull request, and on the app's `main` too if anything merges there before the bump, so an app pull request that went green before the deploy runs its checks again before it merges. The first time, the site's pull request is merged and deployed before the app's, whose check would otherwise find no `versions.json`.

The anchor of a version is on the line that names it (the text's own) or on the consent's heading, and `pnpm check:site` holds that every address in `versions.json` leads to it.

**The earlier versions stay on the page** (2026-10-25, the first second version: the privacy policy's `2026-10-draft-2`, for the push of kuutti-ry/kumpa-app#102, the maintainer's bump). When a newer version replaces one, the file as it was is copied whole to `src/content/earlier/<language>/<kind>/<version>.md` and never edited. The text's page shows each kept version, newest first, under "Earlier versions", closed until opened, with the version's anchor on it, so the link in an app that still records the old version lands there. The build holds each kept text to its own row as it held it when it was the newest (`earlierProblems` in `src/lib/consent.ts`, thrown by `/legal/versions.json`): every row but a kind's newest has its text kept, a kept text's fingerprint is its row's, and a kept text names a row that is not the newest. `pnpm check:site` still wants every row's anchor on its page, and one only (2026-11-03, the first second version of a consent: the sensitive answers' `2026-11-draft-3`, for the bar of kuutti-ry/kumpa-app#507, the maintainer's bump). A consent is written in two languages, so it is kept in both, Finnish first, and the version's anchor is on the Finnish, the one that counts.

**The wording that says it binds is the one pinned** (2026-11-16, decision 29). From `2026-11-1` the English of the terms, the privacy policy and the sensitive answers is the text that counts. A consent's wording says so as a legal text does, with `binding: true`, and the fingerprint, the row and `versions.json` follow that wording; a kept consent's anchor is on the wording that counted in its day. Where no wording of a kind says so, the Finnish counts, which is how every earlier row was pinned, so none of them moved. The app's check compares its own text in the language `versions.json` names. For these three kinds this sets aside "Its Finnish text is the one that binds" above; the research opt-in is still pinned to its Finnish.

**The earlier versions on a page of their own, and the file at kumpa.fi** (2026-11-17, decision 32). The kept versions moved from their text's page to `/legal/earlier/`, under the same anchors, and `pnpm check:site` wants each row's anchor once: a kind's newest on its text's page, every one before it on that page. The build writes `https://kumpa.fi/legal/versions.json`. The rest of this decision stands.

## 15. The association as the register has it, and a home page that says what Kuutti is (2026-10-23)

Google for Nonprofits could not confirm that kuutti.app is Kuutti ry's (23/10/2026). What it asks of a nonprofit's site: that it is not mainly placeholder content ("Coming Soon", "Under Construction"), and that it shows the details the organisation registered with, such as its charity ID, a physical street address and a clear statement of its mission. The maintainer's word the same day: add what Google wants; the address is in the register for whoever looks, so it is no secret. That sets 12 aside, and 8 in part.

- The footer names the association as the register does: "Kuutti ry, Tontunmäentie 22 E, 02200 Espoo, Finland. Business ID 3659478-7." The address is `postalAddress` in `src/site.ts`, as PRH's extract of 06/10/2026 gives it.
- The home page says under the name, in one sentence, what Kuutti is and who makes it, and the same sentence is the page's description for search engines. It is one line on a laptop, so the footer still fits a window 825 px high; on a phone the footer's marks now fall just below the first screen. The badges stay under it, dimmed (13), and the line under them says "Not in the stores yet." in place of "Coming soon...", the words Google's check reads as a placeholder.
- "About Us" says that kuutti.app is the association's official website, and gives the association as the register has it: name, business ID, form, domicile and postal address, with a link to its entry in YTJ, the Finnish Business Information System.

The privacy policy and the terms are unchanged. They are drafts pinned to their versions (14), so the controller's address in them would be a new version, and a new version is the maintainer's to make.

Set aside in part by 22 (30/10/2026): the home page is the whole site in one, and no longer fits a window with its footer.

## 16. Gaiane's structure, at /ga/ beside the site (2026-10-24)

Gaiane, the designer, proposed a structure for the site: a fixed navigation bar (the logo and the name, the language, the app's page, About us, Contact, perhaps Q&A), a footer of legal texts, contact details and links, and pages for the app, the association, contact, questions and download. The maintainer's word the same day: build it at `kuutti.app/ga/`, beside the site, with the site's texts where it has them and the rest inferred, as a proposal to look at. The site itself is unchanged.

- **What is there.** The home page ("Dating app"): the slogan of her sketch ("Meet your love on Kuutti"), a download button, the pup above the water, then what Kuutti is, how it works, why choose it, what it keeps, research, and how it is built (on About us, as she suggested). About us, Questions and answers, Get in touch, Download. The header stays at the top as the page scrolls, where the window is tall enough; on a narrow screen its pages fold into a menu, a `<details>`, so that nothing needs a script. Breadcrumbs lead back to `/ga/`. The footer has the legal texts, with the association as the register has it under them (her question was whether it may live there: it may, the footer is on every page; the site's own About Us keeps it too, for Google's check, decision 15), how to reach the association, and every page. A link that leaves the site opens in a new tab and says so, by an arrow and in words for a screen reader. Her texts say "Kuutti" where they could say "it".
- **One copy of every text.** A paragraph of a `/ga/` page that says only `@reuse /app/#research` is replaced, at build time, by that section of the site's page as rendered, without its heading (`src/lib/reuse.ts`); a marker that names nothing fails the build. What is new is new: how Kuutti works (from the app's own words on its welcome screen and in its rules), the contact page, the questions the site had not asked yet, the download page's state. The legal texts are not copied: the footer links to them where they are.
- **Search engines leave it alone** (`noindex`, outside the sitemap): it shows the site's texts a second time, and it is a proposal, not the site. Nothing on the site links to it.
- **What she asked that the site does not do, and what it does instead.** A contact form and a form for questions: none, by rule 1; the pages say where to write. A switch between a dark and a light theme: none, the site is light only (decision 9). The language: English only (decision 8); the language menu names Finnish and Swedish as coming. A download overlay with a QR code on a computer: a page instead, since an overlay needs a script to hold the focus and to close; the code is shown where the pointer is a mouse, and opens the same page on a phone. The credits: Inter, and Saiga's foundry once it has said how it wants to be named (rule 5); nobody else is named yet.
- **"Any time" or "anytime"** (her question about the research text): "at any time", two words, is right where the text has it, after a preposition.

## 17. The pond demo, the one page that runs a script (2026-10-24)

The maintainer asked for the pond demo of 14/10/2026 (a seal pup that swims where the water is tapped and catches the fish it is sent after, water that tilts with the phone, a 30 second round) on a page of its own, over a page of filler. Asked whether to keep rule 1 and draw it in CSS alone, or let that page run the demo's script, he chose the script, and the water over the content, along the bottom of the window.

- **One page, one file, named everywhere.** `SCRIPTED` in `src/site.ts` names the page, `/ga/pond/`, and its file, `/ga/pond/pond.js`. `pnpm check:site` refuses a script on any other page, a script written into the page, and any other file. The content security policy allows that file and no other: `script-src https://kuutti.app/ga/pond/pond.js`. It is one policy for every address, since Amplify Hosting does not say which of two matching patterns wins; a test holds the policy to `SCRIPTED`.
- **What the script does.** It draws the pond, answers taps on the water and the controls, and asks for the phone's tilt only when the button is pressed (Safari asks the person first). It loads nothing, sends nothing and keeps nothing. Its words are the site's (`pond.*` in `src/i18n/ui.ts`), handed to it by the page. Time is counted as it passes, so that a round lasts 30 seconds on any screen. With reduced motion asked for, the water lies still and the fish wait. The art is the demo's placeholder.
- **Over the page.** The water lies fixed along the bottom of the window, a third of it at most, and the page scrolls behind it; the page leaves room at its end so that its last lines can be read above the water. Only the water takes a tap: above it, a tap is the page's. Without the script, the page says that the pond needs it and is the filler alone.

## 18. Saiga, Kuutti's typeface, on the site and never in its repository (2026-10-24)

Spoke Type licensed Saiga to Kuutti ry by e-mail on 20 and 21/10/2026, for the app and the media of the Kuutti brand, the website among them. The maintainer had promised Spoke to keep the font files out of the public repositories and to ship them only inside the app's builds and the website. This repository is public, and a file once pushed stays in its history for good. The maintainer asked for Gaiane's structure (16) in Saiga, without making the files public.

- **Where the files come from.** The association's private repository `kuutti-ry/kumpa-app-fonts`, at a pinned commit, four weights (`SAIGA_FILES` in `src/lib/saiga.ts`: Regular, Italic, Medium, Bold), each held to the SHA-256 of the file Spoke delivered. Amplify's build fetches them before it builds (`scripts/fetch-saiga.ts`, in `amplify.yml`), with a read-only token the maintainer keeps in the Amplify app as `FONTS_TOKEN`, and nowhere else. No GitHub workflow fetches them, so no cache, artifact or log of this repository holds them. Without the token, or when a file cannot be had or is not the one pinned, the build says so and goes on in Inter: a typeface is not worth an undeployed legal text.
- **Where they land.** `public/fonts/saiga/`, which git ignores. A page of `/ga/` links `/fonts/saiga.css` only when the build has the files; otherwise it stays in Inter, which stays behind Saiga in the stack. On kuutti.app the files reach the browser of whoever opens a page, as every web font does; that is what the licence allows.
- **Guards.** `scripts/check-fonts.ts` reads what git tracks and refuses a file that is a font by its first bytes, that is one of Saiga's by its SHA-256, or that has a font written into it, Inter's own file excepted. It runs in `pnpm lint`, so in CI, and before every commit (`.githooks/pre-commit`).
- **What is the maintainer's.** A read-only token for `kumpa-app-fonts` (a fine-grained token with Contents read on that repository alone, or a GitHub App), set as `FONTS_TOKEN` in the Amplify app; until then, `/ga/` is in Inter on kuutti.app. Previews of pull requests stay off for this Amplify app: a pull request's build would have the token. Whether the rest of the site moves to Saiga, and how Spoke is credited, are his too.

## 19. A site about an association at work, and the address in both its forms (2026-10-27)

Google for Nonprofits refused kuutti.app a second time (26/10/2026): its reviewer found the site still under construction. What read so: the store badges and "Not in the stores yet." on the home page, "There is no date yet" on "About Us", people to be listed "once they have chosen", a privacy policy that was "a draft until the app opens" in the app's page, and an address that "will be here before the app opens". The maintainer's word of 27/10/2026: the site says what the association does now, in the present tense.

- **No store badge on the home page.** Under the sentence of 15, the home page says what the bylaws hold Kuutti to, where its development is public, and that anybody can propose a feature through the app repository's Proposal form (`SITE.proposals`), which "Support us" names too; the header leads to every page. A badge comes back with a listing to link to (`SITE.stores`). The dimmed badges stay on the download page of Gaiane's structure (13, 16), which search engines leave alone.
- **"About Us" says what the association does now**, that the founding meeting of 1 October 2026 elected a board of three, and that its chair is Nikolai Denissov, the maintainer, on his word. The other two members are not named: the maintainer's word of 27/10/2026, and rule 5. "Beyond the app" names the association's other public work, the MIT-licensed tunnistus-oidc kit, which other Finnish services may use. "When does it open?" is gone: no date is decided (rule 6). The app's page says that Kuutti is in development, in public, and comes to the stores first as a beta (the app repository's milestone M6).
- **Addresses to write to**, the two that exist and no other (the maintainer's word): `hello@kuutti.app` (`contactEmail`), at the association's Google Workspace, in the footer, on the new "Contact" page, "Help", "Deleting your account" and "Membership"; and `security@kuutti.app`, beside the private form of the app's repository (`SECURITY.md`), on "Contact" and "Help".
- **"Membership"**, a page of its own, from the bylaws (3, 4, 8 and 12): the two kinds of member, what each may do at a meeting, that the board admits members, that the annual meeting sets the fees, and that membership changes nothing in the app. It names no fee and no account: neither is decided here, and rule 7 stands.
- **The address, twice.** The register writes "Tontunmäentie 22 E"; forms and parsers often write "22E". The maintainer's word: write the address twice, each form a line of its own, so that a check comparing the text finds either. The footer and "Contact" say "Kuutti ry, Tontunmäentie 22 E, 02200 Espoo, Finland." and "Kuutti ry, Tontunmäentie 22E, 02200 Espoo, Finland."; "About Us" has a line of the register for each. The first is `postalAddress`, with its no-break spaces; the second is `postalAddressJoined`, with plain spaces, as a form has them. The footer of Gaiane's structure says the same.
- **The navigation** is "About Us", "App", "Membership" and "Contact", in that order: the association first. Under 40rem the pages fold into a menu behind a button with three lines, a `<details>` as in Gaiane's structure (16), so nothing needs a script; the width is in rem, so larger text folds them sooner.
- **What did not change.** The terms and the privacy policy are drafts and say so on their own pages (rule 3); a draft coming into force is a new version, the maintainer's (14). Only the app's page stopped calling the policy a draft in passing.

Set aside in part by 22 (30/10/2026): `security@kuutti.app` is off the site, `hello@kuutti.app` is a user, the home page is the whole site in one, and the navigation leads to its sections.

## 20. Two partial washes, from Gaiane's concept (2026-10-27)

Gaiane's concept (`Kuutti_concept.pdf`, in the association's Drive) asks for a style that is spacious, light, calm and soft, with strokes, flat colours and much negative space, and asks "(gradient?)". Her pictures have the Antarctic dawn, pink over a lavender sea; the seals' world under the ice, "colored in blue and green"; and screens with soft pastel washes. The maintainer's word of 27/10/2026: partial gradients on the site, as in her idea, so that it reads as finished.

- **The dawn.** The top of each of the site's pages washes from pink (`--dawn`) through lavender (`--sea`) into white by 26rem, behind the header, which no longer paints a white of its own.
- **The water.** The footer deepens from near white (`--water-surface`) to a pale blue (`--water-deep`) under its line, as water under a surface.
- **Contrast holds.** On `--water-deep`, the darkest point under text, the footer's muted text has 5.6:1 and a link 5.0:1; on `--dawn`, 6.4:1 and 5.7:1: AA for small text. In high contrast the four tokens are white, so the washes go.
- **Only the site's pages.** The dawn is on a page with the site's header, and the water is the site's footer; Gaiane's structure (16) keeps its own.
- The four colours are the site's, not the app's tokens (3). If the app takes them up, they move into its tokens and come back from there.

## 22. One long home page, and no address that is not a user (2026-10-30)

Google for Nonprofits' support told the maintainer on 30/10/2026 how its review reads a site: an e-mail address the site names must be a user of the organisation's Google Workspace, not an alias, and the reviewer reads the home page alone, not "About Us" or "Contact". The maintainer's word the same day: remove the security address, put the association's purpose at the top of the home page, and put everything on the home page, in sections with anchors.

- **One address.** `hello@kuutti.app` is a user since 30/10/2026, no longer an alias (`contactEmail` in `src/site.ts`). `security@kuutti.app` is an alias and is off the site: "Contact" and "Help" have no section about a security problem any more, and neither has the contact page of Gaiane's structure (16), which gives `hello@kuutti.app` instead of saying that an address is coming. The repositories' `SECURITY.md` still names the private reporting form on GitHub.
- **The purpose at the top.** Under the logo, the name and the sentence of 15, the home page's first section is "Our purpose": what "About Us" says before its first heading, which is now the association and its purpose in the words of its bylaws, then its founding and that kuutti.app is its official website. The purpose moved there from "Why", so that it is said once.
- **Everything on the home page.** Every page of the navigation follows as a section of the home page, in its order, under its title and at its slug (`/#about`, `/#app`, `/#membership`, `/#contact`), its headings a level lower (`src/lib/home.ts`); "About Us" without its opening, which is already above. Last comes "More": the Proposal form (19), and the rest of the site by its links, the legal texts, "Help", "Deleting your account" and "Support us". "Support us" stays a link and not a section: its donors "named here once they agree" is the kind of line the reviewer of 19 read as unfinished. The lines under the lead that said what the bylaws hold Kuutti to and where the work is public (19) are gone: the sections say both.
- **The navigation leads to the sections**, not to the pages, and so do the site's own links to "Contact" and "Membership". The four pages stay at their addresses, each text in one copy shown in two places, and `/ga/` takes its parts from them as before (16). Nothing on the site links to them any more; whether they go is the maintainer's.
- **A guard.** `pnpm check:site` holds that the home page has no id twice, since its sections come from several texts.

Set aside in part by 23 (03/11/2026): the navigation leads to the pages, and the home page no longer holds them whole. One address, and the purpose at the top, stand.

**The address moved** (2026-11-21, decision 37): the one address is `hello@kumpa.fi`.

## 23. Real tabs, the mission by its name, and what the association does (2026-11-03)

Google for Nonprofits refused kuutti.app again on 03/11/2026, twice that day: first asking for more tabs instead of a single page and for a clear mission statement, then naming "insufficient unique content" and "unclear mission", without saying what was missing. Its help page asks that a site state the mission and describe the activities or services. The maintainer's word the same day: update the site to the latest requirements, from the information there is about the association, and no other.

- **The navigation leads to the pages.** Under 22 every link of the menu scrolled the home page, so the site read as the single page the reviewer refused. "About Us", "Our work", "App", "Research", "Membership" and "Contact" are tabs now, each a page of its own, and the site's own links lead to the pages. Six of them need more room, so they fold into the menu of 19 under 46rem instead of 40rem.
- **The home page says what each tab is, and leads to it.** It opens with the mission, then gives each other tab's opening with a link, and the opening of "Contact" carries the address and the business ID. 22 had the whole site there because Google's support said on 30/10/2026 that the reviewer reads the home page alone. What such a reader needs stays: the mission, each kind of work, the address. The rest of the text is in one place, so that no page repeats another. This is a bet between two answers of the same support, and the maintainer may turn it back.
- **"Mission" is the word.** Neither the word nor a sentence of that kind was on the site. "About Us" now opens with one sentence in bold, under "Our mission" on the home page, then the purpose in the bylaws' words. The sentence is a summary, and section 2 of the bylaws is what binds. The home page's heading is the association's name, Kuutti ry, and its sentence says first that it is a non-profit association and what it is for.
- **"Our work" and "Research" are new.** "Our work" has what "What it does" and "Beyond the app" said, with what section 2 of the bylaws and the app's public repository add: what is built so far, how anybody takes part, and what is published. "Research" has what the privacy policy and the app's public documents say about research. "App" gains "How it works" and "Keeping people safe".
- **Only what is so** (rule 6). There is no event, no research partner and no figure of people helped, because there are none yet, and the site does not say otherwise. The bylaws' events are not mentioned until there is one. The two counts on "Our work", changes merged and decisions written down, carry their date.
- **"How it works" moved from `/ga/`**, which now reuses it (16), and is corrected against the app: "Wait for your area" is gone, since an admin opens matching for everybody (the app's ADR-060) and there is one country-wide pool (ADR-061). It adds where you live, the nearest first, distance in bands, and leaving when you have found somebody.
- **The word "dating"** is still not on the site's own pages, though the app's repository uses it. Whether it should be is the maintainer's.

## 24. Code from Finland's badge in the footer (2026-11-10)

Kuutti ry is a community member of Code from Finland (Koodia Suomesta ry). The maintainer's word of 10/11/2026: put its logo for community members on the site, somewhere it fits in colour.

- **The file is theirs, as they draw it.** `public/badges/code-from-finland-community-member.svg` is `KS-logo-Community-Member-RGB.svg` from the folder Code from Finland shares with its members, as drawn: shapes only, no script and no link inside it. The one thing added is a `<title>` with its name, which Biome asks of every SVG, as Apple's badge beside it has one. It is served by the site, so the page loads nothing from them (rule 1). The folder has the same badge in Finnish, "Kumppanijäsen"; the site is English for now (8), so it shows the English one.
- **The Finnish badge waits beside it** (2026-11-17). The maintainer's word: keep the Finnish one too, so that it is there when the site needs it. `public/badges/koodia-suomesta-kumppanijasen.svg` is the folder's `KS-logo-Kumppanijasen-RGB.svg`, held the same way, with the `<title>` "Koodia Suomesta -kumppanijäsen". No page draws it yet, and the footer keeps the English one. The folder is [on Google Drive](https://drive.google.com/drive/folders/1MEgHcRjjofCnETCgTJa0jdyNIYAlsWyu), as Code from Finland shares it with its members.
- **In the footer, at the end of the line.** The badge is two blues, #009bc6 and #003da5, on transparency; the footer's wash, the water under the ice (20), is the blue on the site nearest to them, and every page has it. It comes right after the channels' marks, on their line at every width, so that it does not make the page longer: 96 px wide, down to 84 px where the line is short (88 px on a 320 px screen). The footer keeps its height on a laptop. Only with larger text on a narrow screen does the badge take a line of its own. The maintainer's word, on seeing it under the marks on a phone.
- **A link to them, named by its image.** It leads to Code from Finland's English site, in the same tab as the channels' links. The image's alternative text, "Code from Finland community member", is the link's name. The badge's own lettering is a logo's, which WCAG's contrast rule leaves out; the words a screen reader hears are the meaning.

Set aside in part by 59 (13/12/2026): Kuutti ry is a full member, and the badge is the members' round one in each language.

## 25. The team on About Us, by face, and their own addresses (2026-11-15)

The maintainer's word of 15/11/2026: show the people of Kuutti on "About Us", each a face in a circle with a name, a role, and their LinkedIn and GitHub as small marks; him first, Olli second, the others by name; first names only. He gathered the photos and the links, and named the roles and the mailboxes.

- **Who.** Eleven people: Nikolai (Lead, and Chair of the Board on the line under it), Olli (Lead, and Member of the Board), Denis and Egor (Developer), Gaiane, Hilal, Hilma (Advisor), Ilya (Tech Advisor), Jaakko, Nanna and Sini (CX Lead). Hilal is "Volunteer" on his word; Jaakko and Nanna are "Volunteer" and Gaiane "Design" until he names their roles. Olli is named on the same word, which sets aside 19's "the other two members are not named" for him; the board's third member is still not named (rule 5).
- **One copy, two places.** The team is `TEAM` in `src/lib/team.ts`. "About Us" says `@team`, a paragraph of its own under "Who we are", and the page draws the list there, as it draws the flag (`drawFlags`), so the text keeps no HTML. `/ga/about/` takes "Who we are" from it (16) and draws the same list, after marking the links that leave the site, so the marks gain no arrow. `pnpm check:site` refuses a page where `@team` or `@reuse` was left standing.
- **The faces.** Cut square from the photos they gave, around the face that macOS's own face detection finds (Vision, on the maintainer's laptop; nothing was sent anywhere), so that every face takes about the same part of its circle. Where a face is near its photo's edge (Jaakko), it sits a little off centre rather than larger. Each is a 400 × 400 JPEG written fresh, with no camera, place or date in it, and served by the site (rule 1). Somebody without a photo yet has their first letter in the circle; Sini's came on 16/11/2026 and Hilma's on 22/11/2026, so everybody has one now.
- **The marks.** LinkedIn's and GitHub's are the footer's (Simple Icons, CC0); the envelope is drawn here. Each is a 44 px target with words for a screen reader ("Olli on LinkedIn", "E-mail Olli"), and only the ways a person has are drawn.
- **Their own addresses.** Nikolai, Olli, Gaiane, Hilal, Ilya, Nanna and Sini have mailboxes at the association's Google Workspace: users and not aliases, on his word, so Google for Nonprofits' rule of 22 holds. They are on "About Us", in the team; `hello@kuutti.app` stays the association's address everywhere else. This sets aside 22's "one address".
- **Three to a line** at most, two on a 320 px screen, and one at large text there.

Set aside in part by 39 (22/11/2026): Hilal's role, and the team's addresses at `kumpa.fi`, aliases of their users. Set aside in part by 60 (16/12/2026): two people named Laura are told apart by an initial.

## 26. The same site at kumpa.fi (2026-11-16)

The maintainer's word of 16/11/2026: the site is served at `kumpa.fi` too, the same pages from the same build, and `kuutti.app` stays its home.

- **One home.** Canonical links, the sitemap, `robots.txt` and `/legal/versions.json` keep naming `kuutti.app` (`site` in `astro.config.ts`), so a search engine counts each page once and the app's check reads what it read before. Nothing on the site names `kumpa.fi`.
- **One policy.** The content security policy names no host (27 took out the one source that did), so it is the same at both addresses.
- **Not decided here.** What the second address is for, and whether the home ever moves to it, is the maintainer's.

**The home moved** (2026-11-17, decision 32): `kumpa.fi` is the home, and `kuutti.app` serves the same pages.

## 27. Gaiane's structure and the pond demo are removed (2026-11-16)

The maintainer's word of 16/11/2026: "wipe any /ga stuff". Everything of `/ga/` is gone from the site: its six pages (16), the pond demo and its script (17), the download page with its QR code and the stores' dimmed badges (13), and what existed only for them (the reuse of a page's part by `@reuse`, the arrow on a link that leaves the site, their words and styles, their checks and tests). This sets aside 13's download page, 16 and 17; their records above stay as what was decided then.

- **The site runs no script again.** Rule 1 has no exception: `SCRIPTED` is gone, `pnpm check:site` refuses a script on any page, and the content security policy has no `script-src`, so `default-src 'none'` holds for scripts too. A test holds the policy to that.
- **What stays.** The site's own header keeps its folded menu, which it shared with the structure's. `StoreBadges.astro` and `stores` in `src/site.ts` stay for the home page's badge once there is a listing (19), on no page until then. `@team` stays, on About Us alone (25).
- **Saiga.** No page is set in it now: `/ga/` was the only one that linked `/fonts/saiga.css` (18). The fetch, the pinned sums and the guard that keeps the files out of this repository are as they were; whether the site moves to Saiga or the fetch goes too is the maintainer's (`docs/open-questions.md`).

## 28. Saiga for the headings and the header, on every page (2026-11-16)

The maintainer's word of 16/11/2026: "saiga should be on both sites - i do not care how". Both sites are one build, served at `kuutti.app` and at `kumpa.fi` (26), so it is one change. It answers what 18 and 27 left with him: the site moves to Saiga, and the fetch stays.

- **What is in Saiga.** The headings and the header: the pages' names in the navigation, and the folded menu. What is read stays in Inter: the text of every page, the legal texts, the team's names and roles, the footer. The app divides its text the same way since its pull request 648, the headings in Saiga and what is read in the phone's own typeface: measured for it (kuutti-ry/kumpa-app#408), Saiga's Regular is as dark as the iPhone typeface's semibold, and 16 to 21 % wider. The whole page in Saiga was tried here first, and the legal texts read heavy.
- **How far it goes is the agent's choice**, not the maintainer's: his word was Saiga on the sites, and that he did not care how. More of it or less (the footer, the team's names, the body) is one selector in `src/styles/global.css`.
- **How a page gets it.** A page links `/fonts/saiga.css` only where the build has every one of Saiga's files (`hasSaiga` in `src/lib/saiga.ts`). That sheet says where the faces are and sets one value, `--display`: Saiga, then the site's own stack. The site's style sheet draws the headings and the header in that value, and in its own stack where nothing sets it. So what is in Saiga is said in one place, beside the rest of the look, and a page of a build without the files (CI's by rule 9, a laptop's, Amplify's when the fetch fails) names Saiga nowhere and asks for nothing: it is in Inter throughout, as 18 has it.
- **Both addresses.** Amplify's build has the files: `kuutti.app` and `kumpa.fi` both answered for them on 16/11/2026, before any page asked. The sheet names them by path, so each address serves its own, and the policy allows them as it is (`style-src 'self'`, `font-src 'self'`): no header changes.
- **What a visitor fetches.** The sheet, and two files of about 35 kB each: Regular for the navigation, Bold for the headings and for the name of the page you are on, since Saiga here has no 600 or 650. Medium and Italic are in the sheet and are fetched only by a page that uses them, which none does. Until Saiga has arrived a heading is drawn in the next typeface of the stack (`font-display: swap`, as since 18).
- **What it does to the pages.** Looked at on 16/11/2026 in a build with the files, all fifteen pages at seven widths from 320 to 1440 px: nothing scrolls sideways, no word of a heading or of the header is broken, and the header is as tall as in Inter. From 736 px up every page is as long as in Inter. On a phone a heading here and there takes one more line: at 320 or 360 px six pages are 23 to 30 px longer, and one a pixel. At twice the text size nothing scrolls sideways either, at six widths, and the header is as tall as in Inter. There the long words of headings break on a phone, as they do in Inter, and more of them in Saiga: 28 against 21 on a 320 px screen, the titles "Contact" and "Deleting your account" among them, and none from 768 px up.
- **A guard.** `pnpm check:site` holds a build to itself: with every file of Saiga in `dist`, every page links the sheet, and with one missing, none does. Amplify's build runs it with the files and CI's without them. So CI never sees Saiga: a change to how it looks is looked at in a build that has the files.
- **Set aside.** 9's "the same typeface as the placeholder", for the headings and the header, and 27's "No page is set in it now". The files stay out of this repository as before (18, rule 9).
- **Still the maintainer's.** How far Saiga goes, if not this far. How its maker is credited: no page names the typeface or who drew it (`docs/open-questions.md`, rule 5).

## 29. The texts in force: Kuutti ry and Kumpa, English that binds, and only what the law asks (2026-11-16)

The maintainer's word, in two parts. On 08/11/2026 (kuutti-ry/kumpa-app#208): the terms of use, the privacy policy and the consents go out as a model wrote them, read by no lawyer; their English is the text that binds, and there is no Finnish page; Kuutti ry stays the controller, reached at its postal address; each kind leaves its drafts with one new version, the site's first, written once the app's name is settled. On 16/11/2026: "Kuutti ry" is the association and "Kumpa" is the app's name; the legal documents hold only what the law requires, with nothing about how the service is run, no marketing and no guidance for the user; and they are drafts no longer. For these texts this sets aside 6 and 14 where they say that no machine writes a legal text and that the Finnish binds. The bylaws are as they were.

- **Three versions, `2026-11-1`, in force**: the terms of use, the privacy policy and the sensitive answers, each naming the association Kuutti ry and the app Kumpa. Their drafts stay on the pages, folded, as 14 keeps every version.
- **The terms of use** are the contract and no more: the parties, the service, who may use it, what a user must and must not do, the licence to their content, moderation, how the agreement ends, liability, personal data, changes, and the law and the court. 636 words where the draft had 759. Gone: the association's promises about advertising, the sale of data and open source, which the bylaws hold it to and which are no clause between it and a user ("free of charge" stays, as what the service is); how the app works; and the Consumer Disputes Board, which hears consumers against traders. New: content that breaks the law is forbidden like the rest, and disputes go to the District Court of Länsi-Uusimaa unless mandatory law gives a user another court. Moderation says what the Digital Services Act asks of a host's terms (Article 14): the measures, that some are automatic, and the review by a person.
- **The privacy policy** is what Articles 13 and 14 of the General Data Protection Regulation ask and no more: the controller, the data and where it comes from, each purpose with its legal basis, the recipients, the transfers out of the European Economic Area, how long each kind of data is kept, the rights, and the automated decisions. 1,600 words where the draft had 2,958. Gone: how the app works, what the association does not do, why it chose what it chose, and what it means to do later. Every period and recipient in it was read against the app's code and infrastructure on 16/11/2026 (the app's commit 935dc8b7).
- **The sensitive answers** in English, which counts, and in Finnish, the app's own wording for its Finnish readers. Both are a model's, and no native reader has read the Finnish.
- **The research opt-in is not asked.** The app does not ask it until the association has a research partner (the app's `docs/decisions.md`, Research). Its wording stays the draft of `2026-09-draft-1`, which still calls the app Kuutti, and says `asked: false`: under its heading the page says that Kumpa does not ask for this consent at present. A final wording needs the partner and what it receives, and neither exists. Whether the kind waits as it is or leaves the app until then is the maintainer's.
- **How a text says that it counts.** A consent's wording may say `binding: true`, as a legal text does (`src/content.config.ts`). The build pins that wording, `versions.json` names its language, and the page shows it first and marks it as the one that counts (`countedWording` in `src/lib/consent.ts`). Where no wording of a kind says so, the Finnish counts, as before. Two that say so, or none among several without a Finnish one, stops the build.
- **Guards.** A changed wording without a new version is refused as before, now for the wording that counts. `pnpm check:site` holds that a consent's part of the privacy page marks the language `versions.json` names, and that one alone. It also holds that the page says a consent is not asked where a wording of it says `asked: false`, and of no other consent. The line of a version says "Version" or "Draft version" by the status of a legal text and by the version's name for a consent, as the app's release check reads it, since a consent can be a draft on a page that is in force.
- **The site's other pages are as they were, but one.** They still call the app Kuutti: the maintainer's word was about the legal documents, and the name on the rest of the site is his next word. "Research" said that the privacy policy had the whole of how research works and held the association to naming a partner. The policy has neither now, so the page says where the wording of the yes is, that the app does not ask the question until there is a partner, and that the policy names a partner before any data goes to it.
- **The app follows** in a pull request of its own: the same three versions, its summaries naming Kuutti ry and Kumpa, the sensitive answers word for word as here, its line about the language that counts turned to English, and its check comparing the text in the language `versions.json` names. Between this site's deploy and that merge the app's check is red and `pnpm check:app-versions` reports the app as behind, as 14 expects.
- **Still the maintainer's.** `docs/open-questions.md` lists, under "What the texts of 16/11/2026 found", where the texts say something the code or the association does not do yet, and what no text can settle.

## 30. Kumpa on every page, Kuutti ry beside the logo (2026-11-16)

The maintainer's word of 16/11/2026, after 29: the app is called Kumpa outside the legal texts too, here and in the app (kuutti-ry/kumpa-app#700). It sets aside 29's "They still call the app Kuutti".

- **The app is Kumpa** wherever a page speaks of it, and on the stores' badges. What the association is and does stays Kuutti ry's.
- **The site's name is Kuutti ry**, beside the logo and after every page's title, where it was Kuutti: the logo is the association's seal, and kuutti.app its official website (15). The home page's sentence says that the association makes Kumpa. This point and the next are the agent's reading of the word.
- **Never Kuutti alone** in what a visitor reads. The domain and its addresses, the code and the docs keep Kuutti, the project's name. The repositories took Kumpa's later the same day, on his word: `kumpa-app`, `kumpa-app-site`, `kumpa-app-fonts` and `kumpa-app-demo-photos` (kuutti-ry/kumpa-app#702).
- **Left as it was**: the legal texts and their earlier versions (29), the bylaws, and the research opt-in's draft, which still says Kuutti and is the maintainer's (`docs/open-questions.md`).

## 31. Research leaves the site (2026-11-16)

The maintainer's word of 16/11/2026, in a session (kuutti-ry/kumpa-app#208): "research opt-in or out is irrelevant for now, remove from the app and from the website for now", then "wipe all research stuff including opt-in, we'll rebuild, if requested". The app took out the research opt-in, its events, the copy for researchers and the researcher's role (ADR-071 there). This is the site's half. It sets aside 29's points on the research opt-in and on `asked: false`, and takes "Research" out of 23's navigation.

- **No research opt-in.** The kind `research` leaves `CONSENT_KINDS`, its wording leaves `src/content/consents/`, and its one row, `2026-09-draft-1`, leaves `src/consent-versions.ts`. Only the association's testers agreed to that draft, and no earlier text of it was kept. 14 keeps every row of a kind the site has. `pnpm check:pinned` holds the rows of the kinds in `CONSENT_KINDS`, so a kind's going is a decision like this one, not something the check sees.
- **No page "Research".** `/research/` described the events, the copy for researchers and their access, none of which exists now. "App" loses its section on research, "Deleting your account" its lines on research events, and "Our work" its link and its sentence on what Kumpa would keep for researchers: Kumpa records nothing for research.
- **No notice for a consent that is not asked.** It existed for the research opt-in alone, so `asked` in a consent's front matter goes, and with it its line on the privacy page, its guard in `pnpm check:site` and the words `consents.notAsked`.
- **What stays.** The association's purpose stays, in the bylaws and on "About Us", "Our work" and "Support us", where a researcher who wants to work with the association is asked to write. So do the earlier drafts of the privacy policy, which describe research as it was proposed then (14).
- **The order.** The app went first: its check of `versions.json` lets the site publish the research kind until this deploys (`RETIRED_KINDS` there, to be removed after). `pnpm check:app-versions` passes here only once the app's `main` has no research kind, so this merges after the app's change.

## 32. The earlier versions on a page of their own, and the site's home at kumpa.fi (2026-11-17)

The maintainer's word of 17/11/2026, in a session (kuutti-ry/kumpa-app#208 and #190), as the app is prepared for Apple's and Google's review: the texts in force are to read as in force, with no draft on their pages; the earlier versions go to a page of their own that keeps their anchors. Then "latest home of the doc is: https://kumpa.fi/legal/", for the whole site. It sets aside 14's "The earlier versions stay on the page" and 26's "`kuutti.app` stays its home".

- **A page of earlier versions.** `/legal/earlier/` shows, per text, each kept version, newest first, closed until opened, with the version's anchor on it, and a link to the version in force. The terms' and the privacy policy's pages show the text in force and nothing kept. The legal shelf links the page; it is out of the sitemap and not indexed, like a draft. Nothing kept is removed, no row of `src/consent-versions.ts` changes, and `earlierProblems` holds the kept texts as before.
- **An anchor in one place.** `pnpm check:site` wants every row's anchor exactly once: a kind's newest version on its text's page, where `versions.json` sends the app, and every one before it on `/legal/earlier/`. A build of the app that still links an earlier version's anchor on the text's page lands at the top of the text in force (since 68 it is led to that version); only the association's testers have such builds, and only they agreed to an earlier version.
- **kumpa.fi is the home.** `site` in `astro.config.ts` is `https://kumpa.fi`: canonical links, the sitemap, `robots.txt` and `/legal/versions.json` name it, and "About Us" calls it the official website. `pnpm check:site` refuses a sitemap address at any other origin. `kuutti.app` keeps serving the same build, so a link to it still lands; the association's e-mail addresses are unchanged.
- **The order.** The site goes first. Once it is deployed, the addresses in `versions.json` are at `kumpa.fi`, and the app's check, which builds its own from `kuutti.app`, fails until the app's pull request follows (kuutti-ry/kumpa-app#208), so the two are opened together and merged one after the other.

## 33. The summary of the data protection impact assessment, as a draft (2026-11-17)

The maintainer's word of 17/11/2026: put the summary of Kumpa's data protection impact assessment on the legal pages, a page of its own like the other texts, while the board's approval is pending (kuutti-ry/kumpa-app#190). The assessment itself stays internal: it is not on the site or in this repository, and nothing here links to it.

- **A draft on the shelf.** `src/content/legal/en/dpia.md`, at `/legal/dpia/`, comes fourth on the legal page, after the privacy policy, tagged "Draft". Its page carries the draft's notice and is kept out of the sitemap and search engines (rule 3). It has no `consent_version`: nobody agrees to it in the app, so it moves no version and `versions.json` does not name it. The legal page's opening names it beside the texts that bind.
- **It says what the draft says.** The summary follows the assessment's draft of 17 November 2026. Where the draft leaves a decision to the board, the page says so and does not guess: whether a lawyer looks at the check of conversation photos, and the conclusion that the Ombudsman need not be consulted before opening. Telling a person why their account was limited is planned, as the draft tracks it, and not built. A photo refused for nudity found with very high confidence has no review, as the draft says.
- **English only.** Like the terms and the privacy policy (29), it is written in English. A Finnish text comes from a person once the board has approved the English (rule 3).
- **When the board approves.** The status becomes `in_force`, the italic line under the title names the day of the board's approval, and what the board decided replaces "The board decides".
- **No "dating".** It says "an app for meeting people", as About Us does; whether the site says "dating" is still the maintainer's (23).

## 34. A report is looked at within 24 hours (2026-11-18)

The maintainer's word of 18/11/2026, asked what the association promises about reports (kuutti-ry/kumpa-app#188's first box, kuutti-ry/kumpa-app#299): 24 hours.

- **What it promises.** A moderator looks at every report within 24 hours, weekends included, and at a report that concerns a child first. It is the time to a person looking and acting, not to a case being closed. Apple's guideline 1.2 asks for "timely responses" and its reviews ask for 24 hours; Google asks that the association acts as its published standards say.
- **Where it is said.** On Child safety, under "How to report", and on Help, under "Reporting a person", in the same words. The terms of use do not say it yet: a sentence there is a new version of the terms, so it waits for the next one.
- **No hotline is named.** The page sends a person to 112 and to the police; the association reports to the Finnish police. The maintainer's word of the same day: no hotline beside them.

## 35. The summary of the data protection impact assessment, in force (2026-11-18)

The maintainer's word of 18/11/2026: the summary is in force, and it names no board (kuutti-ry/kumpa-app#190). The board's look at the assessment is in the draft minutes of its next meeting, which the maintainer wrote himself. This replaces 33's "When the board approves".

- **In force.** `status: in_force`: the "Draft" tag and the draft's notice go, and the page joins the sitemap. `dated` is the day its wording last changed; the line under the title keeps the assessment's own date, 17 November 2026.
- **No board.** The page says what the assessment concludes and not who inside the association decides it: "has not approved" and "The board decides" go, and nothing takes their place. Whether a lawyer looks at the check of conversation photos stays open, as "A lawyer has not looked at this yet".
- **Told why.** Telling a person why their account was limited, and how to contest it, moves from what is open to what is done: the app does it since kuutti-ry/kumpa-app#719.
- **Finnish.** A Finnish text still comes from a person (rule 3).
- **In force without a version.** `scripts/check-content.ts` wanted a text in force to name a `consent_version` or the day it was registered. The summary has neither: nobody agrees to it in the app, and no register keeps it. That clause goes. A text the app records still names its version, by the check beside it.

## 36. A Finnish-first website for Kumpa (2026-11-20)

The site now addresses people interested in the dating app. Home, App and About form the main navigation. People, contact, technical details and press information sit under About. Legal documents and social channels remain in the footer. Association registration details appear on About. Store buttons appear once both the iOS and Android listings are available.

Both languages share every page URL. Finnish displays first. The first-party script at `/language.js` remembers the reader’s choice for the tab, updates the page metadata and opens deep links to the wording they name. The hosting policy pins that script’s digest. Both language versions are included in the HTML.

The terms, privacy policy and DPIA summary have labelled Finnish machine translations. The registered bylaws have a labelled English translation. The original language takes precedence, and the published consent anchors and archive retain their previous meaning.

The pre-redesign revision is tagged `website-before-finnish-first-2026-11-20`. It preserves the previous navigation and footer for a future Google for Nonprofits review.

## 37. hello@kumpa.fi in place of hello@kuutti.app (2026-11-21)

The maintainer's word of 21/11/2026: on the website, `hello@kumpa.fi` replaces `hello@kuutti.app`, and the legal texts follow. It sets aside the address of 22 and 25, and 32's "the association's e-mail addresses are unchanged".

- **Every page.** `contactEmail` in `src/site.ts` is `hello@kumpa.fi`, and so is every page that wrote the address out, in both languages: Contact, For the media, How Kumpa works, Child safety standards, Delete your account and Help. The team's own addresses on About Us (25) are as they were.
- **The legal texts.** The summary of the data protection impact assessment ends with the new address, in English and in Finnish, and its `dated` is 21/11/2026, the day its wording last changed (35). The terms of use, the privacy policy with its sensitive answers, and the bylaws name no e-mail address: requests about personal data go to the association's postal address (29). Nothing in them changes, so no version moves and nobody is asked again. The earlier versions on `/legal/earlier/` stay as they were published.
- **A user, not an alias.** 22 holds, on Google for Nonprofits' word, that an address the site names is a user of the association's Workspace. Whether `hello@kumpa.fi` is that user's own address or an alias of it is the maintainer's; nothing here can see it.

## 38. The English texts proof-read: registering, launch updates, Teo's marks (2026-11-22)

The maintainer's proof-reading of 22/11/2026, as comments and one edit on the snapshot "Kumpa website: English texts" of 21/11, and his answers the same day. The Finnish pages follow the English, still `machine: true`.

- **Registering, not signing in.** Bank ID is used once, to register; after that the app keeps a person signed in, behind its own lock if they want one. Home, How Kumpa works, Help and Contact say "register" where they said "sign in". Help's "I can't sign in" becomes "I can't register" and says when the bank is asked again: after signing out, after reinstalling, or when the Kumpa team asks.
- **Other contact details.** After a match, people decide when to share other contact details, such as Telegram or Snapchat.
- **Bots.** The media kit's "real people only" answers bots too.
- **Lending a bank ID.** Child safety says, after the list of what is prohibited and outside the sentence that puts the list in the terms of use, that a bank ID is a person's alone: the Act on Strong Electronic Identification (617/2009, section 23) forbids handing it to anyone else, and using someone else's can be identity theft (Criminal Code 38:9a). The terms do not say it; a sentence there waits for their next version.
- **24 hours stays.** The snapshot's "within several days" was weighed against Apple's 24 hours for reports (34), and the maintainer kept 24 hours.
- **The waiting list asks for launch updates.** A signup consents to launch-related updates by email, no longer to one email, and the service records the wording as `launch-v2` (kuutti-ry/kumpa-app's `infra/envs/prod/waitlist/handler.py`); a `launch-v1` signup still gets the one email it agreed to. Details are used until the person withdraws or a year has passed since signup. The button says "Join the list". The site's wording goes live before the service's version, so that nobody is recorded as agreeing to more than they read.
- **Teo's marks in the sentence.** The design credit draws Teo Tuominen's LinkedIn and GitHub as the team's marks, beside his name, in place of the words "You can also find Teo on GitHub and LinkedIn". `@links(key)` in a page's Markdown draws them from `CREDITED` in `src/lib/team.ts`; a key it does not name stops the build.

## 39. The team at kumpa.fi, Hilal's role, and the app page's heading (2026-11-22)

The maintainer's word of 22/11/2026: Hilal's role is "Operations & Partnerships"; the app page's heading is "We’re finalizing the app"; and every personal address on the website moves from `name@kuutti.app` to `name@kumpa.fi`, which he made as aliases in Google's admin console the same day. It sets aside 25's "Volunteer" for Hilal and its "users and not aliases".

- **Hilal's role.** "Operations & Partnerships" in English and "Toiminta ja kumppanuudet" on the Finnish page, his pick of three proposed, in the style of "Muotoilu" and "Asiakaskokemus". Jaakko and Nanna are still "Volunteer" and Gaiane "Design".
- **A Finnish name for every role.** A role missing from the Finnish names fell back to English on the Finnish page without a word. A test now holds every role of the team to one.
- **The team's addresses.** Nikolai, Olli, Gaiane, Hilal, Ilya, Nanna and Sini are written to at `name@kumpa.fi` on "People" and wherever About Us draws the team; the test holds every personal address to `kumpa.fi`. Each is an alias of the person's user at the association's Workspace, so 22's rule from Google for Nonprofits (an address the site names is a user, not an alias) no longer holds for them, on his word. The home page, the page 22 says their reviewer reads, names only `hello@kumpa.fi` (37).
- **The app page's heading.** "We’re finalizing the app", his words, in place of "We’re finishing the app for you"; its tab title follows. The Finnish page follows the English as 38 says, "Viimeistelemme sovellusta" in place of "Viimeistelemme sovellusta sinulle", still `machine: true`.

## 40. Swedish, built and offered to nobody yet (2026-11-22)

The maintainer's word of 22/11/2026: a Swedish version of the website, made from the English texts as 38 and 39 left them, for a native speaker to read; until then the switch and the Swedish texts are invisible to visitors.

- **Built, hidden.** Every page has a Swedish version under `src/content/pages/sv/`, `machine: true`, and the shell's words are in `src/i18n/ui.ts`. `HIDDEN_LOCALES` in `src/i18n/locales.ts` names Swedish: its radio is `hidden`, and the style sheet hides its label and its text unless it is selected. A link ending in `#sv` selects it, and the tab keeps it (`public/language.js`); choosing FI or EN with the switch leaves it again. `scripts/check-site.ts` holds every built page's switch to `HIDDEN_LOCALES`, and a test holds the style sheet and the script to the languages. The Swedish text is in each page's HTML, so a search engine may read it.
- **No legal text in Swedish.** No legal text is translated by machine into a language it was not written in, and rule 3 asks for Finnish and English. The Swedish legal page names each text by the `listing` of its original, and the text's page in Swedish says it is not available in Swedish, with a link to the original.
- **The waiting list.** The Swedish form sends `sv`, which the service (kuutti-ry/kumpa-app's `infra/envs/prod/waitlist/handler.py`) refuses until it has Swedish pages of its own; the form then says the signup did not go through.
- **The roles and the dates.** The team's roles have Swedish names, and a role without a name in a language now stops the build instead of showing in English (39). Dates and the status panel's time are written as Finland writes them in Swedish (`sv-FI`).
- **A space after a link.** The waiting list's note ran "hello@kumpa.fi." into the next link without a space in every language; it has one now, and `scripts/check-site.ts` refuses a link that ends a sentence straight into another.
- **Offering it** is taking Swedish out of `HIDDEN_LOCALES`: after the native reading, with `reviewedBy` on each page in place of `machine`, and after the service has Swedish pages.

## 41. The whole site once more under /si/, in the look of Sini's webpage design (2026-11-22)

The maintainer's word of 22/11/2026: take the webpage styles of Sini's Figma file ("Kumpa - work in progress"), tune the colours down a tiny bit, and build a full version of the site behind `/si/` with the same contents, using the design's components where it has them and projecting the rest. The site itself stays as it is. It is a try for the team to look at, not a decision about the site's look.

- **The same pages.** `src/pages/si/[...path].astro` builds every page of `routes()` again under `/si/`, from the same Markdown, components and scripts. `src/styles/si.css` draws them, every rule under `html.si`, and `src/middleware.ts` keeps a page's links inside the copy (`linksInSi` in `src/lib/si.ts`): a link to a page leads to its `/si/` twin, and files, anchors and other sites stay. No page of it is indexed, the sitemap leaves it out, its canonical address is the normal page's, and nothing on the site links to it.
- **The colours.** Ink `#19083E`, cream `#FFF6F0` and the button's purple `#4B117E` are the design's. Every accent is mixed 14 % towards the cream: lime `#DCFF00` to `#E1FE22`, lavender `#D3A2FF` to `#D9AEFD`, violet `#6B32FF` to `#804DFD`, coral `#FF7253` to `#FF8469`, orange `#FF8045` to `#FF915D`, sky `#80CAF0` to `#92D0F0`.
- **Saiga for everything there.** The design sets headlines in Black Italic, the wordmark in Black, navigation and buttons in Bold and the reading text in Regular, so `/si/` reads in Saiga where 28 keeps reading in Inter. `SAIGA_FILES` pins two more faces, Black and Black Italic, and a build without the files is in the system font, as 18 says.
- **From the design.** The header (wordmark alone, the current page on a lime pill, the language switch with an ink border), the three-stroke rays beside a heading, the waiting list on its lime shape with a pill field and a purple pill button, the app page's phone and three steps with their pictures, the footer's waves, and About's lime note with a calendar, lime contact card and lavender technology card.
- **Projected.** The pages the design does not draw (help, child safety, deleting an account, the legal pages, About's sub-pages) take its type, its colours and one quiet corner shape. Cards, chips and pill buttons follow the app's Kumpa look: an ink border and a hard shadow straight down.
- **The front page's picture.** The large portrait is Emma, the poster photo of the HS demo, cut into the design's shape, on the maintainer's word the same day in place of the design's own mock portrait. The small portrait is still the design's mock picture, whose source nobody has named: it is replaced or sourced before `/si/` is anything but a try.
- **Left out.** The design's front-page headline and its strip of three benefits are new copy, and `/si/` has the site's own words.
- **An example in the waiting list's field.** The e-mail field shows `name@example.com`, `nimi@esimerkki.fi` or `namn@exempel.fi` as a placeholder, on the normal site too, since the form is one component.

## 42. /si/ after a first look: a line round everything, the phone on one horizon, the server's state in the look's colours (2026-11-22)

The maintainer's notes of 22/11/2026 on the copy of 41, after seeing it at kumpa.fi/si/. The site's own look is untouched; the one change that shows there is the order of a list.

- **A line round every pill and card.** The current page's pill in the header and the phone menu's button take a 2 px ink line, as the chips have. About's lime note, its lime contact card and the waiting list's card on a phone take the 3 px line and the hard shadow of the other cards. The note is as wide as its words and never wider than the page: with large text on a narrow screen a long word of it breaks, where it left the window before. The drawn shapes keep none: the waiting list's lime shape on a wide screen, the footer's waves, the pictures.
- **The phone of the app page, drawn again.** The design's phone had a horizon for each part: its top edge, its header, its lines of text and its row of buttons each at an angle of their own. It is now drawn flat and set on the picture by one turn and one lean (3° and 12°), so every line of it shares one horizon, and the header's word, which is the page's own text, takes the same two. Its screen follows the app's queue card as the HS demo's screens show it: the header with its arrow, why this person is here, a name and three words, the photo with its six marks, the likes left today, and Pass, Like and Later as three round buttons. Somebody stands in the photo as a figure in the design's own manner, never a face: the demo's pictures are not for the site. The colours are the design's, toned as in 41, and one more of the app's: Like's blue, `#3B6AD8` to `#567EDB`. The design's two backdrops, its star and its loop stay.
- **The server's state in the look's own colours.** The site's green and red are not colours of this look. On `/si/` the panel's strip is lime when the server works and coral at a fault, with the words in ink (16:1 and 7.6:1), and an unknown state or a check under way is in the muted pair (9.5:1). Each value has a small lamp of the same lime or coral after its word. The words say the state in every case, as before, so nothing is told by colour alone.
- **"Kumpa in brief", from the shortest to the longest.** The eight facts are in one order in the three languages, by length, so that the cards of `/si/` stand in even rows at four, three and two to a row. The normal site's list has the same order, since the list is one text.
- **Rows of faces of one length, with more room between them.** The team stood seven and four on a wide screen. On `/si/` its rows now differ by one face at most: two to a row on a phone, three from 32rem, four from 44rem (four, four and three), and six from 72rem on the long About page, where the list has the page's whole width (six and five). The team's own page is a text column and stays at four. The counts are picked for a team of eleven or twelve, where five or seven to a row would leave a short last row, and each step up waits until a column holds the longest role in one piece. A column never goes under 8rem (9rem from 32rem), so where the text alone is made larger a row takes fewer faces instead of narrower columns. A team of another size has the counts looked at again. On a wide screen the rows are 3.25rem apart, where they were 1.75rem. The normal site's rows of three are as they were.

## 43. About Us under /si/ in the design's calmer drawing (2026-11-22)

Sini looked at About Us of the copy of 41 and 42 and found it busy: boxes side by side, a card for every fact, a note on lime. Her calmer drawing keeps the text as the site has it, in one column, sets the team's faces in circles, and changes little but the ground under them. The maintainer had it built to look at, she approved it, and on his word of 22/11/2026 it replaces the About Us of `/si/`. The site's own About Us is untouched.

- **One column, the site's own words.** The page's text and its four parts (the people, contact, the technical details, the media) follow one another in a column of the text's width, on a phone as on a wide screen: the short list of links a phone had in their place is gone there. No word changes.
- **Faces in circles.** The team's pictures are circles of one size with a thin ink line, six and five to a row where the page gives the list its whole width, and on the team's own page too.
- **Colour in three places.** The opening of contact stands on the design's lime shape with its envelope, the opening of the technical details on its lavender card with its laptop, and "Pictures and background" closes the page as a lavender band with a picture beside its name. What follows an opening is plain text. The lime shape has no line round it and the lavender card only its hard shadow, as drawn: the lines of 42 were for the busier page.
- **"Kumpa in brief" as a ticked list.** Each fact has the design's lime tick, on About Us and on the media's own page, in place of a card for each.
- **Gone with the busier page.** The lime note with a calendar for when the association was founded (the sentence is plain text again), the two cards side by side, the facts' cards, the links to the parts under the title, and the trail above the title.
- **Not as drawn.** The drawing has the media's part and the band straight after the team, and the two cards loose beside the frame. The page keeps the site's order, with the band last, and each card heads its own part, so the headings stay in the order of the text.


## 44. A person's marks under the face, Teo's marks closer, and a page painted once (2026-11-22)

Three notes of the maintainer's of 22/11/2026, after About Us of 43 went live. The first two change both looks, the third every page.

- **The marks under the face.** A role takes one line or two, and the marks that lead to a person stood under it, so along a row they were on different levels. They now come straight under the face, above the name, in the markup as on the screen: a row's faces, marks and names are each on one level, and only the roles end where they end. Each mark names its person, so hearing it before the name loses nothing. Not at the foot of a row instead: a card has no box and the rows are far apart, so the marks of a short role would hang between it and the next row's faces. Not between the name and the role: that parts the two.
- **Teo's marks 12 px apart.** The two marks in the sentence that credits Saiga were 24 px apart, as on a card. In a sentence they are 12 px apart, with a target 32 px wide and still 44 px high.
- **A page painted once.** Going from one page to the next, the page was painted in the fallback font and moved a moment later, when Saiga came: Amplify has the browser ask again for every file on every page, and a font is asked for only once the style sheet that names it has been read. Three things, each first-party and none a new script:
  - a page's head asks for the faces its first screen draws together with the page (`fontsAskedFirst` in `src/lib/saiga.ts`): Inter with Saiga's Regular and Bold in the site's look, Saiga's Regular, Bold, Black and Black Italic under `/si/`, Inter alone in a build without Saiga. No face more, since a face asked for and not drawn is weight for nothing;
  - a font file is the browser's for a week (`customHttp.yml`). A week and not a year, since a file's address does not change with what is in it;
  - the waiting list's script holds the first paint (`blocking="render"`), so the form is painted once, as it stays, where its card changed height by some 12 px when the script ran after the paint. A browser that does not know the attribute does as before.
- **Measured.** A walk of twelve page changes in headless Chromium, summing what moved: on the live site every change moved something (0.004 to 0.012 a change); on this build, served as Amplify serves it, none did, with and without the week.
- **Left out.** The other files (style sheets, pictures, scripts) are still asked for again on every page: they hold the paint or have their room kept, so nothing moves for them. A first visit ever, with nothing kept, can still show the fallback font for a moment in a browser that does not wait for what the head asks for. Safari and Firefox were not opened. Whether Amplify adds the fonts' header to those of every file, or puts it in their place, its documentation does not say: it is read from the live answers after the first deploy.

## 45. Swedish offered (2026-11-22)

The maintainer's word of 22/11/2026: the Swedish version is with a native speaker for proofreading, and the change that offers it is to be ready for the text. 40 named three conditions for offering it; this is where each stands.

- **Offered.** `HIDDEN_LOCALES` is empty: the switch shows FI, SV and EN on every page (FI, EN and SV since 22/11/2026, the maintainer's "swap FI / EN / SV"), in the order of `LOCALES`, and the rule that hid the Swedish label is gone from the style sheet. A link ending in `#sv` still chooses Swedish, as `#fi` and `#en` choose theirs. The set and its checks stay for a language that is built before it is read.
- **The native reading.** A native speaker read every Swedish page and the shell's Swedish words in `src/i18n/ui.ts` on 22/11/2026, in a document of all the site's Swedish text. Four changes came of it: two definite forms ("anmälningarna") on the help and the deletion pages, "skicka e-post" for "skriva" on the deletion page, and a fuller sentence about identification on the technical details' page, which now names strong electronic authentication, the Finnish Trust Network (FTN) and Telia as the provider of the brokering service, where the English says less. Every Swedish page carries `reviewedBy` in place of `machine: true`. It says `native speaker`, not the reader's name: nobody is named who has not asked to be (`CLAUDE.md`, rule 5; the maintainer, 22/11/2026).
- **The waiting list.** The service has Swedish pages of its own since kuutti-ry/kumpa-app#748, so the Swedish form's `sv` is accepted.
- **No legal text in Swedish**, as in 40: the Swedish legal page names each text and links to its original.
- **Three languages in the switch, one row on a phone.** Three labels of 44 px, the name and the menu's button are wider than a window of 360 px or less, and the menu's button fell to a row of its own. Up to 376 px wide a label is 32 px wide and still 44 px high, so the header stays one row down to 320 px, in both looks. Not a smaller name or no seal instead: the name is what the header is for.
- **The header's links give way at large text.** With text at twice its size the name, the three links and the switch were wider than a window of 768 px, by 33 px in Finnish. The name and the switch keep their width and the links between them wrap. Swedish chosen through `#sv` ran over there before this too, by 8 px.
- **Measured.** Eight pages in the three languages at seven widths from 320 to 1440 px, at the text's own size and at twice it, in a build with Saiga, against `main` built the same way: nothing runs past the window that did not on `main`, and the five that did at 768 px no longer do. What `/si/` runs over at twice the text size is `main`'s own and unchanged.

## 46. The snowflake, /si/'s mark (2026-11-22)

Withdrawn the same day (48): the mark and its files are gone.

The maintainer's word of 22/11/2026: the designers' snowflake, the navy one, goes before the name in the header and into the icon; then "we do the /si/ website". It is the mark of the `/si/` copy (41), and the site keeps the seal (7) for as long as it is the site.

- **The drawing.** The designers gave the mark as pictures, not as lines: navy (#0C0C1D) on transparency, 5817 x 6157 px, and a darker navy (#050418) on off-white. `public/si-art/mark.svg` is the transparent one traced into a single path, its edge where the picture is half opaque, kept to within 0.6 px of it, in a square of 1,000 units. Drawn again at 1,000 px it differs from the picture by 0.2 of 255 on average, all of it at the soft edges. The designers' own lines replace it the day there are some. Its colour is the picture's navy, beside the name in the look's ink (#19083E).
- **The header.** The mark stands before the name at 1.2 times the name's size, so it grows and shrinks with it: 34 px on a phone, 46 px at 1,000 px and at most 50 px. In a window narrower than 21.5rem (344 px at the text's own size) the mark, the name, the three languages and the menu's button are wider than one row; there the mark steps aside, and the name and the row stay, as in 45. Measured at every width from 320 to 1,700 px, in the three languages, with the text at its own size, at one and a half times it and at twice it: the mark makes no header taller and no page wider than it is without it.
- **The tab.** `public/si-art/favicon.png` is the mark in black on transparency (the maintainer's "favicon, transparent, black"), 392 px with a margin of 3 %. At 16 px its thin forked arms are a blur in any drawing; at 32 px it reads. On a dark tab strip a black mark is faint.
- **A home screen and a link's preview.** `public/si-art/apple-touch-icon.png` (180 px, a margin of 12 %) and `public/si-art/share.png` (392 px, a margin of 10 %) are the mark on white: iOS puts a transparent icon on black, and a messenger in its dark theme does the same to a preview.
- **Only /si/.** The header's picture, the icon, the touch icon and the share image follow the page's look, and `pnpm check:site` holds every page to its look's. The home page of `/si/` keeps its own picture, which never had the seal. Like the other files the browser or a messenger keeps by their address, the icons and the share image are named with a fingerprint (7).

## 47. The legal texts in Swedish, by machine (2026-11-22)

The maintainer's word of 22/11/2026: the bylaws, the terms of use, the privacy policy and the DPIA summary in Swedish by machine, as the Finnish ones are, the bylaws the other way round, from their Finnish original, and each saying so. It replaces "no legal text in Swedish" of 40 and 45.

- **Four translations.** `src/content/legal/sv/` holds the four, `binding: false` and `machine: true`: the terms, the privacy policy and the DPIA summary from their English originals, the bylaws from the Finnish text that was registered, in the words of the Finland-Swedish model bylaws where the Finnish has the model's. The originals bind as before.
- **Each names its original.** A translation opens with its status and a link to the original that takes precedence, and the link names the original's language from the text, since Swedish translates from both: "Maskinöversättning. Originaltexten på finska har företräde." on the Swedish bylaws, "… på engelska …" on the other three. The Finnish and English sentences say what they said in a form that takes the language too ("Alkuperäinen, englanniksi kirjoitettu teksti on ensisijainen.", "The original in Finnish takes precedence."), as every translation of a sentence names the same values as the English. `pnpm check:site` holds every translation to naming its original's language. The Swedish one was read by the native reader of 45 without the language: it is the one changed word of that reading.
- **The sensitive answers in English.** The app has no Swedish wording of the consent and asks a Swedish reader in English, its Swedish falling back to English. The Swedish privacy page shows the English wording, said as "Lydelsen på engelska (bindande)" and marked as English, heading and all (`pnpm check:site` holds the mark), under an id of its own, so that the version's anchor stays where the app links to it. No Swedish wording is written for it: a consent's wording is the app's own.
- **Every legal text in every language.** `scripts/check-content.ts` holds it, and the names a text gave a language it was not written in (`listing`) are gone, with the page that said it was not available there.
- **Versions.** Only the binding wording is fingerprinted, so no consent version moves. A new version of the terms or the privacy policy changes its Swedish text with its Finnish one, since a text names one version in every language.
- **Before a native reading.** The texts wait for a native reader as the Finnish ones do (`docs/translation-review.md`). One word first: "årsredogörelsen" in the bylaws' agenda of the annual meeting, for the Finnish "vuosilaskelma", has no settled Swedish name in the model bylaws.

## 48. The home of /si/ in the designer's order, and the snowflake taken off (2026-11-22)

The maintainer's words of 22/11/2026: "in mobile view, reorder, as she suggests", with the designer's two arrows on a phone's picture of the `/si/` home, read with him as the picture first and the button after the opening words; and, later the same day, the snowflake off everywhere.

- **The order.** On the home of `/si/`: the name, the picture of the two people, the opening words, "Explore the app", the waiting list, and how the address is used. Before, the picture and the button came last, a whole form below the words they belong to.
- **One order, in the page itself.** The parts are in that order in the markup, so a keyboard and a screen reader go the way the eye does, and no style moves anything. From 44rem the picture stands on the right as before, beside the name and the words, which stay where they were to the pixel; the button is above the waiting list there too, and the list begins its height lower, since a button that only a style had moved back under the form would be reached before the form it is seen after. The designer's wide drawing has no such button, so its place there was ours. `pnpm check:site` holds the order in every language.
- **Only /si/.** The site's own home keeps its markup and its order; its built pages are the same files as before.
- **The snowflake is gone.** 46 is withdrawn whole: the header of `/si/` is the name alone again, as the design has it, and its tab, its link previews and a home screen show what the site's do (7). `public/si-art/mark.svg`, `favicon.png`, `apple-touch-icon.png` and `share.png` are removed, with the check that held each look to its mark. A drawing of the icon that turns white on a dark tab was made for the same change and went with it, unpublished.

## 49. The copy of 41 once more under /si2/, in a softer yellow (2026-11-22)

The maintainer's word of 22/11/2026: a `/si2/` version of the site, without touching the site or `/si/`. It is `/si/` with its lime made lighter and a little dirtier, as he asked of a try the same day, so that the two can be looked at side by side. Like 41, it is a try for the team, not a decision about the site's look.

- **The same pages and the same look but one colour.** `src/pages/si2/[...path].astro` builds every page of `routes()` again under `/si2/`. Its pages wear the classes `si si2`, so `si.css` draws them whole, and `src/styles/si2.css` takes `si.css` in and then changes only the yellow and the drawings that carry it: `#F6F593` where `/si/` has `#E1FE22` (and `#E4FE22` in one drawing). The ten files that carry it are in `public/si2-art/`, each drawing differing from `/si/`'s in that one colour. Links stay inside `/si2/`, no page of it is indexed, the sitemap leaves it out, and nothing links to it, as for 41.
- **The front page's two pictures, cleaned.** Emma's picture had rays of the design baked into the photo, offset under the drawn ones, and they showed as a lime edge above her; `/si2/`'s picture has none. The man's picture had a sliver of the design's lime under his shirt's hem; it is taken out as a matte, the hem's own colour kept. `/si/` keeps both as they were.
- **More contrast.** On `/si/` the front page's form keeps its lime shape when more contrast is asked for, since the rule that draws it there outranks the one that takes the colours away. On `/si2/` it steps back as `si.css` says the colours do.
- **Untouched.** The site and `/si/`: built from `main` and from this change, every file outside `/si2/` and `/si2-art/` is the same, byte for byte.

## 50. The app page of /si/ in the designer's order, and no children among the reports on Help (2026-11-22)

The maintainer's "fix this one here too" of 22/11/2026, with the designer's note on `/si/app/`: on a phone the heading, the picture, then the waiting list; and her question about Help's "moderators handle reports about children first": there are no children in the app, so it is not said like that.

- **The order.** On the app page of `/si/` and `/si2/`: the title, the picture of the phone, the waiting list, and how the address is used. Before, the picture came after the whole form. As in 48, the parts are in that order in the markup and no style moves anything on a phone; from 52rem the picture stands on the right beside the title and the list, which are where they were to the pixel at the text's own size. `pnpm check:site` holds the order in every language.
- **Only the copies.** The site's own app page has no picture and keeps its markup.
- **Help.** In the three languages the sentence ends at "within 24 hours". A reader of Help met children there with nothing before it to say why; the link to the child safety standards stays in the same paragraph.
- **The child safety standards keep it.** That page is the one the stores ask for, and there the sentence stands under "Adults only" and the prohibitions, where it reads as what it is. Its words are unchanged. Withdrawn the same day on the maintainer's "cleanup, no children anywhere": the sentence ends at "within 24 hours" there too, in the three languages. The page itself stays, with its title and its prohibitions, since the stores ask for it.

## 51. The name in a circle as the icon (2026-11-22)

The maintainer's word of 22/11/2026: the website's favicon from the folder of logos he gave, the name "Kumpa" in navy (#0C0C1D) on an off-white circle (#FFF6F0). It takes the seal pup's place in the tab (7), on the site and on its `/si/` copies alike.

- **Three files, as given.** `public/favicon.svg` is the drawing, for the browsers that take one, with a title added, which the linter asks of every drawing. `public/favicon.png` is the same circle at 48 px, for those that do not. `public/apple-touch-icon.png` is the name on an off-white square of 180 px, since iOS rounds the corners itself and puts a transparent icon on black. The site had no touch icon before.
- **Named by their fingerprints**, like the icon before them (7), so a browser fetches the new one by itself.
- **The share image stays.** A link's preview still shows the seal pup's face (`public/kuutti.png`): only the icon was asked for.
- **Small.** Five letters across 16 px are a shape more than a word; at 32 px the name reads.

## 52. The look of /si/ is the site's (2026-11-22)

The maintainer's word of 22/11/2026: "move the website under /si/ as main, without that extra piece (replacing the original one)". The try of 41 is the site: every page at its own address wears the look of Sini's design, and the look the site had is gone from its pages.

- **The same pages.** Each page is built as its `/si/` twin was: the same markup, apart from links that no longer carry `/si/` and the search engines' leave, which a page of the site has and a try had not. Compared as pictures with the `/si/` pages of the day before, 16 pages at 320, 390, 1,000 and 1,440 px and in the dark scheme: not a pixel apart. The page for an address that is not there wears the look too.
- **/si/ leads on.** An address under `/si/` redirects to the page itself, so the links the team passed around still open. Nothing else links there and no search engine was let in.
- **/si2/ is removed**, on his "Remove /si2/" the same evening: the softer yellow of 49 with its style sheet, its pictures and the rewriting of a copy's links. Its addresses lead on as `/si/`'s do.
- **What the old look leaves behind.** The home's and About Us's old markup and the component that drew the old About Us are removed. `src/styles/global.css` is still the sheet under `si.css`, with rules the look overrides, and `src/lib/saiga.ts` still knows the old look's first fonts: the two sheets become one, and those go, in a change of its own, since every rule taken out has to be shown to move nothing.
- **Unchanged.** The tab's icon (51), the share image and the header's seal file, the texts, the scripts and the policy. `pnpm check:site` holds every page to the look and each `/si/` and `/si2/` address to its redirect.


## 53. The register's entry in the reader's language (2026-11-22)

The maintainer's word: YTJ's page has the site's three languages, so match them. "About Us" links to the association's entry with `?lng=fi`, `?lng=sv` or `?lng=en`, the language of the page the link is on (22 set the link).

- **Tried, not promised.** YTJ documents no such parameter: it is how the library behind its page reads a language, and each of the three was opened and read on 22/11/2026. If YTJ stops reading it, the link still opens the entry, in Finnish.
- **Finnish says so too.** YTJ keeps the language a link asked for in the reader's browser, so a bare address would show a reader who once came from the Swedish page Swedish again.

## 54. Room round the dot between links (2026-11-22)

The maintainer's word: a space before and after each dot between links. Where a row of a page is links with a dot between them (About Us's two rows, the app page's, For the media's), the dot stood 4 px from each: a space of Saiga is narrow, and the arrow of a link that leaves the site made it look like none.

- **In the page's making, not in the texts.** `pageHtml` wraps a dot that stands between two links (`.between`), and the style sheet gives it 0.3em on each side: 8.5 px from each link at the text's own size, and growing with it. The Markdown keeps its plain " · ", so a new row gets the room without anybody remembering a special space, and a dot anywhere else is as it was.
- **Looked at** in a build with Saiga, in English on About Us, at 800 px and at 320 px, where the row wraps as before and nothing runs past the window.

## 55. Where Kumpa was written about (2026-11-23)

The maintainer's word: it is time to say that Helsingin Sanomat wrote about Kumpa, with room for more. "For the media" has a part "Kumpa in the media" before its source material, so About Us has it too.

- **An entry** is a paragraph: the outlet's name in words, the day, what kind of piece it is and its language where the page's is another, then the piece's own headline as the link. Newest first. A new piece is one paragraph in each language's `about/media.md`.
- **The headline as printed.** The first piece is about two Finnish non-commercial dating apps and its headline is about the other one's maker. It stays as the paper wrote it: the part says Kumpa was written about, not that the piece is Kumpa's.
- **No logo, no picture, no quote.** A paper's logo is its trademark and its pictures and text are its own; the site loads nothing from elsewhere anyway (rule 1). The piece is for subscribers, and the link says nothing else.
- **Not a list.** A list on this page is the ticked facts, and a tick beside a headline would read as a claim.
- **Swedish.** The Swedish page's new words are an agent's, so the page says `machine: true` again until a native speaker has read them (rule 4; 45 had it read).
- **Later.** A page of its own, and a line on the home page, when there are about five pieces.

## 56. The postal address beside the business ID (2026-11-24)

The maintainer's word of 24/11/2026: put the association's postal address on About Us, right by the business ID, so the register's details are on the site together. The Finnish-first site of 36 had dropped it from the footer, "Contact" and About Us, so the site showed it only inside the legal texts.

- **Where.** The paragraph on the association in each language ends with the business ID and then the address: "Tontunmäentie 22 E, 02200 Espoo, Finland", in Finnish "Tontunmäentie 22 E, 02200 Espoo", in Swedish "Tontunmäentie 22 E, 02200 Esbo". It is the register's form (12, 15), with no-break spaces in "22 E" and the postal code.
- **Once.** The line written twice of 19 ("22 E" and "22E") was for the footer and "Contact", which no longer carry it; a sentence of prose has the register's form only.
- **Swedish.** The sentence is an agent's, so the Swedish page says `machine: true` until a native speaker has read it again (rule 4, as in 55).
- **Unchanged.** The footer, "Contact" and the legal texts.

Set aside by 57 (09/12/2026): the address is off About Us; the legal texts keep it.

## 57. Laura on the team, and the postal address off About Us (2026-12-09)

The maintainer's word of 09/12/2026, in two parts: Laura joins the team as Marketing Advisor, by name after him and Olli, with her LinkedIn and `laura@kumpa.fi`; and the postal address leaves About Us again. It stays in the legal texts, where it must be: the terms and the privacy policy name the controller at its address (29).

- **Laura.** Twelve people now. Her role is "Markkinoinnin neuvonantaja" in Finnish and "Rådgivare i marknadsföring" in Swedish, an agent's words, as "Tekninen neuvonantaja" was; the one word "Marknadsföringsrådgivare" ran past a 320 px screen. Her face is cut as 25 says, but her photo is a close portrait: its whole width holds 1.48 times the face's height where the others have 1.85, so her face is a little larger in its circle. It sits a little lower (0.55 of the way down, not 0.5), so that her eyes are on the others' line. A looser photo would match exactly.
- **The address.** The paragraph on the association ends with the business ID in each language and says only that the association is in Espoo. No ordinary page carries the address; the legal texts keep it, their versions unchanged.
- **Unchanged.** The rows of faces: 42's counts were picked for a team of eleven or twelve.

Set aside in part by 60 (16/12/2026): Laura is "Laura P", and her face is `public/team/laura-p.jpg`.

## 58. Etelä-Saimaa under Helsingin Sanomat (2026-12-13)

The maintainer's word of 13/12/2026: add Etelä-Saimaa's piece of that day to "Kumpa in the media", under Helsingin Sanomat's. It is an entry of 55 in every way but its place: it was published later, so 55's "newest first" would have put it on top, and his word puts it second.

- **The headline as printed.** Like Helsingin Sanomat's, the piece is about Pihka.app and Kumpa, and its headline names Pihka.app's maker. The link quotes it as the paper printed it. That cites the piece; it doesn't name him as one of us (rule 5).

## 59. Code from Finland's member badge (2026-12-13)

The maintainer's word of 13/12/2026: Kuutti ry is now a full member of Code from Finland. The footer shows the members' round badge: the English one on the English and Swedish pages, and the Finnish one on the Finnish pages.

- **The files.** In Code from Finland's media bank, the round badge without a member line is in the folder "YRITYSJÄSEN Koodia Suomesta -merkki". The others are for community members (24), supporting members, and the carbon-neutral mark. `public/badges/code-from-finland.png` is that folder's `codefromfinland_blue.png`, and `public/badges/koodia-suomesta.png` is its `koodiasuomesta_blue.png`. Both are drawn as they are, in their single blue, scaled from 1000 to 300 px (the badge is 60 px, larger only with larger text). They are written fresh without metadata, about 35 kB each. The folder has no SVG, only PNG, PDF and EPS, so each is a picture and not shapes. The community member badges of 24 are removed.
- **The words.** The alternative text is "Code from Finland member", "Koodia Suomesta – jäsen" and "Code from Finland – medlem". The badge itself says only the association's name.
- **Unchanged.** Its place at the end of the footer's line, its size, and where it leads (24).

## 60. Laura E on the team as Ambassador, and Laura P (2026-12-16)

The maintainer's word of 16/12/2026: Laura of 57 becomes "Laura P", and a second Laura joins the team as "Laura E", an Ambassador, with her face centred as the others' are, her Instagram and `laura.elomaa@kumpa.fi`. She has no LinkedIn.

- **The names.** Two first names alike are told apart by the family name's initial, on his word. Everybody else keeps a first name only (25). By name, "Laura E" comes before "Laura P", after Jaakko and before Nanna.
- **Laura E.** Her role is "Lähettiläs" in Finnish and "Ambassadör" in Swedish, an agent's words. Her face is cut as 25 says from the photo she gave, a square portrait of 1,147 px: its whole width holds 1.71 times her face's height where the others have 1.85, so her face is a little larger in its circle, as Laura P's is.
- **Instagram, a person's mark.** It is the footer's Instagram mark (Simple Icons, CC0), after GitHub and before the e-mail, with words for a screen reader ("Laura E on Instagram", "Laura E Instagramissa", "Laura E på Instagram"). Only somebody with an Instagram address in `TEAM` has it.
- **Laura P.** Her face moves to `public/team/laura-p.jpg`. Nothing else of 57 changes.
- **The rows of faces.** Thirteen faces leave one alone on the last row at every count of 42, where twelve filled every row. Only seven to a row would avoid it, and a row of seven does not fit at any width: a column must stay 9rem wide. The counts stay as they are.

## 61. Lisa on the team, in Social Media & Content (2026-12-16)

The maintainer's word of 16/12/2026: Lisa joins the team, with her face in focus as the others' are, her LinkedIn and `lisa@kumpa.fi`. Her role is "Social Media & Content", his words after a first "Markering".

- **Lisa.** Fourteen people now, Lisa after Laura P and before Nanna. Her role is "Sosiaalinen media ja sisältö" in Finnish and "Sociala medier och innehåll" in Swedish, an agent's words. Her face is cut as 25 says, from a studio portrait with room round her face, so it takes 1.85 times her face's height as most of the others do.
- **The rows of faces.** Fourteen fill every row of two on a phone, and leave two faces on the last row of three, four or six. Only seven to a row would fill every row, and no width holds seven (60). The counts stay.

## 62. A page of links of the site's own (2026-12-18)

The maintainer's word of 18/12/2026: the address a profile elsewhere carries leads to a page of the site, `/linktree/`, and no link service is used. Such a service would stand between a profile and the site and see everybody who comes through. The page is to look and work as such a service's page does: "a clone basically", after the example he named.

- **The layout, measured from the example.** A column of 580 px that is the whole screen on a phone and, from 40rem, a card with round upper corners on a backdrop, 40 px under the window's top. In it, from the top: the language switch at its end, the name in its circle (51) at 96 px, the name at 24 px, a line about the app, the channels' marks in a row, then the links, each a pill 64 px high with a round picture of 48 px at its start and its words in the middle, 14 px apart. The small print closes it: the way to the site's home, then Contact, Privacy and Terms. The sizes are in rem, so they grow with the reader's text.
- **The colours are the look's.** A cream card on the soft lavender, each pill with the look's line and drop, the first in lime: it is the waiting list, what the page is for.
- **What it holds.** The waiting list, how Kumpa works, who we are and how to become a tester, and in the row Instagram, TikTok and LinkedIn. His word the same day: no articles from the press there; they stay on "For the media" (55, 58). And his word: icons, the channels' in a row of their own as the example has them, and pictures on the links.
- **The pictures.** The site's own (rule 1): the home page's photo for the waiting list, and the app page's three drawings for the rest. A page's text holds no picture (`scripts/check-content.ts`), so `src/lib/links.ts` gives a link its picture by where it leads; a link to anywhere else stands without one, as some of the example's do.
- **The code for a phone.** From 62rem the window's corner shows the page's own address as a QR code, under "View on mobile", as the example does. It is a file, `public/links/qr.svg`, drawn once with lean-qr, the library the app's `scripts/qr.ts` draws its codes with, at error correction M, in the look's ink with nothing behind it; the backdrop is its quiet zone. It was read back from the page as drawn. A new address for the page needs a new file.
- **Its text.** A page like any other, `src/content/pages/<language>/linktree.md`: the line about the app, a paragraph that holds only the channels' links, and a list whose every item is one link. The Finnish and the Swedish are an agent's words (rule 4). The waiting list's link leads to the form on the home page, in the reader's language.
- **What it leaves out.** The site's header and footer: the switch stands in the card, and the small print names the footer's pages, without the member badge (59). The example's buttons for sharing the page or a link: they would need a script, and the site has three (rule 1). Search engines are told to leave the page alone and the sitemap does not name it: it is for a profile's link, and the home page is what a search should find.

## 63. The manifesto has a page (2026-12-19)

The maintainer's word of 19/12/2026: the association's core principles, its manifesto, stand on a page of their own, `/manifesto/`. "Manifesto" is the English word for it; a manifest is a ship's list of cargo.

- **Its text.** Thirteen principles as the maintainer gave them, an ordinary page (`src/content/pages/<language>/manifesto.md`): each principle a list item that opens with its name in bold, as "For the media" writes its facts, with the way to the bylaws and to the code under them. The religion line says the association is independent of every religious community and respects every religion and belief, and having none, equally, so that it reads as no stand against religion. The research line says taking part is always optional.
- **Research, as it is** (rule 6, and 31). His text said the association collaborates with universities. It has no research partner, so the page says what section 2 of the bylaws says, that it supports such research, and that it is open to working on it with universities. An agent's reading, his to change.
- **The Finnish and the Swedish** are an agent's words (rule 4), in the bylaws' own terms where a principle repeats them.
- **Where it is found.** By its address only, the maintainer's word of the same evening: "it's a separate page available only via direct link". No page of the site links to it, the sitemap does not name it and it tells search engines to leave it alone, as the page of links does (62); `src/lib/address-only.ts` names the two and `pnpm check:site` holds all three. For an hour About Us linked to it beside the bylaws and the sitemap named it, an agent's additions, taken out on that word.

## 64. Antonina on the team (2026-12-21)

The maintainer's word of 21/12/2026: Antonina joins the team as a Volunteer, with her face cut for the site and for Google Workspace, her LinkedIn and `antonina@kumpa.fi`. She has no GitHub.

- **Antonina.** Fifteen people now. By name she comes first after him and Olli, before Denis. Her role is "Volunteer", his word after a first "Marketing". Her face is cut as 25 says, at 1.85 times her face's height, from a square portrait of 1,254 px.
- **The rows of faces.** Fifteen fill every row of three, leave one face on the phone's last row of two, and three on the last row of four or six. The counts stay.

## 65. Nearly twenty volunteers (2026-12-21)

The maintainer's word of 21/12/2026, on the People page's "about fifteen volunteers": the team is at least the faces on the site plus three. With fifteen faces that is eighteen or more.

- **The words.** People and For the media say "nearly twenty" where they said "about fifteen": "lähes kaksikymmentä", "nästan tjugo". The Finnish and the Swedish are an agent's words, so the Swedish People page, read by a native speaker on 22/11/2026, says `machine: true` again (rule 4).
- **When the faces change**, the number is looked at again by the same rule.

Set aside in part by 75 (02/01/2027): with seventeen faces the words are "about twenty".

## 66. What Kumpa knows about you, in plain words (2026-12-26)

The maintainer's word of 26/12/2026: what the app does with a person's identity, and what happens when the rules are broken, is explained on the website in plain words, beside the terms and the privacy policy. He chose questions and answers, the address `/app/how-it-works/`, a shorter text than the first draft, and one line on Help leading to it.

- **What it is.** An ordinary page in three languages, `src/content/pages/{fi,sv,en}/app/how-it-works.md`: nine questions a person might ask, each a heading, so each has an address of its own. It is not a legal text. It has no consent version, and its first lines say that the privacy policy and the terms are the ones that count.
- **What it may say.** Only what the legal texts and the app already say. Each answer was checked on the day against the app's specifications and records (`features/safety/sanctions.feature`, `features/safety/automatic-shadow-bans.feature`, `features/identity/re-registration.feature`, ADR-024, ADR-033). Its numbers are the legal texts' own, except "within a week" for a moderator's look at an automatic hiding, which is the app's `auto_shadow_ban_review_hours`. A change to any of these in the app changes this page.
- **The words.** English says "fingerprint" for the identifier computed from the identity code, with "of your identity code" wherever it stands alone, since Help says "fingerprint" of the phone's lock. Finnish and Swedish say "tunniste" and "identifierare", as the privacy policy does. A hidden profile is described in the app's own words for it.
- **Where it is linked.** From Help only, his word. The App page does not link to it. Its trail is Home / App, as Help's is: `PageView.astro` gives that trail to any page under `app/`.
- **Machine-written.** The Finnish and the Swedish are an agent's words. The Swedish Help page, read by a native speaker on 22/11/2026, says `machine: true` again for its new line (rule 4).
- **Left out.** How long a hiding lasts beyond "until a moderator lifts it", and the thresholds of the automatic rules, which are public in the app's repository and can change in its panel.

## 67. A page is not dragged sideways in Safari either (2026-12-26)

The maintainer's word of 26/12/2026: do the fix that the check of the plain-words page proposed (site PR #107, which holds 66).

- **What was wrong.** The strokes beside a headline hang 0.86em past its last word and take no room in the line. Where a heading's last line ends near the window's edge they reach past it. The look meant them to be cut off there, with `overflow-x: clip` on the body, and Chromium did cut them. Safari on an iPhone let the page be dragged sideways to them: `/delete-account/` in English on a window 402 points wide, by 13 points.
- **How much.** Main's pages were measured in Chromium: 18 pages, three languages, text at 100 % and at 200 %, every sixth width from 320 to 1,700 px. Of 24,948 measurements 573 had something past the window, by up to 55 px, on 25 of the 54 pages and languages at ordinary text size.
- **Why.** A browser gives the body's overflow to the window when the root says nothing of its own. The window then keeps what was cut within reach of a drag in Safari.
- **The fix.** `html.si` says `overflow-x: clip` too, so the body's clip stays with the body. Nothing is drawn differently: a heading wraps where it did, and the strokes end where the window ends, as they already did in Chromium. Measured again, none of the 24,948 has anything past the window. In the iPhone simulator (iOS 27) the same drag leaves the page where it is, and the page still scrolls up and down with its header in place.
- **What is cut.** Only the strokes. The right edge of every element was compared with the window's, at both text sizes and every width measured: after this change none reaches past it. The privacy policy's tables scroll inside their own box.
- **Two places fixed with it** (the maintainer's word of 26/12/2026: both in this change). Each showed only with the text at 200 % on a narrow window.
  - The names in the service status. "Databasuppdateringar" and "Databasanslutning" ran up to 55 px past their card on a window narrower than 375 px, and the card cut them off, in every browser. A name now breaks where its row ends, with a hyphen where the browser knows the language's: `overflow-wrap: anywhere` and `hyphens: auto` on the name.
  - The home page's button in Finnish. Its text was already on two lines, and the pill around "sovellukseen" was 14 px wider than a window of 320 px. A pill's sides are now `min(1.4rem, 7vw)`: 1.4rem at ordinary text size on any window of 320 px or wider, and less only where the text is large and the window narrow. The status's "check again" is the same pill and follows.
- **What moved.** Nothing at ordinary text size: on the three pages that have a pill or the status, the box of every element is the same before and after at every width measured. With the text at 200 % the pills' sides are narrower on a window under 640 px, a long name takes two lines, and what stands below them moves with that.
- **Held by** `scripts/sideways.ts`, run by `pnpm check:site` over a build's style sheets: the one that draws the look says the clip for the root and for the body, each outside any condition. CI measures nothing in a browser.
- **Not looked at.** Firefox, Safari on a Mac, and a real iPhone.

## 68. A link to an earlier version opens that version (2026-12-29)

The maintainer's word of 29/12/2026: do this change (kuutti-ry/kumpa-app#911). It sets aside 32's "A build of the app that still links an earlier version's anchor on the text's page lands at the top of the text in force".

- **Why now.** The app links the text at the version it carries, for example `/legal/privacy/#privacy-2026-12-1`. From kuutti-ry/kumpa-app#915 the app's API goes on accepting an earlier version for a while, so somebody whose app cannot be updated yet agrees to that version, and the link has to show it and not the one after it.
- **How.** The terms' and the privacy policy's pages name their earlier versions in `data-earlier`, the sensitive answers' among the privacy policy's. `public/language.js` leads a link that names one of them to the same anchor on `/legal/earlier/`, in place of the page in the browser's history, so Back does not come round to it. Any other name stays where it was, as before.
- **What it looks like.** As a link straight to the earlier page always has: the version that counted is open, under the Finnish page's headings, and the language chosen in the tab is kept for the rest of the site. Without scripts the link lands at the top of the text in force, as before.
- **Held by** `scripts/language.test.ts`, which runs the script, and `pnpm check:site`, which wants every version but the newest named on its text's page. No text, version or `versions.json` changes.

## 69. Photos and the voice answer, in plain words (2026-12-29)

The maintainer's word of 29/12/2026: `/app/how-it-works/` says who checks a photo, and who listens to a voice answer, which comes to the app the same day (kuutti-ry/kumpa-app#910).

- **What is new.** Two questions, so the page has eleven. The answer on deleting an account names the voice answer.
- **What was wrong.** The page said that moderators see photos as other users do. They also see the ones waiting for a decision and the ones their owner has hidden, so it says so now.
- **Checked against** the app's ADR-006 (the photo check, §8 on hidden photos), ADR-031 §10 (a photo in a conversation) and ADR-086 (the voice answer), and its `docs/flows/photos.md` and `docs/flows/voice.md`.
- **The order.** The privacy policy has to name voice recordings and the speech recognition before this page does, since the page explains the policy.
- **Machine-written.** The Finnish and the Swedish are an agent's words (rule 4).

## 70. A new version of the terms or the privacy policy needs no change of the app (2026-12-29)

The maintainer's word of 29/12/2026 (kuutti-ry/kumpa-app#911). It sets aside, for these two texts, 14's "The two repositories agree through one file" and "The site leads". For the sensitive answers both stand.

- **What was wrong.** The app carried the version of each text. After a new one, an app that had not been updated could not agree to it, and the person was locked out with nothing to press.
- **How it is now.** The app links to the newest text here. Its API reads `/legal/versions.json` every few minutes, keeps the last versions it read, and writes the version into each agreement. When the version changes, everybody is asked to agree once more, in the app they have.
- **So the merge is the moment.** A new version of the terms or the privacy policy asks everybody again within minutes of its deploy. No pull request of the app's stands in between any more.
- **The site's check.** `pnpm check:app-versions` holds only the sensitive answers' version, the one wording the app still carries (`KINDS_IN_THE_APP` in `src/lib/consent.ts`). It passes with the app as it is today and after the app's change, so this one goes first.
- **The app's short summaries are looked at by hand.** The app's Settings show a summary of each of the two texts, without a version, over the link to the full text here. Nothing compares them, so whoever writes a new version reads the summary too (`legal.terms.summary` and `legal.privacy.summary` in the app's `messages.yaml`) and asks for a change of the app if it no longer holds.
- **What stays.** The versions, their rows and fingerprints, the kept earlier texts and their anchors, and `versions.json` itself. No text and no version changes.

## 71. The consent for sensitive answers is a list, and religion is used for matching (2026-12-31)

The maintainer's words of 31/12/2026 (kuutti-ry/kumpa-app#960): a deal-breaker on religion comes to the app; "religion and politics CAN be shown on the profile, if they chose so"; and the sensitive answers are listed as the designer, Gaiane, draws them.

- **The consent, `2026-12-1`.** The wording before it said that the parties and the religion are shown on the profile and that whom one seeks is used for matching. Now each of the three has a line of its own that says whether the profile shows it, and the text says that religion is used for matching whether or not it is shown, that others can filter by it, and that somebody may be able to infer it.
- **The privacy policy, `2026-12-4`.** Its row on the explicit consent and its sentence on withdrawing it say the same.
- **Everybody is asked again**, for both, and matching waits for the answer. For the privacy policy that is within minutes of the merge (70). The app's CI holds its consent to this site's newest, so the app's change follows the merge here at once (14).
- **The list is Markdown's own** in `src/content/consents/`, and the app draws the same characters as a list. A line reads "- name: what the profile shows".
- **Machine-written.** The English binds; the Finnish and the policy's Swedish are an agent's translations.

## 72. Diana on the team, as Graphic Designer (2027-01-01)

The maintainer's word of 1/1/2027: Diana joins the team as Graphic Designer, with the face in focus as the others' are, a LinkedIn, a GitHub and `diana@kumpa.fi`.

- **Diana.** Sixteen people now. By name Diana comes after Denis and before Egor. The role is "Graafinen suunnittelija" in Finnish and "Grafisk formgivare" in Swedish, an agent's words. The photo is cut as 25 says, at 1.85 times the face's height, from a studio portrait of 853 × 1,280 px.
- **The rows of faces.** Sixteen fill every row of two and of four, and leave one face on the last row of three and four on the last row of six. The counts stay.
- **"Nearly twenty"** still holds by 65's rule: sixteen faces and three more are nineteen.

## 73. The parties are used for matching, and the policy follows the new onboarding (2027-01-01)

The maintainer's words of 31/12/2026 and 01/01/2027 (kuutti-ry/kumpa-app#958): people can filter by the parties one could vote for, which needs a new consent first, here and in the app, with everybody asked again, and the wording says that a hidden party still counts.

- **The consent, `2027-01-1`.** The parties stand beside the religion: both are used for matching, whether or not they are shown, others can filter by them, and somebody may be able to infer a hidden one. Withdrawing erases the filters on both.
- **The privacy policy, `2027-01-1`,** says the same in its row on the explicit consent and in its sentence on withdrawing it. Since every version asks everybody, the rest of what the app changed goes into this one:
  - What has to be answered: the ages one seeks leave the list. Whether one has children, whether one wants them and whether one smokes are asked of everybody who joins, and are said apart from it: nobody who was there before is asked, and nobody is kept out for want of them. The first and the last can be answered with "Prefer not to say".
  - The words a person chooses for their gender in more detail are named among what they give. Nothing in matching reads them and nobody can filter by them: somebody could change their gender to find trans people that way, or to leave them out (the maintainer, 01/01/2027).
  - Some of the other answers count in matching while they are hidden, and others can filter by some of them and may be able to infer them. The policy said so of none.
  - A photo picked before the identification is sent to the association, checked and not kept (kuutti-ry/kumpa-app#959). The policy said that nothing was sent before it. The app keeps this check switched off until the policy says so.
- **Everybody is asked again**, for both, and matching waits for the answer to the consent. For the privacy policy that is within minutes of the merge (70), before the app that asks the new questions is out, so the two go out close together. The app's change follows the merge here at once (14).
- **Machine-written.** The English binds; the Finnish and the policy's Swedish are an agent's translations.

## 74. How Kumpa works, on the page that said what it knows (2027-01-02)

The maintainer's word of 2/1/2027: `/app/how-it-works/` also explains how the app works: how many likes and shooting stars there are, when somebody comes back, what one can filter by, why a filter asks for one's own answer, and how matching works. The maintainer settled the questions and read the text before its pull request was opened.

- **What is new.** Twenty questions under four headings: who you see, likes and shooting stars, filters, and when you match. The eleven of 66 and 69 stand below them under two headings of their own, each with the address it had. With thirty-one questions the page opens with links to its six parts.
- **The name.** The page is "How Kumpa works", "Näin Kumpa toimii" and "Så fungerar Kumpa" in place of "What Kumpa knows about you", which is now one of its parts. Help links to it by the new name, and still nothing else does.
- **What it may say.** What the app does, by its own register of decisions (`docs/decisions.md` in kuutti-ry/kumpa-app), checked against its code on the day. Every number here is one of the app's values, which its panel can change, so a change there changes this page: 10 likes a day, a star a week from Monday, 14 days a like waits, 30 people on the Later list, 30 unanswered likes, 30 days and a year after a pass, 90 days after a like or a conversation, 7 deal-breakers, 2 photos and 3 answered questions before a card is shown, 5, 15 and 50 kilometres, 14 quiet days and 10 waiting conversations.
- **When it goes out.** With the app's next update in production. The shooting star and "Your choices" are not in the one before it, and the 14 quiet days and the 10 waiting conversations are kuutti-ry/kumpa-app#856.
- **The 30 unanswered likes.** The app tells nobody that somebody is held back by them. The page says that the rule exists, since "everyone who fits" would not be true without it.
- **Telia.** The answer about the police says what Telia is: the company that provides the identification service.
- **Photos before the identification.** The answer about photos says that one picked before the identification is checked and not kept, and that no moderator looks at it then. It said that one can usually ask for that, which is so only afterwards.
- **The check of links.** `pnpm check:site` refused a link to a heading with an ä, an ö or an å, which Markdown writes encoded in the link and plain in the id. It reads the two as a browser does (`scripts/anchors.ts`).
- **Machine-written.** The Finnish and the Swedish are an agent's words (rule 4).

## 75. Josefiina on the team, in Marketing, and about twenty volunteers (2027-01-02)

The maintainer's word of 2/1/2027: Josefiina joins the team in Marketing, with a photo, a LinkedIn and `josefiina@kumpa.fi`. There is no GitHub.

- **Josefiina.** Seventeen people now. By name Josefiina comes after Jaakko and before Laura E. The role is "Markkinointi" in Finnish and "Marknadsföring" in Swedish, an agent's words.
- **The face.** The photo is a close portrait of 960 × 1,280 px with the face left of its middle, so a crop of 1.85 times the face's height (25) would leave the face at the side of its circle. It is cut at 1.6 times instead, from the photo's left edge: the face is nearly in the middle and a little larger, as Laura P's and Laura E's are.
- **About twenty.** By 65's rule, the faces and three more, the team is at least twenty, so "nearly twenty" no longer holds. People and For the media say "about twenty", "noin kaksikymmentä" and "ungefär tjugo"; the Finnish and the Swedish are an agent's words, and the pages say `machine: true` already.
- **The rows of faces.** Seventeen leave one face on the last row of two or four, two on the last row of three and five on the last row of six. The counts stay.

## 76. The whole site in three other palettes, to compare (2027-01-02)

The maintainer's word of 2/1/2027: the site goes up in three other palettes, at `/a/`, `/b/` and `/c/` after its own address, so that the team compares them as pages and not as swatches.

- **The three.** A is light: cream, purple, lime and coral. B is the same family on dark indigo. C is white with navy, blue, cream and pink. The colours and where each goes are `src/lib/palettes.ts` and `src/styles/palette.css`.
- **The site itself does not change.** Its pages, its style sheet and its pictures are the same files as before.
- **Every page is there**, in every language, word for word the same. `pnpm check:site` compares each page of a copy with the site's own and refuses a difference other than the colours. Links stay inside the copy.
- **Found by address only.** No page links to a copy, the sitemap names none, every page of one says `noindex` and names the site's own page as its canonical.
- **The forms and the status panel are the real ones.** An address given to the waiting list on a copy is on the waiting list.
- **The build.** `pnpm build` makes the copies after the site (`scripts/build-palettes.ts`). A style sheet cannot recolour a drawing that is a file, so each copy has its drawings made in its own colours (`src/lib/palette-art.ts`). The flat shapes behind the woman in the home page's photo are part of the photo: C has its own file of it (`src/palette-art/c/`), with the shapes recoloured and the person untouched. A and B have the site's.
- **Contrast.** Words hold 4.5 to 1 in all three, and a test counts it. In C neither white nor navy does on the blue, so nothing small is written on it. Who asks their system for more contrast gets the site's own high-contrast colours.
- **Until a palette is chosen.** Then the copies go, with this build step, and the chosen one becomes the site's look.

## 77. Two more palettes: one in a light theme and a dark one (2027-01-02)

The maintainer's word of 2/1/2027, after the team had looked at the three of 76: `/d/` and `/e/` are one palette in its two themes. Beige is the light ground, navy the dark one, and pink is the point colour in both.

- **Pink is small.** In C it was also the largest shapes: behind the woman, under that picture and on the drawn phone. In D and E those are blue, navy and beige, and pink is the way to the app, the like, and the strokes beside a headline.
- **What is chosen** is navy on the light theme and beige on the dark one, where A and B use lime.
- **The ground of D** is a lighter beige than the palette's own, so that a card and a panel show on it.
- **The pink is `#f02283`**, the designer's newest, in C too, which had `#f02b92`. C's drawn phone lost the few purple bars that were left in it.
- **The button to the app is read by everybody.** Navy on the pink falls to 3.1 to 1 for an eye without red cones, and white on it is 3.3 for one without green. So in C, D and E the button is a deeper pink, `#c81068`, with white words: 4.75 or more in every case. A's button has a darker purple for its words. A test counts this for the button, the ordinary words and the fills in lime's place, in every palette and for three kinds of colour blindness. The brighter pink carries no words.
- **The rest is as 76 says**: the same pages and words, found by address only, gone when a palette is chosen.
