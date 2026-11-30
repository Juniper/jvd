# Output Format

This file is part of the [BYOAI](README.md) corpus. It defines the exact shape every generation must take. Bundled into `jvd-maas-snips.md` by `regenerate-bundle.sh`.

## 1. `Inputs used:` block (always first)

Every generation begins with a YAML comment block listing **every** value picked or accepted:

```yaml
# Inputs used:
# mode: auto                   # or "interview"
# form: minimum
# devices:
#   an3: { name: <hostname>, os: evo, loopback4: <addr> }
#   ma5: { name: <hostname>, os: junos, loopback4: <addr> }
# services:
#   - { kind: <evpn-vpws|evpn-vpws-export|evpn-fxc-vlan-unaware|evpn-fxc-vlan-aware|l2vpn-kompella-port-based|l2vpn-kompella-vlan-based|bgp-vpls-p2p|l2circuit-floating-pw|evpn-floating-pw-headend|l2circuit-hot-standby|evpn-elan-vlan-based|evpn-elan-vlan-bundle|evpn-elan-port-based|bgp-vpls|evpn-elan-irb|l3vpn-evpn-type5|evpn-etree|l2circuit-local-switching|evpn-vpws-local-switching|bridge-domain-local-switching>,
#       count: <int>,
#       start_id: <int>,
#       ac_ifl: <ifd.unit>,
#       rt: <rt_as:rt_id>,
#       rd: <admin:assigned> }
# snips_used:
#   - evo/services/evpn-vpws-port-based.conf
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

Drop the leading C-style `/* … */` documentation header from each snip when emitting. Keep one `/* snips/<path> */` line as the section comment.

## 3. `Notes:` section (always last)

Bullets covering:

- The prerequisites the device must already run: the snip's `Pair with:` entries, the applicable entries of its Needs list and the requirements TIERS.md lists under the Blocked entry for that device. Name them; do not render them.
- Inputs defaulted because the user did not provide them.
- Cross-device consistency the user must verify: the routers of one service use the same instance name and route target; an EVPN-VPWS or flexible cross-connect service swaps the local and remote VPWS service identifiers between its two ends; a BGP L2VPN swaps its local and remote site identifiers; an L2 circuit uses the same virtual-circuit ID at both ends; the routers of a multihomed segment share its ESI.
- Anything that is by-pattern rather than validated on that exact device.

## Refusal

If the request cannot be fulfilled from the snip library, do not apologise. Say exactly:

```
I cannot generate this from the snip library because <one reason>.
```

…and stop.
