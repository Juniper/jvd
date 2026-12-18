> Faithful markdown conversion of the published HPE Juniper Validated Design
> *AI Data Center Twin Plane and Multitenancy Fabric Architecture with NVIDIA HGX B300 GPU Servers - HPE Compute XD690, HPE Juniper Networking QFX switches, and HPE Networking Apstra Data Center Director* (JVD-AIDCFABRIC-B300-TWINPLANE-MULTITENANCY-01-01).
> The published guide on
> [networkingdocs.hpe.com](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/jvd-aidcfabric-b300-twinplane-multitenancy-01-01/index.html)
> ([PDF](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/jvd-aidcfabric-b300-twinplane-multitenancy-01-01/jvd-aidcfabric-b300-twinplane-multitenancy-01-01.pdf)) is the source of truth.
> The validated device configurations are in
> [`../configuration/conf/`](../configuration/conf/) and
> [`../configuration/set/`](../configuration/set/).

# AI Data Center Twin Plane and Multitenancy Fabric Architecture with NVIDIA HGX B300 GPU Servers - HPE Compute XD690, HPE Juniper Networking QFX switches, and HPE Networking Apstra Data Center Director — Validated Design

## Introduction

This document describes the design requirements and implementation details for an AI cluster infrastructure that supports GPU multitenancy, and provides improved scalability and resiliency by means of a twin-plane active/active GPU Backend fabric architecture. Each GPU Backend fabric plane is built using HPE Juniper Networking QFX5241-64OD, connecting NVIDIA B300 HGX GPU servers equipped with NVIDIA ConnectX-8 network adapters, and follows a two-tier leaf-spine architecture with an IPv6 underlay and EVPN/VXLAN overlay using IPv6 Type 5 IP prefix routes.

All validation tests were conducted at the AI Innovation Lab in Sunnyvale, CA, USA. In this open lab, HPE collaborates closely with customers and technology partners to develop AI solutions and test deployments for a range of AI applications and models.

The AI Innovation Lab allows customers to see AI training and inference in action. HPE performs these tests running both customer-specific models as well as those from [MLCommons](https://mlcommons.org/) for MLPerf performance benchmarking and comparisons.

## Solution Benefits

The design supports distributed AI communication and provides the following benefits:

- **GPU Resource Flexibility:** Supports assigning complete GPU servers or groups of GPUs to different tenants, depending on the compute isolation model.
- **Layer 3 Tenant Isolation:** Dedicated tenant IP-VRFs, VXLAN VNIs, and EVPN Type 5 IP prefix routing provide separate forwarding domains without requiring Layer 2 tenant extension.
- **Twin-Plane Resiliency:** Independent fabrics separate network forwarding and routing failure domains. Application continuity during failures depends on the GPU communication stack and recovery behavior.
- **High-Performance Ethernet:** RoCEv2 with congestion management and load balancing provides a high-bandwidth transport for inter-server GPU communication.
- **Scalable Network Architecture:** A modular leaf/spine design supports expansion of the GPU Backend fabric while preserving tenant separation.
- **Operational Simplicity:** IPv6 underlay routing, automated endpoint addressing, and fabric automation simplify network deployment and management.

### Validated Design Benefits

Validated Designs provide prescriptive reference architectures and implementation guidance for deploying repeatable data center networking solutions. Each JVD describes the necessary architecture, platforms, connectivity, software, configuration, and validation procedures.

The core benefits of Validated Designs include:

- **Qualified Deployments:** Deployment blueprints that incorporate established networking practices for the intended use case.
- **Scalability:** Network architectures that can expand with changing workloads and infrastructure requirements.
- **Risk Mitigation:** Defined components, implementation procedures, and operating parameters reduce integration risks.
- **Systematic Verification:** Repeatable tests and documented criteria assess network functionality, interoperability, and performance.
- **Predictability:** Documented capabilities and constraints establish consistent expectations for operation.
- **Repeatability:** Standardized network designs and procedures support consistent deployment across environments.
- **Reliability:** Functional and traffic testing assesses the network’s response to representative workloads and faults.
- **Accelerated Deployment:** Configuration guidance and automation reduce setup effort and implementation complexity.
- **Accelerated Decision-Making:** Prescriptive hardware and architecture guidance shortens evaluation cycles.
- **Best-Practice Networks:** Designs reflect HPE’s data center networking expertise and established deployment principles.

## AI Use Case and Reference Design

The reference AI infrastructure comprises three complementary Ethernet fabrics: **Frontend**, **GPU Backend**, and **Storage Backend**, as illustrated in Figure 1.

<span id="figure-1-ai-jvd-reference-design"></span>![Figure 1: AI JVD Reference Design](images/figure-01-ai-jvd-reference-design.png)

*Figure 1: AI JVD Reference Design*

### Frontend Fabric Overview

The AI Frontend encompasses the interfaces, tools, and methods that enable users to interact with AI systems, and the infrastructure that supports these interactions. The Frontend provides user access, job launch, workload orchestration, management, telemetry collection, and GPU-to-GPU bootstrap and control connectivity. It allows users to initiate training or inference tasks, monitor their progress, and visualize results while abstracting the underlying technical complexities.

The key components of the Frontend systems include:

- **Model Scheduling:** Tools and methods for managing AI workloads, commonly based on Slurm (Simple Linux Utility for Resource Management) Workload Manager. These tools allow users to submit and launch jobs, configure model parameters, allocate computing resources, and monitor or terminate jobs through command-line or graphical interfaces. In the AI JVD, these tools are hosted on headend servers connected to the Frontend fabric.

- **Management of AI Systems:** Tools for configuring, monitoring, and maintaining AI storage and processing resources. These tools facilitate the development, training, deployment, and operation of AI models. Examples include Slurm and infrastructure monitoring tools.

- **Management of Fabric Components:** Mechanisms and workflows that simplify the deployment and management of network infrastructure. These include device onboarding, configuration management, monitoring, and fabric deployment orchestration.

- **Performance Monitoring and Error Analysis:** Telemetry collection and monitoring systems that collect and analyze performance metrics related to AI workloads and infrastructure utilization, including CPU and GPU usage, application performance, and resource availability. These systems also help identify errors, failures, and performance degradation that may affect AI training and inference operations.

- **Data Visualization:** Applications and tools that present AI model results and infrastructure performance information through graphical interfaces, enabling users to interpret results, analyze system behavior, and make informed decisions.

- **User Interface:** Applications and network infrastructure that provide user access and enable communication between users, AI management tools, GPU servers, and storage systems. This connectivity allows users to interact with the computing resources required to execute AI workloads.

- **GPU-to-GPU Control:** Provides the bootstrap and control communication required to establish and coordinate distributed GPU operations. Communication libraries such as [NVIDIA Collective Communications Library (NCCL)](https://developer.nvidia.com/nccl) exchange the information necessary to initialize communication between GPUs participating in distributed workloads.

### GPU Backend Fabric Overview

The AI GPU Backend encompasses the computing resources responsible for executing AI training and inference workloads and the infrastructure that enables GPUs to communicate with each other to complete distributed computational tasks. The GPU Backend provides high-bandwidth, low-latency communication among NVIDIA B300 GPU servers using RoCEv2 over two independent, active/active EVPN/VXLAN network planes.

The key components of the GPU Backend systems include:

- **AI Systems:** Specialized computing hardware, such as Graphics Processing Units (GPUs), designed to execute large numbers of calculations concurrently. GPUs are particularly effective for AI workloads involving complex mathematical operations, including matrix multiplications and other computations used in deep learning. The number and capabilities of the GPU systems significantly influence the performance and efficiency of AI training and inference tasks.

- **AI Software:** Operating systems, libraries, and frameworks required for developing, training, and executing AI models. These software components provide the environment necessary to manage data, execute computational tasks, and coordinate distributed AI workloads. Their functions include:

- **Data Management:** Preprocessing and transformation of data used for training and inference, including data cleaning, normalization, and feature extraction. Efficient data management is essential when processing large datasets across distributed computing resources.

- **Model Management:** Activities associated with model development, evaluation, selection, and deployment. These processes support the creation, optimization, and execution of AI models for different applications.

- **GPU Backend Fabric:** Network infrastructure that enables high-bandwidth communication between NVIDIA B300 GPU servers for workload distribution, data exchange, synchronization of model parameters, and sharing of computational results. The fabric consists of two independent network planes that support distributed GPU communication using RoCEv2. The performance of this fabric directly influences the efficiency of distributed AI workloads, GPU utilization, and overall Job Completion Time (JCT).

The GPU Backend plays a critical role in distributed AI processing, where GPUs must frequently exchange information to coordinate their computational activities. Providing high-bandwidth, low-latency, and reliable communication between GPUs is essential to achieving efficient execution of AI training and inference workloads.

### Storage Backend Fabric Overview

The AI Storage Backend encompasses the hardware and software components responsible for storing, retrieving, and managing the large volumes of data associated with AI workloads, as well as the infrastructure that enables GPUs to access these storage resources. The Storage Backend provides connectivity to shared VAST storage systems for accessing training datasets, model-state information, and checkpoints throughout the AI workload lifecycle.

The key components of the Storage Backend systems include:

- **High-Performance Storage Devices:** Shared VAST storage systems optimized for high input/output throughput and efficient access to the large datasets required by AI training and inference applications. These systems provide the capacity and performance necessary to support data-intensive workloads. Their capabilities include:

- **Data Management:** Efficient data querying, indexing, organization, and retrieval, helping minimize data preparation and access times during AI training and inference operations.

- **Scalability:** The ability to accommodate increasing data volumes, larger AI models, and growing storage requirements as AI infrastructure expands.

- **Storage Backend Fabric:** Network infrastructure that provides connectivity between GPU servers and shared VAST storage systems. This connectivity enables the transfer of training datasets, model-state information, checkpoints, and other data required throughout the AI workload lifecycle.

The performance of the Storage Backend directly influences the overall efficiency and job completion time of AI workloads. Fast and reliable access to data helps minimize delays in GPU processing and reduces the time required to train and execute AI models.

## Solution Architecture

The three fabrics described in the previous section (Frontend, GPU Backend, and Storage Backend) are interconnected in the overall AI JVD solution architecture, as shown in Figure 2. Each fabric follows a two-tier leaf-spine architecture, with network characteristics and services tailored to its specific traffic and performance requirements.

<span id="figure-2-ai-jvd-solution-architecture"></span>![Figure 2: AI JVD Solution Architecture](images/figure-02-ai-jvd-solution-architecture.png)

*Figure 2: AI JVD Solution Architecture*

### Frontend Fabric

The Frontend Fabric provides scalable IP connectivity between NVIDIA HGX B300 GPU servers, headend servers, and storage systems, supporting workload orchestration, job management, monitoring, and other frontend services. The network follows a traditional two-tier Layer 3 IP leaf-spine architecture, with leaf switches connecting the attached systems and spine switches providing redundant paths across the fabric.

As illustrated in Figure 3, multiple leaf switches interconnect through a common spine layer, providing multiple equal-cost paths between devices attached to different leaves. This architecture supports horizontal scaling by adding leaf switches as the number of connected systems increases and expanding the spine layer to accommodate additional bandwidth requirements.

<span id="figure-3-ai-jvd-solution-architecture---frontend-fabric"></span>![Figure 3: AI JVD Solution Architecture - Frontend Fabric](images/figure-03-ai-jvd-solution-architecture-frontend-fabric.png)

*Figure 3: AI JVD Solution Architecture - Frontend Fabric*

As illustrated in Figure 3, GPU servers connect to the Frontend Fabric using 400GbE links, while storage systems use 100GbE links. Leaf-to-spine connectivity uses 2 × 400GbE links.

The fabric provides connectivity to the following systems:

- **GPU Servers:** NVIDIA HGX B300 GPU servers connect to the Frontend Fabric through their frontend network interfaces. These connections support workload management, job submission, provisioning, monitoring, and other IP-based services that do not require the dedicated RoCEv2 GPU Backend Fabric.

- **Headend Servers:** Headend servers connect to the Frontend Fabric to provide centralized job scheduling, workload orchestration, and cluster management. These systems coordinate the execution and monitoring of distributed GPU workloads and communicate with the GPU servers through the Frontend Fabric.

- **Storage Systems:** Storage systems connect to the Frontend Fabric for frontend-facing services, management, and other IP-based communication. These connections are separate from the dedicated Storage Backend Fabric, which provides storage-related data connectivity where applicable.

Routing across the leaf-spine topology uses eBGP for route advertisement and Equal-Cost Multipath (ECMP) for distributing traffic across multiple equal-cost paths. This approach provides path redundancy and allows traffic to use alternate routes following a link or switch failure.

Because frontend communication primarily involves management, orchestration, monitoring, and control traffic, specialized lossless Ethernet mechanisms such as Priority Flow Control (PFC), DCQCN, and flowlet-based Dynamic Load Balancing (DLB) are generally unnecessary.

A 3:1 oversubscription ratio is used, with aggregate server-facing bandwidth at each leaf three times the aggregate leaf-to-spine uplink bandwidth. This design reduces the required number of uplinks and spine ports while providing sufficient capacity for the expected frontend traffic patterns.

Independent connectivity to the GPU Backend and Storage Backend Fabrics allows each network to operate and scale according to its specific traffic requirements. GPU-to-GPU RoCEv2 communication remains on the dedicated GPU Backend Fabric, preventing bandwidth-intensive collective operations from competing with frontend services.

For additional information about the Frontend Fabric architecture, implementation, configuration, and validated hardware and software components, refer to the [AI Data Center Network with Juniper Apstra, NVIDIA GPUs, ConnectX NIC, and WEKA Storage Validated Design](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-apstra-nvidia-weka/index.html) and its [Validated Devices Summary](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-apstra-nvidia-weka/validated_devices_summary.html).

### Storage Backend Fabric

The Storage Backend Fabric provides dedicated, high-bandwidth Ethernet connectivity between NVIDIA HGX B300 GPU servers and shared VAST storage systems, supporting the transfer of large datasets, model checkpoints, and other data required for AI training and inference workloads. The network follows a traditional two-tier Layer 3 IP leaf-spine architecture, with leaf switches connecting the GPU servers and storage systems, while spine switches provide redundant paths across the fabric.

As illustrated in Figure 4, multiple GPU-facing and storage-facing leaf switches interconnect through a common spine layer, providing multiple equal-cost paths between GPU servers and storage systems. This architecture supports horizontal scaling by adding leaf switches as the number of connected systems increases and expanding the spine layer to accommodate additional bandwidth requirements.

<span id="figure-4-ai-jvd-solution-architecture---storage-backend-fabric"></span>![Figure 4: AI JVD Solution Architecture - Storage Backend Fabric](images/figure-04-ai-jvd-solution-architecture-storage-backend-fabric.png)

*Figure 4: AI JVD Solution Architecture - Storage Backend Fabric*

As illustrated in Figure 4, GPU servers connect to the Storage Backend Fabric using 400GbE links, while VAST storage systems use 100GbE or 200GbE links. GPU-facing leaf switches connect to the spine layer using 3 × 400GbE links, while storage-facing leaf switches use 2 × 400GbE links.

The fabric provides connectivity to the following systems:

- **GPU Servers:** NVIDIA HGX B300 GPU servers connect to the Storage Backend Fabric through dedicated storage network interfaces. These connections provide high-bandwidth access to shared datasets, model parameters, checkpoints, and training outputs without consuming bandwidth from the GPU Backend Fabric.

- **VAST Storage Systems:** VAST storage systems connect to the storage-facing leaf switches to provide shared, high-performance storage services to the GPU servers. The VAST architecture supports distributed data access through multiple storage nodes, allowing storage capacity and throughput to scale with the requirements of AI workloads.

Server and storage interfaces are distributed across the available leaf switches according to bandwidth, connectivity, and redundancy requirements. Multiple connections across separate leaf switches can improve availability and reduce the impact of individual link or switch failures. However, the B300 server configuration documented in this JVD uses only one Storage Backend interface (`stor0_eth`) per server; redundant host-to-storage leaf connections are not part of this configuration.

Routing across the leaf-spine topology uses eBGP for route advertisement and Equal-Cost Multipath (ECMP) for distributing traffic across multiple equal-cost paths. This approach provides path redundancy and allows traffic to use alternate routes following a link or switch failure.

Storage workloads typically generate substantial traffic during dataset loading, checkpoint operations, and model training, often involving multiple concurrent connections between GPU servers and storage nodes. VAST supports NFS-based storage access over TCP, enabling parallel data transfers to improve storage throughput and resource utilization.

Congestion management requirements depend on the storage transport protocol and workload characteristics. NFS over TCP relies on TCP congestion control, while RoCEv2-based storage deployments require appropriate Class of Service (CoS), Priority Flow Control (PFC), Explicit Congestion Notification (ECN), and congestion control mechanisms.

The Storage Backend Fabric uses an **approximately 4:3 subscription ratio on GPU-facing leaf switches** and a **1:1 subscription ratio on storage-facing leaf switches**, following the design approach described in the [NVIDIA DGX SuperPOD B300 Reference Architecture](https://docs.nvidia.com/dgx-superpod/reference-architecture/scalable-infrastructure-b300/latest/network-fabrics.html). On the GPU-facing side, aggregate server-facing bandwidth is approximately 33% greater than the aggregate leaf-to-spine uplink bandwidth. On the storage-facing side, aggregate storage-facing bandwidth is matched by the available uplink capacity, providing non-oversubscribed connectivity between the storage systems and spine layer.

This approach balances high-throughput storage access with efficient network resource utilization. The final subscription ratios and fabric capacity should be determined by workload characteristics, the number of connected devices, and aggregate storage throughput requirements.

Independent connectivity to the Frontend and GPU Backend Fabrics allows storage networking resources to scale according to data access requirements without affecting GPU-to-GPU communication. Storage traffic remains on the dedicated Storage Backend Fabric, preventing bandwidth-intensive data transfers from competing with RoCEv2 collective operations on the GPU Backend.

For additional information about Storage Backend Fabric architecture, implementation, network configuration, connectivity requirements, and validated hardware and software components, refer to the following Validated Designs:

- **VAST Storage:** [AI Data Center Network with Juniper Apstra, AMD GPUs, Broadcom Thor2 NIC, AMD Pollara NIC, and VAST Storage Validated Design](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-apstra-amd/index.html)

- **WEKA Storage:** [AI Data Center Network with Juniper Apstra, NVIDIA GPUs, ConnectX NIC, and WEKA Storage Validated Design](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-apstra-nvidia-weka/storage_backend_fabric.html)

### GPU Backend Fabric

The GPU Backend Fabric provides the high-bandwidth, low-latency Ethernet connectivity required for GPU-to-GPU communication using RDMA over Converged Ethernet version 2 (RoCEv2).

Unlike the Frontend and Storage Backend Fabrics, distributed GPU communication is particularly sensitive to packet loss, latency, and congestion, which can significantly affect GPU utilization, collective communication performance, and job completion time (JCT).

The network follows a two-tier architecture using HPE Juniper Networking QFX5241-64OD as leaf and spine nodes. As illustrated in Figure 5, the topology provides multiple equal-cost paths between GPU servers and supports horizontal scaling through additional leaf switches and spine capacity.

<span id="figure-5-ai-jvd-solution-architecture---gpu-backend-fabric"></span>![Figure 5: AI JVD Solution Architecture - GPU Backend Fabric](images/figure-05-ai-jvd-solution-architecture-gpu-backend-fabric.png)

*Figure 5: AI JVD Solution Architecture - GPU Backend Fabric*

The GPU Backend Fabric incorporates the following key technologies and architectural components:

- **GPU Multitenancy:** Supports server-level and GPU-level tenant isolation, allowing multiple independent workloads to share the same physical infrastructure. Dedicated IP Virtual Routing and Forwarding (IP-VRF) instances provide network isolation, while GPU and network interface resources are assigned to individual tenants.

- **EVPN/VXLAN Type 5:** Implements an IPv6-based EVPN/VXLAN architecture using Type 5 IP Prefix routes for Layer 3 tenant connectivity. Each tenant uses a dedicated IP-VRF and VXLAN Network Identifier (VNI), without requiring Layer 2 extensions, MAC-VRFs, or Integrated Routing and Bridging (IRB) interfaces.

- **Load Balancing (ECMP and DLB):** Combines Equal-Cost Multipath (ECMP) with flowlet-based Dynamic Load Balancing (DLB) to distribute GPU traffic across available fabric paths, improve link utilization, and reduce congestion.

- **Congestion Management (DCQCN):** Uses Data Center Quantized Congestion Notification (DCQCN), Explicit Congestion Notification (ECN), and Priority Flow Control (PFC) to manage RoCEv2 congestion and minimize its impact on GPU communication.

- **NVIDIA HGX B300 GPU Servers:** HPE Compute XD690 servers equipped with eight NVIDIA B300 SXM6 GPUs and eight dedicated NVIDIA ConnectX-8 SuperNICs provide the compute and network resources for distributed AI workloads. Each SuperNIC supports RoCEv2 and provides two 400GbE ports for GPU Backend connectivity.

- **Twin-Plane Rail-Optimized Architecture:** Uses two independent, active/active network planes, each with eight rail-aligned leaf switches per POD. Every GPU/NIC pair connects to both planes through separate 400GbE ports, providing additional bandwidth and independent network failure domains.

The following sections describe the rail and POD architecture and its extension into two independent network planes.

#### Rail-optimized Architecture

A rail-optimized architecture groups GPU/NIC pairs of the same rank across multiple servers and connects them to a dedicated leaf switch.

**RAIL:** A group of GPU/NIC pairs of the same rank across the servers in a POD, connected to the same dedicated rail leaf switch. For example, the first GPU/NIC pair on every server connects to the first rail leaf, the second pair connects to the second rail leaf, and so on, as illustrated in Figure 6.

<span id="figure-6-gpu-backend-rail-optimized-architecture"></span>![Figure 6: GPU Backend Rail-Optimized Architecture](images/figure-06-gpu-backend-rail-optimized-architecture.png)

*Figure 6: GPU Backend Rail-Optimized Architecture*

This connectivity allows GPU/NIC pairs belonging to the same rail to communicate through a single leaf switch, requiring only one switch hop between servers attached to that leaf, as illustrated in Figure 7.

<span id="figure-7-gpu-backend-rail-optimized-architecture-intra-rail-communication"></span>![Figure 7: GPU Backend Rail-Optimized Architecture – Intra-Rail Communication](images/figure-07-gpu-backend-rail-optimized-architecture-intra-rail-communica.png)

*Figure 7: GPU Backend Rail-Optimized Architecture – Intra-Rail Communication*

The **number of rails** is determined by the number of GPUs per server. Since each NVIDIA HGX B300 server contains eight GPUs, the architecture uses eight rails, with one dedicated leaf switch per rail.

The number of GPU servers (N1) and the number of GPUs supported (N2) are limited by the number of ports provided by the leaf node switches.

##### Table 1: Illustrative GPU Server Connections per Rail Leaf

| Leaf Node Switch Model | Number of 400GbE Port Equivalents per Leaf | Number of Servers (N1) |
|----|----|----|
| **QFX5220-32CD** | 32 | 32 |
| **QFX5230-64CD** | 64 | 64 |
| **QFX5240-64OD/QFX5241-64OD** | 128 | 128 |
| **QFX5250-64OE-L** | 256 | 256 |

In order to scale beyond these numbers, multiple sets of switches are required. Each set of switches and the servers connected to them is described as a POD or Scaling Unit.

**POD:** A group of NVIDIA B300 HGX GPU servers and the rail-aligned leaf switches that provide those servers with connectivity. A POD is a design module that can be replicated to scale the AI cluster.

<span id="figure-8-gpu-backend-rail-optimized-architecture-pod-or-scaling-unit"></span>![Figure 8: GPU Backend Rail-Optimized Architecture – POD or Scaling Unit](images/figure-08-gpu-backend-rail-optimized-architecture-pod-or-scaling-unit.png)

*Figure 8: GPU Backend Rail-Optimized Architecture – POD or Scaling Unit*

Multiple PODs are interconnected via spine nodes to scale the total amount of servers supported.

<span id="figure-9-gpu-backend-rail-optimized-architecture-multiple-pods"></span>![Figure 9: GPU Backend Rail-Optimized Architecture – Multiple PODs](images/figure-09-gpu-backend-rail-optimized-architecture-multiple-pods.png)

*Figure 9: GPU Backend Rail-Optimized Architecture – Multiple PODs*

The number of GPU servers (N1) and GPUs (N2) per POD depends on the available leaf ports and the target 1:1 subscription ratio. The server-facing bandwidth must be matched by leaf-to-spine bandwidth within each plane.

##### Table 2: Illustrative GPU and Server Capacity per POD at 1:1 Subscription

| Leaf Node Switch Model | Number of 400GbE Port Equivalents per Leaf | Number of Servers per POD (N1) | Number of GPUs per POD (N2) |
|----|----|----|----|
| **QFX5220-32CD** | 32 | 32/2 = 16 | 16 x 8 = 128 |
| **QFX5230-64CD** | 64 | 64/2 = 32 | 32 x 8 = 256 |
| **QFX5240-64OD/QFX5241-64OD** | 128 | 128/2 = 64 | 64 x 8 = 512 |
| **QFX5250-64OE-L** | 256 | 256/2 = 128 | 128 x 8 = 1024 |

The number of PODs (N3) depends on spine port allocation and leaf-to-spine link counts. The maximum number of spines (N4) also depends on the available uplink ports per leaf. The following values are illustrative 400GbE port-budget calculations; actual topology scale depends on link speed, port allocation, and subscription ratio.

##### Table 3: Illustrative Maximum Number of PODs per Spine

| Spine Node Switch Model | Number of 400GbE Port Equivalents per Spine | Number of PODs (N3) |
|----|----|----|
| **QFX5220-32CD** | 32 | 32 |
| **QFX5230-64CD** | 64 | 64 |
| **QFX5240-64OD/QFX5241-64OD** | 128 | 128 |
| **QFX5250-64OE-L** | 256 | 256 |

##### Table 4: Illustrative Maximum Number of Spines per Leaf

| Leaf Node Switch Model | Number of 400GbE Port Equivalents per Leaf | Maximum Number of Spines (N4) |
|----|----|----|
| **QFX5220-32CD** | 32 | 16 |
| **QFX5230-64CD** | 64 | 32 |
| **QFX5240-64OD/QFX5241-64OD** | 128 | 64 |
| **QFX5250-64OE-L** | 256 | 128 |

For more details, refer to the [Rail Optimized Stripe Architecture](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-evpn-multitenancy/jvd-ai-dc-evpn-multitenancy.pdf) section of the Multitenancy Validated Design.

The design scales by adding PODs and spine capacity while maintaining the target 1:1 subscription ratio within each plane.

## Twin-Plane Architecture

As AI clusters grow in size and computational complexity, the GPU Backend network must provide increasing bandwidth, scalability, and resiliency while maintaining low latency and minimizing congestion. Traditional single-fabric architectures can meet the bandwidth requirements of distributed GPU workloads, but they also create dependencies on a common network infrastructure.

Multiplane architectures address these challenges by distributing GPU Backend connectivity across multiple independent network fabrics. Each plane operates as a separate network, with its own switching infrastructure, routing and forwarding domains, and congestion management mechanisms.

The use of multiple planes provides several advantages:

- **Scalability:** Network capacity can be increased by distributing GPU connectivity across additional independent fabrics.
- **Resiliency:** Independent network planes reduce the impact of failures affecting individual switches, links, or an entire fabric.
- **Bandwidth Utilization:** Multiple active network connections allow distributed GPU applications to use the aggregate bandwidth available across the planes.
- **Congestion Isolation:** Each plane provides an independent forwarding and congestion management domain, reducing the possibility of congestion within one fabric directly affecting the other.
- **Operational Flexibility:** Individual network planes can be monitored, maintained, and managed independently.

Each plane independently implements:

- IPv6 eBGP underlay routing, using numbered `/127` connections with Apstra or IPv6 link-local unnumbered peering with BGP neighbor auto-discovery in the CLI-based implementation.
- EVPN/VXLAN overlay with IPv6 EVPN Type 5 IP prefix routes.
- Tenant-specific IP-VRFs and VNIs.
- ECMP and Dynamic Load Balancing (DLB).
- DCQCN congestion management using ECN and PFC.

This JVD implements the GPU Backend Fabric using a twin-plane architecture, consisting of two independent, active/active network planes (Plane 1 and Plane 2) as shown in Figure 10.

<span id="figure-10-gpu-backend-twin-plane-architecture"></span>![Figure 10: GPU Backend Twin-Plane Architecture](images/figure-10-gpu-backend-twin-plane-architecture.png)

*Figure 10: GPU Backend Twin-Plane Architecture*

The two planes have their own sets of leaf and spine nodes, with separate address spaces and routing domains. Each plane maintains its own failure, load balancing, and congestion management domains, with no direct links between their GPU Backend fabrics.

### Twin-Plane Architecture with NVIDIA B300

The NVIDIA HGX B300 twin-plane architecture uses eight NVIDIA ConnectX-8 SuperNICs per HPE Compute XD690 server, with each SuperNIC associated with a dedicated GPU. Each adapter provides an 800GbE connection that is split into two independent 400GbE links, allowing each GPU/NIC pair to connect simultaneously to Plane 1 and Plane 2, as illustrated in Figure 11.

The two connections operate independently, allowing GPU communication to continue through an available network plane when connectivity through the other plane is disrupted, subject to the capabilities and configuration of the RDMA transport and NCCL.

NVIDIA NCCL and the RDMA transport determine which GPU-side network interfaces are used, while ECMP and DLB distribute traffic across the available forwarding paths within each plane. Traffic does not traverse directly between the two GPU Backend fabrics.

<span id="figure-11-nvidia-b300-connectx-8-twin-plane-connectivity"></span>![Figure 11: NVIDIA B300 ConnectX-8 Twin-Plane Connectivity](images/figure-11-nvidia-b300-connectx-8-twin-plane-connectivity.png)

*Figure 11: NVIDIA B300 ConnectX-8 Twin-Plane Connectivity*

Each plane maintains the rail-optimized connectivity described in the previous section, with eight dedicated leaf switches per POD, one for each GPU/NIC pair. The same GPU-to-rail mapping is implemented independently in both planes, ensuring that corresponding GPU/NIC pairs across the servers connect to the same rail within their respective fabrics.

Figure 12 illustrates the Plane 1 connectivity, where **Port 1 of each NVIDIA ConnectX-8 SuperNIC** provides a 400GbE connection to its corresponding rail-aligned leaf switch. For example, Port 1 of the SuperNIC associated with GPU 1 connects to the Rail 1 leaf, Port 1 of the SuperNIC associated with GPU 2 connects to the Rail 2 leaf, and so on through GPU 8. This mapping is maintained across all B300 servers within the POD, allowing GPUs belonging to the same rail to communicate through their common leaf switch without traversing the spine layer.

<span id="figure-12-nvidia-b300-gpu-backend-connectivity-plane-1"></span>![Figure 12: NVIDIA B300 GPU Backend Connectivity – Plane 1](images/figure-12-nvidia-b300-gpu-backend-connectivity-plane-1.png)

*Figure 12: NVIDIA B300 GPU Backend Connectivity – Plane 1*

Figure 13 illustrates the corresponding connectivity for Plane 2, where **Port 2 of each NVIDIA ConnectX-8 SuperNIC** provides the second 400GbE connection to the matching rail-aligned leaf switch in Plane 2.

For example, Port 2 of the SuperNIC associated with GPU 1 connects to the Rail 1 leaf in Plane 2, while Port 2 of the SuperNIC associated with GPU 2 connects to the Rail 2 leaf. This preserves the same GPU-to-rail mapping across both planes while providing physically independent network paths for each GPU/NIC pair.

<span id="figure-13-nvidia-b300-gpu-backend-connectivity-plane-2"></span>![Figure 13: NVIDIA B300 GPU Backend Connectivity – Plane 2](images/figure-13-nvidia-b300-gpu-backend-connectivity-plane-2.png)

*Figure 13: NVIDIA B300 GPU Backend Connectivity – Plane 2*

#### Twin-Plane Traffic Forwarding

During normal operation, both network planes are active and available for GPU-to-GPU communication. NVIDIA NCCL and the underlying RDMA transport control the selection and utilization of the available GPU network interfaces, allowing distributed workloads to communicate through both independent planes.

Traffic distribution operates at two levels:

- **GPU-Side NIC Selection:** NCCL and the RDMA transport select the NVIDIA ConnectX-8 interfaces used for GPU communication. Each 400GbE port connects to a specific network plane, allowing traffic to utilize both fabrics when the corresponding interfaces are selected.

- **Fabric-Side Load Balancing:** Within each plane, HPE Juniper Networking QFX5241-64OD use ECMP and flowlet-based DLB to distribute traffic across available leaf-to-spine paths. These mechanisms operate independently within each fabric and do not forward traffic between planes.

#### Twin-Plane Resiliency and Failure Handling

The independent network planes provide separate failure domains, allowing the unaffected plane to remain operational when the other experiences failures or degradation.

The architecture supports the following operating conditions:

#### Normal Operation

Both planes are operational and available for GPU-to-GPU communication.

Distributed workloads can use network interfaces connected to both fabrics, subject to NCCL and RDMA transport interface selection.

Each plane independently performs packet forwarding, load balancing, and congestion management.

#### Single-Plane Degradation

A network plane may experience reduced performance due to congestion, link errors, packet loss, or reduced available bandwidth without becoming completely unavailable.

Under these conditions, the affected plane may continue forwarding traffic at reduced performance, while the other plane remains operational.

The impact on GPU workload performance depends on the amount of traffic using the degraded plane and the ability of NCCL and the RDMA transport to adjust to the available network resources.

#### Single-Plane Failure

A complete plane failure may result from multiple switch or link failures, loss of connectivity, or other network conditions that make the plane unavailable.

The surviving plane retains its independent routing and forwarding infrastructure and can continue providing connectivity between the GPU servers.

However, whether an active distributed GPU workload continues running depends on NCCL, RDMA transport resiliency, and the application’s ability to recover from the loss of established network connections.

Existing RDMA connections do not automatically migrate between physical network interfaces solely because another plane remains operational.

Applications may require transport-level recovery, reconnection, or communicator reinitialization to restore communication through the surviving plane.

#### Plane Recovery

When the failed plane becomes operational again, its routing adjacencies and network forwarding paths are restored independently of the other plane.

The recovered network interfaces become available for GPU communication.

The ability to resume using the recovered plane during an existing workload depends on NCCL’s transport and network interface selection mechanisms, as well as the application’s recovery behavior.

## GPU Multitenancy

### GPU Multitenancy (GPU as a Service – GPUaaS)

GPU as a Service (GPUaaS) allows GPU computing resources to be allocated to different users or applications according to workload requirements. Tenants can be assigned complete GPU servers or individual GPUs, including resources distributed across multiple servers, while sharing the same physical infrastructure.

GPU multitenancy provides the resource allocation and isolation mechanisms used by GPUaaS. This JVD supports two models: **Server Isolation** and **GPU Isolation**. Each NVIDIA HGX B300 server contains eight GPUs and eight dedicated NVIDIA ConnectX-8 SuperNICs. A GPU/NIC pair is assigned exclusively to one tenant; individual GPUs and NICs are not subdivided or shared between tenants in this design.

The GPU Backend Fabric provides tenant network isolation using IP-VRFs, VNIs, and EVPN Type 5 IP prefix routing. This isolation is implemented independently in Plane 1 and Plane 2. Host-level controls are also required to restrict access to the GPUs and NICs assigned to each tenant.

### Types of GPU Multitenancy

#### Server Isolation

In the Server Isolation model, a tenant is allocated one or more complete NVIDIA HGX B300 servers. All eight GPUs and their associated ConnectX-8 SuperNICs within each assigned server belong exclusively to that tenant.

Communication between GPUs within a server uses the local GPU interconnect, while communication between servers uses the GPU Backend Fabric. The tenant’s network interfaces are assigned to the corresponding IP-VRF in **each network plane**, allowing the tenant to use both planes while maintaining isolation from other tenants.

<span id="figure-14-gpu-as-a-service-server-isolation"></span>![Figure 14: GPU as a Service – Server Isolation](images/figure-14-gpu-as-a-service-server-isolation.png)

*Figure 14: GPU as a Service – Server Isolation*

#### GPU Isolation

In the GPU Isolation model, individual GPUs or groups of GPUs within a B300 server can be allocated to different tenants. For example, Figure 15 illustrates GPU Isolation across six HPE Compute XD690 servers distributed across two PODs. On each server, the first GPU/NIC pair is assigned to Tenant A and the eighth GPU/NIC pair to Tenant B.

Each GPU/NIC pair remains exclusively assigned to its tenant. Both 400GbE connections associated with that pair are mapped to the tenant’s corresponding IP-VRF in Plane 1 and Plane 2. A tenant can use multiple GPU/NIC pairs within the same server or across multiple servers.

GPU-level isolation requires both network isolation and supported host controls for GPU and NIC access. A fabric IP-VRF alone does not prevent a process on a shared server from accessing resources assigned to another tenant.

<span id="figure-15-gpu-as-a-service-gpu-isolation"></span>![Figure 15: GPU as a Service – GPU Isolation](images/figure-15-gpu-as-a-service-gpu-isolation.png)

*Figure 15: GPU as a Service – GPU Isolation*

> Note: Figures 14 and 15 illustrate Server Isolation and GPU Isolation in Plane 1. The same tenant assignments and rail connectivity are implemented independently in Plane 2.

#### EVPN/VXLAN GPU Backend Fabric for Multitenancy – Implementation Options

EVPN/VXLAN supports two approaches to tenant connectivity: Pure Type 5 using IP-VRFs for Layer 3 forwarding, and VLAN-Aware EVPN/VXLAN using MAC-VRFs and IRB interfaces for Layer 2 and Layer 3 services.

**This JVD implements Pure Type 5 EVPN/VXLAN exclusively**, supporting both Server Isolation and GPU Isolation across the B300 twin-plane GPU Backend Fabric. VLAN-Aware EVPN/VXLAN is included for comparison only and is not part of the implemented solution.

##### Table 5: EVPN/VXLAN Models Comparison

| Feature | Pure Type 5 – GPU Isolation | Pure Type 5 – Server Isolation | VLAN-Aware – GPU Isolation | VLAN-Aware – Server Isolation |
|----|----|----|----|----|
| GPU Assignment | One or more GPU/NIC pairs per tenant | Complete GPU servers per tenant | One or more GPU/NIC pairs per tenant | Complete GPU servers per tenant |
| GPU-to-NIC Mapping | One dedicated NIC per GPU | One dedicated NIC per GPU | One dedicated NIC per GPU | One dedicated NIC per GPU |
| Server-to-Leaf Connectivity | Untagged routed interfaces | Untagged routed interfaces | VLAN-based access interfaces | VLAN-based access interfaces |
| Tenant Routing Instances | IP-VRF only | IP-VRF only | IP-VRF and MAC-VRF | IP-VRF and MAC-VRF |
| VNI Allocation | Layer 3 VNI per tenant | Layer 3 VNI per tenant | Layer 3 and Layer 2 VNIs | Layer 3 and Layer 2 VNIs |
| Anycast Gateway and IRB | Not required | Not required | Required for routed VLAN segments | Required for routed VLAN segments |
| EVPN Route Types | Type 5 | Type 5 | Type 2 and Type 5 | Type 2 and Type 5 |
| GPU-Facing IPv6 Addressing | /64 SLAAC prefixes | /64 SLAAC prefixes | /64 per subnet | /64 per subnet |
| Layer 2 Extension | Not required | Not required | Supported | Supported |
| Congestion Management | VXLAN-aware DCQCN | VXLAN-aware DCQCN | VXLAN-aware DCQCN | VXLAN-aware DCQCN |

##### Pure Type 5 EVPN/VXLAN – Server Isolation

In this model, all eight GPU/NIC pairs of a B300 server belong to the same tenant. Each server-facing network connection uses an untagged Layer 3 interface associated with the tenant IP-VRF on the corresponding rail leaf switch. IPv6 addresses are assigned through SLAAC using a /64 prefix on each routed connection.

EVPN Type 5 routes advertise tenant IPv6 reachability between participating leaf switches. The IP-VRF and associated VNI are configured in each plane, without requiring MAC-VRFs, IRB interfaces, or anycast gateways.

<span id="figure-16-pure-type-5-evpnvxlan-server-isolation"></span>![Figure 16: Pure Type 5 EVPN/VXLAN – Server Isolation](images/figure-16-pure-type-5-evpn-vxlan-server-isolation.png)

*Figure 16: Pure Type 5 EVPN/VXLAN – Server Isolation*

#### Pure Type 5 EVPN/VXLAN – GPU Isolation

The same Layer 3 forwarding architecture applies when different GPU/NIC pairs on a B300 server belong to different tenants. Each server-facing connection is associated with the IP-VRF of its assigned tenant. Both plane-facing ports of the same GPU/NIC pair follow that tenant assignment.

Tenant IPv6 prefixes are advertised using EVPN Type 5 routes, with route targets controlling which tenant IP-VRFs import the routes. The GPU Backend provides network isolation independently in each plane, while the server controls access to local GPU and NIC resources.

<span id="figure-17-pure-type-5-evpnvxlan-gpu-isolation"></span>![Figure 17: Pure Type 5 EVPN/VXLAN – GPU Isolation](images/figure-17-pure-type-5-evpn-vxlan-gpu-isolation.png)

*Figure 17: Pure Type 5 EVPN/VXLAN – GPU Isolation*

> Note: Figures 16 and 17 illustrate Server Isolation and GPU Isolation in Plane 1.
>
> - The dashed lines represent tenant EVPN/VXLAN connectivity between leaf VTEPs. In both isolation models, the spine switches provide underlay forwarding and do not terminate the VXLAN tunnels.
>
> - The same tenant IP-VRFs, VNIs, and EVPN/VXLAN connectivity are implemented independently in Plane 2.
>
> - The IPv6 prefixes are illustrative, where X identifies the individual /64 prefix assigned to each GPU/NIC-to-leaf connection.
>
> - The BGP arrows in Figures 16 and 17 represent EVPN Type 5 IP prefix route advertisements sent by the corresponding leaf switches to the spine switches for distribution to other leaf switches within the same plane.

Pure Type 5 EVPN/VXLAN was selected for this JVD because distributed GPU workloads require routed IP connectivity between participating GPU interfaces, without requiring Layer 2 extension across the GPU Backend Fabric. This design:

- Provides dedicated Layer 3 forwarding domains through tenant IP-VRFs and VNIs.
- Avoids MAC-VRFs, distributed Layer 2 bridging, IRB interfaces, and anycast gateway configuration.
- Supports direct assignment of each B300 GPU/NIC pair to its tenant routing instance.
- Applies the same tenant isolation model independently in both GPU Backend planes.

The implementation follows [RFC 9136: IP Prefix Advertisement in Ethernet VPN (EVPN)](https://www.rfc-editor.org/rfc/rfc9136.html). VLAN-Aware EVPN/VXLAN remains an alternative for environments that specifically require Layer 2 extension or bridged tenant segments, but these services are outside the scope of this JVD.

For a detailed comparison of Pure Type 5 and VLAN-Aware deployment models, refer to the [AI Data Center Multitenancy with EVPN/VXLAN Validated Design](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-evpn-multitenancy/index.html).

### Twin-Plane Architecture and GPU Multitenancy Considerations

Tenant isolation must be implemented consistently across the two independent B300 GPU Backend planes. Each plane has its own IP-VRFs, VNIs, EVPN routes, and forwarding paths. The tenant’s intended server or GPU assignments must be reflected in the configuration of both planes.

The following considerations apply to tenant provisioning and operations:

- **Tenant Policy Consistency:** Apply the intended tenant IP-VRF, VNI, route targets, and interface assignments on the participating leaf switches in each plane. Verify that changes do not leave a tenant correctly configured in one plane but missing in the other.
- **Tenant Connectivity:** A tenant can use both planes when its assigned GPU/NIC ports are connected and configured in both fabrics. A tenant using only one plane has reduced available bandwidth and resiliency.
- **Failure and Recovery:** Tenant routing separation remains in effect during plane degradation and recovery. Continuing an existing GPU workload through the surviving plane depends on NCCL, the RDMA transport, and application recovery behavior.
- **Operations:** Verify tenant IP-VRF assignments, EVPN Type 5 routes, interface placement, and reachability separately in Plane 1 and Plane 2. Automation and configuration changes must account for both fabrics.

The two planes do not exchange tenant routes or forward traffic directly between each other.

### Rail Alignment and Local Optimization Considerations with GPU Multitenancy

GPU placement and rail alignment can affect communication paths within each plane. GPUs assigned to the same rail and POD may communicate through a common leaf switch, while communication across rails or PODs can require spine traversal. The paths used also depend on the NCCL collective operation and the selected communication topology.

These considerations apply independently to both planes of the NVIDIA B300 GPU Backend Fabric. For detailed server-isolation and GPU-isolation placement examples, including NCCL ring topologies, refer to the [AI Data Center Multitenancy with EVPN/VXLAN Validated Design](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-evpn-multitenancy/index.html).

## EVPN/VXLAN GPU Backend Fabric for Multitenancy – Type 5 Implementation

### Tenant Separation

The Pure Type 5 implementation uses two complementary isolation mechanisms: **fabric tenant isolation** through tenant IP-VRFs and **server tenant isolation** through supported server and device-access controls. Both are required for GPU-level multitenancy.

### Fabric Tenant Separation

Fabric tenant separation is achieved using EVPN/VXLAN Pure Type 5, where GPU Backend interfaces assigned to different tenants are associated with dedicated IP-VRF routing instances. Each tenant has its own IP-VRF, VNI, and EVPN import/export route targets, providing independent Layer 3 forwarding domains across the GPU Backend Fabric.

The placement of tenant IP-VRFs on the leaf switches depends on the isolation model:

- **Server Isolation:** When a tenant is assigned one or more complete HPE Compute XD690 servers, a dedicated tenant IP-VRF is instantiated on all eight rail leaf switches within each POD containing those servers. Because each server has eight GPU/NIC pairs connected to eight corresponding rail leaf switches, one interface per server is assigned to the tenant IP-VRF on each leaf. When multiple servers are assigned to the same tenant, their corresponding interfaces are added to the same IP-VRF.

- **GPU Isolation:** When a tenant is assigned individual GPUs or groups of GPUs, the tenant IP-VRF is instantiated only on the rail leaf switches connected to the assigned GPU/NIC pairs. For example, a tenant assigned GPU 1 across multiple servers requires its IP-VRF only on the Rail 1 leaf switches. This selective placement reduces configuration overhead because leaf switches without interfaces assigned to that tenant do not require its IP-VRF.

Both isolation models are implemented independently in Plane 1 and Plane 2, with the corresponding tenant IP-VRFs, VNIs, and interface assignments maintained in each plane.

Although GPU access can be isolated within the servers, server-side isolation alone does not provide network isolation across the shared GPU Backend Fabric. Host-level controls determine which GPUs and NICs a tenant can access, while IP-VRFs determine which tenant networks those interfaces can communicate with. EVPN Type 5 provides tenant-specific IP prefix reachability between servers while keeping routing and forwarding separate across tenants.

Together, server-side GPU isolation and fabric tenant separation provide the isolation required for GPUaaS, without requiring Layer 2 tenant extension, MAC-VRFs, or IRB interfaces.

Figures 16 and 17 illustrate the IP-VRF placement for Server Isolation and GPU Isolation, respectively.

### Server Tenant Separation

In the NVIDIA B300 architecture, each GPU is associated with a dedicated ConnectX-8 SuperNIC. However, this GPU-to-NIC mapping does not automatically restrict a tenant’s NCCL job to its assigned network interfaces. Environment variables such as `CUDA_VISIBLE_DEVICES` and `NCCL_IB_HCA` can be used to select the appropriate GPUs and RDMA devices. These selection mechanisms complement host-level access controls, including VM isolation, IOMMU/device assignment, and access policies, which enforce tenant resource assignments. Environment variables alone must not be treated as a security boundary.

Figure 18 illustrates correct and incorrect GPU/NIC selection and how fabric-level IP-VRF isolation affects network reachability when an incorrect NIC is selected:

- **Correct NIC Selection (Left):** A Tenant-A NCCL job selects GPU0 and its associated NIC0, both assigned to Tenant-A. Traffic enters the Tenant-A IP-VRF on Leaf 1 and is forwarded using Tenant-A’s routing table.
- **Incorrect NIC Selection (Right):** The same Tenant-A NCCL job selects GPU0 but incorrectly uses NIC1, which belongs to Tenant-B. If host controls permit access to NIC1, traffic enters the Tenant-B IP-VRF on Leaf 2. Because that IP-VRF has no route to the intended Tenant-A destination, the packets are discarded. The IP-VRF provides network separation; it does not itself prevent the job from accessing the wrong NIC on the server.

<span id="figure-18-gpu-and-nic-isolation-for-a-tenant-nccl-job"></span>![Figure 18: GPU and NIC Isolation for a Tenant NCCL Job](images/figure-18-gpu-and-nic-isolation-for-a-tenant-nccl-job.png)

*Figure 18: GPU and NIC Isolation for a Tenant NCCL Job*

GPU/NIC selection and fabric-level IP-VRF isolation provide complementary controls. Host-level device-access restrictions are still required to prevent tenants from using GPUs, NIC functions, or RDMA devices assigned to other tenants. Negative isolation tests are included in tenant separation qualification.

For software-specific behavior, refer to the [NVIDIA NCCL environment variables](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html) and [NVIDIA CUDA documentation](https://docs.nvidia.com/cuda/).

## Type 5 EVPN/VXLAN GPU Backend Fabric Implementation – Control Plane

The GPU Backend Fabric uses an IPv6 eBGP underlay to provide infrastructure reachability and an IPv6 EVPN overlay to advertise tenant IP prefixes. Each network plane maintains its own underlay and overlay control planes, including independent BGP adjacencies, loopback addresses, VTEP reachability, and tenant routing information.

### IPv6 Underlay Implementation – CLI and Apstra

The GPU Backend Fabric supports IPv6 eBGP underlay routing using either CLI-based IPv6 link-local unnumbered peering with BGP neighbor auto-discovery or Apstra-managed numbered IPv6 `/127` point-to-point links. In the Apstra-managed implementation illustrated in Figure 19, `/127` addresses are allocated from the blueprint’s IPv6 resource pools and used for explicitly configured leaf-to-spine eBGP neighbors. The CLI-based alternative does not require numbered IPv6 addresses on the leaf-to-spine links.

The CLI-based GPU Backend design uses IPv6 link-local addressing and eBGP unnumbered peering between directly connected leaf and spine switches. **BGP neighbor auto-discovery (also called BGP auto-peering)** uses **IPv6 Neighbor Discovery (ND)** to discover the peer’s link-local IPv6 address on each configured fabric interface and form a single-hop eBGP session.

This removes the need to configure globally routable or unique-local IPv6 addresses on each leaf-to-spine link or to specify individual neighbor IP addresses. IPv6 Neighbor Discovery must be enabled on the participating interfaces.

Each QFX5241-64OD leaf and spine switch has an IPv6 loopback address, advertised by the underlay as an IPv6 unicast route. Loopback reachability is used to establish the EVPN overlay sessions and resolve the remote VTEP addresses.

The underlay configuration includes the local and accepted remote AS numbers, the interfaces enabled for BGP discovery, IPv6 unicast routing, and policies advertising infrastructure reachability. For implementation details, refer to the [AI Data Center Multitenancy with EVPN/VXLAN Validated Design](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-evpn-multitenancy/index.html).

**Plane 1 and Plane 2 are configured separately**, with their own routing adjacencies and infrastructure addressing. Where an Apstra-managed deployment uses numbered IPv6 `/127` leaf-to-spine connections, the addressing and BGP configuration must follow the corresponding Apstra blueprint rather than the CLI-based link-local example.

### Control Plane Implementation with IPv6 Overlay

The EVPN overlay uses multihop eBGP sessions between the IPv6 loopback addresses of leaf and spine switches. Leaf switches act as VXLAN Tunnel Endpoints (VTEPs), while the spine switches provide EVPN route distribution and IPv6 underlay connectivity.

GPU-facing interfaces are untagged Layer 3 connections assigned to tenant IP-VRFs. Each routed connection advertises an IPv6 `/64` prefix for SLAAC addressing on the server interface. Where tenant routes are provided through IPv6 Router Advertisements, a tenant `/48` prefix is advertised using a Route Information Option (RIO). The `/48` tenant route and the `/64` SLAAC link prefix serve different purposes.

Tenant reachability between leaf switches is exchanged through EVPN Type 5 IP prefix routes, with route targets controlling import and export into each tenant IP-VRF. The design does not require EVPN Type 2 routes, MAC-VRFs, or IRB interfaces.

#### EVPN Type 5 IP Prefix Routes

EVPN Type 5 routes advertise IP prefix reachability between tenant IP-VRFs across the EVPN/VXLAN fabric. The route distinguisher (RD) makes advertised routes unique, route targets determine tenant route import/export, and the VNI identifies the corresponding tenant forwarding domain.

##### Table 6: EVPN Type 5 Route Fields

| Field | Description |
|----|----|
| Route Type | IP Prefix Route (Type 5) |
| Route Distinguisher (RD) | Makes advertised EVPN routes unique |
| Ethernet Tag ID | Set to 0 in this Pure Type 5 implementation |
| IP Prefix and Prefix Length | IPv6 tenant prefix and its length, such as `FC00:200:1:1::/64` |
| Label | Tenant Layer 3 VNI |
| BGP Next Hop | IPv6 loopback address of the advertising leaf VTEP |
| Extended Communities | Tenant route target and Router MAC information used for forwarding |

The BGP next hop identifies the remote VTEP, while the Router MAC extended community provides the MAC address information needed for Layer 3 VXLAN forwarding without relying on EVPN Type 2 routes. The implementation follows [RFC 9136](https://www.rfc-editor.org/rfc/rfc9136.html).

#### EVPN Type 5 Across the Twin-Plane Architecture

Each plane exchanges EVPN Type 5 routes only among its participating leaf switches through its own overlay BGP sessions. A tenant can have corresponding IP-VRFs and VNIs in both planes, but there are no direct overlay sessions or route exchanges between Plane 1 and Plane 2.

The server’s selected 400GbE interface determines which plane carries its RoCEv2 traffic. The selected plane resolves tenant IP reachability using its local IP-VRF and EVPN routes.

### Control Plane Summary

##### Table 7: IPv6 Underlay and Overlay Summary

| Component | Implementation |
|----|----|
| GPU Server-to-Leaf Connections | Routed IPv6 interfaces with `/64` SLAAC prefixes |
| Tenant Route Advertisement to Servers | Tenant `/48` prefix using RIO, where configured |
| Leaf-to-Spine Connections | Numbered IPv6 `/127` point-to-point eBGP connections in the Apstra-managed implementation; IPv6 link-local eBGP unnumbered with BGP neighbor auto-discovery in the CLI-based implementation |
| Leaf and Spine Loopback Interfaces | Statically configured IPv6 addresses, unique to the corresponding plane |
| Underlay BGP Sessions | eBGP between leaf and spine switches |
| Overlay BGP Sessions | Multihop IPv6 eBGP using loopback addresses |
| VTEPs | IPv6 loopback addresses on leaf switches |
| Tenant Reachability | EVPN Type 5 IP prefix routes, IP-VRFs, VNIs, and route targets |
| Network Planes | Independent underlay and overlay control planes |

### Control Plane Implementation Example

Figure 19 illustrates Plane 1 of the Apstra-managed B300 twin-plane GPU Backend Fabric. The example highlights Rail 1 Leaf 1 in POD 1 and POD 2, and Spine 1 in the shared spine layer. The remaining leaf and spine switches are shown in gray. The IPv6 underlay uses numbered `/127` point-to-point eBGP connections between the leaf and spine switches. Multihop IPv6 eBGP sessions between switch loopback addresses provide the EVPN overlay, with the leaf switches operating as VXLAN Tunnel Endpoints (VTEPs).

<span id="figure-19-ipv6-underlay-and-evpn-type-5-overlay-twin-plane-example"></span>![Figure 19: IPv6 Underlay and EVPN Type 5 Overlay – Twin-Plane Example](images/figure-19-ipv6-underlay-and-evpn-type-5-overlay-twin-plane-example.png)

*Figure 19: IPv6 Underlay and EVPN Type 5 Overlay – Twin-Plane Example*

> Note: Figure 19 illustrates Plane 1. Plane 2 implements the same architecture independently, with its own leaf and spine switches, IPv6 underlay and EVPN overlay sessions, tenant IP-VRFs, and IPv6 addressing.

The highlighted GPU 1/NIC pair on B300-01 and B300-02 in POD 1, and on B300-03 and B300-04 in POD 2, belongs to Tenant-A. Each GPU-facing connection uses a distinct IPv6 `/64` prefix in Plane 1, as shown below:

| Network Plane | POD   | GPU Server | GPU 1 IPv6 Prefix   |
|---------------|-------|------------|---------------------|
| Plane 1       | POD 1 | B300-01    | `FC00:200:1:1::/64` |
| Plane 1       | POD 1 | B300-02    | `FC00:200:1:2::/64` |
| Plane 1       | POD 2 | B300-03    | `FC00:200:1:4::/64` |
| Plane 1       | POD 2 | B300-04    | `FC00:200:1:5::/64` |

These illustrative prefixes belong to the Tenant-A address range `FC00:200:1::/48`. IPv6 addresses on GPU-facing server interfaces are assigned using SLAAC; a tenant `/48` route can be provided through a Route Information Option (RIO) where required by the addressing design. GPU-facing links in Plane 2 use their own distinct `/64` prefixes.

The highlighted leaf interfaces are assigned to `RT5_IPVRF-A` (VNI 1) in Plane 1. Leaf switches advertise the connected tenant prefixes using EVPN Type 5 routes, which the spine switches distribute to other participating leaf switches **within the same plane**. The equivalent tenant IP-VRF and VNI configuration is implemented independently in Plane 2.

For the EVPN overlay, spine switches are configured with `no-nexthop-change` to preserve the advertising leaf VTEP as the BGP next hop. This allows VXLAN tunnels to be established between the leaf VTEPs, rather than terminating on the spines.

<span id="figure-20-evpn-type-5-route-readvertisement-through-the-spine-layer"></span>![Figure 20: EVPN Type 5 Route Readvertisement Through the Spine Layer](images/figure-20-evpn-type-5-route-readvertisement-through-the-spine-layer.png)

*Figure 20: EVPN Type 5 Route Readvertisement Through the Spine Layer*

When GPU 1 on B300-01 in POD 1 communicates with GPU 1 on B300-03 in POD 2 through Plane 1, the ingress leaf performs a route lookup in the Tenant-A IP-VRF, resolves the destination prefix through the EVPN Type 5 route, and encapsulates the packet in VXLAN. The outer IPv6 header identifies the ingress and egress leaf VTEPs. Spine switches forward the packet using the IPv6 underlay, and the destination leaf decapsulates it and delivers it to the destination server interface.

The same operation takes place independently in Plane 2, using that plane’s addresses, BGP sessions, EVPN routes, and forwarding paths.

## Type 5 EVPN/VXLAN GPU Backend Implementation – Forwarding Plane

The B300 GPU Backend Fabric provides Layer 3 connectivity between GPUs belonging to the same tenant through dedicated IP-VRFs and EVPN Type 5 routes. Each plane forwards traffic through its own leaf and spine switches, without forwarding packets to the other plane.

### RoCEv2 Traffic Encapsulation

RoCEv2 carries RDMA traffic over UDP/IP networks. In this JVD, the ConnectX-8 SuperNICs originate and terminate RoCEv2 traffic over IPv6, using UDP destination port 4791.

When the communicating server interfaces are attached to different leaf switches, the ingress leaf encapsulates the packet in VXLAN, using UDP destination port 4789 and an outer IPv6 header containing the source and destination leaf VTEP addresses.

The packet includes the following headers and information:

| Header or Field | Purpose |
|----|----|
| Inner Ethernet and IPv6 Headers | Original GPU server communication |
| Inner UDP and RoCEv2 Headers | RDMA transport, including UDP destination port 4791 |
| VXLAN Header | Tenant Layer 3 VNI |
| Outer UDP and IPv6 Headers | VXLAN transport between leaf VTEPs; UDP destination port 4789 |
| Outer Ethernet Header | Next-hop forwarding on the physical fabric link |

The inner GPU interface IPv6 addresses remain unchanged through the VXLAN tunnel. The outer Ethernet header is rewritten at each Layer 3 hop, while the outer IPv6 header identifies the VTEPs. Router MAC information supplied with the EVPN Type 5 route supports Pure Layer 3 VXLAN forwarding without a MAC-VRF or distributed Layer 2 bridging.

<span id="figure-21-rocev2-over-ipv6-with-vxlan-ipv6-encapsulation"></span>![Figure 21: RoCEv2 over IPv6 with VXLAN IPv6 Encapsulation](images/figure-21-rocev2-over-ipv6-with-vxlan-ipv6-encapsulation.png)

*Figure 21: RoCEv2 over IPv6 with VXLAN IPv6 Encapsulation*

> Note: Figure 21 illustrates RoCEv2 traffic encapsulation in Plane 1. Plane 2 uses the same encapsulation and forwarding mechanisms independently, with its own leaf and spine switches, VTEP addresses, and GPU-facing IPv6 addresses.

### RoCEv2 Traffic Flows Across the Fabric

The placement of GPU servers and individual GPUs assigned to a tenant directly influences how RoCEv2 traffic is forwarded across the rail-optimized GPU Backend Fabric. Depending on the tenant isolation model, GPU-to-NIC assignments, server placement, and NCCL communication patterns, traffic may remain within a single leaf switch or require forwarding through the spine layer.

Both Server Isolation and GPU Isolation support local leaf forwarding and inter-leaf communication. The forwarding path depends on the physical location of the participating GPU/NIC pairs and how the application exchanges data between them.

Figure 22 illustrates six representative scenarios demonstrating how tenant resource placement affects network forwarding.

#### Server Isolation: Impact of Server Placement and GPU Communication Patterns

In the Server Isolation model, a tenant is assigned one or more complete GPU servers, with all eight GPU/NIC pairs belonging exclusively to that tenant.

**Example 1: Same-POD Servers with Spine Traversal**

Tenant B is assigned three complete servers within POD 1. Although all participating servers connect to the same POD, the illustrated GPU communication pattern includes traffic between GPU interfaces connected to different rail leaf switches.

These inter-rail communications require forwarding through the spine layer using EVPN/VXLAN. Therefore, placing all of a tenant’s servers within the same POD does not guarantee that spine traversal can be avoided.

**Example 2: Same-POD Servers with Local Leaf Forwarding**

Tenant A is assigned two complete servers within POD 2. In this example, communication between corresponding GPU/NIC rails remains within their respective leaf switches.

Because the communicating GPU interfaces connect to the same rail leaves, these inter-server traffic exchanges can be forwarded locally without VXLAN encapsulation or spine traversal.

Together, Examples 1 and 2 demonstrate that server placement and the GPU communication pattern determine whether traffic remains at the leaf level or traverses the spine layer.

#### GPU Isolation: Impact of Individual GPU Placement

In the GPU Isolation model, individual GPU/NIC pairs within a server can be assigned to different tenants. Tenant placement must account for the GPU rail assignments, the participating servers, and the communication patterns used by distributed workloads.

**Example 3: Multiple Tenants with Local Leaf Forwarding**

Tenant A is assigned GPU 1 on two servers within POD 1, while Tenant B is assigned GPU 8 on those same servers.

Tenant A’s GPU interfaces communicate through the Rail 1 leaf, while Tenant B’s interfaces communicate independently through the Rail 8 leaf. Both tenants remain isolated in their corresponding IP-VRFs, and neither traffic path requires spine traversal.

**Example 4: Multiple GPU Rails with Local Leaf Forwarding**

Tenant A is assigned GPU 1 and GPU 8 on two servers within the same POD.

Although the tenant uses two GPU rails, the illustrated communication pattern uses local NVLink/NVSwitch connectivity for communication within each server and the corresponding rail leaves for inter-server communication.

As a result, the illustrated traffic does not require spine traversal. This demonstrates that assigning GPUs from different rails to the same tenant does not necessarily result in inter-leaf traffic.

**Example 5: Different GPU Rails Requiring Spine Traversal**

Tenant A is assigned GPU 1 on Server 1 and GPU 8 on Server 2 within the same POD.

Because these GPUs use network interfaces connected to different rail leaf switches, their inter-server RoCEv2 communication requires forwarding through the spine layer.

The ingress leaf resolves the destination through an EVPN Type 5 route and encapsulates the traffic in VXLAN for transport to the destination leaf VTEP.

**Example 6: GPU Placement Across Multiple PODs**

Tenant A is assigned GPU 1 on multiple servers distributed across POD 1 and POD 2.

Communication between corresponding GPU interfaces within POD 1 can remain at the Rail 1 leaf. However, communication between GPU interfaces located in different PODs requires forwarding through the spine layer.

This example demonstrates how distributing a tenant’s GPUs across multiple PODs introduces additional network forwarding paths, even when the GPUs use corresponding rails.

#### RoCEv2 Forwarding Behavior

The forwarding behavior illustrated in Figure 22 follows two mechanisms:

- **Local Leaf Forwarding:** When communicating GPU interfaces belong to the same tenant and connect to the same leaf switch, the leaf performs an IPv6 route lookup within the corresponding tenant IP-VRF and forwards the packet directly toward the destination server interface. VXLAN encapsulation and spine traversal are not required.

- **Inter-Leaf Forwarding:** When communicating GPU interfaces connect to different leaf switches, the ingress leaf performs a tenant IP-VRF route lookup and resolves the destination through an EVPN Type 5 route. It encapsulates the RoCEv2 packet in VXLAN using the tenant VNI and destination leaf VTEP address, then forwards the packet through the spine layer using the IPv6 underlay.

The spine switches forward the outer IPv6 packet toward the destination VTEP. They do not perform tenant IP-VRF lookups or VXLAN encapsulation and decapsulation. The destination leaf removes the VXLAN encapsulation and forwards the original packet to the appropriate GPU-facing interface.

ECMP and flowlet-based DLB distribute traffic across the available leaf-to-spine paths **within the selected network plane**.

Importantly, tenant server and GPU placement determines the available network paths, while NCCL communication patterns determine which GPU interfaces exchange data. Effective tenant placement can reduce unnecessary spine traversal for communication patterns that benefit from rail-local forwarding.

<span id="figure-22-impact-of-server-and-gpu-placement-on-rocev2-traffic-forwarding"></span>![Figure 22: Impact of Server and GPU Placement on RoCEv2 Traffic Forwarding](images/figure-22-impact-of-server-and-gpu-placement-on-rocev2-traffic-forward.png)

*Figure 22: Impact of Server and GPU Placement on RoCEv2 Traffic Forwarding*

> Note: Figure 22 illustrates tenant placement and forwarding behavior within a single GPU Backend network plane. The same considerations apply independently to Plane 1 and Plane 2.

#### RoCEv2 Traffic Forwarding Across the Twin-Plane Architecture

NCCL and the underlying RDMA transport determine which ConnectX-8 interfaces are used. RoCEv2 traffic sent through Port 1 is carried by Plane 1, while traffic sent through Port 2 is carried by Plane 2. Each plane independently performs tenant route lookup, VXLAN encapsulation, ECMP/DLB forwarding, and congestion management.

The fabrics do not exchange tenant packets or provide direct forwarding paths between each other. For details of the corresponding GPU-to-rail mapping, refer to the [Twin-Plane Architecture with NVIDIA B300](#twin-plane-architecture-with-nvidia-b300) section.

## Load Balancing (ECMP and DLB)

The B300 GPU Backend Fabric provides multiple equal-cost paths between leaf switches through the spine layer of each network plane. Equal-Cost Multipath (ECMP) distributes flows across these paths using a hash of packet header fields, preserving packet order within each selected path.

Distributed AI workloads can generate sustained, high-bandwidth elephant flows with limited flow variability. Static ECMP hashing can place multiple large flows on the same link while other links remain underutilized, increasing congestion and reducing effective GPU communication throughput.

To improve traffic distribution, this JVD uses flowlet-based Dynamic Load Balancing (DLB) on the QFX5241-64OD switches in **both GPU Backend planes**.

### Dynamic Load Balancing (DLB)

DLB considers egress link utilization and queue occupancy when selecting among available ECMP members. The switch uses these conditions to determine the preferred path for a new flowlet.

A flowlet is a burst of packets within a flow, separated from the next burst by a period of inactivity. Packets in the same flowlet use the same path. When the inactivity interval is exceeded, a subsequent flowlet can be assigned to another available ECMP member according to its current link quality.

Flowlet-based DLB improves utilization while reducing the risk of packet reordering compared with per-packet distribution. However, a continuously transmitting flow that does not exceed the inactivity interval may remain on the same path, even when another link becomes less congested.

#### DLB Port Quality

DLB uses port-quality information derived from link utilization and queue occupancy. The QFX implementation classifies available egress links into eight quality bands, numbered 0 through 7. Band 7 represents the highest-quality links, while Band 0 represents the lowest-quality links.

DLB favors eligible paths with better quality when selecting the egress interface for a new flowlet. Quality information is updated as interface utilization and queue occupancy change.

Figure 23 illustrates how flowlet-based DLB uses local egress port-quality information to select among available ECMP paths. In this example, the source leaf has four equal-cost paths through the spine layer, with port-quality values of 7, 1, 5, and 6. DLB selects the egress interface toward Spine 1 for a new flowlet because it has the highest quality value.

Port-quality values range from 0 (lowest quality) to 7 (highest quality) and are dynamically updated based on egress port utilization and queue occupancy. Subsequent flowlets can be assigned to different ECMP members as link conditions change, while packets within the same flowlet remain on the selected path.

The example illustrates path selection within Plane 1. Plane 2 operates independently using the same mechanism.

<span id="figure-23-dlb-port-quality-and-flowlet-path-selection"></span>![Figure 23: DLB Port Quality and Flowlet Path Selection](images/figure-23-dlb-port-quality-and-flowlet-path-selection.png)

*Figure 23: DLB Port Quality and Flowlet Path Selection*

For more information, refer to [Dynamic Load Balancing](https://www.juniper.net/documentation/us/en/software/junos/interfaces-ethernet-switches/topics/topic-map/dynamic-load-balancing.html) and [DLB Port Quality Metrics](https://www.juniper.net/documentation/us/en/software/junos/ai-ml-evo/interfaces-ethernet-switches/topics/topic-map/port-quality-metric.html).

### Load Balancing in the Twin-Plane Architecture

**ECMP and DLB are configured and operate independently in Plane 1 and Plane 2.** Each plane uses its own ECMP paths, egress link utilization, queue occupancy, and DLB decisions. There is no DLB coordination or traffic redistribution between the two fabrics.

GPU-side interface selection is a separate function performed by NCCL and the RDMA transport. Selecting a ConnectX-8 interface determines which plane carries the corresponding traffic; it does not mean NCCL performs congestion-aware load balancing between the planes.

Within each plane, DLB provides path selection and DCQCN provides end-to-end RoCEv2 congestion control. The two functions are complementary and are configured according to that plane’s forwarding and congestion management requirements.

## Congestion Management and Congestion Control

The B300 twin-plane GPU Backend Fabric uses VXLAN-aware Data Center Quantized Congestion Notification (DCQCN), Explicit Congestion Notification (ECN), and Priority Flow Control (PFC) to support high-bandwidth RoCEv2 communication while minimizing packet loss and congestion-related delays.

DCQCN is an end-to-end congestion control mechanism. ECN provides congestion indications that cause the transmitting ConnectX-8 adapter to reduce its sending rate, while PFC provides link-level loss avoidance when congestion exceeds the configured thresholds. The design aims to trigger ECN-based rate control before PFC becomes necessary.

**Congestion management and Class of Service (CoS) are configured independently in each plane**, including ECN thresholds, PFC behavior, traffic classification, scheduling, and buffer management.

### Priority Flow Control (PFC)

PFC, defined by IEEE 802.1Qbb, pauses a specific Ethernet traffic priority when the available buffer resources become insufficient. Unlike link-wide Ethernet flow control, PFC can pause one priority without stopping traffic assigned to other priorities.

Excessive PFC can introduce delays, head-of-line blocking, and congestion propagation. For this reason, PFC is used as a loss-avoidance mechanism alongside ECN rather than as the primary method of congestion control.

<span id="figure-24-pfc-pause-frame-generation-and-behavior"></span>![Figure 24: PFC PAUSE Frame Generation and Behavior](images/figure-24-pfc-pause-frame-generation-and-behavior.png)

*Figure 24: PFC PAUSE Frame Generation and Behavior*

PFC operates independently on each Ethernet link. When congestion causes a lossless queue to reach its configured PFC threshold, the receiving device sends a PFC PAUSE frame to its directly connected upstream neighbor, temporarily stopping transmission for the affected priority. If congestion propagates upstream, additional devices can independently generate PFC PAUSE frames on their incoming links.

In this design, RoCEv2 traffic uses DSCP 26, mapped to the NO-LOSS forwarding class (queue 4) and PFC priority 3. PFC pauses affect only the corresponding traffic priority and remain confined to the individual GPU Backend plane. A PFC pause in Plane 1 does not directly pause traffic in Plane 2.

#### PFC Watchdog

Persistent PFC pauses can cause traffic stalls or deadlocks. The PFC watchdog monitors sustained pause conditions and can initiate corrective actions according to the configured recovery policy. It must be configured and monitored separately for the switches in each plane.

For implementation details, refer to the [PFC Watchdog documentation](https://www.juniper.net/documentation/us/en/software/junos/cos/topics/topic-map/cos-pfc-watchdog-configure.html).

### Explicit Congestion Notification (ECN)

ECN allows switches to mark packets when congestion is detected without immediately dropping them. For RoCEv2, congestion feedback involves three functions:

- **Congestion Point (CP):** The switch detects congestion and marks an ECN-capable packet with the Congestion Experienced (CE) indication.
- **Notification Point (NP):** The receiving ConnectX-8 adapter detects the indication and generates a Congestion Notification Packet (CNP).
- **Reaction Point (RP):** The transmitting adapter receives the CNP and adjusts its sending rate using DCQCN.

Unlike PFC, which operates between directly connected Ethernet devices, this process provides congestion feedback to the transmitting RDMA endpoint.

#### VXLAN Encapsulation and ECN

The B300 GPU Backend Fabric carries RoCEv2 over an IPv6 EVPN/VXLAN overlay. Intermediate switches forward encapsulated traffic according to the outer IPv6 header and can mark its ECN field during congestion.

During VXLAN decapsulation, the congestion indication must be propagated from the outer IPv6 header to the inner IPv6 header. The receiving ConnectX-8 can then generate the CNP required by DCQCN. This behavior is configured independently in each GPU Backend plane.

### Traffic Classification

The GPU Backend Fabric uses DSCP-based classification on the untagged Layer 3 GPU-facing interfaces. Two forwarding classes provide the required treatment for RoCEv2 data and congestion feedback:

- **NO-LOSS:** Carries RoCEv2 data traffic and uses the designated lossless queue with ECN and PFC behavior.
- **CNP:** Carries RoCEv2 congestion notifications and receives preferential scheduling to support timely rate adjustment at the transmitting endpoints.

DSCP classification, forwarding-class assignments, and PFC priority mapping must be applied consistently on the appropriate server-facing and fabric interfaces **within each plane**.

For additional information, refer to [Understanding PFC Using DSCP at Layer 3 for Untagged Traffic](https://www.juniper.net/documentation/us/en/software/junos/traffic-mgmt-qfx/cos/topics/concept/cos-lossless-l3-dscp-pfc-understanding.html).

### Buffer Management and Traffic Scheduling

Shared and dedicated switch buffer resources absorb traffic bursts and support the queue behavior required by the RoCEv2 forwarding classes. Lossless queues must also have sufficient headroom for packets that remain in flight after a PFC PAUSE frame is generated.

The NO-LOSS forwarding class uses ECN marking based on queue occupancy and the configured congestion profile. CNP traffic receives high-priority scheduling so that congestion feedback is not delayed by sustained RoCEv2 data traffic.

Buffer allocation, ECN thresholds, PFC thresholds, and scheduling must be coordinated within each plane. The configuration should initiate congestion feedback before buffers are exhausted and limit unnecessary PFC pauses.

ECN provides end-to-end congestion feedback for RoCEv2 traffic without requiring immediate packet drops or PFC pauses. As the NO-LOSS queue occupancy increases, the switch acting as the Congestion Point (CP) marks ECN-capable packets with the Congestion Experienced (CE) indication. The configured ECN profile increases the marking probability from 0% at 55% buffer occupancy to 100% at 90% occupancy.

When the marked packet reaches the receiving ConnectX-8 adapter, the Notification Point (NP) generates a Congestion Notification Packet (CNP) and sends it to the transmitting adapter. The transmitting adapter, acting as the Reaction Point (RP), uses DCQCN to reduce its transmission rate and subsequently adjust it as congestion subsides.

Unlike PFC, ECN and DCQCN provide end-to-end congestion feedback without pausing the entire traffic priority on an Ethernet link. Each GPU Backend plane implements this mechanism independently.

<span id="figure-25-ecn-marking-and-dcqcn-congestion-feedback"></span>![Figure 25: ECN Marking and DCQCN Congestion Feedback](images/figure-25-ecn-marking-and-dcqcn-congestion-feedback.png)

*Figure 25: ECN Marking and DCQCN Congestion Feedback*

### Congestion Management in the Twin-Plane Architecture

The two GPU Backend planes have independent forwarding queues, buffers, ECN marking, PFC signaling, and scheduling policies. Congestion within one plane does not directly consume the switch resources of the other plane.

Each ConnectX-8 interface participates in DCQCN for the RoCEv2 path it uses. Although the networks operate independently, a distributed GPU workload can use both planes, so congestion affecting one plane may still affect overall workload performance.

The same congestion management design is applied separately to Plane 1 and Plane 2, with independent traffic classification, congestion feedback, and recovery behavior.

## NVIDIA B300 HGX GPU Servers

The NVIDIA HGX B300 platform provides the GPU compute resources for distributed AI training and inference. The HPE Compute XD690 used in this design contains eight NVIDIA B300 SXM6 GPUs, NVLink/NVSwitch connectivity, and eight NVIDIA ConnectX-8 SuperNICs. See the [NVIDIA HGX AI Factory component overview](https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/components.html) and [HPE Compute XD690 QuickSpecs](https://www.hpe.com/us/en/collaterals/collateral.a50009220enw.html).

### GPU Computing and Intra-Server Communication

NVLink/NVSwitch provides communication between GPUs within the server. Inter-server communication uses ConnectX-8 adapters and RoCEv2 over the two GPU Backend network planes. NVIDIA NCCL selects communication mechanisms according to the GPU topology, collective algorithm, and transport configuration.

### Connections to the AI Fabrics

The B300 servers connect to the GPU Backend, Frontend, Storage Backend, and Out-of-Band Management networks through separate interfaces.

##### Table 8: HPE Compute XD690 Network Connections

| Network Connection | Server Interface | Role in This Design |
|----|----|----|
| GPU Backend Plane 1 | Eight 400GbE ConnectX-8 connections, one per GPU/NIC pair | Inter-server GPU communication through Plane 1 |
| GPU Backend Plane 2 | Eight 400GbE ConnectX-8 connections, one per GPU/NIC pair | Inter-server GPU communication through Plane 2 |
| Storage Backend | BlueField-3 400GbE interface `stor0_eth`, connected to a Storage Backend leaf switch | Dataset and checkpoint access to VAST storage |
| Frontend | BlueField-3 400GbE interface `mgmt0_eth`, connected to the Frontend Fabric | Workload access, orchestration, and GPU bootstrap/control communication |
| Out-of-Band Management | Dedicated server management Ethernet interface | Hardware monitoring, remote management, and recovery |

The BlueField-3 interface assignments apply to the HPE Compute XD690 configuration described in this JVD.

#### GPU Backend Connections

Each B300 server provides eight 400GbE connections to Plane 1 and eight to Plane 2, corresponding to **3.2 Tbps per plane and 6.4 Tbps of aggregate server-facing link capacity**. These are link-capacity values, not guaranteed application throughput. The rail mapping and Port 1/Port 2 connections are described in [Twin-Plane Architecture with NVIDIA B300](#twin-plane-architecture-with-nvidia-b300).

#### Frontend and Storage Backend Connections

The HPE Compute XD690 includes two BlueField-3 controllers. In the configuration documented here, `stor0_eth` provides a 400GbE connection to the Storage Backend Fabric, while `mgmt0_eth` provides the 400GbE Frontend connection. These connections are separate from the GPU Backend fabrics.

The `stor0_eth` and `mgmt0_eth` interfaces use separate ports of one BlueField-3 controller. The second controller is not used for an additional Storage Backend connection in this JVD. Physical 400GbE port speeds do not, by themselves, establish aggregate host bandwidth, which depends on the adapter and host configuration. Refer to the [NVIDIA networking hardware reference](https://docs.nvidia.com/enterprise-reference-architectures/nvl72-ai-factory/latest/networking-hardware.html).

<span id="figure-26-hpe-compute-xd690-frontend-and-storage-backend-connections"></span>![Figure 26: HPE Compute XD690 Frontend and Storage Backend Connections](images/figure-26-hpe-compute-xd690-frontend-and-storage-backend-connections.png)

*Figure 26: HPE Compute XD690 Frontend and Storage Backend Connections*

#### Out-of-Band Management Connection

The server management interface connects to the Out-of-Band Management network for hardware monitoring and recovery. This network is separate from the GPU Backend data path and does not carry RoCEv2 GPU communication.

<span id="figure-27-hpe-compute-xd690-out-of-band-management-connectivity"></span>![Figure 27: HPE Compute XD690 Out-of-Band Management Connectivity](images/figure-27-hpe-compute-xd690-out-of-band-management-connectivity.png)

*Figure 27: HPE Compute XD690 Out-of-Band Management Connectivity*

### Role in Twin-Plane Operation and Multitenancy

The B300 server connects to both GPU Backend planes but does not forward packets between them. Each GPU/NIC pair follows the same tenant assignment on its two plane-facing ports. IP-VRFs provide network isolation, while supported host and device-access controls enforce GPU and NIC isolation within a shared server.

The planes provide separate switching and routing failure domains, but the B300 server and its ConnectX-8 adapters remain shared physical components. Failure of a server or adapter can affect connectivity through both planes.

## NVIDIA ConnectX-8 Network Adapters

Each NVIDIA HGX B300 server in this JVD contains eight ConnectX-8 SuperNICs, one per GPU. Each adapter provides an 800GbE connection implemented as two 400GbE links, one to each GPU Backend plane. The HPE Compute XD690 exposes the connections through OSFP cages in the GPU tray.

The NVIDIA ConnectX-8 SuperNICs were validated for interoperability with the HPE Juniper Networking QFX5241-64OD switches, including 400GbE connectivity, IPv6 RoCEv2, and congestion management in both planes.

### RDMA and GPU Communication Capabilities

The ConnectX-8 adapters provide hardware-offloaded RoCEv2 for inter-server RDMA communication. NVIDIA GPUDirect RDMA enables supported direct data transfers between the NIC and GPU memory without staging the payload through host memory, subject to the hardware, driver, firmware, and configuration requirements. Refer to the [CUDA GPUDirect RDMA documentation](https://docs.nvidia.com/cuda/gpudirect-rdma/).

The adapters originate and terminate IPv6 RoCEv2 traffic. EVPN/VXLAN encapsulation, tenant IP-VRF forwarding, and fabric-side ECMP/DLB are performed by the QFX5241-64OD switches in the corresponding plane.

### Physical Connections to Both Planes

Port 1 of each ConnectX-8 connects to its assigned rail leaf in Plane 1, while Port 2 connects to the matching rail leaf in Plane 2. Both ports of the GPU/NIC pair are assigned to the same tenant, although the tenant network configuration is maintained independently in each plane.

The OSFP cage is the physical connection point; optics, cabling, and switch-side port configuration must support the intended two 400GbE connections. The two plane-facing links are not a cross-plane link aggregation group.

The corresponding physical connections are illustrated in Figures 11–13 of the [Twin-Plane Architecture with NVIDIA B300](#twin-plane-architecture-with-nvidia-b300) section.

### Interface Selection and Rail Alignment

NCCL and the RDMA transport select available interfaces according to GPU/NIC affinity, the selected communication topology, and the transport configuration. Variables such as `NCCL_IB_HCA` and `NCCL_CROSS_NIC` can influence interface selection; their behavior depends on the installed NCCL version. Refer to the [NVIDIA NCCL environment variables](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html).

Interface selection determines which plane carries the traffic. It does not imply automatic congestion-aware balancing between Plane 1 and Plane 2.

### Congestion Control Responsibilities

When the receiving ConnectX-8 detects ECN-marked RoCEv2 traffic, it generates a CNP toward the transmitting adapter. The transmitter adjusts its rate using DCQCN. The QFX switches provide the associated ECN marking, PFC, classification, buffer management, and scheduling **independently within each plane**.

This congestion feedback regulates the affected RDMA communication path; it does not automatically move traffic to the other plane.

### Failure and Recovery Behavior

A failed port or link can leave the other plane-facing connection available, but established RDMA connections do not automatically migrate solely because a second connection exists. Recovery of an active NCCL workload depends on transport behavior and may require reconnection, communicator reinitialization, or job restart.

## NVIDIA BlueField-3 Network Adapters

NVIDIA BlueField-3 adapters provide the Frontend and Storage Backend connections on the HPE Compute XD690 servers. This design uses two BlueField-3 controllers with 400GbE QSFP112 network connections. Unlike the ConnectX-8 SuperNICs used for inter-server GPU communication, these adapters connect to the separate Frontend and Storage Backend Fabrics.

The NVIDIA BlueField-3 adapters were validated for interoperability with the HPE Juniper Networking QFX5140-24CD8O Frontend leaf switches and QFX5130-32CD Storage Backend leaf switches, including physical connectivity, interface operation, and the corresponding network services.

### Frontend and Storage Backend Connections

The server uses `stor0_eth` for Storage Backend connectivity and `mgmt0_eth` for Frontend connectivity. The interface assignments are summarized below:

| B300 Server Interface | Fabric | Network Connection |
|----|----|----|
| `stor0_eth` | Storage Backend | 400GbE to a Storage Backend leaf switch |
| `mgmt0_eth` | Frontend | 400GbE to a Frontend leaf switch |

The `stor0_eth` and `mgmt0_eth` interfaces are associated with separate ports on one BlueField-3 controller. The Netplan configuration identifies each interface by its permanent MAC address.

BlueField-3 interface connectivity to the Frontend and Storage Backend Fabrics is independent of the two ConnectX-8 GPU Backend planes. For the NVIDIA BlueField-3 dual-port hardware options, refer to the [NVIDIA HGX AI Factory component overview](https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/components.html).

## GPU Backend Fabric Configuration Using CLI

### Fabric Leaf and Spine Configuration

For detailed CLI configuration procedures for the GPU Backend Fabric, refer to the [AI Data Center Multitenancy with EVPN/VXLAN Validated Design](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-evpn-multitenancy/fabric_devices_configuration.html).

The configuration procedures must be applied independently to Plane 1 and Plane 2, ensuring that each plane uses unique IPv6 addresses and prefixes, including loopback addresses and GPU-facing /64 prefixes, to prevent addressing conflicts between the two fabrics.

### B300 Server Configuration

#### Configure NVIDIA ConnectX-8 SuperNICs

Configure the NVIDIA ConnectX-8 SuperNICs on the B300 GPU servers for the GPU Backend Ethernet connections. The following `mlxconfig` settings are used in the B300 server configuration, including port splitting, RDMA congestion control, and the associated CNP settings.

The command selects NVIDIA PCI devices with ID `15b3:1023` and applies the settings to function `.0` of each device. Use the full PCI address when invoking `mlxconfig`:

``` bash
for device in $(lspci -D -nn -d 15b3:1023 | awk '{print $1}' | grep -E '\.0$' | sort -u); do
  sudo mlxconfig -d "$device" -y set \
    LINK_TYPE_P1=2 \
    'MODULE_SPLIT_M0[0..7]=1' \
    'MODULE_SPLIT_M0[8..15]=FF' \
    NUM_OF_PF=2 \
    NUM_OF_PLANES_P1=2 \
    LAG_RESOURCE_ALLOCATION=PRE_ALLOCATION \
    SRIOV_EN=1 \
    NUM_OF_VFS=1 \
    USER_PROGRAMMABLE_CC=1 \
    ROCE_CC_STEERING_EXT=ENABLED \
    ROCE_ADAPTIVE_ROUTING_EN=True \
    TX_SCHEDULER_LOCALITY_MODE=ACCUMULATIVE \
    ROCE_RTT_RESP_DSCP_P1=48 \
    ROCE_RTT_RESP_DSCP_MODE_P1=1 \
    FLEX_PARSER_PROFILE_ENABLE=10 \
    RDE_DISABLE=1 \
    VF_LOG_BAR_SIZE=5 \
    CNP_DSCP_P1=48 \
    CNP_802P_PRIO_P1=6 \
    ROCE_CC_PRIO_MASK_P1=8
done
```

Apply the required server power cycle for firmware port-configuration changes to take effect, and verify that each ConnectX-8 exposes the two intended 400GbE interfaces before configuring Netplan.

#### Configure GPU NIC QoS

The gpu-nic-qos.sh script configures and verifies Quality of Service (QoS) settings on the NVIDIA GPU Backend network interfaces. It automatically discovers the available GPU-facing interfaces and their corresponding RDMA devices, configures Priority Flow Control (PFC) on priority 3, enables DSCP-based classification, and sets the RDMA traffic class to 106 (DSCP 26). These settings help ensure consistent traffic classification and congestion management between the NVIDIA ConnectX-8 adapters and the GPU Backend Fabric. The script supports both configuration and verification modes.

The systemd timer was used to periodically reapply and verify the NIC QoS configuration, ensuring that the required settings are maintained during repeated network resiliency and failure recovery tests, including scenarios involving NIC resets or driver reloads.

Save the script as `/usr/local/bin/gpu-nic-qos.sh`:

``` bash
#!/bin/bash
#
# Configure and verify QoS/RDMA settings on GPU-facing Mellanox/NVIDIA NICs.
#
# Supported interface naming conventions:
#   B300: ai*
#   H100: gpu[0-9]*_eth
#
# Usage:
#   gpu-nic-qos check
#   gpu-nic-qos configure
#
# The script intentionally does NOT enforce a particular number of interfaces.
# It configures/verifies every currently-present interface matching the
# configured patterns.

set -u
set -o pipefail

# ---------------------------------------------------------------------------
# Desired configuration
# ---------------------------------------------------------------------------

DSCP=26
TOS=106
PCP=3

# Interface patterns that identify GPU/RDMA interfaces.
INTERFACE_PATTERNS=(
    "ai*"
    "gpu[0-9]*_eth"
)

# ---------------------------------------------------------------------------
# Commands
# ---------------------------------------------------------------------------

MLNX_QOS="/usr/bin/mlnx_qos"
RDMA="/usr/bin/rdma"
DCB="/usr/sbin/dcb"
JQ="/usr/bin/jq"
CMA_ROCE_TOS="/usr/sbin/cma_roce_tos"

# Depending on the installation, cma_roce_tos may be elsewhere.
if [[ ! -x "$CMA_ROCE_TOS" ]]; then
    CMA_ROCE_TOS="$(command -v cma_roce_tos 2>/dev/null || true)"
fi

LOCKFILE="/run/lock/gpu-nic-qos.lock"

# ---------------------------------------------------------------------------
# Logging
# ---------------------------------------------------------------------------

log()
{
    printf '%s\n' "$*"
}

warn()
{
    printf 'WARNING: %s\n' "$*" >&2
}

error()
{
    printf 'ERROR: %s\n' "$*" >&2
}

# ---------------------------------------------------------------------------
# Usage
# ---------------------------------------------------------------------------

usage()
{
    cat <<EOF
Usage:
    $(basename "$0") check
    $(basename "$0") configure

Commands:
    check       Check the current configuration. Makes no changes.
    configure   Configure all currently-present matching interfaces,
                then verify the resulting configuration.
EOF
}

# ---------------------------------------------------------------------------
# Preconditions
# ---------------------------------------------------------------------------

check_dependencies()
{
    local missing=()

    [[ -x "$MLNX_QOS" ]]     || missing+=("$MLNX_QOS")
    [[ -x "$RDMA" ]]         || missing+=("$RDMA")
    [[ -x "$DCB" ]]          || missing+=("$DCB")
    [[ -x "$JQ" ]]           || missing+=("$JQ")
    [[ -x "$CMA_ROCE_TOS" ]] || missing+=("cma_roce_tos")

    if (( ${#missing[@]} )); then
        error "Missing required command(s):"
        printf '  %s\n' "${missing[@]}" >&2
        return 1
    fi

    return 0
}

# ---------------------------------------------------------------------------
# Interface discovery
# ---------------------------------------------------------------------------

# Populate global associative array:
#
#   INTERFACES[interface]=1
#
discover_interfaces()
{
    declare -gA INTERFACES=()

    local pattern path iface

    for pattern in "${INTERFACE_PATTERNS[@]}"; do
        # Use sysfs rather than parsing `ip link`. This also means an interface
        # is considered present regardless of whether it is UP or DOWN.
        for path in /sys/class/net/$pattern; do
            [[ -e "$path" ]] || continue

            iface="${path##*/}"

            [[ "$iface" == "lo" ]] && continue

            INTERFACES["$iface"]=1
        done
    done
}

# Return interfaces sorted alphabetically.
sorted_interfaces()
{
    printf '%s\n' "${!INTERFACES[@]}" | sort
}

# ---------------------------------------------------------------------------
# RDMA mapping
# ---------------------------------------------------------------------------

# Given an Ethernet interface, determine its RDMA device and port.
#
# Results are returned in global variables:
#
#   RDMA_DEVICE
#   RDMA_PORT
#
# Example:
#   ai1p1 -> mlx5_6 / 1
#
get_rdma_mapping()
{
    local iface="$1"
    local line devport netdev

    RDMA_DEVICE=""
    RDMA_PORT=""

    while IFS= read -r line; do
        # Expected format:
        #
        # link mlx5_6/1 state ACTIVE ... netdev ai1p1
        #
        [[ "$line" == *" netdev $iface "* ]] || continue

        devport="$(awk '{print $2}' <<< "$line")"

        if [[ "$devport" =~ ^([^/]+)/([0-9]+)$ ]]; then
            RDMA_DEVICE="${BASH_REMATCH[1]}"
            RDMA_PORT="${BASH_REMATCH[2]}"
            return 0
        fi
    done < <("$RDMA" link show 2>/dev/null)

    return 1
}

# ---------------------------------------------------------------------------
# PFC verification
# ---------------------------------------------------------------------------

check_pfc()
{
    local iface="$1"
    local json
    local actual

    if ! json="$("$DCB" -j pfc show dev "$iface" 2>/dev/null)"; then
        return 1
    fi

    # Require exactly:
    #   priority 3 = true
    #   every other priority = false
    actual="$(
        jq -er '
            .prio_pfc
            | if length != 8 then
                  false
              else
                  (.[3] == true) and
                  ([.[0], .[1], .[2], .[4], .[5], .[6], .[7]]
                    | all(. == false))
              end
        ' <<< "$json" 2>/dev/null
    )" || return 1

    [[ "$actual" == "true" ]]
}

# ---------------------------------------------------------------------------
# DSCP verification
# ---------------------------------------------------------------------------

check_dscp_mapping()
{
    local iface="$1"
    local json
    local actual

    if ! json="$("$DCB" -j app show dev "$iface" 2>/dev/null)"; then
        return 1
    fi

    # Verify specifically that DSCP 26 maps to priority 3.
    #
    # The observed dcb JSON representation is:
    #
    #   "dscp_prio":[[0,0],[1,0],...,[26,3],...]
    #
    actual="$(
        jq -er --argjson dscp "$DSCP" --argjson prio "$PCP" '
            any(.dscp_prio[]; .[0] == $dscp and .[1] == $prio)
        ' <<< "$json" 2>/dev/null
    )" || return 1

    [[ "$actual" == "true" ]]
}

# ---------------------------------------------------------------------------
# RDMA traffic-class verification
# ---------------------------------------------------------------------------

check_rdma_tclass()
{
    local device="$1"
    local port="$2"
    local path="/sys/class/infiniband/$device/tc/$port/traffic_class"
    local value

    [[ -r "$path" ]] || return 1

    value="$(cat "$path" 2>/dev/null)" || return 1

    [[ "$value" == "Global tclass=$TOS" ]]
}

# ---------------------------------------------------------------------------
# CMA RoCE ToS configuration
# ---------------------------------------------------------------------------

# cma_roce_tos does not leave a persistent configfs object behind.
#
# Its supplied implementation writes default_roce_tos, reads it back, and
# removes the temporary device directory if it created it. Therefore we treat
# a successful cma_roce_tos invocation as the configure+read-back operation.
#
# There is intentionally no separate "check CMA state" function here.

configure_cma_roce_tos()
{
    local device="$1"
    local port="$2"
    local output
    local rc

    output="$(
        "$CMA_ROCE_TOS" -d "$device" -p "$port" -t "$TOS" 2>&1
    )"
    rc=$?

    if (( rc != 0 )); then
        error "cma_roce_tos failed for $device port $port"
        printf '%s\n' "$output" >&2
        return 1
    fi

    # The supplied cma_roce_tos implementation prints the value that it read
    # immediately after writing it. Require the expected value to be present.
    if ! grep -qx "$TOS" <<< "$output"; then
        error "cma_roce_tos did not read back expected ToS=$TOS for $device port $port"
        printf '%s\n' "$output" >&2
        return 1
    fi

    return 0
}

# ---------------------------------------------------------------------------
# Configure one interface
# ---------------------------------------------------------------------------

configure_interface()
{
    local iface="$1"
    local device="$2"
    local port="$3"
    local pfcstr

    # DSCP 26 -> PCP/priority 3.
    pfcstr="0,0,0,1,0,0,0,0"

    log "  $iface ($device/$port): configuring"

    if ! "$MLNX_QOS" -i "$iface" --pfc "$pfcstr" >/dev/null 2>&1; then
        error "$iface: mlnx_qos --pfc failed"
        return 1
    fi

    if ! "$MLNX_QOS" -i "$iface" --trust dscp >/dev/null 2>&1; then
        error "$iface: mlnx_qos --trust dscp failed"
        return 1
    fi

    local tc_path="/sys/class/infiniband/$device/tc/$port/traffic_class"

    if [[ ! -w "$tc_path" ]]; then
        error "$iface: cannot write $tc_path"
        return 1
    fi

    if ! printf '%s\n' "$TOS" > "$tc_path"; then
        error "$iface: failed to set RDMA traffic class"
        return 1
    fi

    if ! configure_cma_roce_tos "$device" "$port"; then
        error "$iface: failed to configure CMA RoCE ToS"
        return 1
    fi

    return 0
}

# ---------------------------------------------------------------------------
# Verify one interface
# ---------------------------------------------------------------------------

verify_interface()
{
    local iface="$1"
    local device="$2"
    local port="$3"
    local failed=0

    if check_pfc "$iface"; then
        printf '    PFC:        OK\n'
    else
        printf '    PFC:        FAIL (expected priority %d ON, all others OFF)\n' "$PCP"
        failed=1
    fi

    if check_dscp_mapping "$iface"; then
        printf '    DSCP %d:     OK -> priority %d\n' "$DSCP" "$PCP"
    else
        printf '    DSCP %d:     FAIL (expected priority %d)\n' "$DSCP" "$PCP"
        failed=1
    fi

    if check_rdma_tclass "$device" "$port"; then
        printf '    RDMA TOS:   OK (%d)\n' "$TOS"
    else
        printf '    RDMA TOS:   FAIL (expected %d)\n' "$TOS"
        failed=1
    fi

    return "$failed"
}

# ---------------------------------------------------------------------------
# Check all interfaces
# ---------------------------------------------------------------------------

do_check()
{
    local iface device port
    local found=0
    local failures=0
    local mapping_failures=0

    discover_interfaces

    if (( ${#INTERFACES[@]} == 0 )); then
        error "No interfaces matching configured patterns were found:"
        printf '  %s\n' "${INTERFACE_PATTERNS[@]}" >&2
        return 2
    fi

    log "Found ${#INTERFACES[@]} matching interface(s):"

    while IFS= read -r iface; do
        [[ -n "$iface" ]] || continue
        found=1

        if ! get_rdma_mapping "$iface"; then
            printf '\n%s: ERROR - no RDMA link found\n' "$iface"
            mapping_failures=$((mapping_failures + 1))
            continue
        fi

        device="$RDMA_DEVICE"
        port="$RDMA_PORT"

        printf '\n%s -> %s/%s\n' "$iface" "$device" "$port"

        if ! verify_interface "$iface" "$device" "$port"; then
            failures=$((failures + 1))
        fi
    done < <(sorted_interfaces)

    if (( ! found )); then
        error "No interfaces found"
        return 2
    fi

    if (( mapping_failures > 0 || failures > 0 )); then
        log ""
        log "RESULT: FAIL"
        log "  interfaces with no RDMA mapping: $mapping_failures"
        log "  interfaces with configuration failures: $failures"
        return 1
    fi

    log ""
    log "RESULT: OK"
    return 0
}

# ---------------------------------------------------------------------------
# Configure all interfaces, then verify all interfaces
# ---------------------------------------------------------------------------

do_configure()
{
    local iface device port
    local configure_failures=0
    local mapping_failures=0
    local found=0

    discover_interfaces

    if (( ${#INTERFACES[@]} == 0 )); then
        error "No interfaces matching configured patterns were found:"
        printf '  %s\n' "${INTERFACE_PATTERNS[@]}" >&2
        return 2
    fi

    log "Found ${#INTERFACES[@]} matching interface(s)."
    log "Configuring all discovered interfaces..."

    while IFS= read -r iface; do
        [[ -n "$iface" ]] || continue
        found=1

        if ! get_rdma_mapping "$iface"; then
            error "$iface: no RDMA link found"
            mapping_failures=$((mapping_failures + 1))
            continue
        fi

        device="$RDMA_DEVICE"
        port="$RDMA_PORT"

        if ! configure_interface "$iface" "$device" "$port"; then
            configure_failures=$((configure_failures + 1))
        fi
    done < <(sorted_interfaces)

    log ""
    log "Configuration complete."
    log ""
    log "Verifying all discovered interfaces..."

    # Re-run discovery/mapping rather than assuming the state is unchanged.
    if ! do_check; then
        return 1
    fi

    if (( configure_failures > 0 || mapping_failures > 0 )); then
        error "Configuration encountered failures."
        return 1
    fi

    return 0
}

# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

main()
{
    if (( EUID != 0 )); then
        error "This script must be run as root."
        exit 1
    fi

    case "${1:-}" in
        check|configure)
            ;;
        -h|--help|help)
            usage
            exit 0
            ;;
        *)
            usage >&2
            exit 2
            ;;
    esac

    check_dependencies || exit 1

    # Prevent the periodic timer and a manual invocation from modifying the
    # same NICs simultaneously.
    exec 9>"$LOCKFILE"

    if ! flock -n 9; then
        error "Another gpu-nic-qos instance is already running."
        exit 1
    fi

    case "$1" in
        check)
            do_check
            exit $?
            ;;
        configure)
            do_configure
            exit $?
            ;;
    esac
}

main "$@"
```

Create `/etc/systemd/system/node-nic-qos.service`:

``` ini
[Unit]
Description=Configure and verify GPU NIC QoS
After=network-pre.target
Wants=network-pre.target

# The script itself waits for/discovers the interfaces and RDMA devices.
# Do not order this after network-online.target; these NICs don't need to
# have carrier or an IP address for their QoS configuration.

[Service]
Type=oneshot
ExecStart=/usr/local/bin/gpu-nic-qos.sh configure
TimeoutStartSec=2min

# Make failures visible in systemd status/journal.
RemainAfterExit=no
```

#### Configure the GPU NIC QoS Systemd Timer

The `node-nic-qos.timer` periodically activates `node-nic-qos.service`, which runs `/usr/local/bin/gpu-nic-qos.sh configure`. The script discovers the GPU Backend interfaces, reapplies the required QoS settings, and verifies the result. This is useful during repeated B300 link failure, NIC reset, and driver reload testing, when NIC settings may need to be restored.

- **`OnBootSec=2min`:** First activation approximately two minutes after boot.
- **`OnUnitActiveSec=5min`:** Subsequent activations approximately five minutes after the service was last activated.
- **`AccuracySec=30s`:** Allows systemd a 30-second scheduling accuracy window.

The timer does not react immediately to a failed link. It runs the configuration and verification script at the next scheduled activation; it is not a substitute for NCCL or RDMA transport recovery. Each B300 server runs its own timer, independently of the two GPU Backend switch fabrics.

Create `/etc/systemd/system/node-nic-qos.timer`:

``` ini
[Unit]
Description=Periodically verify and repair GPU NIC QoS

[Timer]
OnBootSec=2min
OnUnitActiveSec=5min
AccuracySec=30s

[Install]
WantedBy=timers.target
```

Enable the timer:

``` bash
sudo chmod +x /usr/local/bin/gpu-nic-qos.sh
sudo systemctl daemon-reload
sudo systemctl enable --now node-nic-qos.timer
```

Verify the timer schedule and the service execution history:

``` bash
sudo systemctl status node-nic-qos.timer
sudo systemctl list-timers node-nic-qos.timer
sudo journalctl -u node-nic-qos.service --no-pager
```

### Configure Netplan for GPU Backend, Frontend, and Storage Interfaces

> Note: Although this section focuses on GPU Backend Fabric configuration, the Netplan procedure also covers the NVIDIA B300 server interfaces connected to the Frontend and Storage Backend Fabrics.

After connecting the NVIDIA B300 server interfaces to the appropriate GPU Backend rail leaves, Frontend Fabric, and Storage Backend Fabric, configure the Linux network interfaces using Netplan. Identify each interface by its **permanent MAC address** so the intended interface name remains associated with the correct ConnectX-8 or BlueField-3 connection.

Use the following interface naming convention:

- **GPU Backend:** `ai0p1` through `ai7p1` for Plane 1, and `ai0p2` through `ai7p2` for Plane 2. In `ai#p##`, `#` identifies GPU/NIC 0–7 and `##` identifies port 1 or 2.
- **Storage Backend:** `stor0_eth`.
- **Frontend:** `mgmt0_eth`.

The GPU Backend mappings must follow the GPU-to-rail and Port 1/Port 2 connections described in [Twin-Plane Architecture with NVIDIA B300](#twin-plane-architecture-with-nvidia-b300). Verify the physical connections and MAC addresses on each server before applying the configuration. The MAC address below is an example and must be replaced when configuring a different interface.

#### Configuration Steps

- Identify the available Ethernet interfaces and their permanent MAC addresses:

``` bash
   ip -br link
   sudo ethtool -P INTERFACE_NAME
```

- Edit the existing Netplan configuration file. Use `match: macaddress:` and `set-name:` for each of the 16 ConnectX-8 GPU Backend interfaces and the two Frontend/Storage Backend interfaces. The following **configuration template includes all 18 interfaces**. The MAC address for `ai0p1` is illustrative; replace it as necessary and replace every `REPLACE_WITH_*_MAC` placeholder with the permanent MAC address reported for that interface before running Netplan.

The GPU Backend interface settings below use IPv6 SLAAC, while the Frontend and Storage Backend entries illustrate **MAC-based interface naming only**. When integrating these entries into the existing working Netplan configuration, **preserve the actual addressing method (DHCP or static), routes, DNS, MTU, and other settings** already used by `mgmt0_eth` and `stor0_eth`. Do not replace the existing Frontend or Storage configuration with naming-only entries.

``` yaml
   network:
     version: 2
     renderer: networkd
     ethernets:
       # GPU Backend Plane 1: ConnectX-8 Port 1
       ai0p1:
         match:
           macaddress: "74:25:54:ba:61:6e"
         set-name: ai0p1
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai1p1:
         match:
           macaddress: "REPLACE_WITH_AI1P1_MAC"
         set-name: ai1p1
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai2p1:
         match:
           macaddress: "REPLACE_WITH_AI2P1_MAC"
         set-name: ai2p1
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai3p1:
         match:
           macaddress: "REPLACE_WITH_AI3P1_MAC"
         set-name: ai3p1
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai4p1:
         match:
           macaddress: "REPLACE_WITH_AI4P1_MAC"
         set-name: ai4p1
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai5p1:
         match:
           macaddress: "REPLACE_WITH_AI5P1_MAC"
         set-name: ai5p1
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai6p1:
         match:
           macaddress: "REPLACE_WITH_AI6P1_MAC"
         set-name: ai6p1
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai7p1:
         match:
           macaddress: "REPLACE_WITH_AI7P1_MAC"
         set-name: ai7p1
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       # GPU Backend Plane 2: ConnectX-8 Port 2
       ai0p2:
         match:
           macaddress: "REPLACE_WITH_AI0P2_MAC"
         set-name: ai0p2
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai1p2:
         match:
           macaddress: "REPLACE_WITH_AI1P2_MAC"
         set-name: ai1p2
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai2p2:
         match:
           macaddress: "REPLACE_WITH_AI2P2_MAC"
         set-name: ai2p2
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai3p2:
         match:
           macaddress: "REPLACE_WITH_AI3P2_MAC"
         set-name: ai3p2
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai4p2:
         match:
           macaddress: "REPLACE_WITH_AI4P2_MAC"
         set-name: ai4p2
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai5p2:
         match:
           macaddress: "REPLACE_WITH_AI5P2_MAC"
         set-name: ai5p2
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai6p2:
         match:
           macaddress: "REPLACE_WITH_AI6P2_MAC"
         set-name: ai6p2
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       ai7p2:
         match:
           macaddress: "REPLACE_WITH_AI7P2_MAC"
         set-name: ai7p2
         dhcp4: false
         dhcp6: false
         accept-ra: true
         link-local: [ipv6]
         ignore-carrier: true
         mtu: 9000
       # Storage Backend: preserve existing addressing and other settings
       stor0_eth:
         match:
           macaddress: "REPLACE_WITH_STOR0_ETH_MAC"
         set-name: stor0_eth
         mtu: 9000
       mgmt0_eth:
         match:
           macaddress: "REPLACE_WITH_MGMT0_ETH_MAC"
         set-name: mgmt0_eth
         mtu: 9000
```

Confirm that every specified permanent MAC address is unique and matches the intended physical interface. All 16 GPU Backend interfaces must retain the correct port-to-plane and GPU-to-rail mapping. The two Frontend/Storage entries above must be merged with their existing interface configuration before deployment.

- Validate and apply the configuration:

``` bash
   sudo netplan generate
   sudo netplan try
   sudo netplan apply
```

- Verify interface names and MAC mappings:

``` bash
ip -br link
networkctl status ai0p1
```

> Note: The GPU Backend interfaces use `systemd-networkd` to process IPv6 Router Advertisements. The Netplan settings `renderer: networkd` and `accept-ra: true` enable SLAAC address configuration and reception of IPv6 Route Information Options (RIOs).

By default, `systemd-networkd` accepts advertised route prefixes through `UseRoutePrefix=true`, allowing the server to install the tenant `/48` route without additional kernel parameters.

The IPv6 addresses and tenant routes will be installed after the GPU Backend leaf switches are configured to advertise the corresponding `/64` SLAAC prefixes and `/48` RIOs. Verification is covered in the Apstra configuration section.

#### Configure LLDP on the B300 Server

Link Layer Discovery Protocol (LLDP) can be used to verify the switch connections of the GPU Backend, Frontend, and Storage Backend interfaces after the server interfaces have been connected and configured. On Ubuntu, LLDP is provided by the `lldpd` service and queried using `lldpcli`. It is configured separately from Netplan.

Install and enable LLDP if it is not already running:

``` bash
sudo apt-get install -y lldpd
sudo systemctl enable --now lldpd
sudo systemctl status lldpd --no-pager
```

Display the discovered neighbors and verify the switch names and ports against the intended cabling:

``` bash
sudo lldpcli show neighbors summary
sudo lldpcli show neighbors
sudo lldpcli show neighbors ports stor0_eth,mgmt0_eth details
```

For the GPU Backend, verify that `ai0p1` through `ai7p1` connect to the intended Plane 1 leaf switches and that `ai0p2` through `ai7p2` connect to Plane 2. For Frontend and Storage Backend, verify the `mgmt0_eth` and `stor0_eth` connections against the intended cabling and HPE Juniper switch port assignments. LLDP identifies directly connected neighbors but does not verify IP routing or application traffic.

For additional information, refer to the [lldpd installation and configuration documentation](https://lldpd.github.io/installation.html).

#### Configure Netplan for Link Failure and Recovery

During GPU Backend resiliency testing, links between GPU servers and leaf switches are intentionally brought down and restored. For Netplan with the `networkd` renderer, `ignore-carrier: true` helps keep GPU-facing interfaces configured during temporary link failures. Apply it to all 16 GPU Backend interfaces across Plane 1 and Plane 2, as shown in the example above.

This setting does not guarantee that interrupted NCCL workloads survive a link failure or that SLAAC addresses, tenant `/48` routes, and RDMA GIDs remain valid after recovery. Before starting a new test, verify the expected IPv6 addressing and routes, device-to-RDMA mapping, and GIDs in both planes.

### Configure NCCL for GPU Backend Validation

NVIDIA Collective Communications Library (NCCL) uses environment variables to control GPU visibility, network interface selection, communication protocols, and resiliency behavior. In the twin-plane GPU Backend architecture, these settings are important to ensure that NCCL uses the intended GPU/NIC resources, establishes RoCEv2 communication over IPv6, and can utilize the network connections available through both independent planes. The configuration also enables NIC port failover and recovery mechanisms required for network resiliency validation.

#### Configure the NCCL Environment

The following settings are used in the B300 NCCL validation environment:

``` bash
export NCCL_SOCKET_IFNAME=mgmt0_eth
export NCCL_SOCKET_FAMILY=AF_INET6
export NCCL_IB_ADDR_FAMILY=AF_INET6
export NCCL_IB_ROCE_VERSION_NUM=2
export NCCL_IB_GID_INDEX=5

export NCCL_IB_MERGE_NICS=1
export NCCL_NET_MERGE_POLICY=ALL
export NCCL_IB_RESILIENCY_PORT_FAILOVER=1
export NCCL_IB_RESILIENCY_PORT_RECOVERY=1
export NCCL_IGNORE_NET_MISMATCH=1

export NCCL_DEBUG=INFO
```

##### Table 9: NCCL Environment Variables

| Variable | Value | Description |
|----|----|----|
| `NCCL_SOCKET_IFNAME` | `mgmt0_eth` | Selects the Frontend interface for NCCL socket/bootstrap communication. |
| `NCCL_SOCKET_FAMILY` | `AF_INET6` | Uses IPv6 for NCCL socket communication. |
| `NCCL_IB_ADDR_FAMILY` | `AF_INET6` | Selects IPv6 when NCCL automatically chooses RDMA GIDs. |
| `NCCL_IB_ROCE_VERSION_NUM` | `2` | Selects RoCEv2 communication. |
| `NCCL_IB_GID_INDEX` | `5` | Selects the RDMA GID table entry used for RoCEv2 communication. |
| `NCCL_IB_MERGE_NICS` | `1` | Enables merging of eligible NIC ports into logical devices. |
| `NCCL_NET_MERGE_POLICY` | `ALL` | Allows eligible network devices to be merged regardless of rail assignment. |
| `NCCL_IB_RESILIENCY_PORT_FAILOVER` | `1` | Enables NIC port failover during network failures in supported NCCL versions. |
| `NCCL_IB_RESILIENCY_PORT_RECOVERY` | `1` | Enables recovered NIC ports to become available again in supported NCCL versions. |
| `NCCL_IGNORE_NET_MISMATCH` | `1` | Allows initialization when participating ranks have different network device counts. |
| `NCCL_DEBUG` | `INFO` | Enables NCCL diagnostic logging for monitoring and troubleshooting. |

The `NCCL_SOCKET_IFNAME` variable selects the interface used for NCCL bootstrap communication, not the RDMA data path. RoCEv2 traffic uses the selected GPU Backend interfaces, while ECMP and DLB distribute traffic independently within each network plane.

The NIC merge and resiliency variables support the use of multiple ConnectX-8 ports and recovery from network failures. These mechanisms operate at the GPU/NIC level and do not require forwarding traffic between the two independent planes.

> Note: The recommended Frontend interface name is `mgmt0_eth`; GID index `5` is specific to the test environment. Verify the actual Frontend interface name and RDMA GID mapping on each server. Use `NCCL_IB_HCA` to explicitly restrict RDMA communication to the intended GPU Backend interfaces when required for tenant isolation or test reproducibility.

#### Run the NCCL Collective Benchmark

The following command launches the NCCL collective communication benchmark using the B300 test script:

``` bash
CUDA_VISIBLE_DEVICES=0 DGXNGPU=1 NCCL_IB_GID_INDEX=5 \
  ./nccl_run_rails_all_B300.sh -b 16G -e 16G -n 50 -m 5 -i 0
```

The command selects GPU 0, configures the launcher for a single GPU, specifies the RDMA GID index, and executes the benchmark using the supplied test parameters.

##### Table 10: NCCL Test Parameters

| Parameter | Value | Description |
|----|----|----|
| `CUDA_VISIBLE_DEVICES` | `0` | Restricts GPU visibility to GPU 0 for the launched process. |
| `DGXNGPU` | `1` | Specifies the GPU count used by the custom test launcher. |
| `NCCL_IB_GID_INDEX` | `5` | Selects the configured RoCEv2 GID entry. |
| `-b` | `16G` | Minimum message size of 16 GiB. |
| `-e` | `16G` | Maximum message size of 16 GiB. |
| `-n` | `50` | Number of timed iterations per message size. |
| `-m` | `5` | Number of collective operations aggregated per iteration. |
| `-i` | `0` | Message size increment, with no size sweep when minimum and maximum sizes are equal. |

The benchmark parameter descriptions reflect standard `nccl-tests` options where applicable. The custom launcher determines how these options are passed to the collective test executable.

Before running any NCCL test, verify the GPU-to-NIC mapping, RDMA interfaces, IPv6 addresses, and GIDs on all participating servers. Use `nvidia-smi topo -m`, `ibv_devinfo`, and NCCL diagnostic logs to confirm the intended GPU Backend interfaces are selected.

## GPU Backend Fabric Configuration Using HPE Networking Apstra Data Center Director

HPE Networking Apstra Data Center Director manages the GPU Backend fabric through two independent blueprints, one for Plane 1 and one for Plane 2. Each blueprint contains the devices, physical and logical connectivity, resource allocations, tenant routing zones, connectivity templates, fabric-wide settings, and configuration extensions for its plane. The same NVIDIA HGX B300 GPU server population connects to corresponding rail leaves in both blueprints. Neither blueprint introduces a data-plane link between Plane 1 and Plane 2.

The accompanying screenshots show a Plane 2 example using an Apstra Datacenter reference design, a RACK BASED template named Cluster 3 MP EVPN, IPv6 underlay and VTEP addressing, and server-level and GPU-level tenant attachment workflows. These screenshots illustrate the configuration workflow, not the full customer-scale switch inventory. For the recommended design, the template’s device, rail, and POD mapping must represent eight rail leaf switches per POD in each plane. Reproduce the workflow independently for Plane 1, using its own resources and equipment.

### Prerequisites for Reproducible Apstra Deployment

Before following Figures 28–41, prepare and record the following for **each** independent plane:

1.  Onboard the QFX5241-64OD leaf and spine switches, verify software compatibility and assign their interface maps and roles. Create the rack-based template and generic systems representing the HPE Compute XD690 GPU servers. Assign each GPU/NIC-facing generic-system connection to its correct rail leaf, with the physical port mapping validated against LLDP.

2.  Define the blueprint-specific ASN and IPv6 resource pools, device-to-interface maps, routing zones, route targets, VNIs, and untagged IP Link connectivity templates. Provision one `/64` for **every GPU-facing routed link**, independently for both planes; reserve the tenant’s `/48` for Route Information Options. Avoid duplicating `/64` prefixes between tenants and planes.

3.  For Terraform-managed links, tag each leaf-to-server Ethernet link uniquely, using a stable `b300_gpu_...` tag. Record the plane, POD, B300 server, GPU/NIC rail (1–8), tenant, CT ID, and the link number in the fourth IPv6 address field of the `/64` prefix in an IPAM-backed inventory. The server-to-rail and NIC port assignments must be consistent with the JVD’s Plane 1 `ai0p1`–`ai7p1` and Plane 2 `ai0p2`–`ai7p2` mappings.

4.  Create and assign the tenant IP Link Connectivity Templates through the Apstra GUI. Terraform references the resulting logical IP Links to configure IPv6 addresses and Router Advertisements. Do not apply both manual and Terraform-generated RA configlets to the same GPU-facing interfaces.

### Create a Blueprint for Each Plane

1.  In Apstra, create a Datacenter blueprint for Plane 1. Give it an unambiguous name, such as B300-GPU-Backend-Plane1.
2.  Select a reference template compatible with the intended QFX5241-64OD leaf/spine topology, its physical rail assignments, and the required EVPN features. The supplied example screenshot selects RACK BASED and Cluster 3 MP EVPN; its device count is an illustration of the Apstra workflow, not the full recommended eight-rail-leaf-per-POD topology.
3.  Select IPv6 for Underlay Addressing Type and IPv6 for VTEP Addressing Type.
4.  The screenshot sets Disable IPv4? to ON for the blueprint. Verify the resulting configuration of infrastructure addresses and the separate 32-bit BGP router identifier.
5.  Create the Plane 2 blueprint using distinct leaf and spine systems, addressing ranges, and resource assignments. Apply the same topology principles and tenant intent; do not reuse live interface endpoints or assume that a Plane 1 change propagates to Plane 2.

<span id="figure-28-apstra-blueprint-creation-and-ipv6-selections"></span>![Figure 28: Apstra Blueprint Creation and IPv6 Selections](images/figure-28-apstra-blueprint-creation-and-ipv6-selections.png)

*Figure 28: Apstra Blueprint Creation and IPv6 Selections*

### Assign Fabric Resource Pools

For each blueprint, allocate resource pools before deploying the fabric. The supplied resource view shows allocations for Spine ASNs, Leaf ASNs, Generic ASNs, Spine and Leaf Loopback IPs, IPv6 Spine and Leaf Loopback IPs, and Spine-to-Leaf IPv6 Link IPs. The screenshot depicts all these as successfully allocated.

##### Table 11: Apstra Blueprint Resource Allocations

| Resource | Function | Allocation Guidance |
|----|----|----|
| Leaf and spine ASNs | Underlay eBGP identity | Use the prescribed per-plane ASN plan; avoid unintended overlaps in peering scopes. |
| IPv6 leaf/spine loopbacks | VTEP and infrastructure reachability | Allocate distinct routable IPv6 prefixes within each plane. |
| IPv6 spine-to-leaf link pool | Underlay numbered links | Apstra allocates IPv6 addresses for the illustrated underlay implementation, using the blueprint’s numbered IPv6 link-addressing model (typically /127), rather than the CLI link-local auto-discovery model. |
| IPv4 loopback resource pool | Provides BGP Router IDs and Route Distinguishers (RDs) | Required by Apstra even in IPv6-only deployments. The allocated IPv4 values are used for control-plane identification, not IPv4 data-plane forwarding. |
| Tenant routing zones and VNIs | IP-VRF isolation | Keep tenant identity and route-import policy consistent across both planes while maintaining separate control planes. |

The screenshot shows 64/64 spine-to-leaf IPv6 link resources in the specific build. It is not an eight-rail customer-scale port-count or spine-capacity target.

<span id="figure-29-apstra-blueprint-resource-allocations"></span>![Figure 29: Apstra Blueprint Resource Allocations](images/figure-29-apstra-blueprint-resource-allocations.png)

*Figure 29: Apstra Blueprint Resource Allocations*

### Build the Physical Topology and Assign Systems

1.  Populate each blueprint with its QFX5241-64OD spine and rail-leaf inventory and assign their device roles.
2.  Map the physical and logical interfaces to the server-facing 400GbE breakout ports and leaf-to-spine 800GbE ports.
3.  Within each POD, connect GPU/NIC rail 0 through 7 to the corresponding eight leaf switches in each plane. The same physical server contributes one 400GbE port per GPU to each plane.
4.  Assign the system resources, interface maps, port speeds, and topology links to the correct plane. Validate the generated interface mapping before deployment.
5.  Confirm each plane’s IPv6 underlay BGP sessions, infrastructure reachability, and EVPN connectivity after deployment.

### Configure Tenant Routing Zones

The Virtual / Routing Zones example shows a tenant routing zone with these values:

##### Table 12: Apstra Tenant Routing Zone Example

| Routing-Zone Property | Value Shown in Screenshot | Purpose |
|----|----|----|
| VRF name | `Plane2_Tenant_1` | Example Plane 2 tenant instance |
| VRF description | VRF For Plane 2 Tenant 1 | Operator description |
| VLAN ID | 1 | Apstra routing-zone parameter for tagged Layer 3 links; not used on the untagged GPU-facing IP Links in this design |
| VNI | 10001 | VXLAN identifier |
| IP addressing type | IPv6 | IPv6 tenant addressing |
| Disable IPv4? | OFF in the routing-zone screenshot | Differs from the blueprint’s IPv4-disabled setting; review generated IPv4 configuration |
| Route target | 10001:1 | Controls tenant EVPN route import/export |
| Routing policy | `Default_immutable` | Policy shown in this example |

> Note: Apstra requests or assigns a VLAN ID when creating the routing zone. Although a VLAN ID appears in this step, it is **not used to tag the GPU-facing connections** in this JVD. The GPU-facing IP Links are configured as **Untagged** Layer 3 interfaces. The VLAN ID would be relevant for VLAN-tagged Layer 3 external connections, which are not part of this Pure Type 5 implementation.

1.  Create the tenant routing zone independently in each plane and set the IPv6 addressing type.
2.  Configure VNI and route-target assignments according to the intended tenant import/export design. Match corresponding tenant reachability across both planes, without creating inter-plane forwarding.
3.  Inspect the generated Junos configuration to establish that the tenant service is a pure IP-VRF / EVPN Type 5 implementation, without unnecessary MAC-VRF, IRB, or L2 extension.
4.  Verify the Disable IPv4? behavior specifically at the routing-zone level; the screenshot has it OFF despite the blueprint being IPv4-disabled.

<span id="figure-30-apstra-routing-zone-for-a-plane-2-tenant"></span>![Figure 30: Apstra Routing Zone for a Plane 2 Tenant](images/figure-30-apstra-routing-zone-for-a-plane-2-tenant.png)

*Figure 30: Apstra Routing Zone for a Plane 2 Tenant*

### Create Server-Isolation Connectivity Templates

For server-level isolation, all GPUs and GPU-network interfaces of an assigned server belong to one tenant.

1.  Open Connectivity Templates and create a tenant-specific template, for example Plane2_Tenant_1_CT.
2.  Add an IP Link primitive and select the tenant’s routing zone, here Plane2_Tenant_1.
3.  The screenshot chooses Untagged, IPv4 Addressing Type: None, and IPv6 Addressing Type: Numbered. For this B300 SLAAC implementation, number the **leaf** end of the IP Link with its assigned `/64` address; the Linux B300 interface obtains its own address through SLAAC rather than being statically configured as `::2`.
4.  Assign the connectivity template to the physical GPU-facing interfaces of the tenant’s assigned servers. In the two-plane design, also configure the matching server ports in the other plane’s blueprint.
5.  Verify the staged rendered Junos interfaces and IP-VRF association before committing.

<span id="figure-31-server-isolation-ip-link-connectivity-template"></span>![Figure 31: Server Isolation – IP Link Connectivity Template](images/figure-31-server-isolation-ip-link-connectivity-template.png)

*Figure 31: Server Isolation – IP Link Connectivity Template*

<span id="figure-32-connectivity-template-to-interface-assignments"></span>![Figure 32: Connectivity Template-to-Interface Assignments](images/figure-32-connectivity-template-to-interface-assignments.png)

*Figure 32: Connectivity Template-to-Interface Assignments*

### Configure Flowlet-Based Dynamic Load Balancing

In Fabric Settings → Load Balancing, the supplied Plane 2 screenshot shows the following assignment applied to two leaf and two spine devices:

##### Table 13: Apstra Dynamic Load Balancing Settings

| Load-Balancing Parameter | Example Value | Description |
|----|----|----|
| Name | AI Team LB | Example fabric load-balancing policy |
| Load Balancing Mode | DLB | Dynamic Load Balancing |
| DLB Mode | Flowlet | Allows path selection at flowlet boundaries |
| Sampling Rate | 1000000 | Samples one out of every 1,000,000 packets to assess egress link utilization and update port-quality information. |
| GLB Mode | Disabled | Global Load Balancing disabled in this example |
| Inactivity Interval | 128 | Flowlet inactivity interval of 128 microseconds (µs). A new flowlet can be assigned to another ECMP member when this interval is exceeded. |
| Flowset Table Size | 2048 | Flowset tracking capacity |

1.  Create the policy for the selected devices in each blueprint.
2.  Confirm the intended flowlet-mode settings.
3.  Use operational interface statistics and ECMP/DLB evidence to validate path spreading within the plane. Apstra DLB does not transfer packets between Plane 1 and Plane 2.

<span id="figure-33-apstra-dlb-settings-and-device-assignments"></span>![Figure 33: Apstra DLB Settings and Device Assignments](images/figure-33-apstra-dlb-settings-and-device-assignments.png)

*Figure 33: Apstra DLB Settings and Device Assignments*

### Apply the DCQCN Class-of-Service Configlet

Under Staged → Catalog → Configlets, add the supplied hierarchical DCQCN for AI Devices - 2026 configuration and associate it with both spine and leaf roles. The AOS Build Notes.txt in the screenshot bundle supplies the following key settings:

##### Table 14: Apstra DCQCN and Class-of-Service Settings

| DCQCN / QoS Setting | Example Setting |
|----|----|
| RoCEv2 data DSCP | Binary 011010 (DSCP 26) |
| CNP DSCP | Binary 110000 (DSCP 48) |
| RoCEv2 forwarding class | NO-LOSS, queue 4, PFC priority 3 |
| CNP forwarding class | CNP, queue 3 |
| ECN drop profile | Fill 55–90%, marking probability 0–100% |
| Ingress shared-buffer partitions | Lossless 66%, headroom 24%, lossy 10% |
| Egress shared-buffer partitions | Lossless 66%, lossy 10% (as listed in the supplied notes) |
| Dedicated buffers | Ingress 15%; egress 30% |
| CNP scheduler | Strict high, 5% transmit-rate setting |
| PFC watchdog | Enabled within congestion notification profile |

<span id="figure-34-dcqcn-configlet-inventory-and-node-conditions"></span>![Figure 34: DCQCN Configlet Inventory and Node Conditions](images/figure-34-dcqcn-configlet-inventory-and-node-conditions.png)

*Figure 34: DCQCN Configlet Inventory and Node Conditions*

### Configure IPv6 SLAAC and Route Information Options

Figures 35, 36, 39, and 40 illustrate the manual, hostname-scoped Junos / Top-Level Set/Delete configlet approach. Each configlet inserts `protocols router-advertisement interface` statements on the routed GPU-facing logical interface. A shared, dynamically rendered Terraform-managed configlet is described after Figure 40 as an automation alternative. **Use only one mechanism to own the RA configuration for a given interface.**

The following **B300-adapted Plane 2 tenant 1** example follows the screenshot’s configuration structure and uses this JVD’s `/48` tenant prefix convention. The actual screenshot addresses can differ from the B300 example and must not be copied as a production addressing plan:

``` junos
set protocols router-advertisement interface et-0/0/46:0.0 max-advertisement-interval 30
set protocols router-advertisement interface et-0/0/46:0.0 min-advertisement-interval 10
set protocols router-advertisement interface et-0/0/46:0.0 default-lifetime 0
set protocols router-advertisement interface et-0/0/46:0.0 prefix fc00:201:1:1::/64
set protocols router-advertisement interface et-0/0/46:0.0 rio-prefix fc00:201:1::/48 rio-lifetime 600
```

1.  The `/64` Prefix Information Option enables the B300 GPU-facing Linux interface to generate its address through SLAAC. The leaf IP Link address, for this example `fc00:201:1:1::1/64`, must also be configured on the same routed interface.

2.  The `/48` Route Information Option (RIO) advertises tenant-specific reachability to the GPU server. The configured `600`-second RIO lifetime keeps the route valid for 10 minutes unless refreshed by another Router Advertisement. When changing tenants or RIO prefixes, withdraw the old route explicitly with `rio-lifetime 0`.

> Note RIOs are not limited to `/64`. RFC 4191 permits prefix lengths from `/0` through `/128`. The `/48` tenant RIO prefix used in this JVD is a design choice, not a protocol requirement. Other prefix lengths, such as `/56`, can also be used. The `/48` prefix aligns with an IPv6 16-bit hextet boundary, simplifying address allocation, aggregation, and tenant route management. The GPU-facing SLAAC prefixes remain `/64`.

3.  `max-advertisement-interval 30` and `min-advertisement-interval 10` control periodic RA transmission **in seconds**. `default-lifetime 0` avoids advertising the GPU Backend leaf as an IPv6 default router; the `/48` RIO remains the intended tenant route.

> Note: The RA advertisement intervals, prefix preferred/valid lifetimes, and RIO lifetime are configurable and can be adjusted to accommodate different tenant allocation and reassignment requirements. Environments with frequent tenant changes may benefit from shorter address and route lifetimes, while longer lifetimes may be appropriate for tenants retaining their GPU resources for extended periods. The default prefix preferred and valid lifetimes are 604800 seconds (7 days) and 2592000 seconds (30 days), respectively, unless customized. Adjustments must comply with Junos and IPv6 protocol limits.

5.  Server-isolation screenshots show multiple logical units (`:0.0`, `:0.1`, etc.). GPU-isolation configurations use tenant-specific `/64` link prefixes and `/48` RIO routes.

6.  Create the leaf-specific configlets using Junos, Top-Level, Set / Delete and the correct hostname-scoped node condition.

7.  Add a distinct `/64` prefix for each GPU-facing Layer 3 link and the appropriate tenant `/48` RIO; apply the configuration in the correct plane and tenant IP-VRF.

8.  Compare the staged generated RA configuration with the tenant connectivity template and verify the server’s IPv6 SLAAC address and installed `/48` tenant route.

<span id="figure-35-server-isolation-slaac-configlet-on-first-leaf"></span>![Figure 35: Server Isolation – SLAAC Configlet on First Leaf](images/figure-35-server-isolation-slaac-configlet-on-first-leaf.png)

*Figure 35: Server Isolation – SLAAC Configlet on First Leaf*

<span id="figure-36-server-isolation-slaac-configlet-on-second-leaf"></span>![Figure 36: Server Isolation – SLAAC Configlet on Second Leaf](images/figure-36-server-isolation-slaac-configlet-on-second-leaf.png)

*Figure 36: Server Isolation – SLAAC Configlet on Second Leaf*

### Configure GPU-Isolation Tenants

For GPU-level isolation, tenant assignments operate at the GPU/NIC-pair level instead of assigning an entire server to one tenant.

1.  Create the corresponding IPv6 tenant routing zones shown in Virtual → Routing Zones.

2.  Create the tenant’s IP Link connectivity template, then assign only the GPU-facing physical or logical interfaces owned by that tenant.

3.  Configure SLAAC and RIO advertisements either using the manual leaf-specific configlets shown in Figures 39–40 **or** the shared Terraform-managed dynamic configlet below. In both cases, `/64` link prefixes and the tenant `/48` RIO are assigned according to tenant membership. Do not apply both methods to the same interface.

4.  Verify no unintended route-target import, IP-VRF association, or GPU/NIC allocation crosses tenant boundaries.

5.  Repeat the intended tenant connectivity separately for the other plane, preserving the isolation model.

<span id="figure-37-gpu-isolation-routing-zones"></span>![Figure 37: GPU Isolation – Routing Zones](images/figure-37-gpu-isolation-routing-zones.png)

*Figure 37: GPU Isolation – Routing Zones*

<span id="figure-38-gpu-isolation-connectivity-templates"></span>![Figure 38: GPU Isolation – Connectivity Templates](images/figure-38-gpu-isolation-connectivity-templates.png)

*Figure 38: GPU Isolation – Connectivity Templates*

<span id="figure-39-gpu-isolation-slaac-configuration-on-first-leaf"></span>![Figure 39: GPU Isolation – SLAAC Configuration on First Leaf](images/figure-39-gpu-isolation-slaac-configuration-on-first-leaf.png)

*Figure 39: GPU Isolation – SLAAC Configuration on First Leaf*

<span id="figure-40-gpu-isolation-slaac-configuration-on-second-leaf"></span>![Figure 40: GPU Isolation – SLAAC Configuration on Second Leaf](images/figure-40-gpu-isolation-slaac-configuration-on-second-leaf.png)

*Figure 40: GPU Isolation – SLAAC Configuration on Second Leaf*

### Automate GPU-Facing IPv6 Addressing and Router Advertisements with Terraform

The example below provisions the numbered IPv6 address on each **leaf-side** IP Link and renders RA statements from the corresponding Apstra device context. The B300 host learns its address via SLAAC; the server’s final EUI-64 or stable-privacy interface identifier is **not** a fixed `::2`. The example’s Plane 1 prefix `fc00:200:1:1::/64` and Plane 2 prefix `fc00:201:1:1::/64` follow this JVD’s separate addressing domains; the tenant RIOs are `fc00:200:1::/48` and `fc00:201:1::/48` respectively.

**Required inputs and workflow:**

1.  Create and assign the tenant IP Link Connectivity Templates to the appropriate GPU-facing interfaces through the Apstra GUI.
2.  Record the logical IP Link ID generated for each connection, along with its plane, POD, server, GPU, tenant, and IPv6 link number.
3.  Populate the Terraform variables with the blueprint IDs and existing logical IP Link IDs.
4.  Run `terraform init`, `terraform validate`, and `terraform plan`. Verify that Terraform configures IPv6 addressing and Router Advertisements without creating duplicate Connectivity Template assignments.
5.  Inspect the staged device context and configuration: the `ip` data must include `/64` leaf addresses in the expected compressed format, and `e.interface.tags` must contain the correct `b300_gpu_...` tag. Verify that the configlet renders **exactly one** `/64` PIO and the correct `/48` RIO on each intended GPU-facing logical interface. The template intentionally emits no RA commands for an unrecognized address format; an empty rendered configlet is a configuration error, not success.
6.  Run `terraform apply` only after review, then follow the Apstra staged configuration checks and deployment workflow. Repeat the data-plane and Linux-host verification independently for both planes.

The Terraform addressing resource references existing logical IP Links created through Apstra GUI Connectivity Template assignments. Terraform does not create or manage those assignments. The implementation uses the [Juniper Apstra Terraform Provider](https://registry.terraform.io/providers/Juniper/apstra/latest/docs/resources/datacenter_ip_link_addressing) to configure IPv6 addressing and generate Router Advertisement configuration.

**B300 reference Terraform (`B300_Apstra_IPv6_GPU_Automation.tf`):**

``` hcl
# B300 GPU Backend IPv6 /64 link addressing and SLAAC/RIO configlet
# Terraform provider schema reference: Juniper/apstra >= 0.105.0 (Apstra 6.2 tested by provider)
# REQUIRES an Apstra blueprint for each plane, existing tenant routing zones and
# untagged IP Link CTs already assigned through the GUI, plus stable link tags.
# Supply the ID of each resulting LOGICAL IP Link from the Apstra blueprint.
# Terraform must not own or re-create the manually assigned CTs.
# Apply only after mapping and checking every B300 GPU/NIC interface.

terraform {
  required_providers {
    apstra = {
      source  = "Juniper/apstra"
      version = "~> 0.105.0"
    }
  }
}

variable "blueprint_ids" {
  description = "Apstra blueprint ID for each independent GPU Backend plane."
  type        = map(string) # keys must be "1" and "2"
  validation {
    condition     = length(var.blueprint_ids) == 2 && alltrue([for p in ["1", "2"] : contains(keys(var.blueprint_ids), p)])
    error_message = "Specify exactly the two blueprint IDs keyed 1 and 2."
  }
}

variable "gpu_links" {
  description = <<-DESC
    One entry for EVERY B300 GPU/NIC-facing leaf link in BOTH planes.
    Tag must be visible on the GPU-facing leaf interface for RA configlet scoping.
    link_number must be unique per (plane, tenant_id) and match the IPAM plan.
    GPU numbers are 1..8 (ai0 through ai7); each server has one port per plane.
    ip_link_id is the existing logical IP Link node ID from the Apstra staged graph.
    The GUI has already applied the tenant-specific untagged IP Link CT.
    Do not use a physical Ethernet link ID in place of the logical IP Link ID.
  DESC
  type = map(object({
    plane                    = number
    pod                      = number
    server                   = string
    gpu                      = number
    tenant_id                = number
    link_number              = number
    link_tag                 = string
    ip_link_id               = string
  }))
  validation {
    condition = alltrue([
      for l in values(var.gpu_links) :
      contains([1, 2], l.plane) && l.gpu >= 1 && l.gpu <= 8 &&
      l.pod >= 1 && l.tenant_id >= 1 && l.tenant_id <= 65535 &&
      l.link_number >= 1 && l.link_number <= 65535
    ])
    error_message = "Invalid plane, POD, GPU index, tenant ID, or link number."
  }
  validation {
    condition = length(distinct([
      for l in values(var.gpu_links) :
      format("%d:%d:%d", l.plane, l.tenant_id, l.link_number)
    ])) == length(var.gpu_links)
    error_message = "Duplicate (plane, tenant, link_number) would reuse a /64."
  }
  validation {
    condition = alltrue([
      for l in values(var.gpu_links) :
      length(trimspace(l.ip_link_id)) > 0
    ]) && length(distinct([
      for l in values(var.gpu_links) :
      format("%d:%s", l.plane, l.ip_link_id)
    ])) == length(var.gpu_links)
    error_message = "Every (plane, logical IP Link ID) must be present and unique."
  }
}

# Reference values. Tune these for the customer's operational requirements.
variable "ra_min_interval_seconds" {
  type    = number
  default = 10
}
variable "ra_max_interval_seconds" {
  type    = number
  default = 30
}
variable "ra_rio_lifetime_seconds" {
  type    = number
  default = 600
}
variable "ra_preferred_lifetime_seconds" {
  type    = number
  default = 604800
}
variable "ra_valid_lifetime_seconds" {
  type    = number
  default = 2592000
}

locals {
  # Preserve the existing B300 JVD examples: Plane 1=fc00:200, Plane 2=fc00:201.
  plane_prefix_ids = { "1" = "200", "2" = "201" }
  gpu_addresses = {
    for id, l in var.gpu_links : id => {
      switch_address = format("fc00:%s:%x:%x::1/64",
        local.plane_prefix_ids[tostring(l.plane)], l.tenant_id, l.link_number)
      slaac_prefix = format("fc00:%s:%x:%x::/64",
        local.plane_prefix_ids[tostring(l.plane)], l.tenant_id, l.link_number)
      rio_prefix = format("fc00:%s:%x::/48",
        local.plane_prefix_ids[tostring(l.plane)], l.tenant_id)
    }
  }
}

# The GUI-created CT assignment already created each LOGICAL IP Link.
# Map each verified logical link ID from the staged Apstra blueprint into
# var.gpu_links[*].ip_link_id. This configuration does NOT assign CTs.
# Device-context tags are still required for RA configlet scope.

resource "apstra_datacenter_ip_link_addressing" "gpu" {
  for_each     = var.gpu_links
  blueprint_id = var.blueprint_ids[tostring(each.value.plane)]
  link_id      = each.value.ip_link_id

  switch_ipv4_address_type = "none"
  switch_ipv6_address_type = "numbered"
  switch_ipv6_address      = local.gpu_addresses[each.key].switch_address

  # On the B300 server, the address is learned by SLAAC (not statically ::2).
  generic_ipv4_address_type = "none"
  generic_ipv6_address_type = "none"
}

# Shared dynamic RA configlet: reads the /64 leaf-side IPv6 addresses
# and interface tags from the Apstra device context.
# The B300 addressing plan uses fc00:<plane>:<tenant>:<link>::1/64.
# GPU-facing interfaces are identified by tags containing "b300_gpu_".
resource "apstra_configlet" "b300_gpu_ra" {
  name = "B300 GPU Backend - SLAAC and /48 RIO"
  generators = [{
    config_style = "junos"
    section      = "top_level_set_delete"
    template_text = <<-EOT
      {% for name, e in ip.items() %}
      {% set tags = e.interface.tags | default([]) | join(',') %}
      {% if e.ipv6_address and (e.ipv6_prefixlen | int) == 64 and 'b300_gpu_' in tags %}
      {% set h = e.ipv6_address.split('::')[0].split(':') %}
      {% if h | length == 4 %}
      set protocols router-advertisement interface {{ e.intfName }} min-advertisement-interval ${var.ra_min_interval_seconds}
      set protocols router-advertisement interface {{ e.intfName }} max-advertisement-interval ${var.ra_max_interval_seconds}
      set protocols router-advertisement interface {{ e.intfName }} default-lifetime 0
      set protocols router-advertisement interface {{ e.intfName }} prefix {{ h | join(':') }}::/64 preferred-lifetime ${var.ra_preferred_lifetime_seconds}
      set protocols router-advertisement interface {{ e.intfName }} prefix {{ h | join(':') }}::/64 valid-lifetime ${var.ra_valid_lifetime_seconds}
      set protocols router-advertisement interface {{ e.intfName }} rio-prefix {{ h[0:3] | join(':') }}::/48 rio-lifetime ${var.ra_rio_lifetime_seconds}
      {% endif %}
      {% endif %}
      {% endfor %}
    EOT
  }]
}

resource "apstra_datacenter_configlet" "b300_gpu_ra" {
  for_each             = var.blueprint_ids
  blueprint_id         = each.value
  catalog_configlet_id = apstra_configlet.b300_gpu_ra.id
  name                 = "B300 GPU SLAAC + RIO (Plane ${each.key})"
  condition            = "role in [\"leaf\"]"
  depends_on           = [apstra_datacenter_ip_link_addressing.gpu]
}

output "planned_b300_gpu_prefixes" {
  value = {
    for key, l in var.gpu_links : key => {
      plane           = l.plane
      pod             = l.pod
      server          = l.server
      gpu             = l.gpu
      tenant          = l.tenant_id
      leaf_address    = local.gpu_addresses[key].switch_address
      slaac_prefix    = local.gpu_addresses[key].slaac_prefix
      tenant_rio      = local.gpu_addresses[key].rio_prefix
      server_address  = "Assigned dynamically by SLAAC; not fixed as ::2"
    }
  }
}
```

The accompanying `B300_Apstra_IPv6_GPU_Automation.tfvars.example` shows how the Figure 19 B300-01 through B300-04 prefixes are entered and how an independent Plane 2 link is represented. It is intentionally incomplete and contains placeholder Apstra IDs. Do not run it unchanged.

#### Verify IPv6 SLAAC and Tenant Route Installation on B300 Servers

After deploying the Apstra Router Advertisement configuration, verify the IPv6 SLAAC address and tenant `/48` route on the B300 GPU Backend interfaces.

``` bash
# Example: GPU 0, Port 1 (Plane 1).
ip -6 addr show dev ai0p1
ip -6 route show dev ai0p1
sudo tcpdump -ni ai0p1 -vv 'icmp6 and ip6[40] == 134'
```

Repeat for the remaining GPU Backend interfaces in both planes. Confirm that each interface has its expected `/64` SLAAC address and tenant `/48` route, without an unintended default route through the GPU Backend fabric. Check the corresponding RoCEv2 GIDs after IPv6 addressing changes.

#### Deprecate an Existing SLAAC Address Before Changing Its Prefix

**Do not remove or replace an active GPU-facing `/64` in a single configuration update.** When a server’s SLAAC prefix must change, first send an RA containing the **old prefix** with **preferred-lifetime `0`**, while keeping a positive valid lifetime. This marks existing addresses from that prefix *deprecated* (discouraged for new connections), but keeps them valid temporarily for established communication. A zero `valid-lifetime` is not equivalent; hosts implement special lifetime rules, including the RFC 4862 two-hour protection.

For example, on a **specific GPU-facing leaf logical interface**, while retaining the old prefix and adding the new prefix for the transition:

``` junos
# Stage 1: deprecate the OLD /64 while preserving temporary validity.
set protocols router-advertisement interface et-0/0/46:0.0 prefix fc00:201:1:1::/64 preferred-lifetime 0
set protocols router-advertisement interface et-0/0/46:0.0 prefix fc00:201:1:1::/64 valid-lifetime 7200
# Advertise the NEW /64 on the same GPU-facing link, when new leaf addressing is ready.
set protocols router-advertisement interface et-0/0/46:0.0 prefix fc00:201:1:2::/64
```

If reassignment also changes the tenant’s RIO prefix, advertise the **old** route with `rio-lifetime 0` to withdraw it, while advertising the new tenant route normally. **Do not withdraw an unchanged `/48` RIO** when only the per-link `/64` changes.

``` junos
# Only for a tenant-/48 change; this is different from address deprecation.
set protocols router-advertisement interface et-0/0/46:0.0 rio-prefix fc00:201:1::/48 rio-lifetime 0
```

Wait until the server has received and processed the deprecating RA, confirmed with `ip -6 addr show dev <interface>` and an RA packet capture. Verify the replacement address, routes and RDMA GIDs; drain or safely restart GPU communication as needed. Only then remove the old IP Link address and RA prefix after the operational transition window. **Terraform does not automatically perform this two-stage migration:** update the configlet/leaf addresses in an explicit staged change so it does not silently delete the old prefix before deprecation has been transmitted.

HPE documents the [`preferred-lifetime`](https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/statement/preferred-lifetime-edit-protocols-router-advertisement.html) and [`valid-lifetime`](https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/statement/valid-lifetime-edit-protocols-router-advertisement.html) knobs. [RFC 4862](https://www.rfc-editor.org/rfc/rfc4862.html) defines deprecation; [RFC 4191](https://www.rfc-editor.org/rfc/rfc4191.html) defines RIO route withdrawal with lifetime zero.

### Review, Commit, Deploy, and Verify

1.  Verify that both Plane 1 and Plane 2 blueprints have their independently allocated leaf/spine devices, eight rail leaves per POD, IPv6 underlay `/127` links, IPv6 VTEPs, tenant IP-VRFs, VNIs, and pure EVPN Type 5 routes. Inspect routing-zone IPv4 disablement and confirm there is no unintended IRB, MAC-VRF, IPv4 tenant service or inter-plane route exchange.
2.  Review the blueprint’s Staged topology, resources, generic-system attachments, routed IP Links, and each GPU/NIC-to-rail interface assignment. Cross-check every automated `/64` against the IPAM link plan and verify the server-side link is SLAAC rather than statically `::2`.
3.  Confirm that either the manual RA configlets **or** the Terraform-managed shared RA configlet owns a GPU-facing interface, never both. Check device-context tag visibility; validate the rendered PIO `/64`, tenant RIO `/48`, default-router policy, RA intervals and lifetime values on every intended leaf port. Verify the DCQCN and DLB configuration and resolve any conflicts with Apstra-generated interface, IP-VRF, and CoS statements.
4.  Run `terraform validate` and review the Terraform plan where applicable. Resolve blueprint anomalies, then commit and deploy through the Apstra Staged/Active workflow. Verify BGP underlay and EVPN sessions, VTEP reachability, tenant route tables and no unintended L2 extension.
5.  On B300 GPU ports in **both** planes, verify accepted RAs, SLAAC-generated `/64` addresses, tenant `/48` RIO routes, host prefix-length acceptance settings, RoCEv2 GIDs and intended GPU/NIC placement. Keep an independent validation record for each plane. Prefix reassignment follows the separate deprecation procedure above; it is not a one-step Terraform replacement.

<span id="figure-41-apstra-staged-configlet-contents"></span>![Figure 41: Apstra Staged Configlet Contents](images/figure-41-apstra-staged-configlet-contents.png)

*Figure 41: Apstra Staged Configlet Contents*

## Validated Hardware and Software Solution Components

The following tables summarize the hardware, software, optics, and cables used in this JVD. The GPU Backend architecture consists of two independent planes with eight rail leaf switches per POD in each plane.

### Hardware Components

##### Table 15: Network Devices and Design Positioning

| Fabric                | Leaf Switches  | Spine Switches |
|-----------------------|----------------|----------------|
| Frontend              | QFX5140-24CD8O | QFX5220-32CD   |
| GPU Backend - Plane 1 | QFX5241-64OD   | QFX5241-64OD   |
| GPU Backend - Plane 2 | QFX5241-64OD   | QFX5241-64OD   |
| Storage Backend       | QFX5130-32CD   | QFX5220-32CD   |

The GPU Backend Fabric connects HPE Compute XD690 servers equipped with eight NVIDIA HGX B300 GPUs and eight NVIDIA ConnectX-8 SuperNICs per server. Each SuperNIC connects to both GPU Backend planes. Two NVIDIA BlueField-3 controllers are installed; the documented connections use `stor0_eth` for the Storage Backend and `mgmt0_eth` for the Frontend. The Storage Backend connects to shared VAST storage. WEKA connections are listed in the optics table for interoperability with the referenced storage designs.

**B300-02 Network Adapter Hardware Identification**

**B300 Network Adapter Components**

| Adapter | Model / Form Factor | Design Role |
|----|----|----|
| NVIDIA BlueField-3 DPU | B3240 P-Series, single-slot; dual QSFP112 (up to 400GbE per port) | Frontend (`mgmt0_eth`) and Storage Backend (`stor0_eth`) connectivity |
| NVIDIA ConnectX-8 SuperNIC | B300-integrated ConnectX-8 | GPU Backend connectivity, with two 400GbE links per GPU/NIC pair across the two planes |

### Software Components

The following table summarizes the Junos OS Evolved releases used for the switch roles in the design.

##### Table 16: Platform Recommended Release

| Platform       | Role                                    | Junos OS Release   |
|----------------|-----------------------------------------|--------------------|
| QFX5140-24CD8O | Frontend Leaf                           | 25.2X100-D30.4-EVO |
| QFX5220-32CD   | Frontend Spine                          | 25.2X100-D30.4-EVO |
| QFX5130-32CD   | Storage Backend Leaf                    | 25.2X100-D30.4-EVO |
| QFX5220-32CD   | Storage Backend Spine                   | 25.2X100-D30.4-EVO |
| QFX5241-64OD   | GPU Backend Leaf - Plane 1 and Plane 2  | 25.2X100-D30.4-EVO |
| QFX5241-64OD   | GPU Backend Spine - Plane 1 and Plane 2 | 25.2X100-D30.4-EVO |

##### Table 17: Additional Software Components

| Component | Software |
|----|----|
| Fabric Management | HPE Networking Apstra Data Center Director 6.2 |
| GPU Servers | Ubuntu Linux |
| BlueField-3 Embedded OS | Ubuntu Linux 24.04.3 LTS |
| GPU Drivers | NVIDIA Driver |
| GPU Backend NICs | NVIDIA ConnectX-8 SuperNIC: firmware `40.46.5500` (PSID `NVD0000000072`); host `mlx5_core` driver `26.04-0.8.6` (observed on B300-02 `ai0p1`) |
| Frontend/Storage NICs | NVIDIA BlueField-3 B3240: firmware `32.47.1088` (PSID `MT_0000001188`); host `mlx5_core` driver `26.04-0.8.6` (observed on B300-02 `stor0_eth`) |
| GPU Computing | NVIDIA CUDA |
| GPU Communication | NVIDIA NCCL |

The adapter firmware and host-driver versions above are **observed values from B300-02**, not general minimum supported versions or recommended releases for every deployed server.

### Optics and Cables

The following table includes the optics and cables for the GPU Backend, Frontend, and Storage Backend Fabrics. The two GPU Backend planes use the same optic types but separate physical connections.

##### Table 18: GPU Backend, Frontend, and Storage Backend Optics and Cables

| Fabric | Connection / Device Side | Link Speed | Optics or Cable | Part Number |
|----|----|----|----|----|
| GPU Backend | Spine to Leaf (QFX5241-64OD) | 800GbE | HPE Juniper OSFP-2X400G-VR4-P (dual MPO) | 740-177856 |
| GPU Backend | Leaf to Spine (QFX5241-64OD) | 800GbE | HPE Juniper OSFP-2X400G-VR4-P (dual MPO) | 740-177856 |
| GPU Backend | Leaf to B300 (QFX5241-64OD) | 2 × 400GbE | HPE Juniper OSFP-2X400G-DR4-P (dual MPO) | 740-174933 |
| GPU Backend | B300 ConnectX-8 (`ai0p1`–`ai7p2`) | 2 × 400GbE | NVIDIA OSFP 2 × 400G DR4, MPO 2×12 | MMS4X00-NS-FLT |
| Storage Backend | Spine to Leaf (QFX5220-32CD) | 400GbE | HPE Juniper QSFP56-DD-400GBASE-DR4 | 740-085351 |
| Storage Backend | Leaf to Spine (QFX5130-32CD) | 400GbE | HPE Juniper QSFP56-DD-400GBASE-DR4 | 740-085351 |
| Storage Backend | Leaf to B300 (QFX5130-32CD) | 400GbE | HPE Juniper QSFP56-DD-400GBASE-DR4 | 740-085351 |
| Storage Backend | B300 BlueField-3 (`stor0_eth`) | 400GbE | HPE Juniper QSFP-400G-DR4-2, 400G DR4 | 740-169887 |
| Storage Backend | Leaf to WEKA | 2 × 200GbE | HPE Juniper QSFP56-DD-2x200GBASE-CR4-CU-2.5M DAC breakout | 720-128730 |
| Storage Backend | Leaf to VAST | 100GbE | HPE Juniper QSFP-100GBASE-SR4 | 740-061405 |
| Frontend | Spine to Leaf (QFX5220-32CD) | 400GbE | HPE Juniper QSFP56-DD-400GBASE-DR4 | 740-085351 |
| Frontend | Leaf to Spine (QFX5140-24CD8O) | 2 × 400GbE | HPE Juniper OSFP-2X400G-DR4-P | 740-174933 |
| Frontend | Leaf to B300 (`mgmt0_eth`, DR4) | 400GbE | HPE Juniper QSFP-400G-DR4-2, DR4 reference optic | 740-169887 |
| Frontend | B300 BlueField-3 (`mgmt0_eth`) | 400GbE | HPE Juniper QSFP-400G-DR4-2, 400G DR4 | 740-169887 |
| Frontend | Leaf to WEKA | 100GbE | HPE Juniper QSFP-100GBASE-SR4 | 740-061405 |
| Frontend | Leaf to VAST | N/A | N/A | N/A |

For referenced WEKA and VAST connections, see the [NVIDIA/WEKA Validated optics summary](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-apstra-nvidia-weka/validated_optics_summary.html) and [AMD/VAST Validated optics summary](https://www.juniper.net/documentation/us/en/software/jvd/jvd-ai-dc-apstra-amd/validated_optics_summary.html). HPE Juniper Networking transceiver specifications and platform compatibility are documented in the [Hardware Compatibility Tool](https://apps.juniper.net/hct/).

## JVD Validation Overview

The JVD validation covered the GPU Backend Fabric at the switch, network plane, tenant, server, and GPU-workload levels. Tests were performed with an operational single plane and with both planes active. Normal operation provided the baseline for congestion, isolation, degradation, failure, and recovery scenarios.

### AI Training and Inference Validation

The GPU Backend Fabric was validated using AI workloads representative of distributed training and inference applications. The validation covered GPU communication performance, network resiliency, and twin-plane connectivity between GPUs across multiple servers.

Two workload categories are included:

- **AI Training:** NVIDIA Collective Communications Library (NCCL) All-Reduce and All-to-All collective operations are used to evaluate communication patterns commonly associated with distributed AI training. These operations exercise high-bandwidth GPU-to-GPU communication across the GPU Backend Fabric, including traffic distribution between the two network planes and communication behavior during network congestion, degradation, and failures.

- **AI Inference:** Distributed inference was validated using the Qwen3.8-2.4T-A95B-FP8 large language model (LLM), deployed across two HPE Compute XD690 servers using SGLang. The validation included tensor parallelism (TP=16) and combined tensor and pipeline parallelism (TP=8, PP=2), representing different approaches to distributing inference workloads across GPUs and servers. Conversational AI, Retrieval-Augmented Generation (RAG), and orchestrator/planner workloads were included to represent different inference traffic patterns. Inference workloads use both the Frontend and GPU Backend Fabrics. The Frontend Fabric provides connectivity for client requests, inference service access, and workload coordination, while the GPU Backend Fabric carries the high-bandwidth inter-server GPU communication required for distributed model execution.

Together, these workloads demonstrate how the architecture supports both training-oriented collective communication and distributed inference, with different communication patterns and network requirements.

Detailed validation procedures, measurements, and performance results are provided in the accompanying NCCL Performance Test Report and AI Inference Test Report.

## JVD Validation Scope

### Qualification Coverage

The completed JVD qualification covered:

- The AI Data Center architecture, focusing on the twin-plane GPU Backend Fabric, GPU multitenancy, and connectivity to the Frontend and VAST Storage Backend Fabrics.
- Network performance, resiliency, and congestion management under distributed AI training and inference workloads.
- Configuration and design documentation for reliable, scalable, and predictable customer deployments.

Hardware interoperability qualification included the following components:

- **NVIDIA HGX B300 GPUs in HPE Compute XD690 servers.**
- **NVIDIA ConnectX-8 SuperNICs with dual 400GbE connectivity and interoperability with QFX5241-64OD switches across both GPU Backend planes.**
- **NVIDIA BlueField-3 DPUs and interoperability with QFX5140-24CD8O Frontend leaves and QFX5130-32CD Storage Backend leaves.**
- **HPE Juniper Networking QFX5241-64OD for the GPU Backend leaf and spine roles in both network planes.**

Qualification also covered network configuration and provisioning, tenant isolation, traffic distribution across both network planes, congestion avoidance and mitigation, failure recovery, and end-to-end GPU communication.

### Test Scope

The JVD validation included the following:

- IPv6 eBGP underlay and EVPN/VXLAN Type 5 overlay.
- IPv6 SLAAC, Router Advertisements (RA), and Route Information Options (RIO).
- Server-level and GPU-level multitenancy using IP-VRFs.
- Twin-plane active/active operation and GPU/NIC rail alignment.
- Equal-Cost Multipath (ECMP) and Dynamic Load Balancing (DLB).
- Congestion management using DCQCN, ECN, and PFC.
- Link, switch, and network-plane degradation, failure, and recovery.
- GPU/NIC traffic distribution, port failover, and recovery using NVIDIA NCCL.
- Network telemetry, interface statistics, routing information, and congestion monitoring.
- Apstra blueprint configuration and deployment.

The following AI workloads were included in the validation:

- AI Training Communication: NVIDIA NCCL All-Reduce and All-to-All collective operations, including performance and resiliency under different network conditions.
- AI Inference: Multi-node inference using the Qwen3.8-2.4T-A95B-FP8 model, including conversational AI, Retrieval-Augmented Generation (RAG), and orchestrator/planner workloads. Inference validation exercises both the Frontend and GPU Backend Fabrics.

### Other Tested Features

Additional hardware and software features covered by the validation were:

- NVIDIA NVLink/NVSwitch intra-server GPU connectivity.
- RoCEv2 over IPv6.
- DSCP classification and Congestion Notification Packet (CNP) configuration on NVIDIA network adapters.
- NVIDIA NCCL communication and NIC resiliency features.
- Network interface failure and recovery behavior.
- HPE Networking Apstra Data Center Director fabric management and configuration.

Detailed testing procedures, software configurations, failure scenarios, performance measurements, and results are provided in the accompanying JVD Test Reports.

### Features Not Included

The GPU Backend validation scope excludes the following functions:

- IPv4 DHCP and DHCP relay for tenants.
- IPv6 DHCP and DHCP relay for tenants.
- Storage multitenancy.
- Inference/Frontend multitenancy.
- Layer 2 tenant extension using EVPN Type 2/3 and MAC-VRFs.

## Recommendations Summary

The following recommendations apply to deployments of the NVIDIA HGX B300 GPU Backend twin-plane architecture:

- **Twin-Plane Architecture:** Deploy two independent, active/active GPU Backend fabrics, each with dedicated leaf and spine switches, routing domains, and congestion management mechanisms.
- **Rail Optimization and Network Capacity:** Maintain eight rail-aligned leaf switches per POD in each plane, with each GPU/ConnectX-8 pair connected to both planes. Use a 1:1 subscription ratio and a minimum of four spine switches per plane for improved resiliency, with final spine capacity sized according to deployment requirements.
- **Hardware and Software:** Use HPE Juniper Networking QFX5241-64OD for GPU Backend leaf and spine roles, with supported optics, cabling, port breakout configurations, and Junos OS Evolved software.
- **IPv6 EVPN/VXLAN:** Implement IPv6 underlay and overlay routing with EVPN Type 5 IP prefix routes. Use SLAAC and Router Advertisements (RA) with /64 SLAAC prefixes and Route Information Options (RIO) for tenant /48 routes for GPU server addressing and tenant routing.
- **GPU Multitenancy:** Use dedicated IP-VRFs and VNIs for tenant network isolation. Assign GPU/NIC resources exclusively to their respective tenants, supporting both server-level and GPU-level isolation without requiring Layer 2 extensions.
- **Load Balancing:** Use ECMP and flowlet-based Dynamic Load Balancing (DLB) within each plane. Configure NVIDIA NCCL and ConnectX-8 adapters to utilize connectivity across both planes, keeping GPU-side NIC selection independent of fabric-side load balancing.
- **Congestion Management:** Implement DCQCN with ECN, PFC, appropriate Class of Service (CoS), and buffer management to maintain efficient RoCEv2 communication and minimize congestion-related performance degradation.
- **Network Resiliency:** Implement the documented link, switch, and plane-level resilience and recovery mechanisms. Configure NCCL NIC resiliency settings to support workload recovery during network disruptions.
- **Monitoring:** Use per-plane telemetry to monitor routing, interface utilization, congestion, and GPU/NIC performance.

## Revision History

##### Table 19: Revision History

| Date          | Version | Description     |
|---------------|---------|-----------------|
| November 2026 | 1.0     | Initial Publish |

## Validated Platforms and Software

Review all network devices and Junos/ Junos Evo OS versions validated for compatibility with the JVD solution.
