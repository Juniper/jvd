# Auto-fill Defaults — Metro as a Service

This file is part of the [BYOAI](README.md) corpus. It lists the values the assistant uses when the user does not supply
one. Every value is taken from the snippet headers and the device configurations of this JVD. Bundled into
`jvd-maas-snips.md` by `regenerate-bundle.sh`.

## Device inventory

Each router was captured once per service test; the configuration file of a router in a service folder is
`configuration/conf/<service>/<router>.conf`.

| Router | OS | Role | Loopback (RD prefix) |
|---|---|---|---|
| an1_mx204 | Junos | Access Node (AN) | 10.0.0.0 |
| an2_acx5448 | Junos | Access Node (AN) | 10.0.0.1 |
| an3_acx7100-48l | EVO | Access Node (AN) | 10.0.0.2 |
| an4_acx710 | Junos | Access Node (AN) | 10.0.0.3 |
| ma1-1_acx7024 | EVO | Metro Access (MA) | 10.0.0.17 |
| ma1-2_acx7024 | EVO | Metro Access (MA) | 10.0.0.18 |
| ma3_acx7100-48l | EVO | Metro Access (MA) | 10.0.0.15 |
| ma4_mx204 | Junos | Metro Access (MA) | 10.0.0.16 |
| ma5_mx204 | Junos | Metro Access (MA) | 10.0.0.19 |
| meg1_acx7100-32c | EVO | Metro Edge Gateway (MEG) | 10.0.0.6 |
| meg2_acx7509 | EVO | Metro Edge Gateway (MEG) | 10.0.0.7 |
| mse1_mx304 | Junos | Multi-Services Edge (MSE) | 10.0.0.10 |
| mse2_mx304 | Junos | Multi-Services Edge (MSE) | 10.0.0.11 |

Device-choice shortcuts: EVO = an3, ma1-1, ma1-2, ma3, meg1, meg2; Junos = an1, an2, an4, ma4, ma5, mse1, mse2.

## First validated instance per service

| Service | Instance name (`$INSTANCE_NAME`) | Routers |
|---|---|---|
| EVPN-VPWS E-Line (EPL) | `MEF_EVPN_VPWS_PORT_BASED` | an3, ma1-1 |
| EVPN-VPWS E-Line (EVPL) | `evpn_group_30_4009`, `evpn_group_20_4010` | an1, an2, ma1-2; an4 |
| EVPN-VPWS with export policy | `evpn_group_edge_4000` | an3, meg1, meg2 |
| EVPN flexible cross-connect, VLAN-unaware | `evpn_group_4007` | an3, mse1 |
| EVPN flexible cross-connect, VLAN-aware | `evpn_vpws_fxc_aware` | ma1-1, ma1-2, meg1, meg2 |
| BGP L2VPN, port-based / VLAN-based | `MEF_L2VPN_PORT_BASED` / `l2vpn_group_200` | an3, ma5 |
| BGP-VPLS point-to-point | `vpls_group_4005` | ma1-2, ma5 |
| EVPN on a floating pseudowire headend | `4004-evpn-floating-pw` | mse1, mse2 |
| EVPN E-LAN, VLAN-based | `evpn_group_90_4011` | an1, an2, an3, ma1-1, ma1-2, meg1, meg2 |
| EVPN E-LAN, VLAN-bundle | `evpn_group_80_4013` | an3, meg1, meg2 |
| EVPN E-LAN, port-based | `MEF_EVPN_ELAN_PORT_BASED` | an3, ma1-2, ma5 |
| BGP-VPLS E-LAN | `vpls_group_103_4012` | an3, ma1-2, meg2 |
| EVPN E-LAN with IRB / IP VRF with Type-5 | `evpn_group_60_4075` / `METRO_L3VPN_4075` | an3, meg1, meg2, mse1 |
| EVPN E-Tree | `evpn_group_80_4080` | ma4, ma5, mse1, mse2 |
| EVPN-VPWS local switching | `lsw_evpn_vpws_group_90_4082` | ma3 |

Numbering for N services: increment the trailing number of the instance name, the VLAN, the unit and the route
distinguisher and route target numbers by 1 per service; keep the router's loopback and port.

## Identifiers

| Item | Default | Rule |
|---|---|---|
| Route distinguisher (EVPN, E-Tree) | `$LOOPBACK_V4:$RD_SUB_ASSIGNED`, e.g. `10.0.0.18:4014` | per router (its own loopback) |
| Route distinguisher (BGP-VPLS, EVPL L2VPN) | `$RD`, e.g. `63535:1894012`, `10.0.0.18:44444` | per router |
| Route distinguisher (EPL L2VPN) | `63535:$RD_SUB_ASSIGNED` | per router |
| Route target | `target:$RT_AS:$RT_ID`, e.g. `63535:4014` | the same on every router of the service |
| VPWS service identifiers | local `1`, remote `2` | swapped at the far end |
| L2VPN site identifiers | local `1102`, remote `1119` | swapped at the far end |
| ESI (all-active) | `$ESI`, e.g. `00:81:10:13:10:10:10:00:00:01` | the same on both routers of a multihomed segment |
| Attachment unit | `$AC_IFL` = port.unit; unit = VLAN for VLAN-based services, `0` for port-based | |
| Virtual-circuit ID (L2 circuit) | e.g. `2006`, backup `3333` | the same at both ends |

## Class of service and filters (literal — JVD constants)

Forwarding classes, classifiers (`CL-8021P`, `CL-MPLS`), rewrite rules (`RR-8021P`, `RR-MPLS`), the scheduler map
`SM-5G-SCHEDULER`, the UNI filters (`f_vlan-based_fam_ccc`, `f_elan-evpn`, …) and the three-color policers
(`high_policer`, `medium_policer`, `low_policer`) are literal names: keep them as the snippets write them. `$INPUT_FILTER`
names the filter the service's UNI uses.

## Missing values

If a value the selected snips need is not listed here and the user did not supply it, ask for it — every missing value in one batch — then generate. A credential may instead take the angle-bracket placeholder shown in the snip header. Never invent a value, and never answer a missing value with the "I cannot generate this from the snip library" refusal: that sentence is reserved for a service, form or device the library does not contain.
