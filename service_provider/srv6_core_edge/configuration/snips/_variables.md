# Snippet variable glossary

All `.conf` files under `junos/` and `evo/` are templates: identifiers that vary between deployments are written as `$VAR`.
Render a snippet by substituting each placeholder with your deployment's value. The placeholders each snippet uses
are listed in its `Variables:` header and in the glossary below. Variable names and meanings follow the shared JVD
snippet vocabulary; names marked **new** are introduced by this library. Numbered variables (`_1`, `_2`, …) form an
ordered set; the numbers carry no other meaning.

Values left literal on purpose: the names of the configuration groups (`GR-*`, `global`, `re0`, `re1`), routing
policies, communities, key chains and firewall filters, which other configuration references by name; the SRv6
locator and block names and their prefixes (the SRv6 stanza of each router is its own snippet); the BGP group names;
the routing-instance names that are the same on every router; the Flex-Algo numbers, metric types and Transport
Class colors; route-distinguisher and route-target values that are the same on every router; static SID values that
are the same on every router; timers, MTUs and port speeds; and the loopback `lo0`. Credentials (passwords and
key-chain secrets) are variables whose example is a placeholder: supply your own.

## System, management and chassis

| Variable | What it is | Example value |
|---|---|---|
| `$AE_DEVICE_COUNT` | Number of aggregated Ethernet devices the chassis creates (`aggregated-devices ethernet device-count`). | `10` |
| `$ENCRYPTED_PASSWORD` | Encrypted (hashed) login password; secret, supplied by the operator (the published value is sanitized). | `"<ENCRYPTED_PASSWORD>"` |
| `$FPC_SLOT` | FPC slot number. | `0` |
| `$GROUP_A` | First configuration-group name of an ordered `apply-groups` list. | `global` |
| `$GROUP_B` | Second configuration-group name of an ordered `apply-groups` list. | `re0` |
| `$GROUP_C` | Third configuration-group name of an ordered `apply-groups` list. | `re1` |
| `$HOST_NAME` | System host name. | `br1` |
| `$KEY_CHAIN_SECRET_1` | **new** Secret of a key in an authentication key chain (`security authentication-key-chains key-chain <name> key <n> secret`). A credential: supply your own. Numbered `_1`, `_2`, … in source order. | `"<KEY_CHAIN_SECRET>"` |
| `$KEY_CHAIN_SECRET_2` | **new** Secret of a key in an authentication key chain (`security authentication-key-chains key-chain <name> key <n> secret`). A credential: supply your own. Numbered `_1`, `_2`, … in source order. | `"<KEY_CHAIN_SECRET>"` |
| `$KEY_CHAIN_SECRET_3` | **new** Secret of a key in an authentication key chain (`security authentication-key-chains key-chain <name> key <n> secret`). A credential: supply your own. Numbered `_1`, `_2`, … in source order. | `"<KEY_CHAIN_SECRET>"` |
| `$MGMT_IFD` | **new** Management interface of the Routing Engine (for example `fxp0`, `em0` or `re0:mgmt-0`). | `re0:mgmt-0` |
| `$MGMT_IFL` | **new** Management logical interface, unit included (for example the SNMP interface). | `fxp0.0` |
| `$MGMT_V4_PFX` | **new** IPv4 address with prefix length on the management interface. | `10.216.160.9/21` |
| `$PIC_PORT_1` | Port number on a PIC whose speed a chassis statement sets (`chassis fpc <n> pic <n> port <n>`). Numbered `_1`, `_2`, … in source order. | `1` |
| `$PIC_PORT_2` | Port number on a PIC whose speed a chassis statement sets (`chassis fpc <n> pic <n> port <n>`). Numbered `_1`, `_2`, … in source order. | `3` |
| `$PIC_SLOT` | PIC slot within an FPC. | `1` |

## Interfaces

| Variable | What it is | Example value |
|---|---|---|
| `$AC_ADDR_V4` | IPv4 address with prefix length on an attachment (access-facing) Layer 3 unit. | `23.23.23.23/24` |
| `$AC_ADDR_V4_1` | IPv4 address with prefix length on an attachment (access-facing) Layer 3 unit. Numbered `_1`, `_2`, … in source order. | `10.0.1.2/30` |
| `$AC_ADDR_V4_2` | IPv4 address with prefix length on an attachment (access-facing) Layer 3 unit. Numbered `_1`, `_2`, … in source order. | `10.1.2.2/30` |
| `$AC_IFL` | Full logical attachment-circuit interface identifier, including its unit. | `et-0/0/12:2.501` |
| `$AC_IFL_1` | Full logical attachment-circuit interface identifier, including its unit. Numbered `_1`, `_2`, … in source order. | `xe-1/0/8.1001` |
| `$AC_IFL_2` | Full logical attachment-circuit interface identifier, including its unit. Numbered `_1`, `_2`, … in source order. | `xe-1/0/10.1001` |
| `$AC_IFL_3` | Full logical attachment-circuit interface identifier, including its unit. Numbered `_1`, `_2`, … in source order. | `xe-1/1/0.1001` |
| `$AC_IFL_A` | Attachment-circuit logical interface, one of a lettered set. | `ae2.1` |
| `$AC_IFL_B` | Full logical attachment-circuit interface identifier, including its unit. | `xe-2/3/1.1` |
| `$AC_INTF` | Attachment (access-facing) physical interface. | `xe-0/0/3:0.101` |
| `$AE_BFD_PEER_V6` | **new** IPv6 address of the remote end of a LAG micro-BFD session (`bfd-liveness-detection neighbor` under `aggregated-ether-options`); here the loopback of the peer router. | `2001:db8:bad:cafe::1006:42` |
| `$AE_BUNDLE` | Aggregated Ethernet interface (`ae<n>`), as configured and as its member ports name it (`802.3ad`). | `ae2` |
| `$CORE_INTF` | Core- or fabric-facing interface; numbered `_1`, `_2`, … it is a logical interface (with unit) in a per-device form, in source order. | `et-0/0/12:2.10` |
| `$CORE_V6_ADDR` | IPv6 address with prefix length on a core- or fabric-facing point-to-point link. | `2001:db8:beef::3660:36/120` |
| `$DESCRIPTION` | Free-text `description` of an interface, unit or BGP neighbor. | `TO-CR1` |
| `$DESCRIPTION_1` | Free-text `description` of an interface, unit or BGP neighbor. Numbered `_1`, `_2`, … in source order. | `CR1` |
| `$DESCRIPTION_2` | Free-text `description` of an interface, unit or BGP neighbor. Numbered `_1`, `_2`, … in source order. | `CR2` |
| `$DESCRIPTION_3` | Free-text `description` of an interface, unit or BGP neighbor. Numbered `_1`, `_2`, … in source order. | `AN3` |
| `$DESCRIPTION_4` | Free-text `description` of an interface, unit or BGP neighbor. Numbered `_1`, `_2`, … in source order. | `AN1` |
| `$DESCRIPTION_5` | Free-text `description` of an interface, unit or BGP neighbor. Numbered `_1`, `_2`, … in source order. | `AN2` |
| `$ESI` | Ethernet segment identifier (10 octets) of a multihomed interface. | `00:11:11:11:11:11:11:11:14:e9` |
| `$IFD` | Interface-device identifier, excluding a logical unit. | `et-0/0/19` |
| `$IRB_ADDR` | IPv4 address with prefix length on an IRB unit: the Layer 3 gateway of a VLAN or bridge domain. | `10.101.6.1/30` |
| `$IRB_IFL` | IRB logical interface (`irb.<unit>`): the Layer 3 interface of a VLAN or bridge domain, or a VRF member. | `irb.601` |
| `$IRB_UNIT` | irb.X unit number for IRB integration. | `101` |
| `$LACP_SYS_ID` | LACP system ID of an aggregated Ethernet bundle, shared by the multihoming peers of an ESI-LAG. | `00:00:00:00:00:01` |
| `$LOOPBACK_ALT_V4_PFX` | Additional lo0 IPv4 address with prefix length, besides the primary (design) and management loopbacks. | `194.2.1.1/32` |
| `$LOOPBACK_IFL` | Loopback logical interface (`lo0.<unit>`) listed in a routing instance. | `lo0.501` |
| `$LOOPBACK_V4_PFX` | IPv4 address with prefix length on a loopback unit. | `192.168.6.1/32` |
| `$LOOPBACK_V4_PFX_1` | IPv4 address with prefix length on a loopback unit. Numbered `_1`, `_2`, … in source order. | `127.0.0.64/32` |
| `$LOOPBACK_V4_PFX_2` | IPv4 address with prefix length on a loopback unit. Numbered `_1`, `_2`, … in source order. | `10.255.164.46/32` |
| `$LOOPBACK_V6_PFX` | IPv6 address with prefix length on a loopback unit. | `abcd::10:255:164:46/128` |
| `$UNIT` | Logical-interface unit number, without the parent interface name. | `10` |
| `$VLAN` | A single VLAN identifier. | `10` |
| `$VLAN_BD` | VLAN identifier (`vlan-id`) of a VLAN or bridge-domain entry. | `101` |
| `$VLAN_NAME` | Name of a VLAN under `vlans`, as defined and as referenced by a trunk member. | `BD-L3VPN-IRB-STATIC-FA000-1` |

## IS-IS, SRv6 and routing options

| Variable | What it is | Example value |
|---|---|---|
| `$ASN` | Local device autonomous-system number. | `65001` |
| `$CLUSTER_ID` | Route-reflector cluster identifier (`cluster`) of an iBGP group. | `100.0.0.56` |
| `$ISIS_NET` | ISIS NET (area + system-id) configured on lo0. | `47.0005.80ff.f800.0000.0108.0001.0102.5516.4046.00` |
| `$LOCATOR_SUPERNET_1` | **new** IPv6 aggregate route that summarizes SRv6 locators (blocks of the 5f00::/16 locator space). Numbered `_1`, `_2`, … in source order. | `5f00:0::/32` |
| `$LOCATOR_SUPERNET_2` | **new** IPv6 aggregate route that summarizes SRv6 locators (blocks of the 5f00::/16 locator space). Numbered `_1`, `_2`, … in source order. | `5f00:a0::/32` |
| `$LOCATOR_SUPERNET_3` | **new** IPv6 aggregate route that summarizes SRv6 locators (blocks of the 5f00::/16 locator space). Numbered `_1`, `_2`, … in source order. | `5f00:b0::/32` |
| `$LOOPBACK_SUPERNET` | IPv4 aggregate that contains the deployment's loopback `/32` addresses (loopback route-leak match). | `2001:db8:bad:cafe::1000:0/100` |
| `$LOOPBACK_V6` | This PE's lo0 IPv6. | `2001:db8:bad:cafe::1000:36` |
| `$PPLB_NAME` | Name of the per-packet load-balancing policy exported to the forwarding table. | `PS-LOAD-BALANCE` |
| `$RD_SEED_AUTO` | Seed for automatic Route Distinguisher generation. | `8.8.8.8` |
| `$ROUTER_ID` | Complete router identifier in IPv4 dotted-decimal form. | `10.255.164.46` |
| `$ROUTE_TAG` | **new** Route tag that a routing policy sets or matches (`tag`). | `65001` |
| `$ROUTE_TAG2` | **new** Second route tag of an aggregate route (`tag2`). | `0` |

## BGP

| Variable | What it is | Example value |
|---|---|---|
| `$ASN_INTER_AS` | Autonomous-system number of the inter-AS eBGP peers (the other AS of the design). | `65000` |
| `$IBGP_PEER_V6` | **new** IPv6 address of an internal BGP neighbor (a loopback): a route reflector, a route-reflector client or another iBGP peer of the same AS. | `2001:db8:bad:cafe::1000:31` |
| `$IBGP_PEER_V6_1` | **new** IPv6 address of an internal BGP neighbor (a loopback): a route reflector, a route-reflector client or another iBGP peer of the same AS. Numbered `_1`, `_2`, … in source order. | `2001:db8:bad:cafe::1000:56` |
| `$IBGP_PEER_V6_2` | **new** IPv6 address of an internal BGP neighbor (a loopback): a route reflector, a route-reflector client or another iBGP peer of the same AS. Numbered `_1`, `_2`, … in source order. | `2001:db8:bad:cafe::1000:31` |
| `$IBGP_PEER_V6_3` | **new** IPv6 address of an internal BGP neighbor (a loopback): a route reflector, a route-reflector client or another iBGP peer of the same AS. Numbered `_1`, `_2`, … in source order. | `2001:db8:bad:cafe::1006:42` |
| `$IBGP_PEER_V6_4` | **new** IPv6 address of an internal BGP neighbor (a loopback): a route reflector, a route-reflector client or another iBGP peer of the same AS. Numbered `_1`, `_2`, … in source order. | `2001:db8:bad:cafe::1006:48` |
| `$IBGP_PEER_V6_5` | **new** IPv6 address of an internal BGP neighbor (a loopback): a route reflector, a route-reflector client or another iBGP peer of the same AS. Numbered `_1`, `_2`, … in source order. | `2001:db8:bad:cafe::1006:98` |
| `$INTER_AS_LOCAL_V6` | **new** Local IPv6 address (`local-address`) of an inter-AS eBGP session; here the address of the inter-AS link. | `2001:db8:beef::3660:36` |
| `$INTER_AS_PEER_V6` | **new** IPv6 address of an inter-AS eBGP neighbor in the other autonomous system of the design (Option C); here the address of the peer on the inter-AS link. | `2001:db8:beef::3660:60` |
| `$NEXT_HOP_V6` | Explicit IPv6 next hop set by a routing policy. | `2001:db8:bad:cafe::1000:36` |

## Services: L3VPN, EVPN-VPWS and the CPE routing instances

| Variable | What it is | Example value |
|---|---|---|
| `$ASN_CUSTOMER` | Customer-facing BGP peer autonomous-system number. | `65002` |
| `$BD_NAME` | Name of a VLAN or bridge domain inside a routing instance (MAC-VRF or virtual switch), as defined and as a trunk member references it. | `BD-EVPN-VPWS-SA-STATIC-FA000-1` |
| `$BGP_GROUP` | Name of a BGP peer group. | `TO-RT8` |
| `$BGP_GROUP_1` | Name of a BGP peer group. Numbered `_1`, `_2`, … in source order. | `TO-AN2` |
| `$BGP_GROUP_2` | Name of a BGP peer group. Numbered `_1`, `_2`, … in source order. | `TO-AN3` |
| `$CE_PEER_V4` | IPv4 address of a VRF eBGP neighbor on the customer or external side. | `13.1.6.2` |
| `$CE_PEER_V4_1` | IPv4 address of a VRF eBGP neighbor on the customer or external side. Numbered `_1`, `_2`, … in source order. | `10.1.2.1` |
| `$CE_PEER_V4_2` | IPv4 address of a VRF eBGP neighbor on the customer or external side. Numbered `_1`, `_2`, … in source order. | `10.1.3.1` |
| `$INSTANCE_NAME` | Identity stem of a service instance. | `EVPN-VPWS-AA-DYN-FA000-1` |
| `$MICRO_DX2_SID` | **new** Static µDX2 SID function value of an EVPN-VPWS instance (`source-packet-routing srv6 locator <name> micro-dx2-sid <value>`). | `63901` |
| `$PE_LOCAL_V4` | Local IPv4 address (`local-address`) of a VRF eBGP session toward the customer or external side. | `13.1.6.1` |
| `$PE_LOCAL_V4_1` | Local IPv4 address (`local-address`) of a VRF eBGP session toward the customer or external side. Numbered `_1`, `_2`, … in source order. | `10.1.2.2` |
| `$PE_LOCAL_V4_2` | Local IPv4 address (`local-address`) of a VRF eBGP session toward the customer or external side. Numbered `_1`, `_2`, … in source order. | `10.1.3.2` |
| `$RD_SUB_ADMIN` | Route Distinguisher Administrator subfield. | `100.0.0.36` |
| `$RD_SUB_ASSIGNED` | Route Distinguisher Assigned Number subfield. | `3001` |
| `$RT_ID` | Route Target Assigned Number subfield. | `3001` |
| `$VPWS_SVC_ID_LOCAL` | EVPN-VPWS local service-id. | `1` |
| `$VPWS_SVC_ID_REMOTE` | EVPN-VPWS remote service-id. | `2` |
