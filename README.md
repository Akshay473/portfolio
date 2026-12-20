# portfolio

My portfolio, built as a case file instead of a normal scrolling page. It is a single-page React + TypeScript site: the page opens on the subject (a portrait, a case number, a hash line), then each project is a numbered exhibit, and the whole thing moves as you scroll.

Live: https://akshay473.github.io/portfolio/

## What is in the file

- **Exhibit 01 - custody-log.** A chain of custody log that can prove it has not been edited. SHA-256 per entry, each entry chained to the one before it, switchable lab formats, PDF export, import from an Excel or CSV register.
- **Exhibit 02 - mail-evidence-checker.** A one-page triage report for a suspicious email, built offline. Header checks, SHA-256 hashes of every attachment, no link is ever opened.
- **Exhibit 03 - Blockchain Evidence.** Team project. Digital evidence management with a blockchain audit trail: files hashed with SHA-256, stored on IPFS, the hash anchored on the Polygon blockchain. My part was the analyst tools and the testing; the wider platform is a teammate's work.
- **Exhibit 04 - GRC Pilot.** A workspace that puts a GRC analyst's registers in one place. Private and local-only by choice: it runs on my machine, not on a server.
- **Exhibit 05 - the live demo.** A real SHA-256 chain running in the page. Add an entry, then edit entry 1 quietly and watch entries 2 onwards flip to hash mismatch.

## How it moves

Each scene pins to the screen while its content is driven by scroll position: lines arrive in sequence, counters count up, and each exhibit enters under redaction bars that sweep off its lines one at a time. The closing scene shows the chain breaking at entry 2.

There is no animation library. The motion is CSS plus a small scroll-progress hook that sets a `--p` variable per scene.

Accessibility and fallbacks:

- `prefers-reduced-motion: reduce` shows every scene in its final state, with no scrubbing.
- With no JavaScript, or in a frame that cannot scroll, everything renders unredacted and complete.
- It is built phone-first: readable at 390px, no horizontal overflow.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Notes

- The portrait in `src/photos/` is my own photograph and stays in this repo so the site renders as intended.
- No email address or phone number is in this repository or on the page. Contact is through LinkedIn and GitHub.
- This repository is private. Nothing here is published as a website.

---

Akshay Shibu - B.Tech IT, Cybersecurity and Forensics, Sandip University, Nashik
