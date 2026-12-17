(() => {
  "use strict";
  const config = window.NEW_YEAR_CONFIG;
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const pathKey = location.pathname.split("/").filter(Boolean).pop();
  const key = params.get("to") || pathKey || "public";
  const recipient = config.recipients[key];
  const isPublic = !recipient;
  const greeting = isPublic ? config.publicGreeting : recipient;
  const zone = isPublic ? config.publicTimeZone : recipient.timeZone;
  const locale = ({en:"en-US", uk:"uk-UA", ru:"ru-RU"})[greeting.language] || "ru-RU";
  const target = localMidnightUtc(config.year, zone);
  const releaseAt = target - config.releaseAtLocalMidnightMinusMinutes * 60_000;
  const url = config.youtubeUrl;
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    timeZone: zone, year:"numeric", month:"long", day:"numeric",
    hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"
  });
  const timeFormatter = new Intl.DateTimeFormat(locale, {
    timeZone: zone, hour:"2-digit", minute:"2-digit", hourCycle:"h23"
  });

  function localMidnightUtc(year, timeZone) {
    // Iteratively solve local wall-clock midnight as an absolute UTC instant.
    const desired = Date.UTC(year, 0, 1, 0, 0, 0);
    let guess = desired;
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone, year:"numeric", month:"2-digit", day:"2-digit",
      hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"
    });
    for (let i = 0; i < 4; i++) {
      const p = Object.fromEntries(parts.formatToParts(new Date(guess))
        .filter(x => x.type !== "literal").map(x => [x.type, Number(x.value)]));
      const represented = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      const delta = desired - represented;
      guess += delta;
      if (delta === 0) break;
    }
    return guess;
  }

  function setText(id, value) { $(id).textContent = value; }
  document.documentElement.lang = locale.slice(0,2);
  document.title = isPublic ? "NEW YEAR / 2027 — Eli" : greeting.name + " / NEW YEAR 2027";
  setText("recipient-label", isPublic ? "OPEN TRANSMISSION / PUBLIC" : "PRIVATE TRANSMISSION / " + greeting.name.toUpperCase());
  setText("eyebrow", isPublic ? config.publicGreeting.eyebrow.toUpperCase() : greeting.eyebrow.toUpperCase());
  setText("intro", isPublic ? "A little message sent across time and distance." : greeting.location + " / " + greeting.name);
  setText("message-eyebrow", greeting.eyebrow.toUpperCase());
  setText("message-title", greeting.title);
  setText("message-body", greeting.message);
  setText("message-signoff", "— " + greeting.signoff);
  setText("timezone-note", "TIME ZONE / " + zone + " · " + dateFormatter.format(new Date(target)));
  setText("release-time", "RELEASE / " + timeFormatter.format(new Date(releaseAt)) + " · " + zone);

  const link = $("video-link");
  const note = $("video-note");
  const validUrl = /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(url);
  if (!validUrl || url === "https://www.youtube.com/") {
    note.textContent = "YouTube link not configured yet. Add the unlisted WATCH URL in config.js before publishing.";
  } else {
    link.href = url;
  }

  const pad = n => String(n).padStart(2, "0");
  function tick() {
    const now = Date.now();
    const untilNewYear = Math.max(0, target - now);
    const untilRelease = releaseAt - now;
    const d = Math.floor(untilNewYear / 86400000);
    const h = Math.floor(untilNewYear % 86400000 / 3600000);
    const m = Math.floor(untilNewYear % 3600000 / 60000);
    const s = Math.floor(untilNewYear % 60000 / 1000);
    setText("days", pad(d)); setText("hours", pad(h));
    setText("minutes", pad(m)); setText("seconds", pad(s));
    setText("local-label", "LOCAL TIME / " + timeFormatter.format(new Date(now)));
    if (untilRelease > 0) {
      const mins = Math.ceil(untilRelease / 60000);
      setText("countdown-heading", "Midnight is getting closer.");
      setText("release-status", "VIDEO ACCESS LOCKED");
      setText("video-label", "THE VIDEO IS NOT AVAILABLE YET");
      link.classList.add("is-locked");
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("tabindex", "-1");
      if (url === "https://www.youtube.com/" || !validUrl) link.removeAttribute("href");
    } else {
      setText("countdown-heading", now < target ? "The signal is open." : "A new year has begun.");
      setText("release-status", "VIDEO ACCESS OPEN");
      setText("video-label", "ENTER THE NEW YEAR TRANSMISSION");
      link.classList.remove("is-locked");
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
      if (url === "https://www.youtube.com/" || !validUrl) {
        setText("video-label", "VIDEO LINK NOT CONFIGURED");
        link.classList.add("is-locked");
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
      }
    }
  }
  tick();
  setInterval(tick, 250);
})();
