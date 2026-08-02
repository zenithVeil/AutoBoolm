# 🌸 AutiBloom

Gentle, privacy-first support for autistic parents caring for babies.
Built for the Assistive Innovation Challenge 2026.

This is a merged, working rebuild of the two earlier repos (`AutiBloom` and
`AutoBoolm`), combined into one clean app with a consistent design system,
a working assistant, and PWA support.

## What it does

- **Onboarding** (`login.html`) — a 20-second local setup, no account, no server.
- **Dashboard** (`dashboard.html`) — quick topic launcher, today's checklist
  progress, activity log, and a breathing "bloom" grounding exercise.
- **Chat assistant** (`chat.html`) — quick-action buttons (feeding, sleep,
  diaper, crying, routine, play, "I'm overloaded," emergency), a **check-in**
  flow that asks how *you're* doing and responds supportively based on mood,
  and free-text keyword matching — all answered instantly, entirely offline.
- **Tickable step checklists** — each topic (feeding, sleep, diaper, crying,
  routine, play, overload) includes concrete steps you can check off. State
  is saved per day, and the dashboard shows a live summary of today's progress.
- **Growth & checkups** (`growth.html`) — log weight/height/head circumference
  over time, and track upcoming or completed checkups/appointments.
- **Calm mode** — a low-stimulation dark theme toggle, persisted per device.
- **PWA** — installable on phone/desktop home screen, works with no internet
  once loaded (`manifest.json` + `sw.js`).

## Why offline rule-based, not a live AI API

You said no budget and it needs to be public. A live LLM API costs money per
message and needs a backend to hide the key — both a liability for a free,
public hackathon project. The rule-based assistant:

- costs **$0 forever**
- **never goes down** mid-demo (no API rate limits, no network required)
- is **fully private** — nothing ever leaves the browser, which is a real
  selling point for this audience, not just a workaround

If you want real AI later, see "Upgrade path" below — it's a clean add,
not a rewrite.

## Run it locally

No build step, no dependencies. Any static file server works:

```bash
cd autibloom
python3 -m http.server 8000
# open http://localhost:8000
```

Or just double-click `index.html` (some browsers restrict `localStorage`
on `file://` — a local server is safer for the demo).

## Host it for free (GitHub Pages — recommended)

1. Push this folder as the contents of a repo (e.g. rename `AutiBloom` to
   hold this merged version, or make a fresh repo).
2. On GitHub: **Settings → Pages → Source → Deploy from branch → `main` /
   root**.
3. Wait ~1 minute. Your app is live at:
   `https://<your-username>.github.io/<repo-name>/`
4. Put that link in your devpost submission.

Free forever, no credit card, no expiring trial — GitHub Pages is fully
static hosting, which is exactly what this app is.

**Alternative (also free, slightly faster to set up):** drag the folder
into [Netlify Drop](https://app.netlify.com/drop) — no account needed for
a first deploy, gives you a live URL in ~10 seconds. Good backup if GitHub
Pages caching is slow right before a demo.

## Project structure

```
autibloom/
├── index.html          landing page
├── login.html           on-device setup / "sign in"
├── dashboard.html        home base, breathing bloom, quick links, checklist summary
├── chat.html             assistant with checklists + mood check-in
├── growth.html            growth log + checkup tracker
├── manifest.json         PWA config
├── sw.js                 offline service worker
├── css/
│   ├── style.css          shared design system
│   └── chat.css           chat-specific styles (incl. checklists, mood buttons)
├── js/
│   ├── app.js               profile storage, calm mode, nav
│   ├── responses.js          topic content, steps, mood responses
│   ├── checklists.js          per-day tickable step state
│   ├── chat.js               chat UI logic
│   └── growth.js             growth log + checkup logic
└── icons/icon.svg          app icon
```

## Upgrade path: real AI later

When you're ready to spend money / have a backend:

1. Add a tiny serverless function (Vercel/Netlify Functions, or a Cloudflare
   Worker — all have free tiers) that holds your Anthropic API key server-side
   and forwards chat messages to `POST /v1/messages`.
2. In `js/chat.js`, replace the call to `AutiBloomResponses.matchFreeText()`
   with a `fetch()` to your function endpoint.
3. Keep `responses.js` as an **offline fallback** if the network call fails —
   you get graceful degradation instead of a broken chat.

A client-side option also exists (a small model running fully in the browser
via [transformers.js](https://huggingface.co/docs/transformers.js), no
backend, no API key) — genuinely free, but the model download is large and
load time/browser support is inconsistent, so it's a post-hackathon
experiment, not something to risk a live demo on.

This keeps the current version fully working as a baseline the whole time.

## Merging this into your existing AutiBloom GitHub repo

You already have a repo pushed (`zenithVeil/AutiBloom`). The cleanest way to
bring this version in is a full replace of the app files, since this rebuild
consolidates both of your earlier repos into one consistent structure.

**Option A — using git on your computer (recommended):**

```bash
# 1. Clone your existing repo (skip if you already have it locally)
git clone https://github.com/zenithVeil/AutiBloom.git
cd AutiBloom

# 2. Check which branch you're on — GitHub Pages will need to know this later
git branch

# 3. Remove the old app files, but keep the .git folder and README if you want
#    (On Mac/Linux. On Windows, delete everything except .git via File Explorer instead.)
find . -maxdepth 1 ! -name '.git' ! -name '.' -exec rm -rf {} +

# 4. Unzip the new version into this folder
#    (unzip AutiBloom.zip into a temp spot, then copy its *contents* — not the
#    outer AutiBloom folder itself — into this repo root)
unzip ~/Downloads/AutiBloom.zip -d ~/Downloads/autibloom_new
cp -r ~/Downloads/autibloom_new/AutiBloom/. .

# 5. Review what changed
git status

# 6. Commit and push
git add -A
git commit -m "Rebuild: merge AutiBloom + AutoBoolm, add checklists, mood check-in, growth tracker"
git push origin main   # use your actual branch name from step 2 if it isn't "main"
```

**Option B — no terminal, using the GitHub website:**

1. Unzip `AutiBloom.zip` on your computer.
2. Go to your repo on github.com → click **Add file → Upload files**.
3. Open the unzipped `AutiBloom` folder, select **everything inside it**
   (not the folder itself), and drag it into the browser upload area — modern
   GitHub preserves the `css/`, `js/`, `icons/` subfolders when you drag a
   folder's contents in.
4. If old files with the same names already exist (e.g. an old `chat.html`),
   GitHub will show them as "will be replaced" — that's expected.
5. If you have old files that *aren't* in the new version (leftover fragments
   from the merge), delete those manually afterward via the file view → trash
   icon, then commit.
6. Scroll down, add a commit message, click **Commit changes**.

**Then turn on hosting (if you haven't yet):**

Settings → Pages → Source → **Deploy from branch** → pick your branch → `/`
(root) → Save. Live in about a minute at
`https://zenithVeil.github.io/AutiBloom/`.

## Known limitations (be upfront about these in judging Q&A)

- Not a medical device; the emergency topic and footer disclaimer make that
  explicit on purpose.
- "Sign in" is local-device profile storage, not real authentication — fine
  for a hackathon/demo, would need real accounts + a backend before handling
  anything sensitive across devices.
- Response bank is keyword-matched, not a language model — broad coverage of
  common topics, not comprehension of arbitrary questions. See "Upgrade path"
  above for how to add real ML later without a rewrite.
- Growth and checkup data is a personal log, not a medical record — it isn't
  validated against pediatric growth charts and shouldn't be treated as one.
