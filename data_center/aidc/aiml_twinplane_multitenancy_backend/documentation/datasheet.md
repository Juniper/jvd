# AI Data Center Twin Plane and Multitenancy Fabric with NVIDIA HGX B300 GPU Servers — Datasheet

> **JVD-AIDCFABRIC-B300-TWINPLANE-MULTITENANCY-01-01** · twin-plane GPU Backend fabric for GPUaaS multitenancy
> Quick reference for the B300 twin-plane JVD, drawn from the published [design guide](design-guide.md), [solution overview](solution-overview.md) and [test report brief](test-report-brief.md).

## At a glance

A validated **twin-plane GPU Backend fabric** for NVIDIA HGX B300 servers: two independent, active/active leaf-spine planes of HPE Juniper Networking **QFX5241-64OD** switches, each with an **IPv6 eBGP underlay** and an **EVPN/VXLAN overlay carrying IPv6 Type 5 IP prefix routes**. Tenants are isolated in IP-VRFs at server or GPU granularity, and RoCEv2 traffic is kept lossless with DCQCN and spread with ECMP and flowlet-based DLB.

| | |
|---|---|
| **JVD** | AI Data Center Twin Plane and Multitenancy Fabric Architecture with NVIDIA HGX B300 GPU Servers |
| **Track** | Data Center — AI (AIDC) |
| **Architecture** | Two independent active/active GPU Backend planes, no links between them; each plane a two-tier leaf-spine (three-stage Clos), rail-optimized with eight rail leaves per POD |
| **Transport** | IPv6 eBGP underlay (link-local unnumbered with BGP neighbor auto-discovery in the CLI implementation; numbered `/127` links with Apstra); multihop IPv6 eBGP EVPN overlay between loopbacks; VXLAN with IPv6 VTEPs on the leaves |
| **AI fabric** | **RoCEv2 over IPv6**; **DCQCN** (ECN + PFC) with PFC watchdog; **ECMP** and flowlet-based **DLB** within each plane |
| **Tenancy** | Server Isolation and GPU Isolation; pure **EVPN Type 5**, one IP-VRF and Layer 3 VNI per tenant; no Layer 2 tenant extension |
| **Addressing** | IPv6 SLAAC on GPU interfaces: Router Advertisements with `/64` prefixes (PIO) and tenant `/48` routes (RIO) |
| **Automation** | HPE Networking Apstra Data Center Director 6.2, or CLI |
| **Validation** | NCCL AllReduce and AlltoAll under twin-plane active/active, single-plane degradation and single-plane failure, for both isolation models; multi-node Qwen3.8-2.4T-A95B-FP8 inference (TP=16 and TP=8/PP=2) |
| **Recommended software** | Junos OS Evolved **25.2X100-D30.4-EVO** for all switch roles. See hpe.com for the current matrix. |

## Device roles

| Role | Function in the network |
|------|-------------------------|
| **Spine** | Per-plane spine: IPv6 underlay connectivity between leaves and EVPN route distribution; re-advertises Type 5 routes to the other leaves of the same plane only; no VTEP |
| **Leaf** | Per-plane rail leaf and VTEP: tenant IP-VRFs and VNIs, untagged Layer 3 400GbE links to the ConnectX-8 SuperNICs of its rail, SLAAC Router Advertisements |

Both roles carry the DCQCN (ECN and PFC) and DLB configuration. The published configurations define one IP-VRF per rail in each plane (`Plane1_Rail_0` to `Plane1_Rail_7`, and the same in plane 2) on two spine and two leaf switches per plane.

## Featured platforms

Software = recommended release in the JVD (Table 16 of the design guide).

| Fabric role | Device(s) | Recommended software |
|-------------|-----------|----------------------|
| GPU Backend leaf, Plane 1 and Plane 2 | **QFX5241-64OD** | Junos OS Evolved 25.2X100-D30.4-EVO |
| GPU Backend spine, Plane 1 and Plane 2 | **QFX5241-64OD** | Junos OS Evolved 25.2X100-D30.4-EVO |
| Frontend leaf / spine | QFX5140-24CD8O / QFX5220-32CD | Junos OS Evolved 25.2X100-D30.4-EVO |
| Storage Backend leaf / spine | QFX5130-32CD / QFX5220-32CD | Junos OS Evolved 25.2X100-D30.4-EVO |

**GPU servers:** HPE Compute XD690 with eight NVIDIA HGX B300 GPUs and eight NVIDIA ConnectX-8 SuperNICs; each SuperNIC's 800GbE connection is split into two 400GbE links, one to each plane. **Frontend and storage NICs:** two NVIDIA BlueField-3 B3240 (`mgmt0_eth` Frontend, `stor0_eth` Storage Backend). **Storage:** VAST. **Fabric management:** HPE Networking Apstra Data Center Director 6.2. The configurations in this repository cover the GPU Backend fabric only.

## Protocols & functions

- **Underlay:** IPv6 eBGP per plane; IPv6 loopbacks on every leaf and spine; BFD; BGP community-based routing policies.
- **Overlay:** multihop IPv6 eBGP with EVPN signaling between loopbacks; leaves are VTEPs; spines keep the next hop (`no-next-hop-change`); EVPN Type 5 IP prefix routes with per-tenant route targets; no Type 2 routes, MAC-VRFs or IRB interfaces.
- **Plane independence:** each plane has its own underlay, overlay, addressing, load-balancing and congestion domain; a tenant can have matching IP-VRFs and VNIs in both planes, but no routes are exchanged between planes.
- **AI-fabric performance:** RoCEv2 over IPv6; DCQCN with ECN and PFC, PFC watchdog, CoS schedulers and drop profiles; ECMP and flowlet-based DLB in each plane. NCCL and the RDMA transport choose the GPU-side interfaces; the fabric balances within a plane.

## Tenancy models

| Model | What it delivers | Means of delivery |
|-------|------------------|-------------------|
| **Server Isolation** | Complete GPU servers per tenant: all eight GPU/NIC pairs of a server belong to one tenant | Untagged routed interfaces in the tenant IP-VRF on each rail leaf, `/64` SLAAC prefix per connection, Layer 3 VNI per tenant, in each plane |
| **GPU Isolation** | One or more GPU/NIC pairs per tenant, so one server can serve several tenants | Each server-facing connection in the IP-VRF of its tenant; both plane-facing ports of a GPU/NIC pair follow the same tenant |

## Key results (highlights)

From the [test report brief](test-report-brief.md), average bus bandwidth (GB/s):

| Isolation | Collective | Twin-plane active/active | Single-plane failure (before starting test) |
|---|---|---:|---:|
| Server | AllReduce | 667.294 | 398.891 |
| Server | AlltoAll | 98.1734 | 60.3998 |
| GPU | AllReduce | 79.1952 | 38.0423 |
| GPU | AlltoAll | 42.92 | 23.2956 |

The results show continued collective communication under the tested reduced-connectivity conditions, with lower measured bandwidth in the affected scenarios. Multi-node inference of Qwen3.8-2.4T-A95B-FP8 on 16 B300 GPUs was measured for Conversational, RAG and Orchestrator Planner workloads under TP=16 and TP=8/PP=2.

## Design concepts (jump-to)

- **Twin-plane architecture** → [design guide § Twin-Plane Architecture](design-guide.md#twin-plane-architecture).
- **Multitenancy** → [design guide § GPU Multitenancy](design-guide.md#gpu-multitenancy).
- **Control plane** → [design guide § Type 5 control plane](design-guide.md#type-5-evpnvxlan-gpu-backend-fabric-implementation--control-plane).
- **Load balancing** → [design guide § Load Balancing (ECMP and DLB)](design-guide.md#load-balancing-ecmp-and-dlb).
- **Congestion management** → [design guide § Congestion Management and Congestion Control](design-guide.md#congestion-management-and-congestion-control).
- **Recommendations** → [design guide § Recommendations Summary](design-guide.md#recommendations-summary).

## References

- **JVD page (hpe.com):** [AI Data Center Twin Plane and Multitenancy Fabric Architecture with NVIDIA HGX B300 GPU Servers](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/jvd-aidcfabric-b300-twinplane-multitenancy-01-01/index.html)
- **Companion docs:** [solution-overview.md](solution-overview.md) · [design-guide.md](design-guide.md) · [test-report-brief.md](test-report-brief.md)
- **Configs:** [`../configuration/conf/`](../configuration/conf/) · [`../configuration/set/`](../configuration/set/)
