# Output Format

This file is part of the [BYOAI](README.md) corpus. It defines the exact shape every generation must take. Bundled into `jvd-srv6-snips.md` by `regenerate-bundle.sh`.

## 1. `Inputs used:` block (always first)

Every generation begins with a YAML comment block listing **every** value picked or accepted:

```yaml
# Inputs used:
# mode: auto                   # or "interview"
# form: minimum
# devices:
#   edge2: { name: <hostname>, os: junos }
#   br1: { name: <hostname>, os: evo }
# services:
#   - { kind: <l3vpn-fa000-dynamic-sid|l3vpn-fa000-dynamic-sid-irb|l3vpn-fa000-static-sid|l3vpn-fa000-static-sid-irb|l3vpn-fa128-dynamic-sid|l3vpn-fa128-dynamic-sid-irb|l3vpn-fa128-static-sid|l3vpn-fa128-static-sid-irb|l3vpn-fa129-dynamic-sid|l3vpn-fa129-dynamic-sid-irb|l3vpn-fa129-static-sid|l3vpn-fa129-static-sid-irb|l3vpn-evpn-type-5|l3vpn-evpn-type-5-ebgp-ce|evpn-vpws-fa000-dynamic-sid|evpn-vpws-fa000-static-sid|evpn-vpws-fa128-dynamic-sid|evpn-vpws-fa128-static-sid|evpn-vpws-fa129-dynamic-sid|evpn-vpws-fa129-static-sid|cpe-vr-ebgp|cpe-vr-ebgp-irb|cpe-vr-ebgp-evpn-type-5|srv6-locators|isis-srv6|srv6-dynamic-tunnels|bgp-route-reflector|bgp-rr-client|bgp-inter-as-option-c>,
#       values: { <$VAR>: <value>, ... } }
# snips_used:
#   - junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf
#   - ...
```

This block makes every generation reproducible — the user can paste it back to regenerate the same output.

## 2. One fenced `text` block per device

Each device block starts with a `# device:` label and groups its snips with `/* snips/<path> */` section comments:

```text
# device: <hostname>
/* snips/<path-to-snip>.conf */
<rendered config block>

/* snips/<path-to-next-snip>.conf */
<rendered config block>
```

Drop the leading C-style `/* … */` documentation header from each snip when emitting. Keep one `/* snips/<path> */` line as the section comment. Use the snip under the device's own OS folder (`junos/` or `evo/` for br1).

## 3. `Notes:` section (always last)

Bullets covering:

- The prerequisites the device must already run: the snip's `Pair with:` entries, the applicable entries of its Needs list and the requirements TIERS.md lists under the Blocked entry for that device. Name them; do not render them.
- What is not included: the snip's "Not included" references (on edge2, units of the unconfigured ports et-5/0/0, et-5/0/7 and et-0/0/6), with the Report link.
- Inputs defaulted because the user did not provide them; credentials are never defaulted.
- Cross-device consistency the user must verify: both ends of an L3VPN or EVPN-VPWS service use the same route target and the same Flex-Algo; the two ends of an EVPN-VPWS service swap the local and remote service identifiers; the SRv6 locators of a router are unique to it; the inter-AS Option C neighbors and AS numbers match between the border routers and the MSE routers; the key-chain secrets match on both ends of a session.
- Anything that is by-pattern rather than validated on that exact device.

## Refusal

If the request cannot be fulfilled from the snip library, do not apologise. Say exactly:

```
I cannot generate this from the snip library because <one reason>.
```

…and stop.
