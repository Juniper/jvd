# Metro as a Service BYOAI — Full Query Menu

The always-current catalog of generation asks for the Metro as a Service JVD. Replace `N` with any count (e.g. `Generate 3 …`). Every service renders on the routers it is validated on, in the `minimum` form.

## Services — point-to-point (E-Line)

- `Generate N EVPN-VPWS E-Line (EPL or EVPL) on an1 and an2` — validated on an1, an2, an3, an4, ma1-1 and ma1-2
- `Generate N EVPN-VPWS E-Line with a per-instance export policy on an3 and meg1` — validated on an3, meg1 and meg2
- `Generate N EVPN-VPWS flexible cross-connect, VLAN-unaware on an3 and mse1` — validated on an3 and mse1
- `Generate N EVPN-VPWS flexible cross-connect, VLAN-aware on ma1-1 and ma1-2` — validated on ma1-1, ma1-2, meg1 and meg2
- `Generate N BGP L2VPN (Kompella) E-Line, port-based on an3 and ma5` — validated on an3 and ma5
- `Generate N BGP L2VPN (Kompella) E-Line, VLAN-based on an3 and ma5` — validated on an3 and ma5
- `Generate N BGP-VPLS point-to-point E-Line on ma1-2 and ma5` — validated on ma1-2 and ma5
- `Generate N L2 circuit static floating pseudowire on ma1-2 and mse1` — validated on ma1-2, mse1 and mse2
- `Generate N EVPN instance on a floating pseudowire headend on mse1 and mse2` — validated on mse1 and mse2
- `Generate N L2 circuit hot-standby E-Line on an3 and meg1` — validated on an3, meg1 and meg2

## Services — multipoint (E-LAN)

- `Generate N EVPN E-LAN, VLAN-based on an1 and an2` — validated on an1, an2, an3, ma1-1, ma1-2, meg1 and meg2
- `Generate N EVPN E-LAN, VLAN-bundle on an3 and meg1` — validated on an3, meg1 and meg2
- `Generate N EVPN E-LAN, port-based (EP-LAN) on an3 and ma1-2` — validated on an3, ma1-2 and ma5
- `Generate N BGP-VPLS E-LAN on an3 and ma1-2` — validated on an3, ma1-2 and meg2

## Services — IRB and IP VRF

- `Generate N EVPN E-LAN with an IRB gateway on an3 and meg1` — validated on an3, meg1, meg2 and mse1
- `Generate N IP VRF with EVPN Type-5 routes on an3 and meg1` — validated on an3, meg1, meg2 and mse1

## Services — rooted multipoint (E-Tree)

- `Generate N EVPN E-Tree on ma4 and ma5` — validated on ma4, ma5, mse1 and mse2

## Services — operator hand-off (Access E-Line)

- `Generate N L2 circuit local switching (E-Access) on ma3` — validated on ma3
- `Generate N EVPN-VPWS local switching (E-Access) on ma3` — validated on ma3
- `Generate N bridge-domain local switching (E-Access) on ma5` — validated on ma5

## Audit / explain

- `Which snippets are validated on mse1?`
- `What does an EVPN-VPWS service need on an3?`
- `Explain the eight-class CoS model and the UNI color-blind policers`
- `Compare the E-Line options: EVPN-VPWS, BGP L2VPN, BGP-VPLS and L2 circuit`
- `What does this library not cover?`

---

Don't see what you need? Describe it and the assistant will tell you whether the Metro as a Service JVD covers it.
