# Solution Overview — AI Data Center Twin Plane and Multitenancy Fabric with NVIDIA HGX B300 GPU Servers

> **JVD-AIDCFABRIC-B300-TWINPLANE-MULTITENANCY-01-01** · HPE Juniper Validated Design · twin-plane GPU Backend fabric
> Source: *Validated Design Solution Overview: AI Data Center Twin Plane and Multitenancy Fabric Architecture with NVIDIA HGX B300 GPU Servers - HPE Compute XD690, QFX switches, and Apstra Data Center Director* ([PDF on networkingdocs.hpe.com](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/solution-overview-jvd-aidcfabric-b300-twinplane-multitenancy-01-01.pdf)). Figures are referred to the PDF by number and caption.
> Companion docs: [design-guide.md](design-guide.md) · [test-report-brief.md](test-report-brief.md) · [datasheet.md](datasheet.md)

**AI Data Center Twin-Plane GPU Backend with IPv6 EVPN/VXLAN Multitenancy**

## Executive Summary

Designing infrastructure for AI services introduces unique networking challenges as high-performance GPU systems generate large volumes of high-bandwidth, latency-sensitive traffic. Distributed AI workloads require the network to minimize packet loss and congestion, provide predictable performance, and maintain GPU connectivity when links, switches, or portions of the network become unavailable.

HPE Juniper Networking addresses these requirements with a scalable, standards-based Ethernet architecture for next-generation AI clusters. This JVD defines a twin-plane GPU backend fabric for NVIDIA B300 GPU systems, combining high-performance RoCEv2 networking with IPv6, EVPN/VXLAN multitenancy, and active-active network resiliency. The architecture enables multiple tenants to securely share GPU infrastructure while using two independent Ethernet planes to provide increased aggregate bandwidth, fault isolation, and continued connectivity during network failures or degradation.

## Solution Overview

The AI Data Center Twin-Plane GPU Backend with IPv6 EVPN/VXLAN Multitenancy JVD defines best practices, solution components, and configuration guidelines for deploying a high-performance, multitenant GPU backend fabric using NVIDIA B300 GPU systems, NVIDIA ConnectX-8 networking, and HPE Juniper QFX Series switches.

The complete AI Data Center solution consists of three key fabrics:

- Front-end Fabric
- Storage Backend Fabric
- GPU Backend Fabric

*Figure 1: AI JVD Reference Design* — in the published PDF.

This JVD focuses specifically on the GPU Backend Fabric. Front-end and storage fabrics, including connectivity to high-performance storage platforms such as VAST Data, are part of the overall AI infrastructure but are outside the detailed design scope of this JVD.

The GPU backend uses a twin-plane architecture consisting of two independent Ethernet fabrics that connect to the same NVIDIA B300 compute infrastructure. Both planes operate concurrently during normal operation, providing active-active connectivity and allowing GPU communication to use the aggregate network capacity available across the two planes. Each plane has independent leaf-and-spine forwarding infrastructure and represents a separate network and failure domain. There is no cross-plane forwarding within the GPU backend fabric.

This architecture provides increased bandwidth and resiliency while limiting the impact of congestion, link failures, switch failures, or the loss of an entire plane. If one plane becomes unavailable or degraded, GPU communication can continue over the remaining operational plane with reduced aggregate capacity.

*Figure 2: Twin-Plane NVIDIA B300 GPU Backend Architecture* — in the published PDF.

The GPU backend uses an IPv6-based network architecture across both planes. IPv6 provides a consistent Layer 3 addressing and routing model for the GPU fabric and provides the foundation for the EVPN/VXLAN overlay used to support tenant segmentation.

The solution supports GPU as a Service (GPUaaS) by allowing multiple tenants to share the same physical GPU and network infrastructure while maintaining independent network reachability. Multitenancy can be aligned with either server-level isolation, where complete GPU servers are allocated to a tenant, or GPU-level isolation, where individual GPUs within a server can be allocated to different tenants.

EVPN/VXLAN Type 5 provides Layer 3 tenant isolation across the GPU backend. Each tenant is represented by an independent IP-VRF and Layer 3 VNI, allowing GPUs assigned to the same tenant to communicate across the fabric while preventing communication with resources belonging to other tenants. The same tenant isolation model is maintained across both network planes, providing multitenant connectivity without compromising the independence of the twin-plane architecture.

*Figure 3: IPv6 EVPN/VXLAN Multitenancy* — in the published PDF.

Performance is further enhanced by combining the twin-plane design with a Rail-Optimized Architecture, lossless RoCEv2 transport, and advanced congestion-management and load-balancing mechanisms. These include DCQCN (Data Center Quantized Congestion Notification), Priority-Based Flow Control (PFC), Explicit Congestion Notification (ECN), and advanced load balancing such as Dynamic Load Balancing (DLB) and Global Load Balancing (GLB), where supported.

Together, twin-plane resiliency, IPv6 networking, EVPN/VXLAN Type 5 tenant isolation, rail optimization, and RoCEv2 performance mechanisms provide a scalable GPU backend architecture designed for high-performance, shared NVIDIA B300 AI infrastructure.

## Sources

- *Validated Design Solution Overview: AI Data Center Twin Plane and Multitenancy Fabric Architecture with NVIDIA HGX B300 GPU Servers* — JVD-AIDCFABRIC-B300-TWINPLANE-MULTITENANCY-01-01 ([networkingdocs.hpe.com](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/solution-overview-jvd-aidcfabric-b300-twinplane-multitenancy-01-01.pdf)). © Copyright 2026 Hewlett Packard Enterprise Development LP.
