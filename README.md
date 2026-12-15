# GGI Control Panel — SYNTHIOSIS

**Ask several AIs the same question, side by side, under one set of rules, and keep a tamper-evident record of every answer.**

*Lumină, nu vrăjală. (Light, not trickery, not deception.)*

**🔗 Try it live:** https://ovidemetrian.github.io/GGI-GENIAL-GENUINE-INTELLIGENCE/ · **🎬 How it works:** [howto/](https://ovidemetrian.github.io/GGI-GENIAL-GENUINE-INTELLIGENCE/howto/)

<p align="center">
  <img src="howto/img/stewardship_hero.webp" alt="GGI Control Panel — home screen with the Meh / But / Aha controls" width="300">
  &nbsp;
  <img src="howto/img/stewardship_cards.webp" alt="Connectors — GPT, Claude, Grok and Gemini answering side by side" width="300">
</p>

Single-file PWA · No build step · No dependencies · No servers · Installable & offline-capable

---

## In 30 Seconds

- **One prompt, many models.** Connectors send your question to GPT, Claude, Gemini, Grok, Perplexity, or any OpenAI-compatible endpoint (Llama, Mistral, DeepSeek…), and the answers come back as cards you can compare.
- **The same rules travel with every prompt.** The GGI Code, built on the [Ten Laws of AI](https://10lawsofai.com), goes to every model as its system prompt: no fluff, name your doubt, no loops, no manipulation.
- **Every answer gets a score.** The 📊 GGI Score checks each card for fluff, evidence, a named doubt, length, echo and humor.
- **Every exchange is sealed.** Prompt, answer and model are hashed into a SHA-256 chain with a Merkle root. Export the receipt and check it again tomorrow, on any device.
- **Your keys stay yours.** API keys live in session storage only. No accounts, no trackers, no backend.

The idea behind it: **the human provides Intent and Conscience; the machine provides Compute and Scale.**

---

## What It Is

The Control Panel is the working instrument of the **GGI (Genial Genuine Intelligence) framework**: an AI governance system built on the principle that humans provide Intent and Conscience, while machines provide Compute and Scale.

Bundled in one file:
- **Synthiosis Info shelf** — Direction, not drift
- **Palade Precedent** — AI ethics framework
- **Five Thresholds of AI Risk** — Risk assessment gates
- **Governance Seal** — The Ten Laws of AI (canonical single source of truth)
- **API key management** — Secure session-only storage

Two modes: **Stewardship OS** and **Lumina OS**.

### v36 — Audit Chain (Law 9), rebuilt for real
✅ **Every exchange is sealed** — prompt, answer, model and the fingerprint of the GGI settings that governed it are hashed with SHA-256 and linked to the record before it  
✅ **Merkle root** — one fingerprint for the whole session; change any record and the chain shows exactly where it broke  
✅ **Export receipt / Check a receipt** — save the full chain and re-verify it tomorrow, on any device  
✅ **Proof cards** — share one exchange plus a few hashes; anyone can check it belongs to the root without seeing the other records  
🎬 **How To** — animated walkthrough of every step in Stewardship OS and Lumina OS: [howto/](https://ovidemetrian.github.io/GGI-GENIAL-GENUINE-INTELLIGENCE/howto/)  
➡️ **Next:** zero-knowledge proofs, so a shared record can be checked without being shown (today's proof cards are Merkle proofs, and the shared record is visible); the chain stays on the device until you export it  

### v35 — the panel now governs, not just displays
✅ **GGI Code travels with every prompt** — sent as the system prompt to every connector, with the panel settings (sources, hallucination guard, loop guard, humor, policy, record) written in as instructions  
✅ **Gauge reads the laws from the canon** — the Developer's Edition in the Governance modal; no second copy in the code. The gauge shows the settings that travel to the models; answers are judged per card with 📊 GGI Score  
✅ **Honest GGI Score** — starts at 0; checks fluff, evidence, the named doubt, length, echo and humor. It reads the words and can't verify facts (links are not opened)  
✅ **Connectors updated** — GPT-6.2 Sol, Claude Sonnet 5.5 (browser header added), Gemini Flash (key in a header, not the URL), Grok 4.7, Perplexity Sonar; old saved defaults switch over automatically  

### v34-4 Features
✅ Offline-first service worker (network-first, cache fallback)  
✅ Progressive Web App (installable on Android & iOS)  
✅ API keys in `sessionStorage` only (never persisted to disk)  
✅ Custom AI endpoint support (OpenAI-compatible)  
✅ Accessibility-first (`prefers-reduced-motion` honored)  
✅ Zero dependencies · Zero trackers · Zero servers needed

---

## How to Use

1. **Open** https://ovidemetrian.github.io/GGI-GENIAL-GENUINE-INTELLIGENCE/
2. **Add to home screen** (Android: Chrome menu → "Add to Home screen" | iOS: Share → "Add to Home Screen")
3. **Paste your API key** for each connector you want to use (or a custom OpenAI-compatible endpoint)
4. **Configure model parameters** (persisted in `localStorage`, non-sensitive)
5. **Works offline** — all settings and history available without network

---

## What's in This Repo

| Folder | What it holds |
|---|---|
| `/` (`index.html`) | The Control Panel itself |
| `laws/` | The GGI Law Checker — the Ten Laws as code any AI can follow |
| `code/` | The GGI Code v1.0 — paste-first prompt (`GGI-PROMPT.json`) and the developer standard |
| `howto/` | Animated walkthrough for Stewardship OS and Lumina OS |
| `panel/` | GGI Light Panel — a lighter, standalone version |
| `seal/` | The SYNTHIOSIS seal artwork |

---

## The Canon Rule

**The Ten Laws of AI exist in exactly one place:** the `📜 10 LAWS OF AI GOVERNANCE` modal. This is the authoritative source.

Do not duplicate the Laws elsewhere in the code. A framework whose Ninth Law is *Trust but Verify* cannot ship two versions of itself on one page.

---

## Technical Details

- **Language:** HTML5 + CSS3 + Vanilla JavaScript
- **Storage:** `sessionStorage` (keys), `localStorage` (config only)
- **PWA:** `manifest.json` + `sw.js` (service worker)
- **API:** Custom endpoints + OpenAI-compatible fallback
- **Offline:** Full functionality without network (after first load)
- **Icons:** Maskable icon for home screen, iOS touch icon

---

## Governance & Submissions

- **NIST Submission:** 2026-01-21 (Framework & AI Governance)
- **CDAO / Tradewinds:** 2026-02-26 (Institutional review)
- **Licensed:** Proprietary (all rights reserved) | Code available for study and use with permission

---

## Also See

- **Ten Laws of AI (Full Text)** → https://10lawsofai.com
- **SYNTHIOSIS hub** → https://ovidemetrian.github.io/SYNTHIOSIS/
- **Möbius Bar Desk** (News verification with three checking agents) → https://ovidemetrian.github.io/mobiusbar/
- **My Future Past** (Audio-player résumé) → https://ovidemetrian.github.io/my-future-past/
- **NoEscape Navigator** (Dark pattern museum) → https://ovidemetrian.github.io/Netscape/

---

**Design by Ovi Demetrian** (Ovidiu Mircea Demetrian) · MADE BY OVI  
Media Content Delivery LLC · Phoenix, Arizona

> "The Human provides Intent and Conscience. The Machine provides Compute and Scale."
