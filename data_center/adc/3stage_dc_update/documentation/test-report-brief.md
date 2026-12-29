# Test Report Brief — 3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director

> **JVD-DCFABRIC-3STAGE-03-01** · HPE Juniper Validated Design · 3-stage EVPN-VXLAN ERB fabric
> Source: *Validated Design Test Report Brief: 3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director—Validated Design* ([PDF on networkingdocs.hpe.com](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/3stage-dcdesign-juniperapstra-testreportbrief.pdf), dated 2026-10-19; the document prints no id or version of its own, and its platforms and software are those of version 03-01). Tables are reproduced as published.
> Companion docs: [design-guide.md](design-guide.md) · [solution-overview.md](solution-overview.md) · [datasheet.md](datasheet.md)

## Introduction

This document outlines the testing and validation of the validated design for a base 3-Stage Data Center Fabric with Juniper Data Center Director (Apstra). This version represents a refresh of the original validated design, incorporating newly supported platforms, feature enhancements, and design improvements introduced since the initial publication.

##### Table 1: Platform Updates

| Updates to the Solution | Leaf | Border Leaf | Spine | Access |
|---|---|---|---|---|
| New Broadcom TD5 chip EVO QFX Platforms | QFX5140-24CD | QFX5140-24CD | QFX5140-24CD |  |
| Trident chip (TD4) platforms | QFX5130-48C/ CM | QFX5130-48C/ CM | QFX5130-48C/ CM |  |
| Trident chip (TD4) platforms (QFX5130-32CD ) | QFX5130-32CD |  | QFX5130-32CD |  |
| Trident chip (TD4) platforms (QFX5700) | QFX5700 / QFX5700E |  | QFX5700 |  |
| Tomahawk 4 QFX5230 |  |  | QFX5230-64CD |  |
| Tomahawk 5 QFX5240/41 (variant 2) |  |  | QFX5240-64OD / QFX5240-64QD |  |
| Introducing Access layer switches |  |  |  | EX4400 |

**Key Feature Updates:**

- Transition from asymmetric to symmetric Type2 Routing
- Support for overlapping VLANs using multiple MAC-VRF instances
- Enhanced scaling and performance capabilities

**Profile Summary:**

The design is based on an ERB (Edge Routing and Bridging) EVPN/VXLAN fabric supporting both Type 2 and Type 5 routes.

The topology includes:

- Spine, server leaf, and border leaf switches
- Access layer switches

**Underlay Network (all NON-AE links)**

- 100G leaf-to-spine
- Border Leaf links to external router, and DC interconnections
- EBGP underlay, IPv4 and IPv6

**Overlay Network**

- eBGP peering with Loopbacks
- ERB EVPN/VXLAN vlan-aware with MAC-VRF instances
- Single and dual-homed access with ESI-LAG, non-AE and AE (with LACP) using 10G and 1G links
- EP-style trunk access
- IPv4 and IPv6 access hosts
- IRB with anycast IP and static IRB/IFL - MAC inside VRFs for L3 access
- ECMP
- SNMP
- storm-control
- T2 & T5 route co-existence
- Routing Protocols over L3 interfaces overlay L3 VRF (Border Leafs)
- Route policies for overlay L3 Route import/export/filtering
- DHCP Relay
- DHCP Forwarding (L2 overlay) - IntraSwitch / Interswitch / Across DCI
- BPDU Block on Edge
- sFlow
- Graceful Restart (for EVPN/Applicable Protocols)
- Data Center Interconnect over-the-top (DCI_OTT)

Host IPs and VLANs are emulated on test ports to enable end-to-end traffic validation.

An external MX gateway injects a default route into approved VRFs for northbound connectivity. This route is redistributed by the border leaf switches. The border leafs also function as DCI gateways, extending the underlay network via Overlay Transport Tunnel (OTT) to two additional data centers.

An sFlow collector is connected to a leaf switch, with its host route redistributed into the underlay. All fabric devices export sFlow telemetry for both WAN-facing and access interfaces.

### Test Strategy

The primary objective of this test plan is to validate that the design is robust, well-documented, and capable of delivering a reliable and predictable deployment experience.

Qualification objectives include:

- Blueprint deployment validation
- Device upgrade testing
- Incremental configuration pushes and provisioning
- Telemetry and analytics verification
- MAC mobility (MAC move) validation
- Failure scenario analysis
- End-to-end traffic verification

Hardware platforms and software versions are explicitly defined for each device role.

### Primary EVPN/VXLAN Commands

| Command | What it shows | Why it’s valuable |
|---|---|---|
| `show vlans` | VLANs, VNIs, interfaces | Maps VLAN to access, ESI, and VTEP interfaces |
| `show vlans extensive` | VLAN details, MAC count, IRB | Adds MAC scale and L3 interface visibility |
| `show evpn instance brief` | EVPN instance stats | Quick health view (IRBs, MACs, interfaces) |
| `show evpn instance extensive` | Full EVPN details | Deep troubleshooting (ESI, DF election, MAC state) |
| `show evpn database` | MAC/IP routes + source | Validates MAC/IP learning and location |
| `show evpn database extensive` | Routes + history/log | Debugs mobility and route changes |
| `show evpn globals` | Global EVPN + underlay state | Confirms convergence and underlay health |
| `show evpn interface` | Interface → VLAN/VNI mapping | Quick view of access + IRB participation |
| `show evpn ip-prefix-database` | Type-5 IP prefix routes | Validates L3 EVPN route import/export |
| `show evpn l3-context extensive` | Per-VRF L3 EVPN details | Shows VNI, router MAC, and L3 EVPN behavior |

### Supporting / Scale & Validation Commands

| Command | What it shows | Why it’s valuable |
|---|---|---|
| `show ethernet-switching mac-ip-table instance` | MAC+IP bindings | Confirms local vs remote learning and forwarding state |
| `show route summary table bgp.evpn.0` | EVPN route counts | Quick EVPN scale check |
| `show route table bgp.evpn.0 match “^2:” count` | Type-2 routes | Counts MAC/IP (L2) routes |
| `show route table bgp.evpn.0 match “^5:” count` | Type-5 routes | Counts IP prefix (L3) routes |
| `show ethernet-switching vxlan-tunnel-end-point remote summary` | Remote VTEPs | Verifies overlay peers |
| `show route summary` | IPv4/IPv6 route scale | Overall routing health check |
| `show IPv6 neighbors` | ND entries | Validates L3 host reachability |
| `show PFE route summary` | FIB usage | Checks hardware forwarding utilization |
| `show ethernet-switching global-information` | MAC limits, aging timers | Confirms L2 behavior and scaling |

## Topology

![3-Stage lab topology](images/figure-71-3-stage-lab-topology.png)

*Lab topology, the same diagram as Figure 71 of the [design guide](design-guide.md#test-bed).*

## Platforms, Controllers and Roles

| Tag | Role | Model | OS | Linecard | RE | Fabric | VC | Helper/DUT | Additional Info |
|---|---|---|---|---|---|---|---|---|---|
| R0 | Spine | QFX5220-128C | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Tomahawk 3 |
| R1 | Spine | QFX5220-128C | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Tomahawk 3 |
| R0 | Spine | QFX5200-32C | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Tomahawk |
| R1 | Spine | QFX5200-32C | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Tomahawk |
| R0 | Spine | QFX5230-64CD | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Tomahawk 4 |
| R1 | Spine | QFX5230-64CD | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Tomahawk 4 |
| R0 | Spine | QFX5130-48CM | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R1 | Spine | QFX5130-48CM | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R0 | Spine | QFX5120-48YM | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R1 | Spine | QFX5120-48YM | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R0 | Spine | QFX5140-24CD | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 5 |
| R1 | Spine | QFX5140-24CD | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 5 |
| R0 | Spine | QFX5240-64QD | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R1 | Spine | QFX5240-64QD | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R2 | LEAF | QFX5120-48Y-8C | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R3 | LEAF | QFX5120-48Y-8C | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R6 | LEAF | QFX5120-48YM | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R7 | LEAF | QFX5120-48YM | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R8 | LEAF | QFX5120-32c | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R9 | LEAF | QFX5120-32c | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R10 | LEAF | QFX5700 | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R11 | LEAF | QFX5700 | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R12 | LEAF | QFX5110-48s | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 2+ |
| R13 | LEAF | QFX5110-48s | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 2+ |
| R14 | LEAF | PTX10001-36MR | JUNOS EVO 25.4R1 | NA | NA | NA | NA | DUT | Juniper Express4 |
| R15 | LEAF | PTX10001-36MR | JUNOS EVO 25.4R1 | NA | NA | NA | NA | DUT | Juniper Express4 |
| R16 | LEAF | QFX5130-48CM | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R17 | LEAF | QFX5130-48CM | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R18 | LEAF | QFX5140-24CD | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 5 |
| R19 | LEAF | QFX5140-24CD | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 5 |
| R20 | BORDER LEAF | QFX5130-48CM | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R21 | BORDER LEAF | QFX5130-48CM | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R22 | BORDER LEAF | QFX5130-32CD | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R23 | BORDER LEAF | QFX5130-32CD | JUNOS EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 4 |
| R24 | BORDER LEAF | PTX10001-36MR | JUNOS EVO 25.4R1 | NA | NA | NA | NA | DUT | Juniper Express4 |
| R25 | BORDER LEAF | PTX10001-36MR | JUNOS EVO 25.4R1 | NA | NA | NA | NA | DUT | Juniper Express4 |
| R26 | BORDER LEAF | QFX5120-48YM | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R27 | BORDER LEAF | QFX5120-48YM | JUNOS 25.2R2-S2 | NA | NA | NA | NA | DUT | Broadcom Trident 3 |
| R28 | BORDER LEAF | QFX5140-24CD | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 5 |
| R29 | BORDER LEAF | QFX5140-24CD | Junos EVO 25.2X100-D30 | NA | NA | NA | NA | DUT | Broadcom Trident 5 |
| R30 | BORDER LEAF | ACX7100-48L | JUNOS EVO 25.4R1 | NA | NA | NA | NA | DUT | Broadcom Jericho 2 |
| R31 | BORDER LEAF | ACX7100-48L | JUNOS EVO 25.4R1 | NA | NA | NA | NA | DUT | Broadcom Jericho 2 |
| R32 | ACCESS | EX4400-48MP | JUNOS 23.4R2-S8 | NA | NA | NA | NA | DUT |  |
| R33 | ACCESS | EX4400-48MP | JUNOS 23.4R2-S8 | NA | NA | NA | NA | DUT |  |
| R34 | ACCESS | EX4100-48MP | JUNOS 23.4R2-S8 | NA | NA | NA | NA | DUT |  |
| R35 | ACCESS | EX4100-48MP | JUNOS 23.4R2-S8 | NA | NA | NA | NA | DUT |  |
| R34 | External_Gateway | MX304 | JUNOS 25.2R2-S2 | NA | NA | NA | NA | Helper | External Gateway DC1 |
| RT0 | Tgen | Spirent | SpirentOS | NA | NA | NA | NA | Helper | Access hosts / DHCP Client / server |

## Scale

| Item | Value |
|---|---|
| VTEPs | 40 |
| VRFs | 25 |
| Switching zones (MAC-VRF instances) | 20 |
| VLANs | 2000 |
| IRB interfaces | 2000 |
| Global MACs | 55000 |
| Global MAC-IPs | 55000 |
| Global NDP hosts | 16274 |
| BGP total paths | 426468 |
| BGP active paths | 213202 |

## High Level Features

| Feature | Description |
|---|---|
| IPv4/v6 fabric addressing | Underlay IPv4/IPv6 and overlay IPv4 link addressing through a rack-based blueprint |
| Firewall filters | Profiles for the loopback interface to protect the device from unwanted control plane traffic |
| sFlow | Configlets to send sFlow records through the fabric underlay |
| Single-homed access links | Up to 2,000 VLANs per access interface, distributed between routing and switching zones. IPv4 and IPv6 access hosts per VLAN. DHCPv4 and DHCPv6 client and server emulation on selected VLANs. |
| Multi-homed access links | AE bundles with ESI and LACP shared between ESI leaf pairs. Up to 2,000 VLANs per access AE bundle, distributed between routing and switching zones. IPv4 and IPv6 access hosts per VLAN. DHCPv4 and DHCPv6 client and server emulation on selected VLANs. |
| Border leaf pair | Data Center Director border leaf function with links to access hosts, DCI peers, and external generic systems. BGP peering from each VRF to the generic system provides connectivity between VRFs, an external DHCP server, remote DCI, and external hosts. |
| eBGP underlay and overlay | Default routing profile for the Data Center Director blueprint. |
| IP ECMP with fast reroute | Equal traffic distribution at all multipath points (for example, leaf-to-spine paths). Tested in steady-state conditions and during link, protocol, device, and process flaps. |
| BFD | Underlay and overlay BFD with BGP, using timers of 1000 ms and 3000 ms respectively, validated in steady-state conditions and during link, protocol, device, and process flaps. |
| Multiple MAC-VRF instances | Data Center Director default routing-instance type for Layer 2. Multiple instances per leaf, with one VXLAN VNI per VLAN and a VLAN-aware service type. |
| Layer 3 IRB interface | One Layer 3 IRB address per VLAN/VNI. The same address and MAC are used on all leaves for each VLAN/VNI. 9000-byte MTU. |
| EP-style access interface | Data Center Director default VLAN configuration style |
| Type 2 routing | Default Data Center Director Layer 2 route announcement type |
| Type 5 routing | Default Data Center Director IP prefix route announcement type |
| DCI | OTT DCI used to connect two fabrics |
| DHCP relay | Per-VRF DHCP forwarding and relay-source override profile |
| LLDP | Data Center Director default link discovery mechanism |
| Duplicate MAC detection | Data Center Director default MAC-VRF setting |
| BGP graceful restart | Enabled on all BGP peers |
| Symmetric IRB | Data Center Director IRB method |
| System monitoring via AOS (telemetry) | Probes used to report anomalies |
| Selective tenant interconnectivity | Real-world scenarios demonstrating that only a subset of hosts is allowed access |
| Storm control | Configlets to adjust storm-control policing |
| RE protect filter | Firewall configlet to selectively accept, discard, or police control-plane traffic destined for the routing engine |
| MAC mobility | Supports MAC host movement across data centers |

## Events and Triggers Test

| Test | Details |
|---|---|
| Create agent profiles for managed devices | Data Center Director deployment step as documented in solution |
| Create pristine configurations and acknowledge devices | Data Center Director deployment step as documented in solution |
| Create logical devices and profiles for leaf devices | Data Center Director deployment step as documented in solution |
| Create logical devices and profiles for spine devices | Data Center Director deployment step as documented in solution |
| Create rack type for ESI leaf pair | Data Center Director deployment step as documented in solution |
| Create rack type for single leaf | Data Center Director deployment step as documented in solution |
| Create rack type for border leaf | Data Center Director deployment step as documented in solution |
| Create template for data center layout | Data Center Director deployment step as documented in solution |
| Create blueprint from template | Data Center Director deployment step as documented in solution |
| Assign resources to blueprint | Data Center Director deployment step as documented in solution |
| Update cabling map | Data Center Director deployment step as documented in solution |
| Create external gateway system | Data Center Director deployment step as documented in solution |
| Configure overlay routing zones | Data Center Director deployment step as documented in solution |
| Create virtual networks | Data Center Director deployment step as documented in solution |
| Upgrade Junos and EVO image via Data Center Director | Device manageability |
| Verify fabric underlay and overlay control plane state | Validate control plane in fabric with Data Center Director intent |
| Verify intra-VLAN traffic | Validate forwarding plane establishment with test traffic |
| Verify inter-VLAN traffic (same VRF) | Validate forwarding plane establishment with test traffic |
| Verify inter-VRF traffic | Validate forwarding plane establishment with test traffic |
| Verify external gateway traffic | Validate forwarding plane establishment with test traffic |
| Verify Data Center Director intent consistency | Validate control plane in fabric with Data Center Director intent |
| Verify route and MAC table population | Validate control plane in fabric with Data Center Director intent |
| Verify ECMP load distribution | Validate forwarding plane establishment with test traffic |
| Validate ARP / ND learning | Validate control plane in fabric with Data Center Director intent |
| Verify end-to-end MTU | Validate forwarding plane establishment with test traffic |
| Add sFlow configlet to blueprint | FlowData reporting |
| Provision sFlow access port at Leaf1 | Data Center Director deployment step as documented in solution |
| Enable sFlow on Data Center DirectorFlow server | Data Center Director deployment step as documented in solution |
| Disable sFlow collection on flow server | FlowData reporting |
| Data Center DirectorFlow dashboard validation | FlowData reporting |
| Verify sFlow record export | FlowData reporting |
| Validate sFlow during traffic load | FlowData reporting |
| sFlow behavior during collector interruption | FlowData reporting |
| Add DHCP relay to routing zones | Data Center Director deployment step as documented in solution |
| Add DHCPv6 relay to routing zones | Data Center Director deployment step as documented in solution |
| Validate bindings for DHCP clients | Validate control plane in fabric with Data Center Director intent |
| Validate bindings for DHCPv6 clients | Validate control plane in fabric with Data Center Director intent |
| Traffic for DHCP clients | Validate forwarding plane establishment with test traffic |
| Traffic for DHCPv6 clients | Validate forwarding plane establishment with test traffic |
| Reset DHCP bindings | Tenant resiliency with topology triggers |
| Reset DHCPv6 bindings | Tenant resiliency with topology triggers |
| DHCP relay during link failure | Fabric resiliency with topology triggers |
| Loopback filter protection from protocol flooding | Control plane protection |
| Control plane rate protection | Control plane protection |
| Tenant isolation enforcement | Fabric synchronization with Data Center Director intent |
| MAC and IP spoofing behavior | Tenant resiliency with topology triggers |
| ARP and ND storm protection | Tenant resiliency with topology triggers |
| BFD session establishment | Validate control plane in fabric with Data Center Director intent |
| BFD stability under load | Control plane stability |
| BFD and BGP interaction | Control plane stability |
| Telemetry data collection (gRPC + CLI) | Data Center Director telemetry and analytics |
| Real-time telemetry and anomaly updates | Data Center Director telemetry and analytics |
| Telemetry stability under load | Data Center Director telemetry and analytics |
| Verify analytics services dashboard | Data Center Director telemetry and analytics |
| Verify telemetry services dashboard | Data Center Director telemetry and analytics |
| Verify telemetry anomalies dashboard | Data Center Director telemetry and analytics |
| Verify BGP telemetry service | Data Center Director telemetry and analytics |
| Verify route telemetry service | Data Center Director telemetry and analytics |
| Verify interface counters telemetry service | Data Center Director telemetry and analytics |
| Verify collection statistics | Data Center Director telemetry and analytics |
| Verify blueprint dashboard | Data Center Director telemetry and analytics |
| Verify anomalies page | Data Center Director telemetry and analytics |
| Verify device telemetry summary dashboard | Data Center Director telemetry and analytics |
| Provision multiple MAC-VRF instances | Data Center Director deployment step as documented in solution |
| Intra MAC-VRF traffic validation | Validate forwarding plane establishment with test traffic |
| Inter MAC-VRF isolation | Validate forwarding plane establishment with test traffic |
| EVPN route separation across MAC-VRFs | Validate forwarding plane establishment with test traffic |
| External routing per MAC-VRF instance | Validate control plane in fabric with Data Center Director intent |
| MAC-VRF lifecycle operations | Fabric synchronization with Data Center Director intent |
| DCI topology provisioning | Data Center Director deployment step as documented in solution |
| Inter-DC L2 connectivity | Validate forwarding plane establishment with test traffic |
| Inter-DC L3 connectivity | Validate forwarding plane establishment with test traffic |
| External connectivity via DCI | Validate forwarding plane establishment with test traffic |
| DCI failure handling | Fabric resiliency with topology triggers |
| Fabric link failure scenarios | Fabric resiliency with topology triggers |
| Node failure and recovery | Fabric resiliency with topology triggers |
| Control plane process restart | Fabric resiliency with topology triggers |
| Protocol session disruption | Fabric resiliency with topology triggers |
| Multi-failure scenario | Fabric resiliency with topology triggers |
| Single-homed access link failure | Fabric resiliency with topology triggers |
| Multihomed link failure | Fabric resiliency with topology triggers |
| VLAN remove and re-add at single endpoint | Tenant resiliency with topology triggers |
| VLAN remove and re-add at all endpoints | Tenant resiliency with topology triggers |
| MAC move | Tenant resiliency with topology triggers |
| Duplicate MAC detection | Control plane protection |
| Loop detection | Tenant resiliency with topology triggers |
| Add leaf member links | Fabric synchronization with Data Center Director intent |
| Data Center Director device state changes | Fabric synchronization with Data Center Director intent |
| Data Center Director remove and add tenants | Fabric synchronization with Data Center Director intent |
| Add new leaf to fabric | Fabric synchronization with Data Center Director intent |
| Add and modify virtual networks | Fabric synchronization with Data Center Director intent |
| Device replacement | Fabric synchronization with Data Center Director intent |
| Scaling targets | Scale |
| Longevity test | Stability over time |
| Extended negative testing | Fabric resiliency with topology triggers |

## Traffic Profiles

| Tenant traffic flow attributes | Description |
|---|---|
| Packet size | Mixed packet lengths 128-1500 bytes |
| Jumbo frames | Streams that can test maximum MTU |
| Layer 3 | IPv4 and IPv6 tenant addressing |
| Layer 4 | Distributed TCP/UDP source and destination ports |
| Intra-VLAN | A group of VLANs present on all leaves and under one routing zone (for example, RED_ZONE VLANs 400-409 configured on all source and destination leaves for the stream) |
| Inter-VLAN | VLANs under one routing zone, but some destination hosts are not part of a locally configured VLAN (for example, RED source VLANs 410-419 to RED destination VLANs 420-429). These streams are crucial for testing Type 2 symmetric IRB. |
| Bridged overlay | VLANs that are part of a bridged overlay, so no Layer 3 forwarding is possible (for example, Green VLANs 2500-2509 with no IRB gateway on leaves) |
| Bridged overlay - restricted | Bridged overlay source VLANs attempting to access hosts in another routing zone. Traffic is dropped. |
| Inter-VRF | Traffic between Layer 3 routing zones (for example, source hosts in RED_ZONE to destination hosts in BLUE_ZONE) |
| External | Bidirectional traffic from hosts to external routes learned through the MX external gateway |
| DCI | Inter-VLAN, inter-VRF, bridged overlay, and inter-VRF traffic between PODs |
| DHCP | Streams for DHCP client and server communications within the same fabric, and streams between local DHCP clients and remote external DHCP servers |
| Attack streams | Streams used to test DoS traffic toward leaf and spine routing engines on various protocol ports (for example, BGP, BFD). These streams are crucial for testing the loopback protection filter. |
| MAC spoofing | Streams with spoofed MAC addresses |
| Overlapping VLANs | Streams from a switching zone on VLANs that also exist in another switching (MAC-VRF) zone |

## Known Limitations

When setting MAC-VRF instance on QFX5120 and QFX5110 leaf devices, the following CLI command is required:

- `set forwarding-options evpn-vxlan shared-tunnels`

Once Data Center Director applies this command, the device will require a reboot and Data Center Director will report this as an Anomaly until the device is manually rebooted.

Configlets may be required in order to adjust the memory allocation of forwarding table resources to optimize the memory available for different address types based on the needs of your network.

For more information on these features, refer to:

<https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/layer-2-forwarding-tables.html>

By default, Data Center Director applies the host profile to all EVO QFX devices except the QFX5140. A dedicated configlet has been added for the QFX5140 to ensure the host profile is applied consistently across all EVO QFX platforms.

### Known Data Center Director telemetry limitations captured below

- Data Center Director: Interface counters data in Data Center Director and device is not matching at least to its closest values.
- Data Center Director: Under Analytics telemetry Services → Resource and Disk Utilization, selecting a device results in the error: Network Device not found.
- Data Center Director: IRB interfaces are not populated under Telemetry-analytics-Interfaces section

### Known PTX10001-36MR limitations

- 1960546 - QSFP+-4X10G-SR optics with part number 740-054053 interface stays down after link flap
- 1973757 - Optics with part number 740-032986 does not come up after flap
