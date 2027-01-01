import type { Pinned } from "./lib/consent.ts";

/**
 * Every version of each kind the site has published, oldest first, with the
 * fingerprint of the text it was published with (`pinnedText` in
 * src/lib/consent.ts, kuutti-ry/kumpa-app#208): the heading and body of the
 * language that counts (`countedWording`), and a legal text's status and
 * binding. From 2026-11-1 that language is English for the terms, the privacy
 * policy and the sensitive answers (docs/decisions.md, 29); the rows before
 * it pin a consent's Finnish and a draft's English.
 *
 * The newest row of a kind is the version its page carries, and the build
 * refuses a text whose fingerprint is not that row's: a changed text is a new
 * version, and a new version asks everybody again in the app, so a typo fix is
 * a new version too, or no change. A row is added at the end and never
 * changed or removed (`pnpm check:pinned`, against main's), and every row's
 * version keeps its anchor on its page (`pnpm check:site`).
 *
 * A new row of the terms or the privacy policy asks everybody again within
 * minutes of its deploy, with no change of the app: its API reads
 * /legal/versions.json (docs/decisions.md, 70). The sensitive answers' wording
 * is in the app, which follows: its CI holds its version to the newest row
 * here, and the site's CI lets the app be at an earlier row only while it
 * follows (scripts/check-app-versions.ts).
 *
 * The first rows are the app's versions of 17/10/2026, when the pin began.
 * The research opt-in's one row, a draft that only the association's testers
 * agreed to, went with its kind on the maintainer's word of 16/11/2026
 * (docs/decisions.md, 31; kuutti-ry/kumpa-app#208).
 */
export const PINNED: Pinned = {
  terms: {
    "2026-09-draft-1": "65b7fa7d00ed9290",
    "2026-11-1": "13f1db8e5c4d2762",
    "2026-12-1": "920494be6ddaa3a7",
  },
  privacy: {
    "2026-09-draft-1": "422ac16a1df3d859",
    "2026-10-draft-2": "9231ba2d5b6e0f69",
    "2026-10-draft-3": "abf9ef52d956699c",
    "2026-11-1": "f36ec6f61ad90862",
    "2026-11-2": "c7647047e8a2542b",
    "2026-12-1": "6d04b16295528429",
    "2026-12-2": "10015678cdcb26e1",
    "2026-12-3": "9d75bfaedd19625b",
    "2026-12-4": "5954ade550643cc4",
    "2027-01-1": "2afc581428a8b254",
  },
  special_category: {
    "2026-10-draft-2": "bb0b1aa5f3054f7e",
    "2026-11-draft-3": "72ae16e637a87e1b",
    "2026-11-1": "a8e3b255c654d9b5",
    "2026-12-1": "b2d5884d53ce5216",
    "2027-01-1": "cef36e14072e43f5",
  },
};
