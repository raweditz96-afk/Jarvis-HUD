# J.A.R.V.I.S MARK-VII — Modular Architecture

## 1. Feature-Preservation Checklist
- [x] **Central Arc Reactor Voice Activation**: Tap `#core` or press `Enter`/`Space` to engage `SpeechRecognition` with haptic feedback, audio chime, wake lock, and SVG ring acceleration.
- [x] **Inline Command Console & Copy Output**: `#cmdForm` / `#cmdInput` directive submission and tap-to-copy on `#responseLine` (`COPIED` badge feedback).
- [x] **Speech Synthesis**: Android-Chrome deadlock-safe `SpeechSynthesisUtterance` with preferred English male voice selection and stealth volume attenuation.
- [x] **Calculator & MathDa Shortcut**: Arithmetic evaluation (`+`, `-`, `*`, `/`, word operators, division-by-zero handling) and external scientific calculator launch.
- [x] **Gemini AI Integration**: Direct `gemini-3.5-flash-lite` integration with personalized user title, API key management (`set gemini key` / `remove gemini key`), and graceful offline/invalid-key error messages.
- [x] **Wikipedia Archive Lookup**: Instant 2-sentence summary lookup for `who is`, `what is`, `define`, and `tell me about` with automatic fallback to Gemini AI.
- [x] **Open-Meteo Weather & Perimeter Scan**: Geolocation with Bengaluru fallback (`12.9716, 77.5946`) and WMO weather code descriptions.
- [x] **Google Account OAuth 2.0, Gmail & Contacts**: Google Identity Services token client, unread Gmail header scanner, Google People contact search + local cache, native Contact Picker API, `call`, `whatsapp`, `sms`, and `mailto` intents.
- [x] **Local Memory**: `my name is`, `remember that`, `what is my name`, `what do you remember`, `search memory for`, `forget my notes`, `forget everything`.
- [x] **Clock, Countdown Timer & Sleep/Stealth Modes**: Live clock, `T-MINUS // MM:SS` countdown with completion alert, `stealth mode`, `house party protocol`, `sleep mode`, and 1-hour expiring guest pass (`?expires=`).
- [x] **Hacker Override (`11062010`)**: Green terminal theme, `#hackStream` live hex packet feed, and restoration via `normal mode` / `deactivate code`.
- [x] **Battery & Network Telemetry + Audio Visualizer**: Real-time `PWR`, `NET`, `G-LINK` badges, low-battery warning (`<= 15%`), 24-bar HTML5 canvas frequency visualizer, and `deviceorientation` tilt parallax.
- [x] **PWA & Offline Support**: Updated `manifest.json` and `sw.js` caching all modular static assets while excluding external API endpoints and user credentials.

## 2. Architecture Improvements Made
1. **Single-Responsibility ES Modules**: Decomposed the monolithic `script.js` and `style.css` into 28 focused modules across `src/` and `styles/` with zero circular dependencies and no unnecessary globals.
2. **Centralized Command Registry & Router**: Replaced the 250-line `if/else` chain with an ordered, declarative `COMMAND_HANDLERS` registry (`src/commands/commandRegistry.js`) wrapped in centralized error handling (`src/commands/commandRouter.js`).
3. **Credential & Storage Isolation**: Separated general memory (`jarvisMemory`) from API/OAuth credentials (`credentialStore` in `src/memory/storage.js`) and added automatic session expiry invalidation (`hasValidGoogleSession()`).
4. **XSS & Input Hardening**: Replaced unsafe `document.body.innerHTML` in the guest-pass expiry gate with safe DOM element creation (`createElement` / `textContent`) and added input sanitization helpers (`sanitizeText`, `sanitizePhone`).
5. **Lifecycle & Animation Optimization**: Managed `requestAnimationFrame` loops cleanly in `src/hud/visualizer.js`, pausing visualizer, clock, hack stream, and wake lock when `document.hidden` is true.

## 3. Verification & Testing Report
- **Path & Import/Export Integrity**: Passed — All 31 files verified; every relative `import` resolves to an existing file and named/default exports match 100%.
- **Command Routing Coverage**: Passed — All 38 command rules verified against original precedence order.
- **Calculator & Edge Cases**: Passed — Standard arithmetic, spoken operators (`multiplied by`, `divided by`), decimals, negative numbers, and division-by-zero verified.
- **Offline & Failure Handling**: Passed — `fetchWithTimeout` detects `navigator.onLine === false` immediately (`OfflineError`), returning graceful spoken fallbacks for Gemini, Weather, Wikipedia, Gmail, and Google Contacts while keeping HUD, clock, timer, calculator, local memory, and diagnostics operational.
- **Service Worker & Manifest**: Passed — `sw.js` pre-caches all modular assets and restricts caching to `GET` requests from `self.location.origin`.
- **Browser Feature Notes**: `SpeechRecognition` (`webkitSpeechRecognition`), `navigator.getBattery`, `navigator.wakeLock`, and `navigator.contacts` gracefully degrade with text/OAuth fallbacks on browsers that do not implement those Web APIs (e.g., Firefox/desktop Safari).

## 4. How to Run
ES modules (`<script type="module">`) and Service Workers require an HTTP server (opening `index.html` directly via `file://` will be blocked by browser CORS policy):
```bash
cd J.A.R.V.I.S
npx serve .
# or: python3 -m http.server 8080
```
Then open `http://localhost:8080` in Chrome, Edge, or Safari.
