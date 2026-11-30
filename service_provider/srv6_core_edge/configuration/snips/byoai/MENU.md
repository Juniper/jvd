# SP Core and Edge SRv6 BYOAI — Full Query Menu

The always-current catalog of generation asks for the SP Core and Edge SRv6 JVD. Every service renders on the devices it is validated on, in the `minimum` form.

## Services — L3VPN over SRv6

- `Generate L3VPN over SRv6 on FA-0 (IGP metric) with a dynamic µDT46 SID and eBGP to the CE on a direct attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-0 (IGP metric) with a dynamic µDT46 SID and eBGP to the CE on an IRB attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-0 (IGP metric) with a static µDT46 SID and eBGP to the CE on a direct attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-0 (IGP metric) with a static µDT46 SID and eBGP to the CE on an IRB attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-128 (delay) with a dynamic µDT46 SID and eBGP to the CE on a direct attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-128 (delay) with a dynamic µDT46 SID and eBGP to the CE on an IRB attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-128 (delay) with a static µDT46 SID and eBGP to the CE on a direct attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-128 (delay) with a static µDT46 SID and eBGP to the CE on an IRB attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-129 (TE) with a dynamic µDT46 SID and eBGP to the CE on a direct attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-129 (TE) with a dynamic µDT46 SID and eBGP to the CE on an IRB attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-129 (TE) with a static µDT46 SID and eBGP to the CE on a direct attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate L3VPN over SRv6 on FA-129 (TE) with a static µDT46 SID and eBGP to the CE on an IRB attachment on br1` — validated on br1, br2, edge1, edge2, edge3, mse1 and mse2
- `Generate EVPN Type 5 VRF over SRv6 on FA-0 with a dynamic µDT46 SID on edge1` — validated on edge1 and edge2
- `Generate EVPN Type 5 VRF over SRv6 on FA-0 with a dynamic µDT46 SID and eBGP to the CE on edge2` — validated on edge2 and edge3

## Services — EVPN-VPWS over SRv6

- `Generate EVPN-VPWS (E-Line) over SRv6 on FA-0 (IGP metric) with a dynamic µDX2 SID on edge1` — validated on edge1, edge2, edge3, mse1 and mse2
- `Generate EVPN-VPWS (E-Line) over SRv6 on FA-0 (IGP metric) with a static µDX2 SID on edge1` — validated on edge1, edge2, edge3, mse1 and mse2
- `Generate EVPN-VPWS (E-Line) over SRv6 on FA-128 (delay) with a dynamic µDX2 SID on edge1` — validated on edge1, edge2, edge3, mse1 and mse2
- `Generate EVPN-VPWS (E-Line) over SRv6 on FA-128 (delay) with a static µDX2 SID on edge1` — validated on edge1, edge2, edge3, mse1 and mse2
- `Generate EVPN-VPWS (E-Line) over SRv6 on FA-129 (TE) with a dynamic µDX2 SID on edge1` — validated on edge1, edge2, edge3, mse1 and mse2
- `Generate EVPN-VPWS (E-Line) over SRv6 on FA-129 (TE) with a static µDX2 SID on edge1` — validated on edge1, edge2, edge3, mse1 and mse2

## Services — CPE virtual routers

- `Generate CPE virtual router with eBGP to the PE over direct attachments on cpe2` — validated on cpe2 and cpe4
- `Generate CPE virtual router with eBGP to the PE over IRB attachments on cpe2` — validated on cpe2 and cpe4
- `Generate CPE virtual router with eBGP to the PE for an EVPN Type 5 VRF on cpe2` — validated on cpe2

## Transport — SRv6 and IS-IS

- `Generate SRv6 micro-SID blocks and locators of a router on br1` — validated on br1, br2, cr1, cr2, edge1, edge2, edge3, mse1 and mse2
- `Generate IS-IS SRv6 locator advertisement with Flexible Algorithms on br1` — validated on br1, br2, cr1, cr2, edge1, edge2, edge3, mse1 and mse2
- `Generate SRv6 dynamic tunnels for SID resolution over BGP-learned locators on br2` — validated on br2, mse1 and mse2

## Transport — BGP

- `Generate iBGP route reflector group for the SRv6 services on cr1` — validated on cr1 and cr2
- `Generate iBGP session to the route reflectors for the SRv6 services on br1` — validated on br1, br2, edge1, edge2 and edge3
- `Generate Inter-AS Option C multihop eBGP for the SRv6 services on br1` — validated on br1, br2, mse1 and mse2

## Audit / explain

- `Which snippets are validated on edge2?`
- `What does the FA-128 L3VPN with a static SID need on mse1?`
- `Explain how Flexible Algorithm 128 uses the delay metric`
- `Explain inter-AS Option C between the border routers and the MSE routers`
- `Which design features are deactivated in the validated configurations?`
- `What does this library not cover?`

---

Don't see what you need? Describe it and the assistant will tell you whether the SP Core and Edge SRv6 JVD covers it.
