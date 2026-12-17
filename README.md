# NEW YEAR / 2027

A time-zone-aware personal greeting experience by Eli.

## Visitor flow

1. A visitor lands on the greeting chooser.
2. They choose their name.
3. Private recipients enter their four-digit PIN.
4. The site opens a localized greeting, an interactive letter and a New Year countdown.
5. The recipient receives a unique interactive mini-quest and a collectible 2027 mark.
6. The YouTube Live link unlocks five minutes before local midnight in that recipient's IANA time zone.

The public greeting is available from the chooser without a PIN.


## Personal quests

Each private recipient has a different self-contained mechanic: Danilo follows a route, the family matches memory cards, German restores a four-symbol sequence in Livvi-Karelian, Yulia rebuilds a snowflake pattern, Eugene tunes three frequencies, Eric decodes a time-zone message, Vasily aligns clockwork gears, Oleg balances three lanterns, and Max listens to and repeats a five-beat pulse. The public greeting has a small shared pattern puzzle.

Every quest includes a hint, a reset action, feedback and a unique completion mark. Quests are optional and do not block the letter, wish or countdown. Progress is held in memory only, resets when a visitor changes recipient or reloads, and is never sent to a server or stored between visits. The German quest copy is best-effort Livvi-Karelian and should be reviewed by a fluent speaker before treating it as authoritative.

## Recipient settings

Edit `config.js` for names, language, greeting text, IANA time zones and the YouTube unlisted WATCH URL. German's private experience is localized in Livvi-Karelian (`krl`); the countdown uses numeric date formatting for that locale.

PIN verification uses recipient-scoped SHA-256 digests embedded in `app.js`. This is only a lightweight visitor gate: because the site is static and all browser code is public, it is not real authentication or confidentiality. A determined visitor can inspect the code and brute-force four-digit PINs. Do not put genuinely sensitive information or private secrets behind this gate. For actual access control, use a server-side authentication service or an edge function with secret PINs.

## Local midnight and video timing

The release instant is calculated from each recipient's IANA zone, not the hosting server's zone or the visitor's device zone. The video button unlocks at local midnight minus `releaseAtLocalMidnightMinusMinutes` (default 5).

The browser clock must be synchronized. The website cannot start a YouTube broadcast or guarantee YouTube availability. Create an unlisted Live event in YouTube and paste its public WATCH URL into `config.js`. Anyone who receives an unlisted URL can share it.

## Deploy

The repository includes a GitHub Actions workflow. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source. The Pages site must be enabled manually once; the workflow token cannot create the Pages site in this repository.

The site has no backend, database, analytics or cookies.
