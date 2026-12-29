# 3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director — Datasheet

> **JVD-DCFABRIC-3STAGE-03-01** · version 3.1 · EVPN-VXLAN ERB fabric managed by HPE Networking Apstra Data Center Director
> Quick reference for the current validation of the 3-Stage Data Center JVD, drawn from the published [design guide](design-guide.md), [solution overview](solution-overview.md) and [test report brief](test-report-brief.md).

## At a glance

A prescriptive **3-stage (spine / leaf) EVPN-VXLAN data center fabric** with an **edge-routed bridging (ERB)** overlay on lean spines, built and operated with **Apstra Data Center Director** (Apstra). This version adds platforms and an access switch layer, and introduces **multiple MAC-VRF instances**, **overlapping VLANs** and **symmetric IRB** for EVPN Type 2 routes.

| | |
|---|---|
| **JVD** | 3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director |
| **Track** | Data Center (ADC) |
| **Architecture** | 3-stage Clos, ERB (distributed VXLAN routing with EVPN), lean spines; with or without an access switch layer |
| **Transport** | IPv4 eBGP underlay on `/31` fabric links; the tested fabrics also carry IPv6 link addresses and IPv6 underlay sessions; multihop eBGP EVPN overlay, which peers over IPv4 loopbacks; VXLAN data plane |
| **Services** | Layer 2 MAC-VRF instances (EVPN Type 2), several per leaf · Layer 3 VRFs (EVPN Type 5) · Type 2 and Type 5 route coexistence |
| **Orchestration** | HPE Networking Apstra Data Center Director 6.2 (blueprints, configlets, telemetry, Intent-Based Analytics) |
| **Validation** | Blueprint deployment, device upgrade, incremental provisioning, telemetry and analytics, scale, failure scenarios, end-to-end traffic |
| **Validated software** | QFX: Junos OS **25.2R2** (design guide; devices under test ran 25.2R2-S2) and Junos OS Evolved **25.2X100-D30**. PTX, ACX: Junos OS Evolved **25.4R1**. EX: Junos OS **23.4R2-S8**. Apstra **6.2**. See Table 2 of the [design guide](design-guide.md#table-2-hpe-juniper-networking-software-and-version) and the [test report brief](test-report-brief.md). |

## Device roles

| Role | Function in the network |
|------|-------------------------|
| **Spine** (lean) | IP forwarding and route relaying between the leaves; no VXLAN functionality |
| **Server leaf** | Learns and advertises local MAC addresses through BGP EVPN; hosts MAC-VRF instances, VRFs and anycast IRB gateways; single-homed or ESI-LAG multihomed server access |
| **Border leaf** | Server-leaf functions plus the gateway to external networks: eBGP to an external router per VRF, inter-VRF routing through that router, and DCI features |
| **Access switch** | Layer 2 aggregation below the leaves, for additional port density and 1GbE or 2.5GbE copper hosts |

## Featured platforms

Devices as listed in Table 1 of the design guide. Software from its Table 2.

| Role | Devices | Software |
|------|---------|----------|
| Spine | QFX5120-32C · QFX5200-32C · QFX5210-64C | Junos OS 25.2R2 (design guide; devices under test ran 25.2R2-S2) |
| Spine | QFX5130-32CD / QFX5130E-32CD · QFX5130-48C / 48CM · QFX5140-24CD · QFX5220-32CD · QFX5230-64CD · QFX5240-64OD / 64QD · QFX5700 / 5700E | Junos OS Evolved 25.2X100-D30 |
| Server leaf | QFX5110-48S · QFX5120-48Y / 48YM | Junos OS 25.2R2 (design guide; devices under test ran 25.2R2-S2) |
| Server leaf | QFX5130-32CD / QFX5130E-32CD · QFX5130-48C / 48CM · QFX5140-24CD · QFX5700 / 5700E | Junos OS Evolved 25.2X100-D30 |
| Border leaf | QFX5120-48Y / 48YM · QFX5120-32C | Junos OS 25.2R2 (design guide; devices under test ran 25.2R2-S2) |
| Border leaf | QFX5130-32CD / QFX5130E-32CD · QFX5130-48C / 48CM · QFX5140-24CD · QFX5700 / 5700E | Junos OS Evolved 25.2X100-D30 |
| Border leaf | ACX7100-48L · ACX7100-32C · PTX10001-36MR | Junos OS Evolved 25.4R1 |
| Access switch | EX4400 · EX4100 | Junos OS 23.4R2-S8 |

The [test report brief](test-report-brief.md#platforms-controllers-and-roles) lists the exact models and releases under test. The platforms in this repository's configurations are in the [README](../README.md#hardware).

## Protocols & functions

- **Underlay:** eBGP between leaves and spines on IPv4 `/31` links; the tested fabrics also carry IPv6 link addresses (`/127`) and IPv6 underlay sessions; BFD (1000 ms, multiplier 3); ECMP with fast reroute.
- **Overlay:** multihop eBGP EVPN over IPv4 loopbacks, BFD (3000 ms, multiplier 3); VXLAN; EVPN Type 2 and Type 5 routes.
- **Layer 2:** MAC-VRF instances (switching zones in Apstra), VLAN-aware, one VNI per VLAN; VLAN translation for overlapping VLANs.
- **Layer 3:** anycast IRB gateways, 9000-byte MTU; symmetric IRB for Type 2 routes; inter-VRF routing through an external router with route policies.
- **Access:** ESI-LAG all-active multihoming with LACP; single-homed access links; IPv4 and IPv6 hosts.
- **Protection:** loopback firewall filter for the Routing Engine and storm control, both applied with Apstra configlets; duplicate MAC detection; BPDU block on edge ports.
- **Resiliency and operations:** BGP graceful restart; per-VRF DHCP relay; LLDP; sFlow; Apstra telemetry and probes.

## Services & use cases

| Service | What it delivers | Means of delivery |
|---------|------------------|-------------------|
| **Layer 2 tenant segments** | Bridging across the fabric, isolated per tenant | VLAN-aware MAC-VRF instances over VXLAN, EVPN Type 2 |
| **Overlapping VLANs** | The same VLAN ids in different tenant domains | One MAC-VRF instance per switching zone, VLAN translation on the access interface |
| **Layer 3 tenant routing** | Routing within a tenant, with a distributed gateway | VRF with anycast IRB, symmetric IRB, EVPN Type 5 |
| **External and inter-VRF routing** | Exit to external networks and controlled routing between tenants | eBGP from each VRF on the border leaves to an external router |

Out of scope of this design, according to the design guide: data center interconnect and the IPv6 underlay and overlay, which have their own validated designs, and connectivity towards NSX-managed hosts. The test report brief nevertheless exercises over-the-top DCI between the three test fabrics.

## Scale under test

Values from the [Scale table of the test report brief](test-report-brief.md#scale).

| Item | Value |
|---|---:|
| VTEPs | 40 |
| VRFs | 25 |
| MAC-VRF instances (switching zones) | 20 |
| VLANs / IRB interfaces | 2000 / 2000 |
| Global MACs / MAC-IPs | 55000 / 55000 |
| BGP paths, total / active | 426468 / 213202 |

## Version history

| Version | Document id | Date | Software | Notes |
|---------|-------------|------|----------|-------|
| **v3.1** | JVD-DCFABRIC-3STAGE-03-01 | October 2026 | Junos OS 25.2R2 · Junos OS Evolved 25.2X100-D30 · Apstra 6.2 | **Current.** Supported devices, Junos OS and topology updated |
| v2.1 | JVD-DCFABRIC-3STAGE-02-01 | January 2025 | Junos OS 23.4R2-S3 · Apstra 4.2.1 | Recommended Junos OS updated from 22.2R3-S3. Archived in [3-Stage Data Center (2025, archived)](../../3stage_dc/documentation/datasheet.md) |
| | JVD-DCFABRIC-3STAGE-01-02 | January 2024 | Junos OS 22.2R3-S3 | Recommended Junos OS updated |
| | JVD-DCFABRIC-3STAGE-01-01 | October 2023 | | Initial publication |

## Design concepts (jump-to)

- **Architecture and roles** → [design guide § Solution Architecture](design-guide.md#solution-architecture).
- **Apstra deployment** → [design guide § Configuration Walkthrough](design-guide.md#configuration-walkthrough).
- **Multiple MAC-VRF instances** → [design guide § Multiple MAC-VRF Apstra Support](design-guide.md#multiple-mac-vrf-apstra-support).
- **Symmetric and asymmetric IRB** → [design guide § Symmetric and Asymmetric IRB](design-guide.md#symmetric-and-asymmetric-irb-for-evpn-type-2-routes).
- **Routing Engine protection and storm control** → [design guide § Control Plane and Data Plane Protection](design-guide.md#control-plane-and-data-plane-protection).
- **Recommendations** → [design guide § Recommendations](design-guide.md#recommendations).

## References

- **JVD page (hpe.com):** [3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/jvd-3-stage-datacenterdesign-with-juniper-apstra/index.html)
- **Companion docs:** [solution-overview.md](solution-overview.md) · [design-guide.md](design-guide.md) · [test-report-brief.md](test-report-brief.md)
- **Configs:** [`../configuration/conf/`](../configuration/conf/)
