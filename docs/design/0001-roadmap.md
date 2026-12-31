# Roadmap — Meditation Metronome

Current work: [`RESUME-HERE.md`](../../RESUME-HERE.md)

## Scope

A simple, offline meditation app.

- **App code:** plain HTML, CSS and JavaScript files, with media in an `assets/` folder. No framework, no build step.
- **Runs on:** Android (GrapheneOS and stock) as an installed app, launched with one tap from the home screen. Tested in desktop browsers on Linux and Windows by opening `index.html`.
- **Distribution:** F-Droid and Google Play, as an APK/AAB that wraps the web files in a WebView.
- **App name:** Meditation Metronome. **Application ID:** `io.github.skelebat203.meditationmetronome` (permanent once published).
- **Android shell:** plain Android WebView project (no Capacitor). The web code does not depend on the shell, so it can be swapped later.
- **License:** GPL-3.0 (`LICENSE`).
- **Network:** none. No internet permission, no analytics, no remote assets. Threat model: LOCAL.

Behavior spec: [`0002-app-behavior.md`](0002-app-behavior.md).

### Base functionality

- Metronome with an on/off toggle. Fixed interval: 1 tick per second.
- Background music: ~10 meditative tracks, looping forever.
- Background images: ~20 meditative images, shown in slowly shuffled order, looping forever.

### Asset licensing

- Only **CC0, public domain, or CC BY** assets. No CC BY-NC or CC BY-ND: F-Droid treats them as non-free.
- Every asset is recorded in `ATTRIBUTION.md`: title, author, source URL, license.

## v0.1 — Core app (placeholder media) ✅ complete (v0.1.1 – v0.2.0)

0. UI design: rough wireframes of the launch, meditation and settings screens; approved by the user before any app code. ✅ (v0.1.1) — `0003-ui-design.md`
1. App skeleton: `index.html`, CSS and JS files; full-screen layout; shared constants file. ✅ (v0.1.2)
2. Metronome: on/off control, 1-second tick, three selectable tick sounds generated with the Web Audio API (no audio files); `prepare()` warms up audio before Start. ✅ (v0.1.3)
3. Music player: plays a list of tracks in a loop; placeholder tracks. ✅ (v0.1.3)
4. Image slideshow: 60 s per image, 5 s cross-fade, shuffled order, reshuffles after each full pass, reduced-motion support; placeholder images. ✅ (v0.1.4)
5. Launch screen, meditation screen and settings screen (saved + session settings), per `0002`. ✅ (v0.1.5)
6. Accessibility audit. ✅ (v0.1.6) — `docs/audits/accessibility/accessibility-v0.1.md`
7. Security review. ✅ (v0.2.0) — `docs/audits/security/security-v0.1.md`; SEC-02 (silent music failures) carried to v0.2.

Run as a single session with fresh restarts. Agent browser testing (Playwright, Lighthouse) added as local dev-only tooling.

## v0.2 — Real media ✅ complete (v0.2.1 – v0.3.0)

1. Source ~10 music tracks (CC0 / CC BY) and record them in `ATTRIBUTION.md`. ✅ (v0.2.4, v0.2.12)
2. Source ~20 images (CC0 / CC BY) and record them in `ATTRIBUTION.md`. ✅ (v0.2.5, v0.2.12)
3. Compress media for mobile size; wire it into the app. ✅ (v0.2.6, v0.2.14 shuffled track order)
4. In-app credits screen that shows the attributions. ✅ (v0.2.3, v0.2.9)
5. Session length (countdown that ends the session) and marks (long chime every N minutes), per `0002` § Session length and marks. Session length replaces the Images toggle on the launch screen. ✅ (v0.2.1, v0.2.2, v0.2.11)
6. Settings track preview: play 5 s, fade out over 2 s, then stop (`0002` § Settings screen). ✅ (v0.2.7)
7. Accessibility audit. ✅ (v0.2.8, v0.2.10) — `docs/audits/accessibility/accessibility-v0.2.md`; Lighthouse 100.
8. Security review. ✅ (v0.3.0) — `docs/audits/security/security-v0.2.md`; SEC-02 resolved; `npm audit` deferred to v0.6 (user decision).

Run as grouped subagents on a `v0.2` integration branch, with one user review at version end. Raw media kept out of git history (compressed before commit). Items 5 and 6 added mid-version; user review replaced 5 tracks and 1 image, added shuffled track order, and started `0004-revisit-before-launch.md`.

## v0.3 — Android package ✅ complete (v0.3.1 – v0.4.0)

1. Android WebView wrapper project; no Google Play Services dependency (needed for F-Droid). ✅ (v0.3.2 build tools, v0.3.3)
2. App icon, name, splash screen. ✅ (v0.3.4; placeholder icon approved for now)
3. Keep screen awake during a session (per `0002`). ✅ (v0.3.5, v0.3.13 failure notice)
4. Test on GrapheneOS, including what happens when the screen is turned off. ✅ (v0.3.7, v0.3.9–v0.3.11 end chime) — wake lock works; app switch or screen off stops the session (v0.6).
5. Credits from a single source: stop `js/credits.js` and `ATTRIBUTION.md` drifting (one generated from the other, or a check that they match). ✅ (v0.3.1) — `npm run check-credits`.
6. Session timer: tap to switch elapsed/remaining (`0002` § Meditation screen). ✅ (v0.3.8, v0.3.10, v0.3.12 launch label/order)
7. Accessibility audit. ✅ (v0.3.6, v0.3.13) — `docs/audits/accessibility/accessibility-v0.3.md`; Lighthouse 100; A11Y-15 (silent wake-lock failure) fixed.
8. Security review. ✅ (v0.4.0) — `docs/audits/security/security-v0.3.md`; all Low+ findings fixed (new fix policy in the severity matrix).

Run as grouped subagents on a `v0.3` integration branch. Android build tools live project-local in `.tools/` (git-ignored, `scripts/setup-android-tools.sh`). Item 6 added mid-version.

## v0.4 — Release prep ✅ complete (v0.4.1 – v0.5.0)

Store submissions moved to v1.0 by user decision; the app goes to app stores at v1.0, not before.

1. Remove the 10-second test option from Session length and Marks (`0002`). ✅ (v0.4.2)
2. Reproducible release build; F-Droid recipe draft (`docs/fdroid/`). ✅ (v0.4.3) — two clean builds byte-identical; Google Maven + Maven Central only.
3. Fastlane metadata (description, screenshots). ✅ (v0.4.4)
4. Accessibility audit. ✅ (v0.4.5) — `docs/audits/accessibility/accessibility-v0.4.md`; Lighthouse 100.
5. Security review. ✅ (v0.5.0) — `docs/audits/security/security-v0.4.md`; no Low+ findings.

Run as grouped subagents on a `v0.4` integration branch.

## v0.5 — Background playback (v0.5.1 – v0.6.0; item 1 reopened as v1.2/7)

1. Keep the session playing with the screen off: Android foreground service + media notification. Not built (checked 2026-12-30: no background code in the app). Screen off keeps playing; viewing another app stops the sound. Reopened as v1.2/7.
2. Test on GrapheneOS. ✅ (v0.5.1) — from the v0.3 device test: on GrapheneOS, switching apps or turning the screen off stops the session (tracked in `0004`).
3. Accessibility audit. ✅ (v0.5.2) — `docs/audits/accessibility/accessibility-v0.5.md`; Lighthouse 100.
4. Security review; run `npm audit` (deferred from v0.2 by user decision; last pre-1.0 subversion). ✅ (v0.6.0) — `docs/audits/security/security-v0.5.md`; `npm audit` 0 vulnerabilities; no findings.

## Future (unscoped)

- Background playback on GrapheneOS: Android foreground service with a media notification (`0004` #5). The test GrapheneOS device lets some apps play with the screen off; this may be a per-app permission setting, so check that before building a service.

## v1.0 — Full launch (F-Droid)

Releases before v1.0 go to beta testers (APKs, not app stores). v1.0 is the full public launch on F-Droid, after background playback (v0.5) is done. Google Play moved to v1.1 by user decision.

1. Submit to F-Droid: fill the recipe (`docs/fdroid/`) — author name, license (GPL-3.0-only or -or-later), category, real versionCode, `UpdateCheckData` if F-Droid can't read the version (security-v0.4 7.1, 7.2); tag the release; merge request to `fdroiddata` from the user's GitLab account. Recipe ✅ (v0.6.1); tag and GitHub release ✅ (v1.0.0); reproducible builds enabled (developer-signed); merge request https://gitlab.com/fdroid/fdroiddata/-/merge_requests/56340 closed 2026-11-08 (F-Droid needs 3 months of maintenance). ⏸️ Resubmit on or after 2027-02-08 with the alignment-preserved signed APK and the rewritemeta fix. [p-MetMet-0011]
2. Update the store listing text (it says background playback is planned). ✅ (v0.6.1, v1.0.0)
3. Accessibility audit. ✅ (v0.6.3) — `docs/audits/accessibility/accessibility-v1.0.md`; Lighthouse 100.
4. Security review. ✅ (v1.0.0) — `docs/audits/security/security-v1.0.md`; 7.1 (versionCode range) fixed in v0.6.4.

Before launch: review every item in [`0004-revisit-before-launch.md`](0004-revisit-before-launch.md). ✅ (v0.6.2) — #3 start track fixed (v0.6.2, v0.6.5 Random choice); others accepted.

## v1.1 — Google Play release

Started 2026-11-08 while F-Droid waits (user decision). Play requires new personal accounts to run a closed test with at least 12 testers opted in continuously for 14 days before production access (Play Console help, checked 2026-11-08).

1. Play developer account (user): one-time fee and identity verification. [p-MetMet-0003]
2. Signing: Play App Signing with a separate upload key (kept out of git), or the existing release key — decide with the user. [p-MetMet-0006]
3. Signed AAB build (`bundleRelease`), reproducible, no permissions.
4. Privacy policy page on GitHub Pages (no data collected) and the Data safety form. [p-MetMet-0010: turn Pages on] Play also needs a link inside the app: a Privacy policy link at the bottom of Settings. [p-MetMet-0014]
5. Play store listing (reuse the fastlane text and images; check Play's limits).
6. Closed test: 12+ testers for 14 continuous days (user recruits testers). [p-MetMet-0001]
7. Apply for production access and submit. [p-MetMet-0007]
8. Accessibility audit. [p-MetMet-0008]
9. Security review. [p-MetMet-0009]

## v1.2 — Settings features

Started 2026-11-15 while v1.1 (Google Play) waits on the user's account and the closed test (user decision). The v1.2.0 commit holds the plan docs; v1.1 steps that land later are committed under the current v1.2.x number. Each feature gets its own patch version and exactly one commit.

1. Length and Mark every: add 1 and 3 minute options to both. ✅ (v1.2.1)
2. Music repeat mode: loop the whole (shuffled) list, or repeat a single track. ✅ (v1.2.2)
3. Save menu: move the save options (This session / Persistent) into a menu at the top right of Settings. UI design approved by the user before code. ✅ (v1.2.3)
4. Own media: let the user add their own music, images and metronome (tick) sounds; Android WebView moves to `WebViewAssetLoader`. Design decided with the user before code (storage, limits, removal, credits). ✅ (v1.2.6, v1.2.9; device tests passed) — `0005-own-media.md`.
5. Accessibility audit. [p-MetMet-0004]
6. Security review — last; bumps to v1.3.0. [p-MetMet-0005]
7. Keep playing while another app is viewed (user feedback 2026-12-30). First try: leave out `WebView.onPause()`. If that is not enough: foreground service + media notification. Before item 5. ✅ (v1.2.14; leaving out `onPause()` was enough, phone-tested) [p-MetMet-0017]
8. Track list that stays open: a pick plays the track; an outside tap, Esc or Back closes it; replaces the Track dropdown and the 5 s preview button (user feedback, design approved 2026-12-30). Before item 5. ✅ (v1.2.15; phone-tested) [p-MetMet-0016]
9. Ready for translation: every word the app shows lives in `js/strings.js`, the Android build turns them into string resources, and the app shows them in the device's language, so Play's free translation applies. GitHub and F-Droid builds stay English. The "Persistent" save option is renamed "Every session". ✅ (v1.2.16; phone-tested)

Added during v1.2: music track Glory in Her Mind, with no license listed (user decision; exception to the license rule) ✅ (v1.2.5).

Dropped from v1.2: separate chime volume (`0004` #2 decided 2026-11-15, same volume by design); a Marks "Off" option (the app already has a Marks switch).

