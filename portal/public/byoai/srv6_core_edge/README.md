# BYOAI — SP Core and Edge SRv6

**Bring Your Own AI** assistant bundle for the SP Core and Edge SRv6 JVD. Works with any AI that has web-fetch capability (ChatGPT Plus, Claude Pro, Gemini Advanced, local models with browsing).

## Quick start

1. Open a fresh chat in your AI of choice.
2. Paste the fenced block from [`SYSTEM_PROMPT.md`](SYSTEM_PROMPT.md) as the system prompt (or as the first user message).
3. The AI will greet you with the mode menu. Pick **Configuration** or **Design**.

Or use the one-click launch links: `./make-launch-links.sh`

## Files

| File | Purpose |
|------|---------|
| `SYSTEM_PROMPT.md` | The prompt (fenced block = paste this into your AI) |
| `TIERS.md` | Generated service → snip-set per form tier and device. Only `minimum` is qualified and selectable for this JVD (see below) |
| `DEFAULTS.md` | Lab auto-fill values (device inventory and the first measured instance of each service on each device) |
| `OUTPUT_FORMAT.md` | Required output shape |
| `MENU.md` | Browser-facing catalog of generation asks |
| `jvd-srv6-snips.md` | Full snip bundle (Config-mode corpus); each snip lists its Needs and, where the validated configuration lacks a referenced object, what is Not included |
| `jvd-srv6-byoai-prompt.txt` | Extracted prompt (standalone, for launch URLs) |
| `MANIFEST.json` | Per-snip fetch manifest with each snip's same-device requirements and the references it cannot include |
| `regenerate-bundle.sh` | Rebuilds TIERS.md, MANIFEST.json, snips.md and prompt.txt after changes |
| `make-manifest.py` | Generates `MANIFEST.json` with the private builder |
| `make-launch-links.sh` | Prints ChatGPT/Claude/Gemini launch URLs |

## Configuration mode vs Design mode

**Configuration mode** generates source-backed building blocks from the [snip library](../). The AI fetches `jvd-srv6-snips.md` once, then renders per your request. Services: L3VPN over SRv6 on FA-0, FA-128 or FA-129 with a static or dynamic µDT46 SID on a direct or IRB attachment, the EVPN Type 5 VRFs, EVPN-VPWS on each Flex-Algo with a static or dynamic µDX2 SID, the SRv6 locators and IS-IS SRv6 of each router, the SRv6 dynamic tunnels, the iBGP route-reflector, route-reflector client and inter-AS Option C sessions, and the CPE virtual routers. Only the `minimum` form (the service construct only) is selectable: the larger tiers in `TIERS.md` are not yet qualified for this JVD, so the assistant names a service's prerequisites instead of rendering them. Not included: the design features the validated configurations deactivate (listed by router in the library [README](../README.md#design-features-deactivated-in-the-validated-configurations)) and, on edge2, the units of the unconfigured ports et-5/0/0, et-5/0/7 and et-0/0/6.

**Design mode** answers architecture questions from the [documentation corpus](../../../documentation/). It fetches the [datasheet](../../../documentation/datasheet.md) first, then the [design guide](../../../documentation/design-guide.md), [solution overview](../../../documentation/solution-overview.md) or [test report brief](../../../documentation/test-report-brief.md) as questions require, and cites them.

## Regenerate

After any change to the snip library:

```bash
cd service_provider/srv6_core_edge/configuration/snips
JVD_BUILDER=<git-jvd-builder checkout> ./byoai/regenerate-bundle.sh
```

The script regenerates `TIERS.md` from the service forms and dependency projection in [`_composition.json`](../_composition.json) and `MANIFEST.json` with the private builder, then assembles the bundle with each snip's Needs and Not included blocks and the tier-qualification note above. Then run `JVD_REPO=<jvd checkout> node $JVD_BUILDER/engine/js/generate-snips.mjs` to refresh the portal mirror.
