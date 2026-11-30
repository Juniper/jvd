# Configuration Snippets (snips)

This `snips/` directory contains **focused, templated configuration excerpts**
extracted from the validated device configurations in [`../conf/`](../conf/).
Each file isolates one construct — a configuration group, the SRv6 locators and
blocks of a router, an IS-IS or BGP stanza, an L3VPN or EVPN-VPWS service
instance, a routing policy, an interface or unit, or a system statement — so it can
be read, compared and adapted on its own. Every body is measured against the source:
the `Count:` header is the number of exact source instances the template
reproduces on each device.

## Topology

![SRv6 core and edge topology](../../images/srv6-topology.png)

A service-provider core and edge that carries L3 and L2 business services over an
SRv6 µSID (NEXT-CSID) data plane with IS-IS Flexible Algorithm transport: FA-0
(IGP metric), FA-128 (delay) and FA-129 (TE). Two autonomous systems each run IS-IS
level 2: AS 65001 with the border routers (`br1`, a PTX10002-36QDD running Junos OS
Evolved, and `br2`, an MX304), the core routers (`cr1`, `cr2`) and the edge
routers (`edge1`–`edge3`, MX480), and AS 65000 with the multi-service edge routers
(`mse1`, `mse2`). They join through inter-AS BGP Option C between the border
routers and the MSE routers; the border routers summarize the SRv6 locators at the
domain boundary, and the core routers are the BGP route reflectors. The L3VPN
services (µDT46 SID, per Flex-Algo, static or dynamic) run on the edge, border and
MSE routers, the EVPN Type 5 VRFs on the edge routers and the EVPN-VPWS services
(µDX2 SID, single-active or all-active) on the edge and MSE routers; the MSE routers
resolve SIDs through SRv6 dynamic tunnels. The CPE routers (`cpe1`–`cpe4`,
MX240) attach to the edge through virtual routers and bridge domains. Device tokens in snippet headers are the file names in `../conf/`.

## Layout

```
snips/
  junos/        ← Junos OS forms (MX480, MX304, MX10004, MX2010, MX240)
  evo/          ← Junos OS Evolved forms (br1, PTX10002-36QDD)
```

284 snippet files: 198 Junos and 86 Junos OS Evolved. A construct
found on both operating systems is written once per OS tree (66 pairs); each copy
lists only the devices of its OS.

| Sub-folder | What's in it |
|---|---|
| `bridge-domains/` | Bridge domains with their attachment units and IRB routed interfaces. |
| `chassis/` | FPC/PIC port settings and breakouts, PIC mode, tunnel services, aggregated-device count, enhanced IP, maximum ECMP and other chassis statements. |
| `firewall/` | The IPv6 filter `IPV6` that counts traffic to one SRv6 SID (br1). |
| `groups/` | The configuration groups, each one whole group as configured (`GR-BGP`, `GR-CORE-INTF-IPV6`, `GR-ISIS-IPV6`, `GR-L3VPN`, `GR-SRV6` and the router-specific `global`, `re0` and `re1` groups), and the `apply-groups` lists. |
| `interfaces/` | Physical interfaces and their settings (breakout, speed, LACP aggregated Ethernet and its members, flexible Ethernet services), core and attachment units (VLAN, CCC with Ethernet segment, IRB), the loopback and management units. |
| `policy-options/` | The routing policies (SRv6 locator export and summarization, IS-IS import and export, BGP import, export and next-hop, load balancing) and the communities. |
| `protocols/` | IS-IS (the SRv6 locator list of each router, Flex-Algo, TI-LFA, the core and loopback interfaces; micro-loop avoidance on edge2, where it is active), the BGP groups (route reflectors and their clients, the ASBR group, inter-AS Option C, the MSE groups) and the global BGP settings, and LLDP. |
| `routing-instances/` | The services: L3VPN VRFs (`l3vpn/`: per Flex-Algo FA-0, FA-128, FA-129, static or dynamic µDT46 SID, with eBGP to the CE on a direct or IRB attachment, and the EVPN Type 5 VRFs), EVPN-VPWS instances (`evpn-vpws/`: per Flex-Algo, static or dynamic µDX2 SID) and the CPE virtual routers (`virtual-router/`). |
| `routing-options/` | The SRv6 stanza of each router (`source-packet-routing srv6`: the locator blocks and the per-Flex-Algo locators, literal per router), the Flex-Algo definitions, Transport Classes, the SRv6 dynamic tunnels, AS, router ID and IPv6 router ID, route-distinguisher ID, the inet6.0 aggregates of the locators and loopbacks, rib groups, protect core and forwarding-table settings. |
| `security/` | The authentication key chains KC-BGP, KC-EBGP and KC-ISIS; the secrets are placeholders. |
| `services/` | The TWAMP-Light servers (RPM and inline-timestamp monitoring). |
| `system/` | Commit synchronization, console log-out, the SSH session limit, the gRPC extension service and syslog settings outside the configuration groups. |
| `vlans/` | A VLAN with a member interface and an IRB Layer 3 interface (br1). |

## Snippet headers

Every snippet starts with a C-style header whose fields follow the repository
snippet contract:

- **`Seen on:`** — every validated device whose configuration reproduces this
  exact template. Shared applicability is not a peer relationship.
- **`Count:`** — distinct source instances of the template per device and in
  total, generated from [`_bindings.json`](_bindings.json); never hand-edited.
- **`Pair with:`** — directed, required same-device dependencies measured from
  the source: named objects a snippet references by a fixed name (configuration
  groups, routing policies, communities, key chains, routing instances and
  interface units). Dependencies that go through a template value are listed as
  Needs in the BYOAI bundle.
- **`Peers with:`** — `n/a` for local constructs. Constructs whose peer
  cannot be verified from the configurations carry no claim: see Scope.

## Templated values — `$VAR` placeholders

Deployment-specific values (addresses and prefixes, interfaces, unit and VLAN
numbers, AS numbers, route distinguishers and targets, service SIDs, service
identifiers, Ethernet segment identifiers, router IDs) and every credential
(passwords, key-chain secrets, the SNMP community; the header example is a
placeholder) appear as `$VAR` placeholders. The names the design fixes and other
configuration references by name — configuration groups, routing policies,
communities, key chains, the SRv6 locator and block names and their prefixes, and
the routing-instance names where they are the same on every router — are left
literal. The SRv6 stanza of each router is therefore its own snippet. Each header
lists the placeholders it uses with example values from a validated device; the
full glossary is [`_variables.md`](_variables.md).

## Source examples

[`_bindings.md`](_bindings.md) summarises, and [`_bindings.json`](_bindings.json)
records in full, the exact source instances and variable bindings each template
reproduces. Example values in headers are illustrative; the bindings are the
evidence.

## Scope

Snippets reproduce the active configuration of the 13 device configurations.
Excluded ([`_source-exclusions.json`](_source-exclusions.json)): the diagnostic
`traceoptions` (13 blocks on 8 routers), deactivated (`inactive:`)
configuration (12,394 statements and blocks on 11 routers, among them 3,000
deactivated L3VPN instances on br1 and br2, 6,000 deactivated E-LAN units and
3,000 deactivated EVPN Type 5 export statements on edge1–edge3, and 300
deactivated bridge domains on cpe3) and the software version stamp of each
configuration.

### Design features deactivated in the validated configurations

The design guide describes these features as deployed, but the validated
configurations deactivate them on the routers listed. They are excluded with the
rest of the deactivated configuration, so no snippet shows them on those routers:

| Feature | Deactivated on |
|---|---|
| IS-IS hello authentication (`hello-authentication-key-chain KC-ISIS` in `GR-ISIS-IPV6`) | br1, br2, cr1, cr2, edge1, edge2, edge3, mse1, mse2 |
| IS-IS LSP authentication (`level 2 authentication-key-chain KC-ISIS`) | br1, br2, cr1, cr2, edge1, edge2, edge3, mse1, mse2 |
| IS-IS micro-loop avoidance and the SPF timers (`spf-options`) | br1, br2, cr1, cr2, edge1, edge3, mse1, mse2 (active on edge2) |
| IS-IS overload with a timeout | br2 |
| IS-IS `level 2 prefix-export-limit 3000` | br2, cr1, cr2, mse2 |
| IS-IS `dynamic-overload no-overload-on-prefix-export-limit` | br2, cr1, cr2, mse2 |
| IS-IS `lsp-lifetime 65535` | edge1, edge2 |
| IS-IS `no-ipv4-routing` | edge1, edge2, edge3 |
| IS-IS `max-hello-size 9106` | br1, br2, edge3 |
| SRv6 dynamic tunnels (`routing-options dynamic-tunnels`) | br1 (active on br2, mse1, mse2) |
| IS-IS BFD (`bfd-liveness-detection` in `GR-ISIS-IPV6`) | br2 |
| Core MTU 9106 for `family iso` and `family inet6` in `GR-CORE-INTF-IPV6` | br1, mse1 |
| BGP `defaults ebgp no-policy` (receive and advertise reject-always) | br1, br2, mse1, mse2 (the whole `ebgp` block); edge1 (`no-policy`) |
| BGP `family inet6-vpn unicast` SRv6 service advertise and accept in the BGP groups `GR-IBGP-SRV6` and `GR-EBGP-AS65001-SRV6` | mse2 (active on mse1) |

### Known limitations of the published configurations

- **Undefined references.** On edge2_mx480, 3,974 references in 8 snippets
  name units of the ports `et-5/0/0`, `et-5/0/7` and `et-0/0/6`, which the
  published configuration does not configure. The snippets reproduce the references
  as configured; the BYOAI bundle lists them as not included.
- **An option deactivated in line.** On br1, the active statement
  `chained-composite-next-hop ingress l3vpn` carries its option deactivated in line
  (`l3vpn inactive: extended-space;`); the snippet reproduces it as configured.
- **Credentials.** The published configurations carry the placeholder
  `"<REMOVED>"` for every encrypted password and key-chain secret; every snippet
  replaces them with a placeholder variable.
- **Peers.** 100 constructs carry no peer claim: constructs without a peer rule
  and sessions whose peer the configurations do not verify.
- **Building blocks.** Snippets are building blocks, not complete device
  configurations. The device configurations under [`../conf/`](../conf/) are the
  as-captured reference.

## Topic index

Totals are source instances across all devices.

### Junos OS

| Topic | What it shows |
|---|---|
| `junos/bridge-domains/bd-vlan-3-interfaces.conf` | Bridge domain with a VLAN ID and three attachment units (2,000) |
| `junos/bridge-domains/bridge-domain-irb.conf` | Bridge domain with one VLAN, one attachment circuit and an IRB routed interface (36) |
| `junos/bridge-domains/bridge-domain-vlan-2-interfaces.conf` | VLAN bridge domain with two units (6,000) |
| `junos/chassis/aggregated-devices-ethernet.conf` | Aggregated Ethernet device-count for the chassis (10) |
| `junos/chassis/dump-on-panic.conf` | Core dump on kernel panic (4) |
| `junos/chassis/fpc-breakout-4x10g-br2-cr1-edge3.conf` | FPC PIC port configuration: ports broken out to 4x10GE (br2, cr1, edge3 variant) (3) |
| `junos/chassis/fpc-breakout-4x10g-cpe2-cr2.conf` | FPC PIC port configuration: ports broken out to 4x10GE (cpe2, cr2 variant) (2) |
| `junos/chassis/fpc-breakout-4x10g-cpe3-2.conf` | FPC PIC port configuration: ports broken out to 4x10GE (cpe3 variant) (1) |
| `junos/chassis/fpc-breakout-4x10g-cpe3.conf` | FPC PIC port configuration: ports broken out to 4x10GE (cpe3 variant) (1) |
| `junos/chassis/fpc-breakout-4x10g-mse2.conf` | FPC PIC port configuration: ports broken out to 4x10GE (mse2 variant) (1) |
| `junos/chassis/fpc-pic-mode-100g.conf` | FPC PIC port configuration: PIC mode 100G (1) |
| `junos/chassis/fpc-tunnel-services-10g.conf` | 10G tunnel services on a PIC (3) |
| `junos/chassis/fpc-tunnel-services-port-speeds-cpe1.conf` | FPC PIC port configuration: tunnel services (10G), per-port 100GE and 40GE speeds (cpe1 variant) (1) |
| `junos/chassis/fpc-tunnel-services-port-speeds-edge1.conf` | FPC PIC port configuration: tunnel services (10G), per-port 100GE and 40GE speeds (edge1 variant) (1) |
| `junos/chassis/ignore-fru-deprecation-checks.conf` | FRU deprecation checks ignored (2) |
| `junos/chassis/maximum-ecmp.conf` | Chassis maximum ECMP paths (1) |
| `junos/chassis/network-services-enhanced-ip.conf` | Enhanced IP chassis network-services mode (8) |
| `junos/groups/apply-global-three.conf` | Ordered global three-group application (7) |
| `junos/groups/apply-global-two.conf` | Ordered global two-group application (5) |
| `junos/groups/global-br-cpe-cr-edge-mse.conf` | Configuration group global: root authentication, management services, syslog, processes and NTP, plus the loopback addresses (lo0.0) and router ID (br2, cpe1, cpe3, cr1, cr2, edge2, edge3, mse2 variant) (8) |
| `junos/groups/global-cpe2.conf` | Configuration group global: root authentication, management services, syslog, processes and NTP, plus the loopback addresses (lo0.0) and router ID (cpe2 variant) (1) |
| `junos/groups/global-cpe4-mse1.conf` | Configuration group global: root authentication, management services, syslog, processes and NTP, plus the loopback addresses (lo0.0) and router ID (cpe4, mse1 variant) (2) |
| `junos/groups/global-edge1.conf` | Configuration group global: root authentication, management services, syslog, processes and NTP, plus the loopback addresses (lo0.0) and router ID (edge1 variant) (1) |
| `junos/groups/gr-bgp-br-mse.conf` | Configuration group GR-BGP: iBGP group defaults (TCP-AO with key chain KC-BGP, multipath, TCP MSS) (br1, br2, mse1, mse2 variant) (3) |
| `junos/groups/gr-bgp-cr-edge.conf` | Configuration group GR-BGP: iBGP group defaults (TCP-AO with key chain KC-BGP, multipath, TCP MSS) (cr1, cr2, edge1, edge2, edge3 variant) (5) |
| `junos/groups/gr-core-intf-ipv6-br-cr-edge-mse.conf` | Configuration group GR-CORE-INTF-IPV6: core interface defaults (MTU, hold-time, family iso and inet6 MTU, LAG micro-BFD and LACP, optics alarms) (br2, cr1, cr2, edge1, edge2, edge3, mse2 variant) (7) |
| `junos/groups/gr-core-intf-ipv6-br1-mse1.conf` | Configuration group GR-CORE-INTF-IPV6: core interface defaults (MTU, hold-time, family iso and inet6 MTU, LAG micro-BFD and LACP, optics alarms) (br1, mse1 variant) (1) |
| `junos/groups/gr-isis-ipv6-br-cr-edge-mse.conf` | Configuration group GR-ISIS-IPV6: IS-IS core interface defaults (level 2 only, SRv6 adjacency SIDs, TI-LFA post-convergence node protection, delay measurement, point-to-point) (br1, cr1, cr2, edge1, edge2, edge3, mse1, mse2 variant) (7) |
| `junos/groups/gr-isis-ipv6-br2.conf` | Configuration group GR-ISIS-IPV6: IS-IS core interface defaults (level 2 only, SRv6 adjacency SIDs, TI-LFA post-convergence node protection, delay measurement, point-to-point) (br2 variant) (1) |
| `junos/groups/gr-l3vpn-br-edge.conf` | Configuration group GR-L3VPN: VRF defaults (instance-type vrf, VPN unequal-cost multipath, vrf-table-label) (br1, br2, edge1, edge2, edge3 variant) (4) |
| `junos/groups/gr-l3vpn-mse1-mse2.conf` | Configuration group GR-L3VPN: VRF defaults (instance-type vrf, VPN unequal-cost multipath, vrf-table-label) (mse1, mse2 variant) (2) |
| `junos/groups/gr-srv6.conf` | Configuration group GR-SRV6: SRv6 locator defaults (micro-SID flavors for every locator) (8) |
| `junos/groups/re0.conf` | Configuration group re0: host name, backup router and management interface address of Routing Engine 0 (12) |
| `junos/groups/re1.conf` | Configuration group re1: host name, backup router and management interface address of Routing Engine 1 (7) |
| `junos/interfaces/ifd-ae-core-micro-bfd.conf` | Core aggregated Ethernet interface with group GR-CORE-INTF-IPV6, description and micro-BFD to the neighbor loopback (optimized aggregate FRR) (2) |
| `junos/interfaces/ifd-ae-description-flexible-lacp-fast-system-id.conf` | Aggregated Ethernet with flexible services, fast LACP and system ID (5) |
| `junos/interfaces/ifd-ae-flexible-lacp-fast.conf` | Flexible-services aggregated Ethernet bundle with active fast LACP (2) |
| `junos/interfaces/ifd-core-gr-core-intf-ipv6-description-enable.conf` | Core interface with group GR-CORE-INTF-IPV6 and a description, explicitly enabled (1) |
| `junos/interfaces/ifd-core-gr-core-intf-ipv6-description.conf` | Core interface with group GR-CORE-INTF-IPV6 and a description (20) |
| `junos/interfaces/ifd-core-gr-core-intf-ipv6.conf` | Core interface with group GR-CORE-INTF-IPV6 (3) |
| `junos/interfaces/ifd-description.conf` | Interface device description (1) |
| `junos/interfaces/ifd-flexible-ethernet-services-description-speed-10g.conf` | Described 10G port with flexible VLAN tagging and flexible Ethernet services (1) |
| `junos/interfaces/ifd-flexible-ethernet-services-description.conf` | Described port with flexible VLAN tagging and flexible Ethernet services (4) |
| `junos/interfaces/ifd-flexible-ethernet-services-speed-10g.conf` | 10G port with flexible VLAN tagging and flexible Ethernet services (2) |
| `junos/interfaces/ifd-flexible-ethernet-services.conf` | Port with flexible VLAN tagging and flexible Ethernet services (10) |
| `junos/interfaces/ifd-flexible-vlan-tagging.conf` | Interface with flexible VLAN tagging (1) |
| `junos/interfaces/ifd-lag-member-gigether.conf` | Aggregated Ethernet member link through gigether-options (14) |
| `junos/interfaces/ifd-vlan-tagging-flexible-ethernet-services.conf` | Physical interface with VLAN tagging and flexible Ethernet services encapsulation (1) |
| `junos/interfaces/ifd-vlan-tagging.conf` | Port with VLAN tagging (1) |
| `junos/interfaces/ifl-core-vlan-iso-inet6.conf` | Core link unit on a VLAN with family iso and an IPv6 address (IS-IS) (3) |
| `junos/interfaces/ifl-irb-inet.conf` | IRB unit carrying a single IPv4 address (36) |
| `junos/interfaces/ifl-lo0-unit-0-inet6-iso.conf` | Loopback unit 0 with the IPv6 (SRv6) loopback address and family iso (1) |
| `junos/interfaces/ifl-lo0-unit-0-inet6.conf` | Loopback unit 0 with the IPv6 (SRv6) loopback address (10) |
| `junos/interfaces/ifl-loopback-inet-two-addresses.conf` | Loopback unit with two IPv4 addresses (975) |
| `junos/interfaces/ifl-loopback-inet.conf` | Loopback unit with one IPv4 address (2,097) |
| `junos/interfaces/ifl-vlan-bridge.conf` | Bridged logical interface with a VLAN identifier (18,036) |
| `junos/interfaces/ifl-vlan-ccc-esi-all-active.conf` | VLAN unit with vlan-ccc encapsulation and an all-active ESI (10,000) |
| `junos/interfaces/ifl-vlan-ccc-esi-single-active.conf` | EVPN-VPWS attachment unit: VLAN CCC encapsulation with a description and a single-active Ethernet segment (9,300) |
| `junos/interfaces/ifl-vlan-inet-description.conf` | VLAN-tagged unit with a description and an IPv4 address (3,974) |
| `junos/interfaces/ifl-vlan-inet-two-addresses.conf` | Unit on a VLAN with two IPv4 addresses (2) |
| `junos/interfaces/ifl-vlan-inet.conf` | Single-tagged routed logical interface carrying an IPv4 customer address (3,604) |
| `junos/interfaces/ifl-vlan.conf` | Unit on a VLAN with no family (2) |
| `junos/policy-options/community/cm-loopback-65000.conf` | Community CM-LOOPBACK-65000 (members 65000:10000) (3) |
| `junos/policy-options/community/cm-loopback-65001.conf` | Community CM-LOOPBACK-65001 (members 65001:10000) (4) |
| `junos/policy-options/community/cm-no-advertise.conf` | BGP community CM-NO-ADVERTISE (4) |
| `junos/policy-options/community/cm-test1-br1-br2.conf` | Community CM-TEST1 (members 65001:1111) (br1, br2 variant) (1) |
| `junos/policy-options/community/cm-test1-mse1-mse2.conf` | Community CM-TEST1 (members 65000:1111) (mse1, mse2 variant) (2) |
| `junos/policy-options/community/cm-test2-br1-br2.conf` | Community CM-TEST2 (members 65001:2222) (br1, br2 variant) (1) |
| `junos/policy-options/community/cm-test2-mse1-mse2.conf` | Community CM-TEST2 (members 65000:2222) (mse1, mse2 variant) (2) |
| `junos/policy-options/community/rt-srv6-jvd-evpn-t5.conf` | Community RT-SRV6-JVD-EVPN-T5 (members target:65001:9700) (2) |
| `junos/policy-options/community/rt-srv6.conf` | Community RT-SRV6 (members target:65001:*) (5) |
| `junos/policy-options/policy-statement/export-to-ebgp-t5.conf` | Policy-statement EXPORT-TO-EBGP-T5 (1) |
| `junos/policy-options/policy-statement/export-to-ebgp.conf` | Policy-statement EXPORT-TO-EBGP (2) |
| `junos/policy-options/policy-statement/per-packet-load-balance-no-term.conf` | Per-packet load-balancing policy without terms (8) |
| `junos/policy-options/policy-statement/ps-ebgp-imp-br1-br2.conf` | Policy-statement PS-EBGP-IMP (br1, br2 variant) (1) |
| `junos/policy-options/policy-statement/ps-ebgp-imp-mse1-mse2.conf` | Policy-statement PS-EBGP-IMP (mse1, mse2 variant) (2) |
| `junos/policy-options/policy-statement/ps-ebgp-nhs.conf` | Policy-statement PS-EBGP-NHS (3) |
| `junos/policy-options/policy-statement/ps-ebgp-srv6-exp-br1-br2.conf` | Policy-statement PS-EBGP-SRV6-EXP (br1, br2 variant) (1) |
| `junos/policy-options/policy-statement/ps-ebgp-srv6-exp-mse1-mse2.conf` | Policy-statement PS-EBGP-SRV6-EXP (mse1, mse2 variant) (2) |
| `junos/policy-options/policy-statement/ps-ibgp-srv6-exp.conf` | Policy-statement PS-IBGP-SRV6-EXP (2) |
| `junos/policy-options/policy-statement/ps-ibgp-srv6-imp.conf` | Policy-statement PS-IBGP-SRV6-IMP (3) |
| `junos/policy-options/policy-statement/ps-isis-export-br2.conf` | Policy-statement PS-ISIS-EXPORT (br2 variant) (1) |
| `junos/policy-options/policy-statement/ps-isis-export-cr2.conf` | Policy-statement PS-ISIS-EXPORT (cr2 variant) (1) |
| `junos/policy-options/policy-statement/ps-isis-export-mse2.conf` | Policy-statement PS-ISIS-EXPORT (mse2 variant) (1) |
| `junos/policy-options/policy-statement/ps-isis-import-br2.conf` | Policy-statement PS-ISIS-IMPORT (br2 variant) (1) |
| `junos/policy-options/policy-statement/ps-isis-import-cr2-mse2.conf` | Policy-statement PS-ISIS-IMPORT (cr2, mse2 variant) (2) |
| `junos/policy-options/policy-statement/ps-local-loopback.conf` | Policy-statement PS-LOCAL-LOOPBACK (1) |
| `junos/policy-options/policy-statement/ps-nhs-edge1.conf` | Policy-statement PS-NHS (edge1 variant) (1) |
| `junos/policy-options/policy-statement/ps-nhs-edge3.conf` | Policy-statement PS-NHS (edge3 variant) (1) |
| `junos/policy-options/policy-statement/ps-region-0-locators-br2.conf` | Policy-statement PS-REGION-0-LOCATORS (br2 variant) (1) |
| `junos/policy-options/policy-statement/ps-region-1-locators.conf` | Policy-statement PS-REGION-1-LOCATORS (2) |
| `junos/policy-options/policy-statement/ps-remote-loopbacks.conf` | Policy-statement PS-REMOTE-LOOPBACKS (1) |
| `junos/policy-options/policy-statement/ps-vpn-srv6-br1-cr1-cr2.conf` | Policy-statement PS-VPN-SRV6 (br1, cr1, cr2 variant) (2) |
| `junos/policy-options/policy-statement/ps-vpn-srv6-br2.conf` | Policy-statement PS-VPN-SRV6 (br2 variant) (1) |
| `junos/policy-options/policy-statement/test.conf` | Policy-statement TEST (1) |
| `junos/protocols/bgp-global-srv6-br1-br2.conf` | BGP global settings: group GR-BGP, external router ID path selection, VPN export from the main tables, SRv6 locator SL-FA-000 for the global uDT46 SID, error tolerance, multipath and RFC 8950 next hops (br1, br2 variant) (1) |
| `junos/protocols/bgp-global-srv6-cr1-cr2.conf` | BGP global settings: group GR-BGP, external router ID path selection, VPN export from the main tables, error tolerance, multipath and RFC 8950 next hops (cr1, cr2 variant) (2) |
| `junos/protocols/bgp-global-srv6-edge1.conf` | BGP global settings: group GR-BGP, external router ID path selection, VPN export from the main tables, SRv6 locator SL-FA-000 for the global uDT46 SID, error tolerance, multipath and RFC 8950 next hops (edge1 variant) (1) |
| `junos/protocols/bgp-global-srv6-edge2-edge3.conf` | BGP global settings: group GR-BGP, external router ID path selection, VPN export from the main tables, SRv6 locator SL-FA-000 for the global uDT46 SID, error tolerance, multipath and RFC 8950 next hops (edge2, edge3 variant) (2) |
| `junos/protocols/bgp-global-srv6-mse1-mse2.conf` | BGP global settings: group GR-BGP, external router ID path selection, VPN export from the main tables, error tolerance, multipath and RFC 8950 next hops (mse1, mse2 variant) (2) |
| `junos/protocols/bgp-group-gr-ebgp-as65000-srv6.conf` | BGP group GR-EBGP-AS65000-SRV6 (1) |
| `junos/protocols/bgp-group-gr-ebgp-as65001-srv6-mse1.conf` | BGP group GR-EBGP-AS65001-SRV6 (mse1 variant) (1) |
| `junos/protocols/bgp-group-gr-ebgp-as65001-srv6-mse2.conf` | BGP group GR-EBGP-AS65001-SRV6 (mse2 variant) (1) |
| `junos/protocols/bgp-group-gr-ibgp-asbr-srv6.conf` | BGP group GR-IBGP-ASBR-SRV6 (2) |
| `junos/protocols/bgp-group-gr-ibgp-rr-clients-srv6.conf` | BGP group GR-IBGP-RR-CLIENTS-SRV6 (2) |
| `junos/protocols/bgp-group-gr-ibgp-rrs-srv6-cr1.conf` | BGP group GR-IBGP-RRS-SRV6 (cr1 variant) (1) |
| `junos/protocols/bgp-group-gr-ibgp-rrs-srv6-cr2.conf` | BGP group GR-IBGP-RRS-SRV6 (cr2 variant) (1) |
| `junos/protocols/bgp-group-gr-ibgp-srv6-mse1.conf` | BGP group GR-IBGP-SRV6 (mse1 variant) (1) |
| `junos/protocols/bgp-group-gr-ibgp-srv6-mse2.conf` | BGP group GR-IBGP-SRV6 (mse2 variant) (1) |
| `junos/protocols/bgp-group-gr-ibgp-to-rr-srv6-br1-br2.conf` | BGP group GR-IBGP-TO-RR-SRV6 (br1, br2 variant) (1) |
| `junos/protocols/bgp-group-gr-ibgp-to-rr-srv6-edge1-edge2-edge3.conf` | BGP group GR-IBGP-TO-RR-SRV6 (edge1, edge2, edge3 variant) (3) |
| `junos/protocols/isis-interface-point-to-point.conf` | IS-IS core interface, point-to-point (2) |
| `junos/protocols/isis-interface.conf` | IS-IS core interface (24) |
| `junos/protocols/isis-level-2-ti-lfa-srv6-br2.conf` | IS-IS: group GR-ISIS-IPV6, level 2 only, TI-LFA with SRv6 backup paths, traffic engineering and export policy (br2 variant) (1) |
| `junos/protocols/isis-level-2-ti-lfa-srv6-cr1-cr2.conf` | IS-IS: group GR-ISIS-IPV6, level 2 only, TI-LFA with SRv6 backup paths, traffic engineering and export policy (cr1, cr2 variant) (2) |
| `junos/protocols/isis-level-2-ti-lfa-srv6-edge1.conf` | IS-IS: group GR-ISIS-IPV6, level 2 only, TI-LFA with SRv6 backup paths, traffic engineering and export policy (edge1 variant) (1) |
| `junos/protocols/isis-level-2-ti-lfa-srv6-edge2.conf` | IS-IS: group GR-ISIS-IPV6, level 2 only, TI-LFA with SRv6 backup paths, traffic engineering and export policy (edge2 variant) (1) |
| `junos/protocols/isis-level-2-ti-lfa-srv6-edge3.conf` | IS-IS: group GR-ISIS-IPV6, level 2 only, TI-LFA with SRv6 backup paths, traffic engineering and export policy (edge3 variant) (1) |
| `junos/protocols/isis-level-2-ti-lfa-srv6-mse1.conf` | IS-IS: group GR-ISIS-IPV6, level 2 only, TI-LFA with SRv6 backup paths, traffic engineering and export policy (mse1 variant) (1) |
| `junos/protocols/isis-level-2-ti-lfa-srv6-mse2.conf` | IS-IS: group GR-ISIS-IPV6, level 2 only, TI-LFA with SRv6 backup paths, traffic engineering and export policy (mse2 variant) (1) |
| `junos/protocols/isis-loopback-passive.conf` | IS-IS logical interface (8) |
| `junos/protocols/isis-srv6-3-locators-2-flex-algorithms.conf` | IS-IS SRv6: 3 micro-node-SID locators advertised, flexible algorithms 128, 129 (2) |
| `junos/protocols/isis-srv6-3-locators-5-flex-algorithms.conf` | IS-IS SRv6: 3 micro-node-SID locators advertised, flexible algorithms 128, 129, 131, 132, 133 (3) |
| `junos/protocols/isis-srv6-3003-locators-2-flex-algorithms.conf` | IS-IS SRv6: 3003 micro-node-SID locators advertised, flexible algorithms 128, 129 (3) |
| `junos/protocols/lldp-interface-all.conf` | LLDP enabled on all interfaces (1) |
| `junos/protocols/lldp-interface-management-disable.conf` | LLDP disabled on the management interface (11) |
| `junos/protocols/lldp-port-id-interface-name-interface-all.conf` | LLDP on all interfaces with the interface name as port ID (11) |
| `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-dynamic-micro-dx2-sid.conf` | EVPN-VPWS instance over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDX2 service SID, one attachment unit (3,000) |
| `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-static-micro-dx2-sid.conf` | EVPN-VPWS instance over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), static uDX2 service SID, one attachment unit (3,000) |
| `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-dynamic-micro-dx2-sid.conf` | EVPN-VPWS instance over SRv6 on flexible algorithm 128 (locator SL-FA-128), dynamically allocated uDX2 service SID, one attachment unit (3,150) |
| `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-static-micro-dx2-sid.conf` | EVPN-VPWS instance over SRv6 on flexible algorithm 128 (locator SL-FA-128), static uDX2 service SID, one attachment unit (3,500) |
| `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-dynamic-micro-dx2-sid.conf` | EVPN-VPWS instance over SRv6 on flexible algorithm 129 (locator SL-FA-129), dynamically allocated uDX2 service SID, one attachment unit (3,150) |
| `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-static-micro-dx2-sid.conf` | EVPN-VPWS instance over SRv6 on flexible algorithm 129 (locator SL-FA-129), static uDX2 service SID, one attachment unit (3,500) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-br-edge-mse.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDT46 service SID, eBGP to the CE (br1, br2, edge1, mse1, mse2 variant) (4) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-edge2-edge3.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDT46 service SID, eBGP to the CE (edge2, edge3 variant) (2) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDT46 service SID, IRB attachment, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-evpn-type-5-dynamic-micro-dt46-sid-ebgp-ce-edge2.conf` | EVPN Type 5 IP VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDT46 service SID, eBGP to the CE (edge2 variant) (974) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-evpn-type-5-dynamic-micro-dt46-sid-ebgp-ce-edge3.conf` | EVPN Type 5 IP VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDT46 service SID, eBGP to the CE (edge3 variant) (1,000) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-evpn-type-5-dynamic-micro-dt46-sid.conf` | EVPN Type 5 IP VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDT46 service SID (1,026) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-br-edge-mse.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), static uDT46 service SID, eBGP to the CE (br1, br2, edge2, mse1, mse2 variant) (4) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-edge1.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), static uDT46 service SID, eBGP to the CE (edge1 variant) (1) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-edge3.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), static uDT46 service SID, eBGP to the CE (edge3 variant) (1) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), static uDT46 service SID, IRB attachment, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 128 (locator SL-FA-128), dynamically allocated uDT46 service SID, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 128 (locator SL-FA-128), dynamically allocated uDT46 service SID, IRB attachment, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 128 (locator SL-FA-128), static uDT46 service SID, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 128 (locator SL-FA-128), static uDT46 service SID, IRB attachment, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 129 (locator SL-FA-129), dynamically allocated uDT46 service SID, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 129 (locator SL-FA-129), dynamically allocated uDT46 service SID, IRB attachment, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 129 (locator SL-FA-129), static uDT46 service SID, eBGP to the CE (6) |
| `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 129 (locator SL-FA-129), static uDT46 service SID, IRB attachment, eBGP to the CE (6) |
| `junos/routing-instances/virtual-router/vr-ebgp-3-interfaces.conf` | CPE virtual router with eBGP to the PE (8) |
| `junos/routing-instances/virtual-router/vr-ebgp-evpn-t5-2-interfaces.conf` | CPE virtual router with eBGP to the PE (EVPN Type 5 service) (1,000) |
| `junos/routing-instances/virtual-router/vr-ebgp-irb-3-interfaces.conf` | CPE virtual router with eBGP to the PE over IRB (16) |
| `junos/routing-options/autonomous-system.conf` | Device autonomous-system number (8) |
| `junos/routing-options/dynamic-tunnels-srv6-br2.conf` | SRv6 dynamic tunnels to the other regions' locator blocks, from the IPv6 loopback, imported into inet6.0 (br2 variant) (1) |
| `junos/routing-options/dynamic-tunnels-srv6-mse1-mse2.conf` | SRv6 dynamic tunnels to the other regions' locator blocks, from the IPv6 loopback, imported into inet6.0 (mse1, mse2 variant) (2) |
| `junos/routing-options/flex-algorithm-128-delay-metric-spf.conf` | Flexible algorithm 128 definition (delay-metric, SPF, prefix metric) installing its routes in a transport class (inet3-install) (2) |
| `junos/routing-options/flex-algorithm-128-delay-metric.conf` | Flexible algorithm 128 definition (delay-metric) installing its routes in a transport class (inet3-install) (6) |
| `junos/routing-options/flex-algorithm-129-te-metric-spf.conf` | Flexible algorithm 129 definition (te-metric, SPF, prefix metric) installing its routes in a transport class (inet3-install) (2) |
| `junos/routing-options/flex-algorithm-129-te-metric.conf` | Flexible algorithm 129 definition (te-metric) installing its routes in a transport class (inet3-install) (6) |
| `junos/routing-options/flex-algorithm-131-igp-metric-spf.conf` | Flexible algorithm 131 definition (igp-metric, SPF, prefix metric) installing its routes in a transport class (inet3-install) (1) |
| `junos/routing-options/flex-algorithm-131.conf` | Flexible algorithm 131 installing its routes in a transport class (inet3-install) (2) |
| `junos/routing-options/flex-algorithm-132-delay-metric-spf.conf` | Flexible algorithm 132 definition (delay-metric, SPF, prefix metric) installing its routes in a transport class (inet3-install) (1) |
| `junos/routing-options/flex-algorithm-132.conf` | Flexible algorithm 132 installing its routes in a transport class (inet3-install) (2) |
| `junos/routing-options/flex-algorithm-133-te-metric-spf.conf` | Flexible algorithm 133 definition (te-metric, SPF, prefix metric) installing its routes in a transport class (inet3-install) (1) |
| `junos/routing-options/flex-algorithm-133.conf` | Flexible algorithm 133 installing its routes in a transport class (inet3-install) (2) |
| `junos/routing-options/forwarding-table-srv6-chain-merge-export-chained-composite-l3vpn-mse1.conf` | Forwarding table: SRv6 chain merge and export policy, chained composite next hops for L3VPN (mse1 variant) (1) |
| `junos/routing-options/forwarding-table-srv6-chain-merge-export.conf` | Forwarding table: SRv6 chain merge and export policy (7) |
| `junos/routing-options/ipv6-router-id.conf` | IPv6 router ID (the IPv6 loopback) (8) |
| `junos/routing-options/protect-core.conf` | protect core (8) |
| `junos/routing-options/resolution-preserve-nexthop-hierarchy.conf` | Preserve next-hop hierarchy during route resolution (8) |
| `junos/routing-options/rib-group-remote-loopbacks-mse.conf` | RIB group RG-REMOTE-LOOPBACKS for remote loopback resolution (1) |
| `junos/routing-options/rib-groups-local-remote-loopbacks-cr2.conf` | RIB groups RG-LOCAL-LOOPBACK and RG-REMOTE-LOOPBACKS (loopbacks leaked into the transport-class tables) (cr2 variant) (1) |
| `junos/routing-options/rib-inet3-protect-core.conf` | rib inet.3 (8) |
| `junos/routing-options/rib-inet6-0-aggregates-locator-blocks.conf` | IPv6 aggregate routes (discard, tagged) for the SRv6 locator blocks, per flexible algorithm (3) |
| `junos/routing-options/rib-inet6-3-protect-core.conf` | Core protection in inet6.3 (5) |
| `junos/routing-options/rib-inet6-protect-core.conf` | rib inet6.0 (2) |
| `junos/routing-options/route-distinguisher-id.conf` | Automatic Route Distinguisher seed (8) |
| `junos/routing-options/router-id.conf` | Transport router identity (8) |
| `junos/routing-options/srv6-locators-br2.conf` | SRv6 micro-SID blocks and locators of br2 (group GR-SRV6), with the locator prefixes of this router (1) |
| `junos/routing-options/srv6-locators-cr1.conf` | SRv6 micro-SID blocks and locators of cr1 (group GR-SRV6), with the locator prefixes of this router (1) |
| `junos/routing-options/srv6-locators-cr2.conf` | SRv6 micro-SID blocks and locators of cr2 (group GR-SRV6), with the locator prefixes of this router (1) |
| `junos/routing-options/srv6-locators-edge1.conf` | SRv6 micro-SID blocks and locators of edge1 (group GR-SRV6), with the locator prefixes of this router (1) |
| `junos/routing-options/srv6-locators-edge2.conf` | SRv6 micro-SID blocks and locators of edge2 (group GR-SRV6), with the locator prefixes of this router (1) |
| `junos/routing-options/srv6-locators-edge3.conf` | SRv6 micro-SID blocks and locators of edge3 (group GR-SRV6), with the locator prefixes of this router (1) |
| `junos/routing-options/srv6-locators-mse1.conf` | SRv6 micro-SID blocks and locators of mse1 (group GR-SRV6), with the locator prefixes of this router (1) |
| `junos/routing-options/srv6-locators-mse2.conf` | SRv6 micro-SID blocks and locators of mse2 (group GR-SRV6), with the locator prefixes of this router (1) |
| `junos/routing-options/transport-class-auto-create-128-129-131-132-133.conf` | Transport classes auto-created, colors 128, 129, 131, 132, 133 (3) |
| `junos/routing-options/transport-class-auto-create-128-129.conf` | Transport classes auto-created, colors 128, 129 (5) |
| `junos/security/authentication-key-chains-kc-bgp-kc-ebgp-kc-isis.conf` | Authentication key chains KC-BGP, KC-EBGP, KC-ISIS (TCP-AO for BGP, HMAC-SHA-1 for IS-IS) (3) |
| `junos/security/authentication-key-chains-kc-bgp-kc-isis.conf` | Authentication key chains KC-BGP, KC-ISIS (TCP-AO for BGP, HMAC-SHA-1 for IS-IS) (5) |
| `junos/services/rpm-twamp-server-light.conf` | TWAMP Light server (RPM, no authentication) for IS-IS delay measurement probes (8) |
| `junos/system/commit-synchronize.conf` | Commit synchronization between Routing Engines (1) |
| `junos/system/ports-console-log-out.conf` | Console log-out on disconnect (12) |
| `junos/system/services-ssh-max-sessions-64.conf` | SSH service with 64 sessions per connection (1) |
| `junos/system/syslog-default-log-messages.conf` | Syslog file default-log-messages matching commit, FRU, link, transfer and license events (1) |
| `junos/system/syslog-file-messages-pfe-any.conf` | Syslog messages file with all PFE events (3) |

### Junos OS Evolved

| Topic | What it shows |
|---|---|
| `evo/chassis/aggregated-devices-ethernet.conf` | Aggregated Ethernet device-count for the chassis (1) |
| `evo/chassis/dump-on-panic.conf` | Core dump on kernel panic (1) |
| `evo/chassis/network-services-enhanced-ip.conf` | Enhanced IP chassis network-services mode (1) |
| `evo/firewall/filter-ipv6-count-srv6-sid.conf` | IPv6 filter IPV6: count traffic to one SRv6 SID, accept all (1) |
| `evo/groups/apply-global-one.conf` | Single-group application (1) |
| `evo/groups/global-br1.conf` | Configuration group global: root authentication, management services, syslog, processes and NTP, plus the loopback addresses (lo0.0) and router ID (br1 variant) (1) |
| `evo/groups/gr-bgp-br-mse.conf` | Configuration group GR-BGP: iBGP group defaults (TCP-AO with key chain KC-BGP, multipath, TCP MSS) (br1, br2, mse1, mse2 variant) (1) |
| `evo/groups/gr-core-intf-ipv6-br1-mse1.conf` | Configuration group GR-CORE-INTF-IPV6: core interface defaults (MTU, hold-time, family iso and inet6 MTU, LAG micro-BFD and LACP, optics alarms) (br1, mse1 variant) (1) |
| `evo/groups/gr-isis-ipv6-br-cr-edge-mse.conf` | Configuration group GR-ISIS-IPV6: IS-IS core interface defaults (level 2 only, SRv6 adjacency SIDs, TI-LFA post-convergence node protection, delay measurement, point-to-point) (br1, cr1, cr2, edge1, edge2, edge3, mse1, mse2 variant) (1) |
| `evo/groups/gr-l3vpn-br-edge.conf` | Configuration group GR-L3VPN: VRF defaults (instance-type vrf, VPN unequal-cost multipath, vrf-table-label) (br1, br2, edge1, edge2, edge3 variant) (1) |
| `evo/groups/gr-srv6.conf` | Configuration group GR-SRV6: SRv6 locator defaults (micro-SID flavors for every locator) (1) |
| `evo/interfaces/ifd-breakout-4x10g.conf` | Four-subport 10G physical interface breakout (2) |
| `evo/interfaces/ifd-core-gr-core-intf-ipv6-description-unit-0.conf` | Core interface with GR-CORE-INTF-IPV6, a description and an empty unit 0 (1) |
| `evo/interfaces/ifd-core-gr-core-intf-ipv6-description.conf` | Core interface with group GR-CORE-INTF-IPV6 and a description (2) |
| `evo/interfaces/ifd-flexible-ethernet-services.conf` | Port with flexible VLAN tagging and flexible Ethernet services (1) |
| `evo/interfaces/ifd-speed-100g.conf` | Port speed 100G (4) |
| `evo/interfaces/ifl-core-unit-0-gr-core-intf-ipv6-inet6.conf` | Core link unit 0 with group GR-CORE-INTF-IPV6, a description and an IPv6 address (1) |
| `evo/interfaces/ifl-core-vlan-iso-inet6.conf` | Core link unit on a VLAN with family iso and an IPv6 address (IS-IS) (1) |
| `evo/interfaces/ifl-irb-inet.conf` | IRB unit carrying a single IPv4 address (6) |
| `evo/interfaces/ifl-lo0-unit-0-inet6.conf` | Loopback unit 0 with the IPv6 (SRv6) loopback address (1) |
| `evo/interfaces/ifl-loopback-inet.conf` | Loopback unit with one IPv4 address (12) |
| `evo/interfaces/ifl-unit-0-inet-inet6-filter-input.conf` | Unit 0 with an IPv4 address and IPv6 input filter IPV6 (1) |
| `evo/interfaces/ifl-vlan-bridge.conf` | Bridged logical interface with a VLAN identifier (6) |
| `evo/interfaces/ifl-vlan-inet.conf` | Single-tagged routed logical interface carrying an IPv4 customer address (1,506) |
| `evo/policy-options/community/cm-loopback-65000.conf` | Community CM-LOOPBACK-65000 (members 65000:10000) (1) |
| `evo/policy-options/community/cm-loopback-65001.conf` | Community CM-LOOPBACK-65001 (members 65001:10000) (1) |
| `evo/policy-options/community/cm-no-advertise.conf` | BGP community CM-NO-ADVERTISE (1) |
| `evo/policy-options/community/cm-test1-br1-br2.conf` | Community CM-TEST1 (members 65001:1111) (br1, br2 variant) (1) |
| `evo/policy-options/community/cm-test2-br1-br2.conf` | Community CM-TEST2 (members 65001:2222) (br1, br2 variant) (1) |
| `evo/policy-options/community/rt-srv6.conf` | Community RT-SRV6 (members target:65001:*) (1) |
| `evo/policy-options/policy-statement/per-packet-load-balance-no-term.conf` | Per-packet load-balancing policy without terms (1) |
| `evo/policy-options/policy-statement/ps-ebgp-imp-br1-br2.conf` | Policy-statement PS-EBGP-IMP (br1, br2 variant) (1) |
| `evo/policy-options/policy-statement/ps-ebgp-nhs.conf` | Policy-statement PS-EBGP-NHS (1) |
| `evo/policy-options/policy-statement/ps-ebgp-srv6-exp-br1-br2.conf` | Policy-statement PS-EBGP-SRV6-EXP (br1, br2 variant) (1) |
| `evo/policy-options/policy-statement/ps-ibgp-srv6-imp.conf` | Policy-statement PS-IBGP-SRV6-IMP (1) |
| `evo/policy-options/policy-statement/ps-isis-export-br1.conf` | Policy-statement PS-ISIS-EXPORT (br1 variant) (1) |
| `evo/policy-options/policy-statement/ps-local-loopback.conf` | Policy-statement PS-LOCAL-LOOPBACK (1) |
| `evo/policy-options/policy-statement/ps-region-0-locators-br1.conf` | Policy-statement PS-REGION-0-LOCATORS (br1 variant) (1) |
| `evo/policy-options/policy-statement/ps-remote-loopbacks.conf` | Policy-statement PS-REMOTE-LOOPBACKS (1) |
| `evo/policy-options/policy-statement/ps-vpn-srv6-br1-cr1-cr2.conf` | Policy-statement PS-VPN-SRV6 (br1, cr1, cr2 variant) (1) |
| `evo/protocols/bgp-global-srv6-br1-br2.conf` | BGP global settings: group GR-BGP, external router ID path selection, VPN export from the main tables, SRv6 locator SL-FA-000 for the global uDT46 SID, error tolerance, multipath and RFC 8950 next hops (br1, br2 variant) (1) |
| `evo/protocols/bgp-group-gr-ebgp-as65000-srv6.conf` | BGP group GR-EBGP-AS65000-SRV6 (1) |
| `evo/protocols/bgp-group-gr-ibgp-to-rr-srv6-br1-br2.conf` | BGP group GR-IBGP-TO-RR-SRV6 (br1, br2 variant) (1) |
| `evo/protocols/isis-interface-hello-padding-disable-point-to-point.conf` | IS-IS core interface, point-to-point, hello padding disabled (1) |
| `evo/protocols/isis-interface.conf` | IS-IS core interface (3) |
| `evo/protocols/isis-level-2-ti-lfa-srv6-br1.conf` | IS-IS: group GR-ISIS-IPV6, level 2 only, TI-LFA with SRv6 backup paths, traffic engineering and export policy (br1 variant) (1) |
| `evo/protocols/isis-loopback-passive.conf` | IS-IS logical interface (1) |
| `evo/protocols/isis-srv6-3003-locators-5-flex-algorithms.conf` | IS-IS SRv6: 3003 micro-node-SID locators advertised, flexible algorithms 128, 129, 131, 132, 133 (1) |
| `evo/protocols/lldp-interface-management-disable.conf` | LLDP disabled on the management interface (1) |
| `evo/protocols/lldp-port-id-interface-name-interface-all.conf` | LLDP on all interfaces with the interface name as port ID (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-br-edge-mse.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDT46 service SID, eBGP to the CE (br1, br2, edge1, mse1, mse2 variant) (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), dynamically allocated uDT46 service SID, IRB attachment, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-br-edge-mse.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), static uDT46 service SID, eBGP to the CE (br1, br2, edge2, mse1, mse2 variant) (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 0 (default IGP topology, locator SL-FA-000), static uDT46 service SID, IRB attachment, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 128 (locator SL-FA-128), dynamically allocated uDT46 service SID, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 128 (locator SL-FA-128), dynamically allocated uDT46 service SID, IRB attachment, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 128 (locator SL-FA-128), static uDT46 service SID, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 128 (locator SL-FA-128), static uDT46 service SID, IRB attachment, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 129 (locator SL-FA-129), dynamically allocated uDT46 service SID, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 129 (locator SL-FA-129), dynamically allocated uDT46 service SID, IRB attachment, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 129 (locator SL-FA-129), static uDT46 service SID, eBGP to the CE (1) |
| `evo/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf` | L3VPN VRF over SRv6 on flexible algorithm 129 (locator SL-FA-129), static uDT46 service SID, IRB attachment, eBGP to the CE (1) |
| `evo/routing-options/autonomous-system.conf` | Device autonomous-system number (1) |
| `evo/routing-options/flex-algorithm-128-delay-metric.conf` | Flexible algorithm 128 definition (delay-metric) installing its routes in a transport class (inet3-install) (1) |
| `evo/routing-options/flex-algorithm-129-te-metric.conf` | Flexible algorithm 129 definition (te-metric) installing its routes in a transport class (inet3-install) (1) |
| `evo/routing-options/flex-algorithm-132.conf` | Flexible algorithm 132 installing its routes in a transport class (inet3-install) (1) |
| `evo/routing-options/flex-algorithm-133.conf` | Flexible algorithm 133 installing its routes in a transport class (inet3-install) (1) |
| `evo/routing-options/forwarding-table-srv6-chain-merge-export-chained-composite-l3vpn-br1.conf` | Forwarding table: SRv6 chain merge and export policy, chained composite next hops for L3VPN (br1 variant) (1) |
| `evo/routing-options/interface-routes-loopback.conf` | Interface routes using the local loopback RIB group (1) |
| `evo/routing-options/ipv6-router-id.conf` | IPv6 router ID (the IPv6 loopback) (1) |
| `evo/routing-options/protect-core.conf` | protect core (1) |
| `evo/routing-options/resolution-preserve-nexthop-hierarchy.conf` | Preserve next-hop hierarchy during route resolution (1) |
| `evo/routing-options/rib-group-remote-loopbacks-mse.conf` | RIB group RG-REMOTE-LOOPBACKS for remote loopback resolution (1) |
| `evo/routing-options/rib-groups-local-remote-loopbacks-br1.conf` | RIB groups RG-LOCAL-LOOPBACK and RG-REMOTE-LOOPBACKS (loopbacks leaked into the transport-class tables) (br1 variant) (1) |
| `evo/routing-options/rib-inet3-protect-core.conf` | rib inet.3 (1) |
| `evo/routing-options/rib-inet6-0-aggregates-locator-blocks.conf` | IPv6 aggregate routes (discard, tagged) for the SRv6 locator blocks, per flexible algorithm (1) |
| `evo/routing-options/rib-inet6-3-protect-core.conf` | Core protection in inet6.3 (1) |
| `evo/routing-options/route-distinguisher-id.conf` | Automatic Route Distinguisher seed (1) |
| `evo/routing-options/router-id.conf` | Transport router identity (1) |
| `evo/routing-options/srv6-locators-br1.conf` | SRv6 micro-SID blocks and locators of br1 (group GR-SRV6), with the locator prefixes of this router (1) |
| `evo/routing-options/transport-class-auto-create-128-129-131-132-133.conf` | Transport classes auto-created, colors 128, 129, 131, 132, 133 (1) |
| `evo/security/authentication-key-chains-kc-bgp-kc-ebgp-kc-isis.conf` | Authentication key chains KC-BGP, KC-EBGP, KC-ISIS (TCP-AO for BGP, HMAC-SHA-1 for IS-IS) (1) |
| `evo/services/monitoring-twamp-server-light-inline-timestamp.conf` | TWAMP Light server with inline timestamping (1) |
| `evo/system/ports-console-log-out.conf` | Console log-out on disconnect (1) |
| `evo/system/services-extension-service-grpc-clear-text.conf` | gRPC extension service over clear text (port 9339, 16 connections, no authentication) for telemetry (1) |
| `evo/vlans/vlan-interface-l3-interface.conf` | VLAN with one member interface and an IRB Layer 3 interface (6) |
