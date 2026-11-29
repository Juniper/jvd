# Configuration Snippets (snips)

This `snips/` directory contains **focused, templated configuration excerpts** extracted from the validated device
configurations in [`../conf/`](../conf/). Each file isolates one construct (an attachment unit and its port, a UNI
filter or three-color policer, a class-of-service map or binding, a community or policy, an EVPN, EVPN-VPWS, L2VPN or
VPLS routing instance, an L2 circuit) so it can be read, compared and adapted. Every body is measured against the
source: the `Count:` header is the number of exact source instances the template reproduces on each device.

## Devices

The configurations are captured per MEF service test: `../conf/<service>/<router>.conf` holds the groups one router
ran for that service. Device tokens in snippet headers are these paths without the extension (for example
`eline_epl_evpn_vpws/an3_acx7100-48l`), so one router appears once per service it took part in. Thirteen routers
take part: access nodes (`an1`–`an4`), metro access nodes (`ma1-1`, `ma1-2`, `ma3`, `ma4`, `ma5`), metro edge gateways
(`meg1`, `meg2`) and multi-services edge routers (`mse1`, `mse2`).

## Layout

```
snips/
  junos/        ← Junos OS forms (MX204, MX304, ACX5448, ACX710)
  evo/          ← Junos Evolved forms (ACX7024, ACX7100-48L, ACX7100-32C, ACX7509)
```

145 snippet files: 71 Junos, 74 EVO; 33 constructs have byte-identical Junos and EVO forms
registered as OS-scoped mirrors in [`_snip-library.json`](_snip-library.json).

| Sub-folder | What's in it |
|---|---|
| `services/` | Service instances under their earlier snippet names: EVPN-VPWS, EVPN E-LAN (VLAN-based, VLAN-bundle, port-based), E-Tree, BGP L2VPN, BGP-VPLS, L2 circuits (static floating pseudowire, hot standby) and the EVPN instance of the floating-pseudowire headend. |
| `routing-instances/` | The other service instances: EVPN flexible cross-connect (VLAN-aware and VLAN-unaware), EVPN-VPWS with two UNIs, EVPN E-LAN with IRB, MAC-VRF VLAN-bundle, IP VRFs with EVPN Type-5 routes. |
| `interfaces/` | Port forms (encapsulation, flexible VLAN tagging, MTU, TPIDs, the pseudowire-subscriber transport) and unit forms (VLAN CCC and bridge units with push/pop VLAN maps, VLAN lists, outer tags, all-active ESIs and UNI filters; IRB units). |
| `firewall/` | UNI filters per family (ccc, bridge, ethernet-switching) and the three-color policers they use. |
| `class-of-service/`, `cos/` | Forwarding classes, schedulers, the scheduler map, the classifiers and rewrite rules (`cos/`, earlier snippet names) and their bindings on ports and units. |
| `policy-options/` | Service route-target communities and export policies (color, L3VPN public routes). |
| `protocols/`, `bridge-domains/`, `system/` | L2 circuit local switching, a locally switched bridge domain, the MEF forwarding and firewall profiles. |

## Snippet headers

Every snippet starts with a C-style header whose fields follow the repository snippet contract:

- **`Seen on:`** — every validated device whose configuration reproduces this exact template, split by OS. Shared
  applicability is not a peer relationship.
- **`Count:`** — distinct source instances of the template per device and in total, generated from
  [`_bindings.json`](_bindings.json); never hand-edited.
- **`Pair with:`** — directed, required same-device dependencies measured from the source: named objects a snippet
  references by a fixed name (a classifier, rewrite rule, scheduler map, three-color policer, community). Dependencies
  that go through a template value are listed as Needs in the BYOAI bundle.
- **`Peers with:`** — `n/a` for local constructs, or the verified peer groups (the two ends of an L2VPN or
  flexible cross-connect service, the routers of one Ethernet segment). Constructs whose peer cannot be verified from
  the configurations carry no claim: see Scope.

## Templated values — `$VAR` placeholders

Deployment-specific values (loopbacks, RD/RT subfields, instance and bridge-domain names, ports and units, VLAN IDs,
ESIs, service, site and circuit identifiers) appear as `$VAR` placeholders. Design constants and names other
configuration references by name are left literal. Each header lists the placeholders it uses with example values
from a validated device; the full glossary is [`_variables.md`](_variables.md).

## Source examples

[`_bindings.md`](_bindings.md) summarises, and [`_bindings.json`](_bindings.json) records in full, the exact source
instances and variable bindings each template reproduces. Example values in headers are illustrative; the bindings are
the evidence.

## Scope

Snippets reproduce the active configuration of the 58 service captures. The published configurations contain no
`traceoptions` and no deactivated configuration, so nothing is excluded.

### Known limitations of the published configurations

- **Captured groups only.** Each capture holds the service group, the `MEF_TESTING` group and the class-of-service
  group of one service test, with each group's statements at the top level; the `apply-groups` lines of the original
  captures are not part of the files. Transport (IS-IS, segment routing, BGP), system and chassis configuration is not
  captured, so the library has no transport or device-baseline forms.
- **References the captures never define** (31). The snippets reproduce them as configured; the BYOAI bundle lists them
  as Not included. By router:
  - `elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l`: community `CM-TC-MAP2BRONZE`
  - `elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c`: community `map2bronze`
  - `elan_evp-lan_evpn-elan_bundle/meg2_acx7509`: community `map2bronze`
  - `elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l`: community `CM-L3VPN-PUB`
  - `elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c`: community `CM-L3VPN-PUB`
  - `elan_evp-lan_evpn-elan_type-5/meg2_acx7509`: community `CM-L3VPN-PUB`
  - `elan_evp-lan_evpn-elan_type-5/mse1_mx304`: community `CM-L3VPN-PUB`
  - `elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l`: community `CM-TC-MAP2BRONZE`
  - `elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024`: filter `f_elan-evpn`, community `CM-TC-MAP2BRONZE`
  - `elan_evp-lan_vpls_e2e_ms/meg2_acx7509`: community `CM-TC-6000-BRONZE`
  - `eline_epl_l2vpn/an3_acx7100-48l`: filter `f_eline-evpn-vpws`
  - `eline_evpl_evpn_vpws_edge/an3_acx7100-48l`: community `CM-TC-MAP2GOLD`
  - `eline_evpl_evpn_vpws_edge/meg1_acx7100-32c`: community `map2gold`
  - `eline_evpl_evpn_vpws_edge/meg2_acx7509`: community `map2gold`
  - `eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024`: community `map2bronze`
  - `eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024`: community `map2bronze`
  - `eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c`: community `map2bronze`
  - `eline_evpl_evpn-fxc_aware_mh/meg2_acx7509`: community `map2bronze`
  - `eline_evpl_floating_pw/mse1_mx304`: ps-device-capacity `global`, tunnel-pic `0/0`
  - `eline_evpl_floating_pw/mse2_mx304`: ps-device-capacity `global`, tunnel-pic `0/0`
  - `etree_evp-tree_evpn-etree/ma4_mx204`: community `map2gold`
  - `etree_evp-tree_evpn-etree/ma5_mx204`: community `map2gold`
  - `etree_evp-tree_evpn-etree/mse1_mx304`: community `map2gold`
  - `etree_evp-tree_evpn-etree/mse2_mx304`: community `map2gold`
  The two filters are defined in another service capture of the same router, not in this one: `f_eline-evpn-vpws` on `eline_epl_l2vpn/an3_acx7100-48l` (defined only in its `eline_evpl_evpn_vpws_mh_e2e` capture, group `MEF_TESTING`); `f_elan-evpn` on `elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024` (defined only in its `elan_evp-lan_evpn-elan_vlan-based` capture, group `MEF_TESTING`).
- **Duplicate capture.** `elan_ep-lan_evpn_elan/ma1-2_acx7024` holds the EP-LAN service twice (the first capture with
  `mtu 9192` and `no-control-word`); both are reproduced.
- **Test endpoints.** The attachment circuits face the MEF test equipment; the customer endpoints are not validated CEs.
- **Building blocks.** Snippets are building blocks, not complete device configurations. The device configurations under
  [`../conf/`](../conf/) are the as-captured reference.

## Topic index

Totals are source instances across all devices; OS mirrors are listed once per OS.

| Topic | What it shows |
|---|---|
| `junos/bridge-domains/bridge-domain-local-switch.conf` | Bridge domain locally switching two attachment circuits (2) |
| `evo/class-of-service/forwarding-classes/fc-8class-model.conf` | Eight forwarding classes, one per queue (39) |
| `junos/class-of-service/forwarding-classes/fc-8class-model.conf` | Eight forwarding classes, one per queue (19) |
| `evo/class-of-service/interfaces/ifd-scheduler-map.conf` | Scheduler map on an interface (268) |
| `junos/class-of-service/interfaces/ifd-scheduler-map.conf` | Scheduler map on an interface (99) |
| `evo/class-of-service/interfaces/ifl-exp-classifier-rewrite.conf` | Logical-interface EXP classifier and rewrite rule (190) |
| `junos/class-of-service/interfaces/ifl-exp-classifier-rewrite.conf` | Logical-interface EXP classifier and rewrite rule (78) |
| `evo/class-of-service/interfaces/ifl-ieee8021p-classifier-rewrite.conf` | IEEE 802.1p classifier and rewrite rule on a logical unit (68) |
| `junos/class-of-service/interfaces/ifl-ieee8021p-classifier-rewrite.conf` | IEEE 802.1p classifier and rewrite rule on a logical unit (23) |
| `evo/class-of-service/scheduler-maps/sm-5g-scheduler.conf` | Scheduler map SM-5G-SCHEDULER binding the eight forwarding classes to their schedulers (39) |
| `junos/class-of-service/scheduler-maps/sm-5g-scheduler.conf` | Scheduler map SM-5G-SCHEDULER binding the eight forwarding classes to their schedulers (19) |
| `junos/class-of-service/schedulers/schedulers-8class-acx5448-acx710.conf` | Eight schedulers (SC-SIGNALING to SC-BEST-EFFORT) with transmit rates, buffer sizes and priorities, 4 shaping rates — ACX5448 and ACX710 variant (3) |
| `junos/class-of-service/schedulers/schedulers-8class-an1-mx204.conf` | Eight schedulers (SC-SIGNALING to SC-BEST-EFFORT) with transmit rates, buffer sizes and priorities, 4 shaping rates — MX204 access node variant (2) |
| `evo/class-of-service/schedulers/schedulers-8class-evo.conf` | Eight schedulers (SC-SIGNALING to SC-BEST-EFFORT) with transmit rates, buffer sizes and priorities, 4 shaping rates — ACX7000 (Junos OS Evolved) variant (39) |
| `junos/class-of-service/schedulers/schedulers-8class-mx.conf` | Eight schedulers (SC-SIGNALING to SC-BEST-EFFORT) with transmit rates, buffer sizes and priorities, 1 shaping rates — MX304 and MX204 metro access variant (14) |
| `evo/cos/classifiers.conf` | Eight-class DSCP, DSCP IPv6 and EXP classifiers (each importing the default classifier) and an IEEE 802.1p classifier (39) |
| `junos/cos/classifiers.conf` | Eight-class DSCP, DSCP IPv6 and EXP classifiers (each importing the default classifier) and an IEEE 802.1p classifier (19) |
| `evo/cos/rewrite-rules.conf` | Eight-class DSCP, DSCP IPv6, EXP and IEEE 802.1p rewrite rules (39) |
| `junos/cos/rewrite-rules.conf` | Eight-class DSCP, DSCP IPv6, EXP and IEEE 802.1p rewrite rules (19) |
| `junos/firewall/filter-bridge-f-elan-evpn-pcp-discard-color-blind-default-high.conf` | Bridge filter f_elan-evpn: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (3) |
| `junos/firewall/filter-bridge-f-port-based-fam-bridge-l2cp-pcp-discard-color-blind-default-high.conf` | Bridge filter f_port_based_fam_bridge: L2CP discard, PCP discard, per-PCP three-color policing (color-blind), default to the high policer (1) |
| `junos/firewall/filter-bridge-f-vlan-based-fam-bridge-1-pcp-discard-color-blind-default-high.conf` | Bridge filter f_vlan_based_fam_bridge_1: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (1) |
| `junos/firewall/filter-bridge-f-vlan-based-fam-bridge-pcp-discard-color-aware.conf` | Bridge filter f-vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-aware) (2) |
| `junos/firewall/filter-bridge-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high.conf` | Bridge filter f_vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (6) |
| `evo/firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-high.conf` | CCC filter f_eline-evpn-vpws: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (1) |
| `junos/firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-high.conf` | CCC filter f_eline-evpn-vpws: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (2) |
| `evo/firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-low.conf` | CCC filter f_eline-evpn-vpws: PCP discard, per-PCP three-color policing (color-blind), default to the low policer (2) |
| `evo/firewall/filter-ccc-f-port-based-fam-ccc-l2cp-pcp-discard-color-blind-default-low.conf` | CCC filter f_port_based_fam_ccc: L2CP discard, PCP discard, per-PCP three-color policing (color-blind), default to the low policer (3) |
| `junos/firewall/filter-ccc-f-port-based-fam-ccc-l2cp-pcp-discard-color-blind-default-low.conf` | CCC filter f_port_based_fam_ccc: L2CP discard, PCP discard, per-PCP three-color policing (color-blind), default to the low policer (1) |
| `junos/firewall/filter-ccc-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high.conf` | CCC filter f_vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (1) |
| `evo/firewall/filter-ccc-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-low.conf` | CCC filter f_vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-blind), default to the low policer (1) |
| `junos/firewall/filter-ccc-f-vlan-based-fam-ccc-color-blind-default-low.conf` | CCC filter f_vlan-based_fam_ccc: per-PCP three-color policing (color-blind), default to the low policer (1) |
| `evo/firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high.conf` | CCC filter f_vlan-based_fam_ccc: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (10) |
| `junos/firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high.conf` | CCC filter f_vlan-based_fam_ccc: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (1) |
| `evo/firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-low.conf` | CCC filter f_vlan-based_fam_ccc: PCP discard, per-PCP three-color policing (color-blind), default to the low policer (5) |
| `evo/firewall/filter-eswitch-f-elan-evpn-color-blind-default-high.conf` | Ethernet-switching filter f_elan-evpn: per-PCP three-color policing (color-blind), default to the high policer (3) |
| `evo/firewall/filter-eswitch-f-elan-evpn-pcp-discard-color-blind-default-high.conf` | Ethernet-switching filter f_elan-evpn: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (11) |
| `junos/firewall/filter-eswitch-f-elan-evpn-pcp-discard-color-blind-default-high.conf` | Ethernet-switching filter f_elan-evpn: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (2) |
| `evo/firewall/filter-eswitch-f-epl-bridge-l2cp-pcp-discard-color-blind-default-low.conf` | Ethernet-switching filter f_epl_bridge: L2CP discard, PCP discard, per-PCP three-color policing (color-blind), default to the low policer (2) |
| `evo/firewall/filter-eswitch-f-vlan-based-fam-bridge-color-blind-default-high.conf` | Ethernet-switching filter f_vlan_based_fam_bridge: per-PCP three-color policing (color-blind), default to the high policer (1) |
| `evo/firewall/filter-eswitch-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high.conf` | Ethernet-switching filter f_vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-blind), default to the high policer (1) |
| `junos/firewall/three-color-policer-high-color-aware-cbs-35k-pbs-35125.conf` | Two-rate three-color policer high_policer (color-aware, CIR 3500000000, CBS 35k, PIR 3500000000, PBS 35125); discards high loss priority (7) |
| `junos/firewall/three-color-policer-high-color-blind-cbs-10k-pbs-10125.conf` | Two-rate three-color policer high_policer (color-blind, CIR 3500000000, CBS 10k, PIR 3500000000, PBS 10125); discards high loss priority (2) |
| `evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf` | Two-rate three-color policer high_policer (color-blind, CIR 3500000000, CBS 35k, PIR 3500000000, PBS 35125); discards high loss priority (39) |
| `junos/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf` | Two-rate three-color policer high_policer (color-blind, CIR 3500000000, CBS 35k, PIR 3500000000, PBS 35125); discards high loss priority (10) |
| `junos/firewall/three-color-policer-low-color-aware-cbs-1500-pbs-35k.conf` | Two-rate three-color policer low_policer (color-aware, CIR 22k, CBS 1500, PIR 3500000000, PBS 35k); discards high loss priority (7) |
| `junos/firewall/three-color-policer-low-color-blind-cbs-125-pbs-20k.conf` | Two-rate three-color policer low_policer (color-blind, CIR 22k, CBS 125, PIR 3500000000, PBS 20k); discards high loss priority (2) |
| `evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf` | Two-rate three-color policer low_policer (color-blind, CIR 22k, CBS 125, PIR 3500000000, PBS 35k); discards high loss priority (39) |
| `junos/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf` | Two-rate three-color policer low_policer (color-blind, CIR 22k, CBS 125, PIR 3500000000, PBS 35k); discards high loss priority (1) |
| `junos/firewall/three-color-policer-low-color-blind-cbs-1500-pbs-35k.conf` | Two-rate three-color policer low_policer (color-blind, CIR 22k, CBS 1500, PIR 3500000000, PBS 35k); discards high loss priority (9) |
| `junos/firewall/three-color-policer-medium-color-aware-cbs-35k-pbs-70k.conf` | Two-rate three-color policer medium_policer (color-aware, CIR 3500000000, CBS 35k, PIR 7g, PBS 70k); discards high loss priority (7) |
| `junos/firewall/three-color-policer-medium-color-blind-cbs-10k-pbs-20k.conf` | Two-rate three-color policer medium_policer (color-blind, CIR 3500000000, CBS 10k, PIR 7g, PBS 20k); discards high loss priority (2) |
| `evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf` | Two-rate three-color policer medium_policer (color-blind, CIR 3500000000, CBS 35k, PIR 7g, PBS 70k); discards high loss priority (39) |
| `junos/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf` | Two-rate three-color policer medium_policer (color-blind, CIR 3500000000, CBS 35k, PIR 7g, PBS 70k); discards high loss priority (10) |
| `evo/interfaces/ifd-ethernet-bridge-mtu-9192.conf` | Physical interface with Ethernet bridge encapsulation and MTU 9192 (1) |
| `junos/interfaces/ifd-ethernet-bridge-mtu-9192.conf` | Physical interface with Ethernet bridge encapsulation and MTU 9192 (1) |
| `evo/interfaces/ifd-ethernet-bridge.conf` | Physical interface with Ethernet bridge encapsulation (2) |
| `evo/interfaces/ifd-ethernet-ccc.conf` | Physical interface with Ethernet CCC encapsulation (3) |
| `junos/interfaces/ifd-ethernet-ccc.conf` | Physical interface with Ethernet CCC encapsulation (1) |
| `evo/interfaces/ifd-flexible-ethernet.conf` | Flexible VLAN tagging with flexible Ethernet services (10) |
| `junos/interfaces/ifd-flexible-ethernet.conf` | Flexible VLAN tagging with flexible Ethernet services (4) |
| `evo/interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102-ether-options-tpid-8100-88a8.conf` | Physical interface with flexible VLAN tagging, flexible Ethernet services encapsulation, MTU 9102 and switch-profile TPIDs 0x8100 and 0x88a8 (ether-options) (2) |
| `junos/interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102-gigether-options-tpid-8100-88a8.conf` | Physical interface with flexible VLAN tagging, flexible Ethernet services encapsulation, MTU 9102 and switch-profile TPIDs 0x8100 and 0x88a8 (gigether-options) (2) |
| `evo/interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102.conf` | Physical interface with flexible VLAN tagging, flexible Ethernet services encapsulation and MTU 9102 (1) |
| `junos/interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102.conf` | Physical interface with flexible VLAN tagging, flexible Ethernet services encapsulation and MTU 9102 (8) |
| `evo/interfaces/ifd-mtu-9102-ether-options-tpid-8100-88a8.conf` | Physical interface with MTU 9102 and switch-profile TPIDs 0x8100 and 0x88a8 (ether-options) (2) |
| `junos/interfaces/ifd-mtu-9102-gigether-options-tpid-8100-88a8.conf` | Physical interface with MTU 9102 and switch-profile TPIDs 0x8100 and 0x88a8 (gigether-options) (2) |
| `junos/interfaces/ifd-ps-transport.conf` | Pseudowire-subscriber device with its anchor PIC and transport logical interface (2) |
| `evo/interfaces/ifd-vlan-tagging-flexible-ethernet-services.conf` | Physical interface with VLAN tagging and flexible Ethernet services encapsulation (1) |
| `junos/interfaces/ifd-vlan-tagging-flexible-ethernet-services.conf` | Physical interface with VLAN tagging and flexible Ethernet services encapsulation (1) |
| `evo/interfaces/ifl-irb-inet-mac.conf` | IRB unit with an IPv4 address and a static MAC address (1) |
| `junos/interfaces/ifl-irb-inet.conf` | IRB unit carrying a single IPv4 address (1) |
| `evo/interfaces/ifl-irb-virtual-gateway.conf` | IRB unit acting as an anycast default gateway with a virtual-gateway address (2) |
| `junos/interfaces/ifl-unit-0-family-bridge-filter.conf` | Unit 0 with family bridge and an input filter (1) |
| `evo/interfaces/ifl-unit-0-family-ccc-filter.conf` | Unit 0 with family ccc and an input filter (3) |
| `junos/interfaces/ifl-unit-0-family-ccc-filter.conf` | Unit 0 with family ccc and an input filter (1) |
| `evo/interfaces/ifl-unit-0-family-eswitch-filter-description.conf` | Unit 0 with family ethernet-switching, an input filter and a description (1) |
| `evo/interfaces/ifl-unit-0-family-eswitch-filter.conf` | Unit 0 with family ethernet-switching and an input filter (2) |
| `evo/interfaces/ifl-unit-input-vlan-map-vlan-id.conf` | Unit with an input VLAN map VLAN ID (2) |
| `junos/interfaces/ifl-vlan-bridge-esi.conf` | Bridged logical interface with EVPN ESI multihoming (3) |
| `junos/interfaces/ifl-vlan-bridge-outer-tag-tpid-bridge-filter.conf` | VLAN bridge unit with an outer S-tag with TPID 0x88a8, family bridge and an input filter (2) |
| `junos/interfaces/ifl-vlan-bridge-outer-tag-tpid.conf` | Bridge attachment unit with an explicit 802.1ad outer tag (2) |
| `junos/interfaces/ifl-vlan-bridge-vlan-bridge-filter-etree-leaf.conf` | VLAN bridge unit with one VLAN ID, family bridge, an input filter and E-Tree leaf role (2) |
| `junos/interfaces/ifl-vlan-bridge-vlan-bridge-filter.conf` | VLAN bridge unit with one VLAN ID, family bridge and an input filter (2) |
| `junos/interfaces/ifl-vlan-bridge-vlan-esi-all-active-bridge-filter.conf` | VLAN bridge unit with one VLAN ID, an all-active ESI, family bridge and an input filter (3) |
| `evo/interfaces/ifl-vlan-bridge-vlan-eswitch-filter.conf` | VLAN bridge unit with one VLAN ID, family ethernet-switching and an input filter (2) |
| `evo/interfaces/ifl-vlan-bridge-vlan-list-eswitch-filter.conf` | VLAN bridge unit with a VLAN ID list, family ethernet-switching and an input filter (1) |
| `evo/interfaces/ifl-vlan-bridge-vlan-push-eswitch-filter.conf` | VLAN bridge unit with one VLAN ID, input VLAN map push and output VLAN map pop, family ethernet-switching and an input filter (3) |
| `evo/interfaces/ifl-vlan-ccc-outer-tag-tpid.conf` | Cross-connect logical interface with an 802.1ad outer VLAN tag (2) |
| `evo/interfaces/ifl-vlan-ccc-vlan-filter.conf` | VLAN CCC unit with one VLAN ID, family ccc and an input filter (5) |
| `junos/interfaces/ifl-vlan-ccc-vlan-filter.conf` | VLAN CCC unit with one VLAN ID, family ccc and an input filter (3) |
| `evo/interfaces/ifl-vlan-ccc-vlan-list-push-tpid-88a8-filter.conf` | VLAN CCC unit with a VLAN ID list, input VLAN map push (TPID 0x88a8) and output VLAN map pop, family ccc and an input filter (2) |
| `evo/interfaces/ifl-vlan-ccc-vlan-push-filter.conf` | VLAN CCC unit with one VLAN ID, input VLAN map push and output VLAN map pop, family ccc and an input filter (4) |
| `junos/interfaces/ifl-vlan-ccc-vlan-push-filter.conf` | VLAN CCC unit with one VLAN ID, input VLAN map push and output VLAN map pop, family ccc and an input filter (1) |
| `evo/interfaces/physical-mtu.conf` | Physical interface with MTU 9102 (13) |
| `evo/interfaces/vlan-bridge-esi-bundle.conf` | VLAN bridge unit with a VLAN ID list, an all-active ESI, family ethernet-switching and an input filter (2) |
| `junos/interfaces/vlan-bridge-esi-etree-root.conf` | VLAN bridge unit with one VLAN ID, an all-active ESI, family bridge, an input filter and E-Tree root role (2) |
| `evo/interfaces/vlan-bridge-esi.conf` | VLAN bridge unit with one VLAN ID, an all-active ESI, family ethernet-switching and an input filter (7) |
| `evo/interfaces/vlan-ccc-esi.conf` | VLAN CCC unit with one VLAN ID, an all-active ESI, family ccc and an input filter (2) |
| `evo/interfaces/vlan-ccc-vlan-map-esi-1-unit.conf` | VLAN CCC unit with one VLAN ID, input VLAN map push and output VLAN map pop, an all-active ESI, family ccc and an input filter (11) |
| `junos/interfaces/vlan-ccc-vlan-map-esi-1-unit.conf` | VLAN CCC unit with one VLAN ID, input VLAN map push and output VLAN map pop, an all-active ESI, family ccc and an input filter (2) |
| `evo/policy-options/community/cm-l3vpn.conf` | Per-service L3VPN route-target community (3) |
| `junos/policy-options/community/cm-l3vpn.conf` | Per-service L3VPN route-target community (1) |
| `evo/policy-options/community/cm-service-rt.conf` | Per-service route-target community (13) |
| `junos/policy-options/community/cm-service-rt.conf` | Per-service route-target community (4) |
| `evo/policy-options/policy-statement/ps-export-l2-color.conf` | Per-service L2 vrf-export policy — service RT plus transport-colour community (13) |
| `junos/policy-options/policy-statement/ps-export-l2-color.conf` | Per-service L2 vrf-export policy — service RT plus transport-colour community (4) |
| `evo/policy-options/policy-statement/ps-import-l3vpn.conf` | L3VPN vrf-import policy — accept the per-VRF community only (3) |
| `junos/policy-options/policy-statement/ps-import-l3vpn.conf` | L3VPN vrf-import policy — accept the per-VRF community only (1) |
| `evo/policy-options/policy-statement/ps-l3vpn-export-tag-public-routes.conf` | L3VPN export policy: tag public routes (route filter orlonger) with the CM-L3VPN-PUB and METRO_L3VPN_4075 communities (3) |
| `junos/policy-options/policy-statement/ps-l3vpn-export-tag-public-routes.conf` | L3VPN export policy: tag public routes (route filter orlonger) with the CM-L3VPN-PUB and METRO_L3VPN_4075 communities (1) |
| `evo/protocols/l2circuit-lsw.conf` | L2Circuit local-switching (port-to-port cross-connect on a single PE; MEF E-Access hand-off pattern) (EVO) (1) |
| `evo/routing-instances/evpn-elan/ri-evpn-elan-irb.conf` | EVPN-ELAN with mac-vrf and IRB integration (3) |
| `evo/routing-instances/evpn-elan/ri-evpn-port-based.conf` | Port-based EVPN E-LAN — whole-UNI attachment circuit (mac-vrf + service-type vlan-bundle, EVO ACX) (2) |
| `evo/routing-instances/evpn-elan/ri-mac-vrf-vlan-bundle-no-control-word.conf` | EVPN MAC-VRF instance, VLAN-bundle service type, no control word, one VLAN with one interface (port-based EP-LAN) (1) |
| `junos/routing-instances/evpn-elan/ri-virtual-switch-bridge-domain-irb-default-gateway-do-not-advertise.conf` | EVPN virtual switch with one bridge domain and its IRB routing interface; default gateway not advertised, extended VLAN list, no control word (1) |
| `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf` | VLAN-aware EVPN-VPWS instance cross-connecting two attachment circuits, with vrf-export (4) |
| `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-unaware-2-interfaces.conf` | EVPN-VPWS flexible cross-connect, VLAN-unaware, one group with two interfaces and local/remote service IDs (1) |
| `junos/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-unaware-2-interfaces.conf` | EVPN-VPWS flexible cross-connect, VLAN-unaware, one group with two interfaces and local/remote service IDs (1) |
| `evo/routing-instances/evpn-vpws/ri-evpn-vpws-2-uni-control-word.conf` | EVPN-VPWS instance cross-connecting two attachment circuits with a control word (1) |
| `evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy-rt.conf` | L3VPN VRF with EVPN Type-5, policy-controlled RT plus a direct vrf-target (2) |
| `evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy.conf` | L3VPN VRF with EVPN Type-5 (IP-prefix routes), policy-controlled RT (1) |
| `junos/routing-instances/l3vpn/ri-vrf-evpn-ip-prefix-routes-irb.conf` | VRF with an IRB interface advertising EVPN Type-5 IP prefix routes (direct next hop, MPLS), auto-export, VRF table label, import and export policies (1) |
| `evo/services/bgp-vpls-p2p.conf` | BGP-VPLS virtual-switch instance with a single-VLAN bridge (1) |
| `junos/services/bgp-vpls-p2p.conf` | BGP-VPLS virtual-switch instance with a normalized bridge domain (1) |
| `evo/services/bgp-vpls.conf` | BGP-VPLS (RFC 4761 Kompella-signaled VPLS) on EVO ACX (3) |
| `junos/services/evpn-elan-port-based.conf` | EVPN instance (instance-type evpn), MPLS encapsulation, no control word, one interface (port-based EP-LAN) (1) |
| `junos/services/evpn-elan-vlan-based-floating-pw.conf` | EVPN instance binding an attachment circuit and a floating pseudowire interface (2) |
| `evo/services/evpn-elan-vlan-based.conf` | EVPN MAC-VRF instance, VLAN-based service type, MPLS, no control word, one VLAN (vlan-id none) with one interface (5) |
| `junos/services/evpn-elan-vlan-based.conf` | VLAN-based EVPN E-LAN — plain / base form (instance-type evpn, Junos MX) (2) |
| `evo/services/evpn-elan-vlan-bundle.conf` | VLAN-bundle EVPN E-LAN — selected customer VLANs share one MAC-VRF (3) |
| `junos/services/evpn-etree-vlan-based.conf` | EVPN E-Tree (root/leaf) E-LAN service (4) |
| `evo/services/evpn-vpws-port-based.conf` | EVPN-VPWS routing-instance (MEF E-Line) (6) |
| `junos/services/evpn-vpws-port-based.conf` | EVPN-VPWS routing-instance (MEF E-Line) (3) |
| `evo/services/evpn-vpws-vlan-based.conf` | EVPN-VPWS routing-instance with a per-instance vrf-export policy (3) |
| `evo/services/l2circuit-floating-pw.conf` | Static-label Ethernet VLAN pseudowire (1) |
| `junos/services/l2circuit-floating-pw.conf` | Static-label Ethernet VLAN pseudowire (2) |
| `evo/services/l2circuit-hsb-hub.conf` | L2 circuit to a primary neighbor with a hot-standby backup neighbor: control word, flow label, Ethernet VLAN encapsulation, MTU mismatch ignored, pseudowire status TLV (1) |
| `evo/services/l2circuit-hsb-pe.conf` | L2circuit hot-standby PE signalling hot-standby-vc-on (MEF E-Line / EVPL) (2) |
| `evo/services/l2vpn-kompella-port-based.conf` | BGP L2VPN (Kompella) instance, Ethernet encapsulation, one site with one interface, no control word, flow label transmit and receive (1) |
| `junos/services/l2vpn-kompella-port-based.conf` | BGP L2VPN (Kompella) instance, Ethernet encapsulation, one site with one interface, no control word, flow label transmit and receive (1) |
| `evo/services/l2vpn-kompella-vlan-based.conf` | BGP L2VPN instance with VLAN-preserving encapsulation (1) |
| `junos/services/l2vpn-kompella-vlan-based.conf` | BGP L2VPN instance with VLAN-preserving encapsulation (1) |
| `junos/system/packet-forwarding-options-firewall-profile-mef.conf` | MEF firewall profile (packet-forwarding-options firewall-profile mef-profile) (2) |
| `evo/system/packet-forwarding-options-mef-forwarding-profile.conf` | MEF forwarding profile (packet-forwarding-options) (39) |

## Service Generator (portal)

The portal Service Generator renders the snippet bodies that were validated before this library was rebuilt. The 82
bodies it uses are kept unchanged in `portal/src/data/generator/metro_as_a_service.templates.json`, keyed by their
earlier snippet id; the file header records where they come from (repository, commit, and the sha256 of each source
snippet file). The generator catalog (`portal/src/data/generator/metro_as_a_service.json`) and the generator code
reference them as `template:<id>`, for example `template:evo/services/evpn-vpws-vlan-based`, so every service, OS and
color renders exactly as it did before the rebuild.

How a reference resolves:

- `template:<id>` resolves only from the templates file. If the id is not there, the generator stops with an error and
  renders nothing; it never falls back to the library.
- An id without the prefix resolves only from this library (the portal's `snips.json`).

Paths move from `template:` ids to library ids one at a time, as each is proven rebuildable from this library. Each move
is a one-line catalog change.
