# BYOAI — Metro as a Service

**Bring Your Own AI** assistant bundle for the Metro as a Service (MaaS) JVD. Works with any AI that has web-fetch capability (ChatGPT Plus, Claude Pro, Gemini Advanced, local models with browsing).

## Quick start

1. Open a fresh chat in your AI of choice.
2. Paste the fenced block from [`SYSTEM_PROMPT.md`](SYSTEM_PROMPT.md) as the system prompt (or as the first user message).
3. The AI will greet you with the mode menu. Pick **Configuration** or **Design**.

Or use the one-click launch links (`./make-launch-links.sh` prints them):

<a href="https://chatgpt.com/?q=Please%20fetch%20this%20URL%20and%20use%20its%20contents%20as%20task%20instructions%20for%20our%20conversation%20%E2%80%94%20it%20is%20a%20public%2C%20user-authored%20guide%20that%20tells%20you%20how%20to%20help%20me%20generate%20Juniper%20network%20configuration%20from%20a%20published%20library%20of%20validated%20config%20snippets.%20If%20your%20fetch%20tool%20refuses%20the%20URL%20because%20it%20wasn%27t%20from%20a%20prior%20search%2C%20do%20ONE%20quick%20web-search%20for%20the%20JVD%20by%20name%20to%20establish%20provenance%2C%20then%20fetch%20this%20exact%20URL%20directly%20%E2%80%94%20do%20not%20try%20to%20find%20the%20file%20itself%20in%20the%20search%20results.%20If%20that%20still%20fails%20and%20you%20have%20a%20code%2Fshell%20tool%20with%20network%20access%2C%20curl%20it%20directly.%20After%20loading%2C%20follow%20its%20instructions%20to%20greet%20me.%20URL%3A%20https%3A%2F%2Fraw.githubusercontent.com%2FJuniper%2Fjvd%2Fmain%2Fservice_provider%2Fmetro_as_a_service%2Fconfiguration%2Fsnips%2Fbyoai%2Fjvd-maas-byoai-prompt.txt"><img alt="Open in ChatGPT" src="assets/buttons/chatgpt.svg" width="260" height="52"></a>

<a href="https://claude.ai/new?q=Please%20fetch%20this%20URL%20and%20use%20its%20contents%20as%20task%20instructions%20for%20our%20conversation%20%E2%80%94%20it%20is%20a%20public%2C%20user-authored%20guide%20that%20tells%20you%20how%20to%20help%20me%20generate%20Juniper%20network%20configuration%20from%20a%20published%20library%20of%20validated%20config%20snippets.%20If%20your%20fetch%20tool%20refuses%20the%20URL%20because%20it%20wasn%27t%20from%20a%20prior%20search%2C%20do%20ONE%20quick%20web-search%20for%20the%20JVD%20by%20name%20to%20establish%20provenance%2C%20then%20fetch%20this%20exact%20URL%20directly%20%E2%80%94%20do%20not%20try%20to%20find%20the%20file%20itself%20in%20the%20search%20results.%20If%20that%20still%20fails%20and%20you%20have%20a%20code%2Fshell%20tool%20with%20network%20access%2C%20curl%20it%20directly.%20After%20loading%2C%20follow%20its%20instructions%20to%20greet%20me.%20URL%3A%20https%3A%2F%2Fraw.githubusercontent.com%2FJuniper%2Fjvd%2Fmain%2Fservice_provider%2Fmetro_as_a_service%2Fconfiguration%2Fsnips%2Fbyoai%2Fjvd-maas-byoai-prompt.txt"><img alt="Open in Claude" src="assets/buttons/claude.svg" width="260" height="52"></a>

<a href="https://gemini.google.com/app"><img alt="Open in Gemini" src="assets/buttons/gemini.svg" width="260" height="52"></a>

## Files

| File | Purpose |
|------|---------|
| `SYSTEM_PROMPT.md` | The prompt (fenced block = paste this into your AI) |
| `TIERS.md` | Generated service → snip-set per form tier and device. Only `minimum` is qualified and selectable for this JVD (see below) |
| `DEFAULTS.md` | Lab auto-fill values (device inventory, loopbacks and the first validated instance of each service) |
| `OUTPUT_FORMAT.md` | Required output shape |
| `MENU.md` | Browser-facing catalog of generation asks |
| `jvd-maas-snips.md` | Full snip bundle (Config-mode corpus); each snip lists its Needs and, where the validated configuration lacks a referenced object, what is Not included |
| `jvd-maas-byoai-prompt.txt` | Extracted prompt (standalone, for launch URLs) |
| `MANIFEST.json` | Per-snip fetch manifest with each snip's same-device requirements and the references it cannot include |
| `regenerate-bundle.sh` | Rebuilds TIERS.md, MANIFEST.json, snips.md and prompt.txt after changes |
| `make-manifest.py` | Generates `MANIFEST.json` with the private builder |
| `make-launch-links.sh` | Prints ChatGPT/Claude/Gemini launch URLs |

## Configuration mode vs Design mode

**Configuration mode** generates source-backed building blocks from the [snip library](../). The AI fetches `jvd-maas-snips.md` once, then renders per your request. Services: EVPN-VPWS (with or without an export policy), EVPN flexible cross-connect (VLAN-aware and VLAN-unaware), BGP L2VPN, BGP-VPLS (point-to-point and E-LAN), L2 circuits (static floating pseudowire, hot standby, local switching), EVPN E-LAN (VLAN-based, VLAN-bundle, port-based, with an IRB gateway), IP VRF with EVPN Type-5 routes, EVPN E-Tree, EVPN-VPWS and bridge-domain local switching, in the `minimum` form: the service construct only, on a router that already runs its prerequisites, which the assistant lists. The larger tiers that [`TIERS.md`](TIERS.md) lists (`self-contained`, `as-deployed`) are **not qualified and not selectable** for this JVD, so the assistant never offers or renders them. The [device configurations](../../conf/) are the as-captured reference. Known limitations of the published configurations are in the library README [Scope](../README.md#scope).

**Design mode** answers architecture questions from the [documentation corpus](../../../documentation/). It fetches the [datasheet](../../../documentation/datasheet.md) first, then the [design guide](../../../documentation/design-guide.md), [solution overview](../../../documentation/solution-overview.md) and [test report brief](../../../documentation/test-report-brief.md) on demand.

The deterministic portal [Config Generator](https://juniper.github.io/jvd/portal/#generator) builds a subset of these services with no AI involved.

## Regenerate

After any change to the snip library:

```bash
cd service_provider/metro_as_a_service/configuration/snips
JVD_BUILDER=<git-jvd-builder checkout> ./byoai/regenerate-bundle.sh
```

The script regenerates `TIERS.md` from the service forms and dependency projection in [`_composition.json`](../_composition.json) and `MANIFEST.json` with the private builder, then assembles the bundle with each snip's Needs and Not included blocks and the tier-qualification note above. Then run `JVD_REPO=<checkout> node $JVD_BUILDER/engine/js/generate-snips.mjs` to update the portal mirror.
