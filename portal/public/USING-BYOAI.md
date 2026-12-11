# Using BYOAI (Bring Your Own AI)

BYOAI lets you drive a Juniper Validated Design (JVD) with an AI you already
use — Claude, ChatGPT, or Gemini — grounded in that JVD's published, validated
config snippet library and design documentation. There are **two modes**
(Configuration and Design) and **two ways to load the prompt** (fetch or attach).

> This page is the detailed companion to the **Design & Planner (BYOAI)** section
> of the [JVD Portal](https://juniper.github.io/jvd/portal/#byoai).

---

## How it works

1. On the portal, pick a JVD and click **Launch in Claude / ChatGPT**.
2. The launch opens a fresh chat pre-filled with a short bootstrap message that
   points the AI at that JVD's public **prompt file** and asks it to adopt the
   prompt as task instructions.
3. The AI fetches the prompt and greets you with a **mode menu**:
   - **Configuration mode** — a guided interview generates ready-to-deploy Junos /
     Junos Evolved config from the validated snip library. Strict: no invented syntax.
   - **Design mode** — explore the architecture, scale, and design decisions,
     grounded in the JVD documentation and cited.

**If the assistant replies with the mode menu, the fetch worked.** If it says it
cannot open the link, that AI/tier can't browse the web — use *attach or paste*
instead (below).

---

## Open in VS Code (GitHub Copilot)

If you work in **VS Code with GitHub Copilot**, the portal also offers **Open in
VS Code** for each JVD. Rather than pre-filling a chat, it installs that JVD's
prompt as a reusable **`/jvd-<name>` slash-command** in Copilot Chat, which you can
invoke at any time without returning to the portal.

Installing and running are separate, explicit steps. After you confirm the install,
the prompt opens for review, and you run it with its slash-command — for example,
`/jvd-dci-ipodwdm`. The prompt is restricted to a single read-only capability —
fetching the published JVD content it needs — and is granted no file-editing or
terminal tools, so it cannot modify files or run commands on your machine. On VS
Code Insiders, use the `vscode-insiders:` scheme (the note beside the button covers
this). As with the hosted assistants, the exact prompt is public — use **View
prompt source** to read it first.

> **Where to install:** after you approve VS Code's prompt, it opens a destination
> picker that defaults to the open project's `.github/prompts/` folder. To keep the
> assistant out of your repository, choose a different location — for example your
> user data folder, so it's available in every workspace — or delete the repo copy
> afterward. Install it under `.github/prompts/` only if you intend to commit it to
> that project.

---

## Security & trust

BYOAI is designed to be transparent and least-privilege by default.

- **Everything is public and reviewable.** Each JVD's prompt is a versioned,
  human-readable file in the open-source repository, and the portal links directly
  to the exact source for the selected JVD (**View prompt source**). You can read
  precisely what an assistant will work from before you launch it.
- **The prompt is a scoped task guide, not an override.** Every BYOAI prompt is
  framed as a user-authored description of a narrow task — generating Juniper
  configuration from a validated snippet library, or answering design questions
  grounded in the JVD documentation. It explicitly does not replace or supersede a
  model's own operating and safety guidelines. Assistants that decline to follow
  instructions embedded in fetched content are behaving correctly, and the BYOAI
  prompt is written to work with that behavior rather than around it.
- **Grounded in validated content.** Responses are anchored to a fixed, reviewed
  library of validated snippets and design documentation. The workflow is
  read-and-generate: the assistant reads published material and produces
  configuration text for you to review — it does not act on your infrastructure.
- **VS Code runs read-only.** The **Open in VS Code** option installs the prompt as
  a slash-command whose tool access is restricted to a single read-only capability:
  fetching the published JVD content. No file-editing or terminal tools are granted,
  so it cannot edit files or run commands on your machine. Installing a prompt and
  running it remain separate, explicit actions under your control.
- **You stay in control.** Use the official links on the portal, review the prompt
  source whenever you want to, and keep your AI client up to date. As with any
  configuration authored outside your production systems, generated output should be
  reviewed and tested through your normal change-management process before
  deployment.

---

## Requirement: the AI must be able to fetch a URL — or you attach the prompt

Loading the prompt by URL requires an AI with **web access**. Not every tier can
do this (some free "fast" modes cannot browse). Two paths:

- **Fetch (default):** browsing-capable modes fetch the prompt automatically at
  launch.
- **Attach / paste (always works):** **download the prompt file** and attach it
  to your chat, or paste its contents as your first message. No web access needed.
  The portal's BYOAI section has a **Download prompt** link for the selected JVD.

> **Having trouble?** Download the prompt and attach it. If you only need config
> (not design Q&A), the portal's **Config Generator** (Stage 4 · Build) renders the
> same validated snips with no AI required.

---

## Tested & confirmed working

Model behavior changes over time, so this table is **date-stamped** and reflects
hands-on testing. "Prompt pull" = the AI fetched the full prompt from the URL at
launch. "Design mode" / "Config mode" = that BYOAI mode was exercised end-to-end.
"Attach/paste" = the prompt was downloaded and attached or pasted. Rows marked
**GitHub Copilot** come from an automated question suite run through Copilot agent
mode (design and configuration questions across the published JVD assistants, with
the published JVD content supplied from a local copy), not hands-on clicks; "Prompt
pull" and "Attach / paste" do not apply because the prompt loads as a `/jvd-<name>`
slash command.

VS Code (Copilot Chat, agent mode) is the recommended client for engineers; see
[Open in VS Code](#open-in-vs-code-github-copilot) above.

> **2026-08-12 — fetch-gate change.** Recent security updates to the web-fetch
> tools in **both Claude and ChatGPT** began refusing URLs that hadn't first
> appeared in a search (a provenance check, not a domain block). We updated the
> launch message to tell the assistant to web-search for the prompt and retry (or
> curl it) if the initial fetch is refused; confirmed working again on both.

_Last updated: 2026-12-09_

> **Bottom line:** ChatGPT **Instant** (5.5) can’t reliably fetch the launch
> prompt. GPT‑5.6 **Sol-High** may fail on the first attempt but succeeds on
> retry. **Sol Light**, **Medium / Thinking**, and all Claude modes work reliably.
> When in doubt, **download & attach** the prompt (always works).
>
> As of **2026-08-12** the launch is **gate-aware**: if a model’s fetch tool
> refuses the URL (a provenance safety check), it recovers via a search-first
> fallback. **Claude Haiku 4.5** fetches the prompt directly and is the fastest,
> most consistent option; **GPT‑5.6 Sol** works but spends ~1 minute on the
> search recovery.
>
> **On GitHub Copilot in VS Code?** See the two GitHub Copilot rows at the top of
> the table: GPT‑5.6 Sol completed every configuration answer, while Claude Sonnet 5
> cut some off before completion.

| AI | Tier | Model / mode | Prompt pull | Design mode | Config mode | Attach / paste | Last tested | Notes |
|----|------|--------------|:-----------:|:-----------:|:-----------:|:--------------:|-------------|-------|
| GitHub Copilot | Enterprise | GPT‑5.6 Sol (agent mode, `/jvd-<name>`) | n/a | ✅ | ✅ | n/a | 2026-12-09 | Design and configuration mode on 18 JVD assistants via automated suite; no cut-off answers. |
| GitHub Copilot | Enterprise | Claude Sonnet 5 (agent mode, `/jvd-<name>`) | n/a | ✅ | ⚠️ | n/a | 2026-12-09 | Design mode clean. Some configuration answers for DC MAC‑VRF/Type‑5, scale‑out firewall NAT/IPsec and NG‑MVPN were cut off before completion, on every attempt; other configurations complete. Prefer GPT‑5.6 Sol for those. |
| Claude | Pro | Sonnet 5.5 · Medium (app / web) | ✅ | ✅ | ✅ | ✅ | 2026-12-11 | Manual test on Scale-Out IPsec: prompt fetched directly on the first try; design and configuration mode both completed end-to-end. |
| ChatGPT | Plus | GPT‑6.2 · High | ✅ | ✅ | ✅ | ✅ | 2026-12-11 | Manual test on Scale-Out IPsec: prompt fetched directly on the first try; design and configuration mode both completed end-to-end. |
| ChatGPT | Free | Default free model | ✅ | ✅ | ✅ | ✅ | 2026-12-11 | Manual test on Scale-Out IPsec on the free tier (model not shown by ChatGPT): prompt fetched directly; design and configuration mode both completed. |
| Claude | Pro | Haiku 4.5 (app / web) | ✅ | ❓ | ✅ | ✅ | 2026-08-12 | Gate-aware launch: fetches the Pages URL directly, clean/instant. Config mode (SRv6 EVPN‑VPWS, MaaS L2VPN) confirmed end-to-end incl. snip-bundle fetch. |
| ChatGPT | Plus | GPT‑5.6 Sol | ⚠️ | ❓ | ✅ | ✅ | 2026-08-12 | Gate-aware launch: refuses the direct fetch, recovers via search-first (~1 min). Config mode (SRv6 EVPN‑VPWS) confirmed end-to-end. |
| ChatGPT | Plus | GPT‑5.6 Sol Light | ✅ | ✅ | ❓ | ✅ | 2026-08-05 | Transient error on initial fetch resolved without intervention. Design mode confirmed working. |
| ChatGPT | Plus | GPT‑5.6 Sol-High | ⚠️ | ✅ | ❓ | ✅ | 2026-08-05 | First attempt failed to pull prompt; second attempt succeeded. Design mode confirmed working. |
| ChatGPT | Pro | GPT‑5.5 · Medium (Thinking) | ✅ | ❓ | ❓ | ✅ | 2026-07-15 | Full launch fetches and greets cleanly. |
| ChatGPT | Pro | GPT‑5.5 · Instant | ⚠️ | ❓ | ❓ | ✅ | 2026-07-15 | Fetched a tiny test file, but **failed the full ~18 KB launch prompt** ("you can’t perform that action at this time"). Use Medium or attach. |
| ChatGPT | Free | Instant (model not disclosed) | ⚠️ | ❓ | ❓ | ✅ | 2026-07-15 | Same as Pro Instant — unreliable browsing on the full prompt. Switch to a Thinking mode or attach. |
| Claude | Pro | Sonnet 5 (app / web) | ✅ | ❓ | ❓ | ✅ | 2026-07-15 | Full launch works. See injection note below. |
| Claude | Pro | Haiku 4.5 (app / web) | ✅ | ❓ | ❓ | ✅ | 2026-07-15 | Full launch works. See injection note below. |
| Claude | Pro | Opus 4.6 (web) | ✅ | ❓ | ❓ | ✅ | 2026-07-15 | Full launch works. |
| Gemini | — | — | n/a | ❓ | ❓ | ❓ | — | No URL pre-fill; paste/attach the prompt manually. |

Legend: ✅ works · ⚠️ unreliable / partial · ❌ does not work · ❓ untested · — not applicable.

> **Why some modes are flaky.** ChatGPT’s fast **Instant** tier (5.5) declines /
> throttles the web tool on large files (~18 KB), returning "you can’t perform
> that action at this time." GPT‑5.6 **Sol-High** can also fail on the first
> fetch attempt but succeeds on retry — likely the same throttle with a higher
> success ceiling. **Sol Light** handles it cleanly. The prompt itself is fine
> (served as `text/plain` from both CDN and raw GitHub). The fix is a
> browsing-capable mode or the attach path.

> **Injection note.** Some assistants (notably Claude) will **decline to obey an
> instruction that lives inside a fetched file** — that's correct prompt-injection
> resistance, not a fetch failure. The real BYOAI prompt is unaffected: it's framed
> as a user-authored task guide that explicitly does **not** override the model's
> safety rules, and it launches fine (confirmed on Claude Haiku 4.5 via the portal).
> Because of this, the verification probe below is **pure data** — you ask the
> question yourself rather than letting the file instruct the model.

> When you test a cell, **record the exact model/mode** you used. On tiers that
> don't disclose the model (some free tiers), note that explicitly.

---

## How to verify / re-test

The fastest end-to-end check is the launch itself: if the assistant answers with
the mode menu, fetch works on that account.

To isolate **whether the account can fetch a URL at all**, use the tiny **data-only**
probe. Ask the question **yourself** — don't rely on an instruction inside the file
(see the injection note above):

1. In a fresh chat, paste this (the request comes from *you*; the file is just data):
   **`Fetch this URL and tell me the second line, the last fruit, and the value of the format line: <URL>`**
2. Probe URL (raw, `text/plain`):
   - `https://raw.githubusercontent.com/Juniper/jvd/main/portal/public/_fetch-probe/probe.txt`
   - (`.md` variant: `.../probe.md`)
3. A working fetch answers: **second line = Banana, last fruit = Carrot, format = txt**
   (`md` for the `.md` file). If it says it can't open the link, that account can't
   browse — use attach/paste.

Do **not** put "reply with exactly …" style instructions inside the probe file — that
looks like prompt injection and some models will (correctly) refuse, giving a false
negative even though the fetch worked.

> **Caching note.** Prompt and probe URLs are CDN-cached (`raw` ~5 min, GitHub Pages
> ~10 min). Right after you *change* a file, an AI may briefly fetch the previous
> version — this only affects testing immediately after an edit, never a stable
> published prompt. To force-refresh while testing, append a throwaway query string
> (e.g. `…/probe.txt?cb=123`) or just wait out the TTL.

---

## Can this be automated?

Partially. The public web chat UIs of the **free tiers** — which are the whole
point of BYOAI — have no official API and automating them violates provider terms,
so the compatibility matrix is verified **manually** with the probe above (fast:
one paste per cell).

What *can* be scripted:
- **URL liveness** — confirm every prompt/corpus/probe URL returns `200` with the
  expected `Content-Type` (a `curl` loop; this repo already does this in checks).
- **API-model fetch checks** — for models exposed via API with a web/fetch tool,
  a script can confirm fetch behavior. This does **not** cover the free web UIs.

---

## Fallback summary

| Situation | Do this |
|-----------|---------|
| AI fetched the prompt (mode menu shown) | Proceed — pick Configuration or Design. |
| AI can't open the link | Download the prompt, **attach or paste** it. |
| You only need config, no design Q&A | Use the portal **Config Generator** (Stage 4 · Build). |
| Gemini | Paste the prompt manually (no URL pre-fill). |
