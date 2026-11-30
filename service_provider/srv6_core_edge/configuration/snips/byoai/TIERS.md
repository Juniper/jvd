# Configuration form tiers

<!-- GENERATED FROM configuration/snips/_composition.json by the build tooling (generate-tiers). Do not edit by hand: run `JVD_REPO=<checkout> npm run tiers -- --jvd service_provider/srv6_core_edge`. -->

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

## L3VPN over SRv6 on FA-0 (IGP metric) with a dynamic µDT46 SID and eBGP to the CE on a direct attachment

Family l3vpn, form l3vpn-fa000-dynamic-sid. OS mode MIXED. Attachment: The attachment-circuit unit toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-edge2-edge3.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-edge2-edge3.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-0 (IGP metric) with a dynamic µDT46 SID and eBGP to the CE on an IRB attachment

Family l3vpn, form l3vpn-fa000-dynamic-sid-irb. OS mode MIXED. Attachment: The IRB unit and its bridge domain toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-0 (IGP metric) with a static µDT46 SID and eBGP to the CE on a direct attachment

Family l3vpn, form l3vpn-fa000-static-sid. OS mode MIXED. Attachment: The attachment-circuit unit toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-edge1.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-edge3.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-ebgp-ce-br-edge-mse.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-0 (IGP metric) with a static µDT46 SID and eBGP to the CE on an IRB attachment

Family l3vpn, form l3vpn-fa000-static-sid-irb. OS mode MIXED. Attachment: The IRB unit and its bridge domain toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-128 (delay) with a dynamic µDT46 SID and eBGP to the CE on a direct attachment

Family l3vpn, form l3vpn-fa128-dynamic-sid. OS mode MIXED. Attachment: The attachment-circuit unit toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-128 (delay) with a dynamic µDT46 SID and eBGP to the CE on an IRB attachment

Family l3vpn, form l3vpn-fa128-dynamic-sid-irb. OS mode MIXED. Attachment: The IRB unit and its bridge domain toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-128 (delay) with a static µDT46 SID and eBGP to the CE on a direct attachment

Family l3vpn, form l3vpn-fa128-static-sid. OS mode MIXED. Attachment: The attachment-circuit unit toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-128 (delay) with a static µDT46 SID and eBGP to the CE on an IRB attachment

Family l3vpn, form l3vpn-fa128-static-sid-irb. OS mode MIXED. Attachment: The IRB unit and its bridge domain toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa128-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-129 (TE) with a dynamic µDT46 SID and eBGP to the CE on a direct attachment

Family l3vpn, form l3vpn-fa129-dynamic-sid. OS mode MIXED. Attachment: The attachment-circuit unit toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-129 (TE) with a dynamic µDT46 SID and eBGP to the CE on an IRB attachment

Family l3vpn, form l3vpn-fa129-dynamic-sid-irb. OS mode MIXED. Attachment: The IRB unit and its bridge domain toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-dynamic-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-129 (TE) with a static µDT46 SID and eBGP to the CE on a direct attachment

Family l3vpn, form l3vpn-fa129-static-sid. OS mode MIXED. Attachment: The attachment-circuit unit toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## L3VPN over SRv6 on FA-129 (TE) with a static µDT46 SID and eBGP to the CE on an IRB attachment

Family l3vpn, form l3vpn-fa129-static-sid-irb. OS mode MIXED. Attachment: The IRB unit and its bridge domain toward the CE, the VRF loopback unit, the configuration group GR-L3VPN and the SRv6 locator of the Flex-Algo..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### br2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa129-static-micro-dt46-sid-irb-ebgp-ce.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: group:GR-L3VPN
  - occurrence-selection-required: logical-interface:$IRB_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## EVPN Type 5 VRF over SRv6 on FA-0 with a dynamic µDT46 SID

Family l3vpn, form l3vpn-evpn-type-5. OS mode Junos. Attachment: The attachment-circuit unit, the configuration group GR-L3VPN and the FA-0 SRv6 locator..

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-evpn-type-5-dynamic-micro-dt46-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-evpn-type-5-dynamic-micro-dt46-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## EVPN Type 5 VRF over SRv6 on FA-0 with a dynamic µDT46 SID and eBGP to the CE

Family l3vpn, form l3vpn-evpn-type-5-ebgp-ce. OS mode Junos. Attachment: The attachment-circuit unit toward the CE, the configuration group GR-L3VPN and the FA-0 SRv6 locator..

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-evpn-type-5-dynamic-micro-dt46-sid-ebgp-ce-edge2.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/l3vpn/l3vpn-srv6-fa000-evpn-type-5-dynamic-micro-dt46-sid-ebgp-ce-edge3.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$LOOPBACK_IFL

---

## EVPN-VPWS (E-Line) over SRv6 on FA-0 (IGP metric) with a dynamic µDX2 SID

Family evpn-vpws, form evpn-vpws-fa000-dynamic-sid. OS mode Junos. Attachment: The attachment-circuit unit (VLAN CCC, with its Ethernet segment for multihoming) and the SRv6 locator of the Flex-Algo..

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN-VPWS (E-Line) over SRv6 on FA-0 (IGP metric) with a static µDX2 SID

Family evpn-vpws, form evpn-vpws-fa000-static-sid. OS mode Junos. Attachment: The attachment-circuit unit (VLAN CCC, with its Ethernet segment for multihoming) and the SRv6 locator of the Flex-Algo..

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa000-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN-VPWS (E-Line) over SRv6 on FA-128 (delay) with a dynamic µDX2 SID

Family evpn-vpws, form evpn-vpws-fa128-dynamic-sid. OS mode Junos. Attachment: The attachment-circuit unit (VLAN CCC, with its Ethernet segment for multihoming) and the SRv6 locator of the Flex-Algo..

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN-VPWS (E-Line) over SRv6 on FA-128 (delay) with a static µDX2 SID

Family evpn-vpws, form evpn-vpws-fa128-static-sid. OS mode Junos. Attachment: The attachment-circuit unit (VLAN CCC, with its Ethernet segment for multihoming) and the SRv6 locator of the Flex-Algo..

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa128-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN-VPWS (E-Line) over SRv6 on FA-129 (TE) with a dynamic µDX2 SID

Family evpn-vpws, form evpn-vpws-fa129-dynamic-sid. OS mode Junos. Attachment: The attachment-circuit unit (VLAN CCC, with its Ethernet segment for multihoming) and the SRv6 locator of the Flex-Algo..

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-dynamic-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN-VPWS (E-Line) over SRv6 on FA-129 (TE) with a static µDX2 SID

Family evpn-vpws, form evpn-vpws-fa129-static-sid. OS mode Junos. Attachment: The attachment-circuit unit (VLAN CCC, with its Ethernet segment for multihoming) and the SRv6 locator of the Flex-Algo..

### edge1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge2_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### edge3_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse1_mx480 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### mse2_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/evpn-vpws-srv6-fa129-static-micro-dx2-sid.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## CPE virtual router with eBGP to the PE over direct attachments

Family cpe, form cpe-vr-ebgp. OS mode Junos. Attachment: The CPE attachment units toward the PE and the export policy EXPORT-TO-EBGP..

### cpe2_mx240 (junos)

- `minimum`: `junos/routing-instances/virtual-router/vr-ebgp-3-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2
  - occurrence-selection-required: logical-interface:$AC_IFL_3

### cpe4_mx240 (junos)

- `minimum`: `junos/routing-instances/virtual-router/vr-ebgp-3-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2
  - occurrence-selection-required: logical-interface:$AC_IFL_3

---

## CPE virtual router with eBGP to the PE over IRB attachments

Family cpe, form cpe-vr-ebgp-irb. OS mode Junos. Attachment: The IRB units and bridge domains toward the PE and the export policy EXPORT-TO-EBGP..

### cpe2_mx240 (junos)

- `minimum`: `junos/routing-instances/virtual-router/vr-ebgp-irb-3-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2
  - occurrence-selection-required: logical-interface:$AC_IFL_3

### cpe4_mx240 (junos)

- `minimum`: `junos/routing-instances/virtual-router/vr-ebgp-irb-3-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2
  - occurrence-selection-required: logical-interface:$AC_IFL_3

---

## CPE virtual router with eBGP to the PE for an EVPN Type 5 VRF

Family cpe, form cpe-vr-ebgp-evpn-type-5. OS mode Junos. Attachment: The CPE attachment units toward the PE and the export policy EXPORT-TO-EBGP..

### cpe2_mx240 (junos)

- `minimum`: `junos/routing-instances/virtual-router/vr-ebgp-evpn-t5-2-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2

---

## SRv6 micro-SID blocks and locators of a router

Family transport, form srv6-locators. OS mode MIXED. Attachment: The configuration group GR-SRV6, which the stanza applies; the locator prefixes are those of the router..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/routing-options/srv6-locators-br1.conf`
- `self-contained`: the above plus `evo/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### br2_mx304 (junos)

- `minimum`: `junos/routing-options/srv6-locators-br2.conf`
- `self-contained`: the above plus `junos/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### cr1_mx10004 (junos)

- `minimum`: `junos/routing-options/srv6-locators-cr1.conf`
- `self-contained`: the above plus `junos/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### cr2_mx2010 (junos)

- `minimum`: `junos/routing-options/srv6-locators-cr2.conf`
- `self-contained`: the above plus `junos/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge1_mx480 (junos)

- `minimum`: `junos/routing-options/srv6-locators-edge1.conf`
- `self-contained`: the above plus `junos/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge2_mx480 (junos)

- `minimum`: `junos/routing-options/srv6-locators-edge2.conf`
- `self-contained`: the above plus `junos/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge3_mx480 (junos)

- `minimum`: `junos/routing-options/srv6-locators-edge3.conf`
- `self-contained`: the above plus `junos/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### mse1_mx480 (junos)

- `minimum`: `junos/routing-options/srv6-locators-mse1.conf`
- `self-contained`: the above plus `junos/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### mse2_mx304 (junos)

- `minimum`: `junos/routing-options/srv6-locators-mse2.conf`
- `self-contained`: the above plus `junos/groups/gr-srv6.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

---

## IS-IS SRv6 locator advertisement with Flexible Algorithms

Family transport, form isis-srv6. OS mode MIXED. Attachment: The SRv6 locators of the router and the Flex-Algo definitions..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/protocols/isis-srv6-3003-locators-5-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### br2_mx304 (junos)

- `minimum`: `junos/protocols/isis-srv6-3-locators-5-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### cr1_mx10004 (junos)

- `minimum`: `junos/protocols/isis-srv6-3-locators-5-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### cr2_mx2010 (junos)

- `minimum`: `junos/protocols/isis-srv6-3-locators-5-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge1_mx480 (junos)

- `minimum`: `junos/protocols/isis-srv6-3003-locators-2-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge2_mx480 (junos)

- `minimum`: `junos/protocols/isis-srv6-3003-locators-2-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge3_mx480 (junos)

- `minimum`: `junos/protocols/isis-srv6-3003-locators-2-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### mse1_mx480 (junos)

- `minimum`: `junos/protocols/isis-srv6-3-locators-2-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### mse2_mx304 (junos)

- `minimum`: `junos/protocols/isis-srv6-3-locators-2-flex-algorithms.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

---

## SRv6 dynamic tunnels for SID resolution over BGP-learned locators

Family transport, form srv6-dynamic-tunnels. OS mode Junos. Attachment: The IPv6 loopback that sources the tunnels..

### br2_mx304 (junos)

- `minimum`: `junos/routing-options/dynamic-tunnels-srv6-br2.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### mse1_mx480 (junos)

- `minimum`: `junos/routing-options/dynamic-tunnels-srv6-mse1-mse2.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### mse2_mx304 (junos)

- `minimum`: `junos/routing-options/dynamic-tunnels-srv6-mse1-mse2.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

---

## iBGP route reflector group for the SRv6 services

Family bgp, form bgp-route-reflector. OS mode Junos. Attachment: The global BGP settings of the router, which apply the configuration group GR-BGP, and the IPv6 loopback..

### cr1_mx10004 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ibgp-rr-clients-srv6.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### cr2_mx2010 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ibgp-rr-clients-srv6.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

---

## iBGP session to the route reflectors for the SRv6 services

Family bgp, form bgp-rr-client. OS mode MIXED. Attachment: The global BGP settings of the router, which apply the configuration group GR-BGP, and the IPv6 loopback..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/protocols/bgp-group-gr-ibgp-to-rr-srv6-br1-br2.conf`
- `self-contained`: the above plus `evo/policy-options/community/rt-srv6.conf`, `evo/policy-options/policy-statement/ps-ibgp-srv6-imp.conf`, `evo/policy-options/policy-statement/ps-vpn-srv6-br1-cr1-cr2.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### br2_mx304 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ibgp-to-rr-srv6-br1-br2.conf`
- `self-contained`: the above plus `junos/policy-options/community/rt-srv6.conf`, `junos/policy-options/policy-statement/ps-ibgp-srv6-imp.conf`, `junos/policy-options/policy-statement/ps-vpn-srv6-br2.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge1_mx480 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ibgp-to-rr-srv6-edge1-edge2-edge3.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge2_mx480 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ibgp-to-rr-srv6-edge1-edge2-edge3.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### edge3_mx480 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ibgp-to-rr-srv6-edge1-edge2-edge3.conf`
- `self-contained`: the above — it names nothing further
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

---

## Inter-AS Option C multihop eBGP for the SRv6 services

Family bgp, form bgp-inter-as-option-c. OS mode MIXED. Attachment: The global BGP settings of the router, which apply the configuration group GR-BGP, the inter-AS link unit and the import, export and next-hop policies the group names..

### br1_ptx10002-36qdd (evo)

- `minimum`: `evo/protocols/bgp-group-gr-ebgp-as65000-srv6.conf`
- `self-contained`: the above plus `evo/policy-options/community/cm-loopback-65000.conf`, `evo/policy-options/community/cm-loopback-65001.conf`, `evo/policy-options/community/cm-no-advertise.conf`, `evo/policy-options/community/cm-test1-br1-br2.conf`, `evo/policy-options/community/cm-test2-br1-br2.conf`, `evo/policy-options/community/rt-srv6.conf`, `evo/policy-options/policy-statement/ps-ebgp-imp-br1-br2.conf`, `evo/policy-options/policy-statement/ps-ebgp-nhs.conf`, `evo/policy-options/policy-statement/ps-ebgp-srv6-exp-br1-br2.conf`
- `as-deployed`: the self-contained set plus the other snippets validated on this device.

### br2_mx304 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ebgp-as65000-srv6.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: community:CM-TEST1
  - occurrence-selection-required: community:CM-TEST2

### mse1_mx480 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ebgp-as65001-srv6-mse1.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: community:CM-TEST1
  - occurrence-selection-required: community:CM-TEST2

### mse2_mx304 (junos)

- `minimum`: `junos/protocols/bgp-group-gr-ebgp-as65001-srv6-mse2.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: community:CM-TEST1
  - occurrence-selection-required: community:CM-TEST2

---
