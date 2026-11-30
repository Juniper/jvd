# Metro as a Service (MaaS) — Juniper Validated Design (JVD)

> Full end-to-end MEF 3.0 conformance over a Cloud Metro architecture with EVPN-FXC, EVPN-ETREE, BGP-VPLS, and floating pseudowires.

## Highlights

- First JVD to achieve full MEF 3.0 conformance end-to-end
- Extends Metro EBS with EVPN-FXC, EVPN-ETREE, EVPN-ELAN Type-5, BGP-VPLS E2E, and Floating Pseudowires
- Cloud Metro architecture with SR-MPLS transport and multi-ring core
- Mixed ACX (access/aggregation) and MX (edge/core) hardware
- E-Line, E-LAN, E-Tree, and E-Access MEF service layers validated

Metro as a Service (MaaS) is the first Juniper Validated Design to achieve
full end-to-end **MEF 3.0 conformance** over a **Cloud Metro architecture**.
It extends the
[Metro Ethernet Business Services (EBS) JVD](../metro_ethernet_business_services/)
with a denser MEF 3.0 services portfolio — adding EVPN-FXC, EVPN-ETREE,
EVPN-ELAN Type-5, BGP-VPLS E2E, Floating Pseudowires, and a richer mix
of L2VPN / L2Circuit single- and dual-homed variants — while reusing the
same SR-MPLS transport, multi-ring core, and ACX/MX hardware mix.

* JVD document: <https://www.juniper.net/documentation/us/en/software/jvd/jvd-metro-ebs-mef-03-02/index.html>
* Solution overview: <https://www.juniper.net/documentation/us/en/software/jvd/solution-overview-metro-ebs-mef-03-02.pdf>
* Test report: <https://www.juniper.net/documentation/us/en/software/jvd/test-report-brief-metro-ebs-mef-03-02.pdf>

![Metro as a Service topology](images/Metro-MEF-Topology.png)

## Hardware

The MaaS topology reuses the EBS device roster: ACX access and
aggregation nodes, MX edge and core, and a PTX transport core. The
configurations published here are MEF-service show-output slices
collected from each device.

| Juniper Product | Role | Role Label | Hostname |
|---|---|---|---|
| **ACX710** | Access Node | AN4 | `rtme-acx710-h` |
| **ACX5448** | Access Node | AN2 | `rtme-acx17` |
| **ACX7024** | Metro Aggregation | MA1.1, MA1.2 | `rtme-acx7024-04`, `rtme-acx7024-01` |
| **ACX7100-32C** | Metro Edge Gateway | MEG1 | `rtme-acx7100-32c-d` |
| **ACX7100-48L** | Access Node / Metro Aggregation | AN3, MA3 | `rtme-acx-48l-05`, `rtme-acx-48l-07` |
| **ACX7509** | Metro Edge Gateway | MEG2 | `rtme-acx7509-01-re0` |
| **MX204** | Access Node / Metro Aggregation | AN1, MA4, MA5 | `rtme-mx-45`, `rtme-mx204-10`, `rtme-mx-59` |
| **MX304** | Metro Service Edge | MSE1, MSE2 | `rtme-mx304-02`, `rtme-mx304-04` |

The role labels (AN, MA, MEG, MSE) correspond to the positions called
out in the topology diagram above.

## Configurations

Each folder below holds one MEF service: one configuration file per
participating device, named `<role><n>_<platform>.conf` after the role
labels in the Hardware table (for example `ma1-1_acx7024.conf` for
MA1.1). Folder names follow the pattern
`<mef-layer>_<mef-service>_<technology>`, where the MEF layer is one of
`eline`, `elan`, `etree`, or `eaccess`.

Each file holds the configuration groups captured on that device during
the service test (the service group, the `MEF_TESTING` group and the
class-of-service group), with each group's statements at the top level.
Other configuration on the devices, such as the system and management
groups, is not part of the captures.

### E-Line (point-to-point) services

| Service folder | MEF service | Technology | Devices |
|---|---|---|---|
| [`eline_epl_evpn_vpws/`](configuration/conf/eline_epl_evpn_vpws/) | EPL | EVPN-VPWS, port-based | [AN3](configuration/conf/eline_epl_evpn_vpws/an3_acx7100-48l.conf), [MA1.1](configuration/conf/eline_epl_evpn_vpws/ma1-1_acx7024.conf) |
| [`eline_epl_l2vpn/`](configuration/conf/eline_epl_l2vpn/) | EPL | BGP L2VPN (Kompella), port-based | [AN3](configuration/conf/eline_epl_l2vpn/an3_acx7100-48l.conf), [MA5](configuration/conf/eline_epl_l2vpn/ma5_mx204.conf) |
| [`eline_evpl_evpn_vpws_edge/`](configuration/conf/eline_evpl_evpn_vpws_edge/) | EVPL | EVPN-VPWS, edge-terminated | [AN3](configuration/conf/eline_evpl_evpn_vpws_edge/an3_acx7100-48l.conf), [MEG1](configuration/conf/eline_evpl_evpn_vpws_edge/meg1_acx7100-32c.conf), [MEG2](configuration/conf/eline_evpl_evpn_vpws_edge/meg2_acx7509.conf) |
| [`eline_evpl_evpn_vpws_sh_fabric/`](configuration/conf/eline_evpl_evpn_vpws_sh_fabric/) | EVPL | EVPN-VPWS, single-homed across fabric | [AN3](configuration/conf/eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l.conf), [AN4](configuration/conf/eline_evpl_evpn_vpws_sh_fabric/an4_acx710.conf) |
| [`eline_evpl_evpn_vpws_mh_e2e/`](configuration/conf/eline_evpl_evpn_vpws_mh_e2e/) | EVPL | EVPN-VPWS, multihomed end-to-end | [AN1](configuration/conf/eline_evpl_evpn_vpws_mh_e2e/an1_mx204.conf), [AN2](configuration/conf/eline_evpl_evpn_vpws_mh_e2e/an2_acx5448.conf), [AN3](configuration/conf/eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l.conf), [MA1.1](configuration/conf/eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024.conf), [MA1.2](configuration/conf/eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024.conf) |
| [`eline_evpl_evpn-fxc_aware_mh/`](configuration/conf/eline_evpl_evpn-fxc_aware_mh/) | EVPL | EVPN-FXC, VLAN-aware multihomed | [MA1.1](configuration/conf/eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024.conf), [MA1.2](configuration/conf/eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024.conf), [MEG1](configuration/conf/eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c.conf), [MEG2](configuration/conf/eline_evpl_evpn-fxc_aware_mh/meg2_acx7509.conf) |
| [`eline_evpl_evpn-fxc_unaware_sh/`](configuration/conf/eline_evpl_evpn-fxc_unaware_sh/) | EVPL | EVPN-FXC, VLAN-unaware single-homed | [AN3](configuration/conf/eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l.conf), [MSE1](configuration/conf/eline_evpl_evpn-fxc_unaware_sh/mse1_mx304.conf) |
| [`eline_evpl_floating_pw/`](configuration/conf/eline_evpl_floating_pw/) | EVPL | Floating pseudowire with vESI / Anycast-SID | [MA1.2](configuration/conf/eline_evpl_floating_pw/ma1-2_acx7024.conf), [MSE1](configuration/conf/eline_evpl_floating_pw/mse1_mx304.conf), [MSE2](configuration/conf/eline_evpl_floating_pw/mse2_mx304.conf) |
| [`eline_evpl_l2ckt_hsb/`](configuration/conf/eline_evpl_l2ckt_hsb/) | EVPL | L2Circuit hot-standby | [AN3](configuration/conf/eline_evpl_l2ckt_hsb/an3_acx7100-48l.conf), [MEG1](configuration/conf/eline_evpl_l2ckt_hsb/meg1_acx7100-32c.conf), [MEG2](configuration/conf/eline_evpl_l2ckt_hsb/meg2_acx7509.conf) |
| [`eline_evpl_l2vpn_e2e/`](configuration/conf/eline_evpl_l2vpn_e2e/) | EVPL | BGP L2VPN (Kompella), end-to-end | [AN3](configuration/conf/eline_evpl_l2vpn_e2e/an3_acx7100-48l.conf), [MA5](configuration/conf/eline_evpl_l2vpn_e2e/ma5_mx204.conf) |
| [`eline_evpl_vpls_fapm_ring_p2p/`](configuration/conf/eline_evpl_vpls_fapm_ring_p2p/) | EVPL | BGP-VPLS with FAPM, ring point-to-point | [MA1.2](configuration/conf/eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024.conf), [MA5](configuration/conf/eline_evpl_vpls_fapm_ring_p2p/ma5_mx204.conf) |

### E-LAN (multipoint) services

| Service folder | MEF service | Technology | Devices |
|---|---|---|---|
| [`elan_ep-lan_evpn_elan/`](configuration/conf/elan_ep-lan_evpn_elan/) | EP-LAN | EVPN-ELAN, port-based | [AN3](configuration/conf/elan_ep-lan_evpn_elan/an3_acx7100-48l.conf), [MA1.2](configuration/conf/elan_ep-lan_evpn_elan/ma1-2_acx7024.conf), [MA5](configuration/conf/elan_ep-lan_evpn_elan/ma5_mx204.conf) |
| [`elan_evp-lan_evpn-elan_bundle/`](configuration/conf/elan_evp-lan_evpn-elan_bundle/) | EVP-LAN | EVPN-ELAN, VLAN-bundle multihomed | [AN3](configuration/conf/elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l.conf), [MEG1](configuration/conf/elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c.conf), [MEG2](configuration/conf/elan_evp-lan_evpn-elan_bundle/meg2_acx7509.conf) |
| [`elan_evp-lan_evpn-elan_vlan-based/`](configuration/conf/elan_evp-lan_evpn-elan_vlan-based/) | EVP-LAN | EVPN-ELAN, VLAN-based multihomed | [AN1](configuration/conf/elan_evp-lan_evpn-elan_vlan-based/an1_mx204.conf), [AN2](configuration/conf/elan_evp-lan_evpn-elan_vlan-based/an2_acx5448.conf), [AN3](configuration/conf/elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l.conf), [MA1.1](configuration/conf/elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024.conf), [MA1.2](configuration/conf/elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024.conf), [MEG1](configuration/conf/elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c.conf), [MEG2](configuration/conf/elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509.conf) |
| [`elan_evp-lan_evpn-elan_type-5/`](configuration/conf/elan_evp-lan_evpn-elan_type-5/) | EVP-LAN | EVPN-ELAN Type-5 with IRB | [AN3](configuration/conf/elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l.conf), [MEG1](configuration/conf/elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c.conf), [MEG2](configuration/conf/elan_evp-lan_evpn-elan_type-5/meg2_acx7509.conf), [MSE1](configuration/conf/elan_evp-lan_evpn-elan_type-5/mse1_mx304.conf) |
| [`elan_evp-lan_vpls_e2e_ms/`](configuration/conf/elan_evp-lan_vpls_e2e_ms/) | EVP-LAN | BGP-VPLS end-to-end, multi-segment | [AN3](configuration/conf/elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l.conf), [MA1.2](configuration/conf/elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024.conf), [MEG2](configuration/conf/elan_evp-lan_vpls_e2e_ms/meg2_acx7509.conf) |

### E-Tree (rooted-multipoint) services

| Service folder | MEF service | Technology | Devices |
|---|---|---|---|
| [`etree_evp-tree_evpn-etree/`](configuration/conf/etree_evp-tree_evpn-etree/) | EVP-Tree | EVPN-ETREE | [MA4](configuration/conf/etree_evp-tree_evpn-etree/ma4_mx204.conf), [MA5](configuration/conf/etree_evp-tree_evpn-etree/ma5_mx204.conf), [MSE1](configuration/conf/etree_evp-tree_evpn-etree/mse1_mx304.conf), [MSE2](configuration/conf/etree_evp-tree_evpn-etree/mse2_mx304.conf) |

### E-Access (access-only) services

| Service folder | MEF service | Technology | Devices |
|---|---|---|---|
| [`eaccess_evpn-vpws_lsw/`](configuration/conf/eaccess_evpn-vpws_lsw/) | E-Access | EVPN-VPWS local-switch handoff | [MA3](configuration/conf/eaccess_evpn-vpws_lsw/ma3_acx7100-48l.conf), [MA5](configuration/conf/eaccess_evpn-vpws_lsw/ma5_mx204.conf) |
| [`eaccess_l2ckt_lsw/`](configuration/conf/eaccess_l2ckt_lsw/) | E-Access | L2Circuit local-switch handoff | [MA3](configuration/conf/eaccess_l2ckt_lsw/ma3_acx7100-48l.conf), [MA5](configuration/conf/eaccess_l2ckt_lsw/ma5_mx204.conf) |

## Related JVDs

* [Metro Ethernet Business Services (EBS)](../metro_ethernet_business_services/)
  — the parent design this JVD extends. Full per-device configurations
  and a snippet library (`configuration/snips/`) live there.
* [Metro EBS JVD landing page](https://www.juniper.net/documentation/us/en/software/jvd/jvd-metro-ebs-03-01/index.html)
* [Metro EBS YouTube overview](https://www.youtube.com/watch?v=dh3qvZMIhXA)
