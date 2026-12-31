# NEW YEAR / 2027

A time-zone-aware personal greeting experience by Eli.

## Visitor flow

1. A visitor lands on the greeting chooser.
2. They choose their name.
3. Private recipients enter their four-digit PIN.
4. The site opens a localized greeting, an interactive letter and a New Year countdown.
5. The recipient receives a unique interactive mini-quest and a collectible 2027 mark.
6. Personal YouTube links unlock at each recipient's configured release time.

The public greeting opens a separate language-selection screen (Russian / English), then a shared experience with its own countdown. The appropriate public YouTube Premiere link unlocks at the scheduled start of its one-minute countdown. The Russian edition is timed to Moscow midnight; the English edition is timed to New York midnight. Public greetings do not require a PIN.

## Personal quests

Each private recipient has a different self-contained mechanic: Danilo follows a route, the family matches memory cards, German restores a four-symbol sequence in Livvi-Karelian, Yulia rebuilds a snowflake pattern, Eugene tunes three frequencies, Eric decodes a time-zone message, Vasily aligns clockwork gears, Oleg balances three lanterns, and Max listens to and repeats a five-beat pulse. The public greeting has a small shared pattern puzzle.

Every quest includes a hint, a reset action, feedback and a unique completion mark. Quests are optional and do not block the letter, wish or countdown. Progress is held in memory only, resets when a visitor changes recipient or reloads, and is never sent to a server or stored between visits. The German quest copy is best-effort Livvi-Karelian and should be reviewed by a fluent speaker before treating it as authoritative.

## Quest narrative provenance

The quest layer is a light, optional winter field game rather than a set of difficult logic tests. Each recipient opens a scene built around a small set of tactile objects; collecting the objects and checking the scene reveals a keepsake mark.

The scene motifs deliberately borrow only from documented project contexts:

- **Yulia** — a field-memory scene inspired by JIHANKI's archive vocabulary (place, image, sound, note). The public repository describes JIHANKI as a vending-machine-based interactive memory archive developed during the 2026 Saikoneon stay; the private quest does not expose private travel correspondence.
- **Eugene** — a vocal-studio scene inspired by the Eugene / Eugene:RE UTAU CVVC voicebank work catalogued in eli_lab-voicebox.
- **Vasily** — a playroom/material scene inspired by Playroom Collective, co-founded by Vasily Ivanov and Ilya Minin, and its documented ceramic, print and object practice.
- **Oleg** — a collage / media-aftermath scene inspired by Oleg Ustinov's documented work across painting, collage, media intervention and the Alexander Zaloopin musical persona.
- **Max** — a simple five-hit rhythm signal, drawing on the site's sound-and-rhythm language without asserting a specific undocumented collaboration.
- **Danilo, German, Eric, Family and the public entrance** — small winter-story scenes that avoid inventing personal collaboration history where the reviewed sources did not establish it.

The JIHANKI and Playroom material informs atmosphere and mechanics; no external project code, private archive content, names from private correspondence, or personal data is copied into the game. The German scene remains Livvi-Karelian best-effort copy and is not native-speaker certified.

## Recipient settings

Edit `config.js` for names, language, greeting text, IANA time zones and the YouTube unlisted WATCH URL. German's private experience is localized in Livvi-Karelian (`krl`); the countdown uses numeric date formatting for that locale.

PIN verification uses recipient-scoped SHA-256 digests embedded in `app.js`. This is only a lightweight visitor gate: because the site is static and all browser code is public, it is not real authentication or confidentiality. A determined visitor can inspect the code and brute-force four-digit PINs. Do not put genuinely sensitive information or private secrets behind this gate. For actual access control, use a server-side authentication service or an edge function with secret PINs.

## Local midnight and video timing

The release instant is calculated from each recipient's IANA zone, not the hosting server's zone or the visitor's device zone. Personal video buttons unlock at `local midnight - videoStartSecondsBeforeMidnight`. This offset includes the video's chime timestamp plus the 60-second chime duration, so playback can begin early enough for the chimes to finish at local midnight. The release time is shown with seconds.

Each private recipient's `config.js` entry contains an unlisted YouTube `youtubeUrl` and a `videoStartSecondsBeforeMidnight` offset. The button becomes available automatically at that moment; the visitor must click it to open YouTube because browsers block unsolicited timed pop-up tabs. The public greeting uses `config.publicGreeting.editions.ru` and `config.publicGreeting.editions.en`, each with its own IANA time zone and public YouTube Premiere URL. Since both public premieres are already live, their links are available immediately; the personal-video buttons remain gated by each recipient's configured release time. Visitors must click a button to open YouTube because browsers block unsolicited pop-up tabs. The legacy root `youtubeUrl` and `releaseAtLocalMidnightMinusMinutes` remain only as fallbacks.

The browser clock must be synchronized. The website cannot start a YouTube broadcast or guarantee YouTube availability. Unlisted URLs embedded in this public static repository are discoverable in the client-side source; the PIN screen is a lightweight gate, not true confidentiality. Anyone who obtains an unlisted URL can share it.

## Deploy

The repository includes a GitHub Actions workflow. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source. The Pages site must be enabled manually once; the workflow token cannot create the Pages site in this repository.

The site has no backend, database, analytics or cookies.


## Sound system

Sound is an optional, visitor-controlled layer. It starts **off** and is created only after an explicit user gesture; the site never autoplays audio. The header control exposes a master volume slider. The preference is session-only and is not written to cookies, local storage or a server.

The current sound engine is procedural Web Audio routed through one master gain bus:

- a restrained, filtered analogue room-tone bed while a greeting is open;
- a three-note bell-like motif for opening the letter, sending a wish and completing a quest;
- distinct tuned tones for frequency and rhythm interactions;
- ambient audio fades out when leaving the greeting or hiding the page.

The sound layer has no remote runtime dependency and remains optional when Web Audio is unavailable. Future generated recordings can be added as local, licensed assets under an `audio/` directory and mapped to semantic events without changing quest logic. Generated audio should be original, reviewed in the MAP Audio workspace, and shipped as files; browser code must not call a private generation API or contain account credentials.
