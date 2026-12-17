# Unknown Unicast Discard — 3-Stage Data Center building block

> Per-VLAN discard of unknown-unicast traffic in MAC-VRF `evpn-1` on the ESI-LAG server leaves of the [3-Stage Data Center Update](../../../README.md).

These statements set unknown-unicast forwarding to `drop` for each VLAN of the MAC-VRF `evpn-1`: frames whose destination MAC address is unknown are dropped instead of flooded in the VLAN. They are an addition to the ESI-LAG server leaf configuration of the 3-Stage Data Center Update; apply them to the VLANs of your own `evpn-1` MAC-VRF.

* Platform: the QFX5120 family (QFX5120-32C, QFX5120-48T, QFX5120-48Y, QFX5120-48YM and QFX5120-48S), per the submitted material. The configuration was captured on a QFX5120-48YM.
* Software: captured on Junos OS 27.1I-20261119_dev_common.0.0557, a development build. No validated release was given.

## Configurations

| Configuration | Set format | Role | Platform |
|---|---|---|---|
| [`esi-leaf_qfx5120-48ym.conf`](esi-leaf_qfx5120-48ym.conf) | [`.set`](esi-leaf_qfx5120-48ym.set) | ESI-LAG server leaf | QFX5120-48YM |

The statements cover the 50 VLANs of `evpn-1` in the captured fabric (`vn400`–`vn409`, `vn500`–`vn509`, `vn1400`–`vn1409`, `vn1500`–`vn1509` and `vn2400`–`vn2409`). Both ESI-LAG server leaves carry the same 50 statements; the border and single-homed leaves (QFX5130) do not use them.
