# NEW YEAR / 2027

A small, time-zone-aware greeting site by Eli.

## Setup

This repository is a zero-dependency static site. Open `index.html` locally or deploy the repository root with GitHub Pages.

## Personal routes

- `/?to=eric` or `/eric` — Eric (New York)
- `/?to=danilo` or `/danilo` — Данило (Kyiv)
- `/?to=family` or `/family` — Family (Moscow)
- `/?to=german` or `/german`
- `/?to=yulia` or `/yulia`
- `/?to=eugene` or `/eugene`
- `/` — public greeting

For GitHub Pages project sites, query routes (the `?to=` form) work without custom 404 routing.

## Configure before publishing

Edit `config.js`:
- `youtubeUrl`: the unlisted YouTube Live watch URL.
- `recipients`: recipient names, IANA time zones and greeting copy.
- `releaseAtLocalMidnightMinusMinutes`: normally 5.

The current configuration targets New Year 2027 (local midnight at the start of 1 January 2027). The site computes each visitor's release instant using the recipient's IANA zone. It does not use the device's current zone or the hosting server's zone.

## Timing and YouTube

The video button unlocks exactly five minutes before the recipient's local midnight according to the browser's clock. The site can open the unlisted YouTube event URL; it cannot start the broadcast or guarantee YouTube's availability. Start the encoder/broadcast yourself and schedule/test the YouTube event in advance. Anyone who receives an unlisted URL can share it.

For the public route, release uses the configured public time zone (default: Europe/Moscow). Change it in config if the public greeting should follow another location.

## Clock and acceptance test

The countdown uses the browser's wall clock. For an important live event, keep the device clock synchronized automatically. Validate using browser devtools by changing the test target in config or by temporarily setting `releaseAtLocalMidnightMinusMinutes: 10` and inspecting the status transitions. Restore 5 before deployment.

No personal data, analytics, cookies, or backend are required.
