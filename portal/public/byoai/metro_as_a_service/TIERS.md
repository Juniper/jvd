# Configuration form tiers

<!-- GENERATED FROM configuration/snips/_composition.json by the build tooling (generate-tiers). Do not edit by hand: run `JVD_REPO=<checkout> npm run tiers -- --jvd service_provider/metro_as_a_service`. -->

This file tells the assistant which snippet files to include for each service
form at each tier. It is generated from the composition matrix, so every path
below resolves to a real snippet and every device listed is one the form is
validated on.

## What the tiers mean

| Tier | What it includes |
|---|---|
| `minimum` | Only the service construct. Assumes the device already runs the underlay and the overlay the service needs. |
| `self-contained` | Everything the emitted configuration names, resolved recursively for the target device. |
| `as-deployed` | The self-contained set plus the validated baselines this JVD runs on that device. |

A tier never implies that a larger closure is a minimal protocol requirement.
If a form's overlay, variant or dependency cannot be resolved for the target
device, the request fails closed: say so and generate nothing for it.

---

## EVPN-VPWS E-Line (EPL or EVPL)

Family e-line, form evpn-vpws. OS mode MIXED. Attachment: One attachment-circuit logical unit: unit 0 of a CCC port (EPL) or a VLAN CCC unit (EVPL), single-homed or on an all-active ESI..

### eline_epl_evpn_vpws/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_epl_evpn_vpws/ma1-1_acx7024 (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/an1_mx204 (junos)

- `minimum`: `junos/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 (junos)

- `minimum`: `junos/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_sh_fabric/an4_acx710 (junos)

- `minimum`: `junos/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN-VPWS E-Line with a per-instance export policy

Family e-line, form evpn-vpws-export. OS mode EVO. Attachment: One VLAN CCC unit; the instance exports through a policy-statement of the same name..

### eline_evpl_evpn_vpws_edge/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-vpws-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn_vpws_edge/meg1_acx7100-32c (evo)

- `minimum`: `evo/services/evpn-vpws-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn_vpws_edge/meg2_acx7509 (evo)

- `minimum`: `evo/services/evpn-vpws-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## EVPN-VPWS flexible cross-connect, VLAN-unaware

Family e-line, form evpn-fxc-vlan-unaware. OS mode MIXED. Attachment: Two VLAN CCC units bundled in one FXC group with one local/remote service-id pair..

### eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-unaware-2-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2

### eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-unaware-2-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2

---

## EVPN-VPWS flexible cross-connect, VLAN-aware

Family e-line, form evpn-fxc-vlan-aware. OS mode EVO. Attachment: Two VLAN CCC units on an all-active ESI, each with its own vpws-service-id pair..

### eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## BGP L2VPN (Kompella) E-Line, port-based

Family e-line, form l2vpn-kompella-port-based. OS mode MIXED. Attachment: Unit 0 of a CCC port..

### eline_epl_l2vpn/an3_acx7100-48l (evo)

- `minimum`: `evo/services/l2vpn-kompella-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_epl_l2vpn/ma5_mx204 (junos)

- `minimum`: `junos/services/l2vpn-kompella-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## BGP L2VPN (Kompella) E-Line, VLAN-based

Family e-line, form l2vpn-kompella-vlan-based. OS mode MIXED. Attachment: One VLAN CCC unit..

### eline_evpl_l2vpn_e2e/an3_acx7100-48l (evo)

- `minimum`: `evo/services/l2vpn-kompella-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_l2vpn_e2e/ma5_mx204 (junos)

- `minimum`: `junos/services/l2vpn-kompella-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## BGP-VPLS point-to-point E-Line

Family e-line, form bgp-vpls-p2p. OS mode MIXED. Attachment: One VLAN bridge unit in a virtual-switch bridge domain or VLAN..

### eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/bgp-vpls-p2p.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 (junos)

- `minimum`: `junos/services/bgp-vpls-p2p.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## L2circuit static floating pseudowire

Family e-line, form l2circuit-floating-pw. OS mode MIXED. Attachment: Access side: a VLAN CCC unit. Headend: unit 0 of the pseudowire-subscriber transport interface..

### eline_evpl_floating_pw/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/l2circuit-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_floating_pw/mse1_mx304 (junos)

- `minimum`: `junos/services/l2circuit-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_floating_pw/mse2_mx304 (junos)

- `minimum`: `junos/services/l2circuit-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN instance on a floating pseudowire headend

Family e-line, form evpn-floating-pw-headend. OS mode Junos. Attachment: A pseudowire-subscriber service unit on the headend..

### eline_evpl_floating_pw/mse1_mx304 (junos)

- `minimum`: `junos/services/evpn-elan-vlan-based-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$PS_INTF

### eline_evpl_floating_pw/mse2_mx304 (junos)

- `minimum`: `junos/services/evpn-elan-vlan-based-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$PS_INTF

---

## L2circuit hot-standby E-Line

Family e-line, form l2circuit-hot-standby. OS mode EVO. Attachment: Hub: one VLAN CCC unit with a primary and a hot-standby backup neighbor. PE: one VLAN CCC unit with hot-standby-vc-on..

### eline_evpl_l2ckt_hsb/an3_acx7100-48l (evo)

- `minimum`: `evo/services/l2circuit-hsb-hub.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_l2ckt_hsb/meg1_acx7100-32c (evo)

- `minimum`: `evo/services/l2circuit-hsb-pe.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT

### eline_evpl_l2ckt_hsb/meg2_acx7509 (evo)

- `minimum`: `evo/services/l2circuit-hsb-pe.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT

---

## EVPN E-LAN, VLAN-based

Family e-lan, form evpn-elan-vlan-based. OS mode MIXED. Attachment: One VLAN unit per PE, single-homed or on an all-active ESI..

### elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/an1_mx204 (junos)

- `minimum`: `junos/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF.$VLAN_UNIT

### elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 (junos)

- `minimum`: `junos/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF.$VLAN_UNIT

---

## EVPN E-LAN, VLAN-bundle

Family e-lan, form evpn-elan-vlan-bundle. OS mode EVO. Attachment: One unit carrying a VLAN list..

### elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-elan-vlan-bundle.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c (evo)

- `minimum`: `evo/services/evpn-elan-vlan-bundle.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### elan_evp-lan_evpn-elan_bundle/meg2_acx7509 (evo)

- `minimum`: `evo/services/evpn-elan-vlan-bundle.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## EVPN E-LAN, port-based (EP-LAN)

Family e-lan, form evpn-elan-port-based. OS mode MIXED. Attachment: Unit 0 of a port..

### elan_ep-lan_evpn_elan/an3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_ep-lan_evpn_elan/ma1-2_acx7024 (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_ep-lan_evpn_elan/ma5_mx204 (junos)

- `minimum`: `junos/services/evpn-elan-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## BGP-VPLS E-LAN

Family e-lan, form bgp-vpls. OS mode EVO. Attachment: One VLAN bridge unit in a virtual-switch VLAN..

### elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l (evo)

- `minimum`: `evo/services/bgp-vpls.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/bgp-vpls.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-provider-closure-failed: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### elan_evp-lan_vpls_e2e_ms/meg2_acx7509 (evo)

- `minimum`: `evo/services/bgp-vpls.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## EVPN E-LAN with an IRB gateway

Family irb, form evpn-elan-irb. OS mode MIXED. Attachment: One VLAN unit per PE and the IRB unit that routes the VLAN..

### elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-elan-irb.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT

### elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-elan-irb.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT

### elan_evp-lan_evpn-elan_type-5/meg2_acx7509 (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-elan-irb.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT

### elan_evp-lan_evpn-elan_type-5/mse1_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-elan/ri-virtual-switch-bridge-domain-irb-default-gateway-do-not-advertise.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT

---

## IP VRF with EVPN Type-5 routes

Family l3vpn, form l3vpn-evpn-type5. OS mode MIXED. Attachment: The IRB unit of the EVPN E-LAN with an IRB gateway form..

### elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT
  - occurrence-selection-required: policy-statement:$IMPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$IMPORT_POL
  - occurrence-selection-required: policy-statement:$EXPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$EXPORT_POL

### elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c (evo)

- `minimum`: `evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy-rt.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT
  - occurrence-selection-required: policy-statement:$IMPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$IMPORT_POL
  - occurrence-selection-required: policy-statement:$EXPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$EXPORT_POL

### elan_evp-lan_evpn-elan_type-5/meg2_acx7509 (evo)

- `minimum`: `evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy-rt.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT
  - occurrence-selection-required: policy-statement:$IMPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$IMPORT_POL
  - occurrence-selection-required: policy-statement:$EXPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$EXPORT_POL

### elan_evp-lan_evpn-elan_type-5/mse1_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/ri-vrf-evpn-ip-prefix-routes-irb.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT
  - occurrence-selection-required: policy-statement:$IMPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$IMPORT_POL
  - occurrence-selection-required: policy-statement:$EXPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$EXPORT_POL

---

## EVPN E-Tree

Family e-tree, form evpn-etree. OS mode Junos. Attachment: One VLAN bridge unit per PE, marked root or leaf..

### etree_evp-tree_evpn-etree/ma4_mx204 (junos)

- `minimum`: `junos/services/evpn-etree-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### etree_evp-tree_evpn-etree/ma5_mx204 (junos)

- `minimum`: `junos/services/evpn-etree-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### etree_evp-tree_evpn-etree/mse1_mx304 (junos)

- `minimum`: `junos/services/evpn-etree-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### etree_evp-tree_evpn-etree/mse2_mx304 (junos)

- `minimum`: `junos/services/evpn-etree-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## L2circuit local switching (E-Access)

Family e-access, form l2circuit-local-switching. OS mode EVO. Attachment: Two VLAN CCC units on the same PE..

### eaccess_l2ckt_lsw/ma3_acx7100-48l (evo)

- `minimum`: `evo/protocols/l2circuit-lsw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF_1.$UNIT_1
  - occurrence-selection-required: logical-interface:$AC_INTF_2.$UNIT_2

---

## EVPN-VPWS local switching (E-Access)

Family e-access, form evpn-vpws-local-switching. OS mode EVO. Attachment: Two VLAN CCC units on the same PE, each with a vpws-service-id pair..

### eaccess_evpn-vpws_lsw/ma3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-vpws-2-uni-control-word.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B

---

## Bridge-domain local switching (E-Access)

Family e-access, form bridge-domain-local-switching. OS mode Junos. Attachment: Two VLAN bridge units in one bridge domain..

### eaccess_evpn-vpws_lsw/ma5_mx204 (junos)

- `minimum`: `junos/bridge-domains/bridge-domain-local-switch.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B

### eaccess_l2ckt_lsw/ma5_mx204 (junos)

- `minimum`: `junos/bridge-domains/bridge-domain-local-switch.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B

---
