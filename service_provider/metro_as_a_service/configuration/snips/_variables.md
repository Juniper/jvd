# Snippet variable glossary

All `.conf` files under `junos/` and `evo/` are templates: identifiers that vary between deployments are written
as `$VAR`. Render a snippet by substituting each placeholder with your deployment's value. The placeholders each
snippet uses are listed in its `Variables:` header and in the glossary below. Variable names and meanings follow
the shared JVD snippet vocabulary. Lettered and numbered variables (`_A`, `_B`, `_1`, `_2`) form an ordered set; the
letters and numbers carry no other meaning.

Values left literal on purpose: the class-of-service names (forwarding classes, schedulers, the scheduler map
`SM-5G-SCHEDULER`, classifiers `CL-*` and rewrite rules `RR-*`), the UNI firewall filter names (`f_*`) and the
three-color policer names (`high_policer`, `medium_policer`, `low_policer`) and their rates, the community names other
configuration references by name (`CM-L3VPN-PUB`, `CL-*`, `RR-*`), the MTUs (9102, 9192), `unit 0` of port-based forms, the
TPID `0x88a8`, and the forwarding-profile and firewall-profile settings.

## Routers and identifiers

| Variable | What it is | Example value |
|---|---|---|
| `$LOOPBACK_V4` | Primary per-node IPv4 loopback address; prefixes the route distinguisher of EVPN and E-Tree instances. | `10.0.0.2` |
| `$ROUTER_ID` | Router identifier of an IP VRF, in IPv4 dotted-decimal form. | `10.0.0.6` |
| `$RD` | Complete route distinguisher value (BGP-VPLS, the VLAN-based BGP L2VPN, EVPN Type-5 VRFs). | `61000:13075` |
| `$RD_SUB_ASSIGNED` | Route distinguisher assigned-number subfield (after `$LOOPBACK_V4:` or the literal AS `63535:`). | `14075` |
| `$RT` | Complete route target value (`target:$RT`), in the VLAN-based BGP L2VPN. | `63535:102000` |
| `$RT_AS` | Route target administrator subfield. | `61535` |
| `$RT_ID` | Route target assigned-number subfield. | `13075` |
| `$INSTANCE_NAME` | Identity stem of a service instance: the routing-instance name, its policy-statement and its `${INSTANCE_NAME}_RT` community. | `evpn_group_80_4013` |
| `$BD_NAME` | Name of a VLAN or bridge domain inside a routing instance (MAC-VRF, virtual switch). | `V4000` |
| `$L3VPN_ID` | Service-instance-scoped L3VPN identifier: the tail of the `METRO_L3VPN_${L3VPN_ID}` community name, defined and referenced with the same value. | `4075` |

## Attachment circuits and interfaces

| Variable | What it is | Example value |
|---|---|---|
| `$IFD` | Interface-device identifier (port or aggregate), without a logical unit. | `et-0/0/13` |
| `$UNIT` | Logical-interface unit number, without the parent interface name. | `1` |
| `$AC_IFL` | Whole logical attachment-circuit interface, including its unit (`<port>.<unit>`); port-based services use unit 0. | `et-0/0/13.4075` |
| `$AC_IFL_A` | Attachment-circuit logical interface, one of a lettered set (the two UNIs of one instance or bridge domain). | `ae12.4001` |
| `$AC_IFL_B` | Attachment-circuit logical interface, one of a lettered set (the two UNIs of one instance or bridge domain). | `ae12.4002` |
| `$AC_IFL_1` | Attachment-circuit logical interface of a flexible cross-connect group; `_1`, `_2` order the group members. | `et-0/0/13.4007` |
| `$AC_IFL_2` | Attachment-circuit logical interface of a flexible cross-connect group; `_1`, `_2` order the group members. | `et-0/0/13.4008` |
| `$AC_INTF` | Attachment (access-facing) physical interface, where a form writes the unit separately (`$AC_INTF.$UNIT`). | `et-0/0/28:2` |
| `$AC_INTF_1` | First of the two attachment-circuit ports cross-connected by L2 circuit local switching. | `et-0/0/0` |
| `$AC_INTF_2` | Second of the two attachment-circuit ports cross-connected by L2 circuit local switching. | `et-0/0/51` |
| `$UNIT_1` | Unit number on `$AC_INTF_1` (L2 circuit local switching). | `2500` |
| `$UNIT_2` | Unit number on `$AC_INTF_2` (L2 circuit local switching). | `4082` |
| `$VLAN_UNIT` | Unit number of the attachment circuit on the shared edge port (`$AC_INTF.$VLAN_UNIT`). | `4011` |
| `$VLAN` | A single VLAN identifier. | `4075` |
| `$VLAN_BD` | VLAN identifier of a VLAN or bridge-domain entry and its extended VLAN list. | `4075` |
| `$VLAN_LIST` | VLAN range or list admitted by a `vlan-id-list` unit. | `4013-4014` |
| `$VLAN_OUTER` | Outer (802.1ad, TPID 0x88a8) VLAN tag of a double-tag-capable unit. | `4082` |
| `$INPUT_VID` | VLAN identifier pushed by `input-vlan-map` (normalized service VLAN). | `4009` |
| `$ESI` | Ethernet segment identifier (10 octets) of an all-active multihomed unit; the same on both routers of the segment. | `00:81:10:13:10:10:10:00:00:01` |
| `$DESCRIPTION` | Free-text `description` of a unit. | `"to UNI-A1 "` |
| `$COS_INTF` | Interface a class-of-service binding applies to (`class-of-service interfaces <name>`). | `ae55` |
| `$INPUT_FILTER` | Firewall filter applied as `filter input` on the UNI; names one of the literal UNI filters. | `f_port_based_fam_ccc` |
| `$PS_INTF` | Pseudowire-subscriber interface: the device (`ps22`) in the transport form, a service unit (`ps22.4004`) in the EVPN instance. | `ps22` |
| `$ANCHOR_PIC` | Anchor tunnel PIC (`lt-`) hosting the pseudowire-subscriber device. | `lt-0/0/0` |

## EVPN-VPWS, L2VPN and VPLS

| Variable | What it is | Example value |
|---|---|---|
| `$VPWS_SVC_ID_LOCAL` | EVPN-VPWS local service identifier; the far end uses it as its remote. | `1` |
| `$VPWS_SVC_ID_REMOTE` | EVPN-VPWS remote service identifier; the far end uses it as its local. | `2` |
| `$SVC_ID_LOCAL` | Local service identifier of a VLAN-unaware flexible cross-connect group. | `1` |
| `$SVC_ID_REMOTE` | Remote service identifier of a VLAN-unaware flexible cross-connect group. | `2` |
| `$SVC_ID_LOCAL_A` | Local VPWS service identifier of the first UNI of a VLAN-aware flexible cross-connect or two-UNI instance. | `2` |
| `$SVC_ID_REMOTE_A` | Remote VPWS service identifier of the first UNI. | `1` |
| `$SVC_ID_LOCAL_B` | Local VPWS service identifier of the second UNI. | `22` |
| `$SVC_ID_REMOTE_B` | Remote VPWS service identifier of the second UNI. | `11` |
| `$L2VPN_SITE` | Site name of a BGP L2VPN (Kompella) or E-LAN BGP-VPLS instance. | `r2` |
| `$L2VPN_LOCAL_SITE_ID` | BGP L2VPN local site identifier; the far end uses it as its remote site identifier. | `1102` |
| `$L2VPN_REMOTE_SITE_ID` | BGP L2VPN remote site identifier. | `1119` |
| `$SITE_ID` | Site identifier of an E-LAN BGP-VPLS site. | `1` |
| `$VPLS_SITE` | Site name of a point-to-point BGP-VPLS instance. | `r18` |
| `$VPLS_SITE_ID` | Site identifier of a point-to-point BGP-VPLS site. | `5` |
| `$SITE_RANGE` | Highest site identifier a BGP-VPLS instance accepts (`site-range`). | `2` |
| `$LABEL_BLOCK_SIZE` | Size of the label block a BGP-VPLS site advertises. | `2` |

## L2 circuits

| Variable | What it is | Example value |
|---|---|---|
| `$REMOTE_PE_V4` | Loopback of the remote PE of an L2 circuit (`neighbor`); the primary neighbor of the hot-standby hub. | `1.1.10.10` |
| `$HUB_LOOPBACK` | Hub loopback the PE side of a hot-standby L2 circuit points at. | `10.0.0.2` |
| `$BACKUP_LOOPBACK` | Backup PE loopback (`backup-neighbor`) of the hot-standby hub. | `10.0.0.7` |
| `$VC_ID` | Virtual-circuit identifier of an L2 circuit; the same at both ends. | `10120` |
| `$VC_ID_BACKUP` | Virtual-circuit identifier of the hot-standby backup circuit. | `3333` |
| `$LABEL_IN` | Static incoming MPLS label of a floating pseudowire. | `1000022` |
| `$LABEL_OUT` | Static outgoing MPLS label of a floating pseudowire. | `1000022` |

## IRB, IP VRF and policy

| Variable | What it is | Example value |
|---|---|---|
| `$IRB_UNIT` | IRB unit number (`irb.$IRB_UNIT`). | `4075` |
| `$IRB_ADDR` | IPv4 address with prefix length on an IRB unit: the Layer 3 gateway of a VLAN or bridge domain. | `203.0.113.1/27` |
| `$IRB_MAC` | MAC address configured on an IRB unit. | `00:01:33:44:11:12` |
| `$VGA` | Virtual gateway address of an IRB unit, shared by the routers that serve the VLAN. | `198.51.100.1` |
| `$VG_MAC` | MAC address bound to the IPv4 virtual gateway. | `00:01:33:44:11:11` |
| `$IMPORT_POL` | VRF import policy name (`vrf-import` and its policy-statement). | `PS-METRO_L3VPN_4075-IMPORT` |
| `$EXPORT_POL` | VRF export policy name (`vrf-export` and its policy-statement). | `PS-METRO_L3VPN_4075-EXPORT` |
| `$PREFIX` | IPv4 prefix in a route filter. | `203.0.113.0/24` |
| `$COLOR_COMMUNITY` | Transport-color community an export policy adds (its definition is not in the validated configurations). | `CM-TC-MAP2BRONZE` |
