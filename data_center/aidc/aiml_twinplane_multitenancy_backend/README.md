# AI Data Center Twin Plane and Multitenancy Fabric with NVIDIA HGX B300 GPU Servers

> Validated twin-plane GPU Backend fabric for NVIDIA HGX B300 servers: two independent, active/active QFX5241-64OD leaf-spine planes with an IPv6 underlay, an EVPN/VXLAN Type 5 overlay and one IP-VRF per rail.

Validated configurations for the GPU Backend fabric of the HPE Juniper Validated Design *"AI Data Center Twin Plane and Multitenancy Fabric Architecture with NVIDIA HGX B300 GPU Servers"* (JVD-AIDCFABRIC-B300-TWINPLANE-MULTITENANCY-01-01). The GPU Backend fabric is built as two independent, active/active planes with no links between them. Each NVIDIA ConnectX-8 SuperNIC in an HPE Compute XD690 server splits its 800GbE connection into two 400GbE links, one to each plane. Each plane is a two-tier leaf-spine fabric of QFX5241-64OD switches, managed by HPE Networking Apstra Data Center Director, with an IPv6 eBGP underlay and an EVPN/VXLAN overlay that carries IPv6 Type 5 IP prefix routes. Tenants are isolated in IP-VRFs: these configurations define one IP-VRF per rail in each plane (`Plane1_Rail_0` to `Plane1_Rail_7`, and the same in plane 2), each with its own VNI. Traffic is distributed with ECMP and flowlet-based Dynamic Load Balancing (DLB), and congestion is managed with DCQCN using ECN and PFC. The configurations cover two spine and two leaf switches in each plane.

* JVD landing page: <https://networkingdocs.hpe.com/documentation/us/en/software/jvd/jvd-aidcfabric-b300-twinplane-multitenancy-01-01/index.html>
* Documentation: [design guide](documentation/design-guide.md) · [solution overview](documentation/solution-overview.md) · [test report brief](documentation/test-report-brief.md) · [datasheet](documentation/datasheet.md)

## Hardware

| Juniper Product | Role | Plane | Devices | Software |
|---|---|---|---:|---|
| **QFX5241-64OD** | GPU Backend spine | Plane 1 | 2 | Junos OS Evolved 25.2X100-D30.4 |
| **QFX5241-64OD** | GPU Backend spine | Plane 2 | 2 | Junos OS Evolved 25.2X100-D30.4 |
| **QFX5241-64OD** | GPU Backend leaf | Plane 1 | 2 | Junos OS Evolved 25.2X100-D30.4 |
| **QFX5241-64OD** | GPU Backend leaf | Plane 2 | 2 | Junos OS Evolved 25.2X100-D30.4 |

Software is the recommended release listed in the JVD for the GPU Backend leaf and spine roles.

## Configurations

| Configuration | Set format | Role | Plane | Platform |
|---|---|---|---|---|
| [`plane1_leaf1_qfx5241-64od.conf`](configuration/conf/plane1_leaf1_qfx5241-64od.conf) | [`.set`](configuration/set/plane1_leaf1_qfx5241-64od.set) | GPU Backend leaf | Plane 1 | QFX5241-64OD |
| [`plane1_leaf2_qfx5241-64od.conf`](configuration/conf/plane1_leaf2_qfx5241-64od.conf) | [`.set`](configuration/set/plane1_leaf2_qfx5241-64od.set) | GPU Backend leaf | Plane 1 | QFX5241-64OD |
| [`plane1_spine1_qfx5241-64od.conf`](configuration/conf/plane1_spine1_qfx5241-64od.conf) | [`.set`](configuration/set/plane1_spine1_qfx5241-64od.set) | GPU Backend spine | Plane 1 | QFX5241-64OD |
| [`plane1_spine2_qfx5241-64od.conf`](configuration/conf/plane1_spine2_qfx5241-64od.conf) | [`.set`](configuration/set/plane1_spine2_qfx5241-64od.set) | GPU Backend spine | Plane 1 | QFX5241-64OD |
| [`plane2_leaf1_qfx5241-64od.conf`](configuration/conf/plane2_leaf1_qfx5241-64od.conf) | [`.set`](configuration/set/plane2_leaf1_qfx5241-64od.set) | GPU Backend leaf | Plane 2 | QFX5241-64OD |
| [`plane2_leaf2_qfx5241-64od.conf`](configuration/conf/plane2_leaf2_qfx5241-64od.conf) | [`.set`](configuration/set/plane2_leaf2_qfx5241-64od.set) | GPU Backend leaf | Plane 2 | QFX5241-64OD |
| [`plane2_spine1_qfx5241-64od.conf`](configuration/conf/plane2_spine1_qfx5241-64od.conf) | [`.set`](configuration/set/plane2_spine1_qfx5241-64od.set) | GPU Backend spine | Plane 2 | QFX5241-64OD |
| [`plane2_spine2_qfx5241-64od.conf`](configuration/conf/plane2_spine2_qfx5241-64od.conf) | [`.set`](configuration/set/plane2_spine2_qfx5241-64od.set) | GPU Backend spine | Plane 2 | QFX5241-64OD |
