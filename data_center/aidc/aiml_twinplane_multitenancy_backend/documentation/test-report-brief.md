# Test Report Brief — AI Data Center Twin Plane and Multitenancy Fabric with NVIDIA HGX B300 GPU Servers

> **JVD-AIDCFABRIC-B300-TWINPLANE-MULTITENANCY-01-01** · HPE Juniper Validated Design · twin-plane GPU Backend fabric
> Source: *Validated Design Test Report Brief: AIDCFabric B300 Twinplane Multitenancy Test Report Brief* ([PDF on networkingdocs.hpe.com](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/test-report-brief-jvd-aidcfabric-b300-twinplane-multitenancy-01-01.pdf)). Tables are reproduced as published; figures are referred to the PDF by number and caption.
> Companion docs: [design-guide.md](design-guide.md) · [solution-overview.md](solution-overview.md) · [datasheet.md](datasheet.md)

## Introduction

This report presents the validation results for the twin-plane GPU Backend Fabric architecture described in the NVIDIA HGX B300 Multitenancy Validated Design. The architecture uses two independent, active/active Ethernet network planes supporting IPv6 EVPN/VXLAN with Type 5 IP prefix routing and RoCEv2 GPU communication.

The validation environment includes HPE Juniper Networking QFX5241-64OD switches and HPE Compute XD690 servers equipped with NVIDIA HGX B300 GPUs, ConnectX-8 SuperNICs, and BlueField-3 adapters.

The report summarizes performance testing for server-level and GPU-level isolation under normal operation, network degradation, congestion, and failure conditions. It also presents multi-node Qwen3.8-2.4T inference performance results and GPU Backend Fabric telemetry for conversational, retrieval-augmented generation (RAG), and orchestrator workloads.

## Test Scope

The test scope covers NCCL performance for server-level isolation (Server as a Service) and GPU-level isolation (GPU as a Service) in a twin-plane GPU Backend Fabric.

The two network planes operate independently, with performance results presented for normal active/active operation and selected network degradation, congestion, and failure scenarios.

Multi-node inference testing covers the Qwen3.8-2.4T-A95B-FP8 mixture-of-experts model deployed across two HPE Compute XD690 servers with 16 NVIDIA B300 GPUs. Measurements compare tensor parallelism (TP=16) with combined tensor and pipeline parallelism (TP=8, PP=2) across conversational, RAG, and orchestrator use cases, including GPU Backend Fabric interface metrics from both network planes.

## Topology

- The GPU Backend validation topology consists of eight HPE Juniper Networking QFX5241-64OD switches, organized into two independent network planes. Each plane includes two leaf switches and two spine switches.
- Each network plane maintains its own IPv6 underlay, EVPN/VXLAN overlay, and forwarding domain. There are no interconnections between Plane 1 and Plane 2.
- Two HPE Compute XD690 servers, B300-01 and B300-02, connect to both GPU Backend planes using NVIDIA ConnectX-8 SuperNICs. Each SuperNIC provides two 400GbE ports, one connected to each plane.
- Each GPU/NIC rail connects to its corresponding leaf switch in each plane through a separate 400GbE link.
- Each leaf switch connects to both spine switches within its plane. Validation covers independent plane operation and traffic distribution across the two active/active planes.

*Twin Plane Topology* — in the published PDF.

### GPU Backend Fabric Connectivity

The HPE Compute XD690 B300 servers connect to both GPU Backend planes through NVIDIA ConnectX-8 SuperNICs. Each GPU/NIC pair provides two 400GbE connections, one to each plane, through HPE Juniper Networking QFX5241-64OD leaf switches. Each plane operates independently, providing IPv6 EVPN/VXLAN Type 5 connectivity for RoCEv2 GPU communication. The validation covers server-level and GPU-level isolation, NCCL performance, congestion management, and operation under normal, degradation, and failure conditions.

*Figure 2: GPU Backend Fabric Architecture* — in the published PDF.

### Frontend Fabric

*Figure 3: Frontend Fabric Architecture* — in the published PDF.

The HPE Compute XD690 B300 servers connect to the Frontend Fabric through NVIDIA BlueField-3 adapters and HPE Juniper Networking QFX5140-24CD8O leaf switches using 400GbE links. The Frontend Fabric provides connectivity for workload orchestration, management, monitoring, and GPU communication initialization.

### Storage Backend Fabric

*Figure 4: Storage Backend Fabric Architecture* — in the published PDF.

The HPE Compute XD690 B300 servers connect to the Storage Backend Fabric through NVIDIA BlueField-3 adapters and 400GbE links. The Storage Backend Fabric provides connectivity between GPU servers and shared storage systems for dataset access, model checkpoints, and other storage operations.

## Validated Platforms, Controllers and Roles

*Table 1: GPU Backend Fabric Switch Platforms and Roles*

| Tag | Role | Model | OS | Line card | RE | Fabric | VC | Helper/DUT | Additional Info |
|---|---|---|---|---|---|---|---|---|---|
| R0 | Spine | QFX5241-64OD | JUNOS 25.2X100-D30.4-EVO | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R1 | Spine | QFX5241-64OD | JUNOS 25.2X100-D30.4-EVO | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R2 | Spine | QFX5241-64OD | Junos 25.2X100-D30.4-EVO | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R3 | Spine | QFX5241-64OD | Junos 25.2X100-D30.4-EVO | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R4 | LEAF | QFX5241-64OD | Junos 25.2X100-D30.4-EVO | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R5 | LEAF | QFX5241-64OD | Junos 25.2X100-D30.4-EVO | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R6 | LEAF | QFX5241-64OD | Junos 25.2X100-D30.4-EVO | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |
| R7 | LEAF | QFX5241-64OD | Junos 25.2X100-D30.4-EVO | NA | NA | NA | NA | DUT | Broadcom Tomahawk 5 |

## Validated Features

*Table 2: Validated Features by Fabric*

| Category | GPU Backend Fabric | Frontend Fabric | Storage Backend Fabric |
|---|---|---|---|
| Architecture | Two independent active/active IPv6 planes; two-tier leaf-spine (three-stage Clos) topology; EVPN/VXLAN with pure Type 5 routing; server-level and GPU-level tenant isolation; untagged Layer 3 server-to-leaf connections; NVIDIA ConnectX-8 dual 400GbE connectivity | Two-tier leaf-spine IPv4 fabric; NVIDIA BlueField-3 400GbE connectivity | Two-tier leaf-spine IPv4 fabric; NVIDIA BlueField-3 400GbE connectivity |
| Underlay Routing | EBGP using IPv6 link-local addresses; IPv6 unicast (`inet6`); IPv6 neighbor auto-discovery; BGP community-based routing policies; BFD | IPv4 EBGP (`inet`); BGP community-based routing policies; BFD | IPv4 EBGP (`inet`); BGP community-based routing policies; BFD |
| Overlay Routing | EBGP sessions using IPv6 loopback addresses; EVPN signaling (`evpn-signaling`); EVPN Type 5 IP prefix routes; per-tenant IP-VRF and VNI; import/export policies and route targets; BFD | N/A (Layer 3 routed fabric) | N/A (Layer 3 routed fabric) |
| Server-Facing Addressing | IPv6 SLAAC; Router Advertisements with Prefix Information Options (PIO) and Route Information Options (RIO); tenant prefix advertisements | IPv4 addressing and reachability through BlueField-3 | IPv4 addressing and storage reachability through BlueField-3 |
| Congestion Management | RoCEv2 over IPv6; DCQCN using ECN and PFC; PFC watchdog; Class of Service (CoS) with schedulers, traffic shaping, and drop profiles | N/A (GPU Backend RoCEv2 mechanisms) | N/A (GPU Backend RoCEv2 mechanisms) |
| Load Balancing | Equal-Cost Multipath (ECMP); flowlet-based Dynamic Load Balancing (DLB) | ECMP | ECMP |

## Testing Strategy

- **Configure the baseline GPU Backend Fabric** in both network planes, including:
  - IPv6 underlay routing and IPv6 addresses assigned to leaf and spine loopback interfaces.
  - EVPN overlay BGP sessions using IPv6 loopback addresses, with `no-next-hop-change` on the spine switches.
  - VXLAN transport under the tenant VRF instances.
  - IPv6 Stateless Address Autoconfiguration (SLAAC) and Route Information Option (RIO) prefix advertisements for GPU server interfaces.
  - Quality of Service (QoS) and Data Center Quantized Congestion Notification (DCQCN) settings.
- **Validate GPU Backend Fabric operation** and performance, including:
  - **Control-plane and forwarding functionality:**
    - BGP underlay sessions using IPv6 unicast routing and overlay sessions using the `evpn-signaling` address family.
    - EVPN Type 5 route advertisement and resolution of host and tenant prefixes.
    - Route import/export policies, communities, and route targets.
    - BFD operation for failure detection across underlay and overlay sessions.
    - RoCEv2 over IPv6.
  - **Twin-plane operation and resiliency:**
    - Normal active/active operation without failures, congestion, or scaling stress.
    - Scaled configurations with increased numbers of routes and tenant VRF instances.
    - Plane 1 failure with Plane 2 operational, and Plane 2 failure with Plane 1 operational.
    - Failure and recovery scenarios involving links, leaf switches, spine switches, network planes, and server NIC ports.
  - **AI workload and NCCL performance:**
    - Run selected AI model training jobs and NCCL performance tests under different network conditions, comparing key performance metrics.
    - Execute NCCL collectives, including AllReduce and AlltoAll, across GPUs within the same stripe and across different stripes, comparing performance results.
    - Run AI model training jobs and NCCL tests for single and multiple simultaneous tenants under server-level and GPU-level isolation, evaluating performance and tenant separation.
    - Class of Service (CoS) and congestion management: Validate PFC, ECN, and DCQCN operation.
    - Load balancing: Validate Equal-Cost Multipath (ECMP) and Dynamic Load Balancing (DLB) operation.
- **Validate NVIDIA BlueField-3 connectivity** to the Frontend and Storage Backend Fabrics, including:
  - 400GbE connectivity between the BlueField-3 adapters and HPE Juniper Networking QFX5140-24CD8O Frontend leaf switches.
  - 400GbE connectivity between the BlueField-3 adapters and HPE Juniper Networking QFX5130-32CD Storage Backend leaf switches.
  - Interface operation and network connectivity through both fabrics.
- **Validate multi-node AI inference performance** on the GPU Backend Fabric, including:
  - Deploy the Qwen3.8-2.4T-A95B-FP8 model across two HPE Compute XD690 servers and 16 NVIDIA B300 GPUs using SGLang.
  - Execute distributed inference using TP=16 and TP=8/PP=2 model-parallel configurations.
  - Run Conversational, Retrieval-Augmented Generation (RAG), and Orchestrator Planner workloads at the specified input/output sequence lengths and concurrency levels.
  - Measure Time to First Token (TTFT), Inter-Token Latency (ITL), output tokens per second, requests per second, and end-to-end response latency.
  - Capture interface bandwidth and traffic on both GPU Backend network planes during representative inference workloads.

## Test Results

### NCCL Test Parameters

The following NCCL environment variables were used during performance testing to configure IPv6 communication, RoCEv2, NIC merging, and network resiliency. The parameters are organized into three groups corresponding to the test configurations identified in the results tables.

#### Baseline NCCL Test Parameters

The baseline configuration uses IPv6 for NCCL communication and RoCEv2 for RDMA traffic.

*Table 3: Baseline NCCL Test Parameters*

| Environment Variable | Value | Description |
|---|---|---|
| `NCCL_SOCKET_FAMILY` | `AF_INET6` | Selects IPv6 for NCCL socket communication. |
| `NCCL_IB_ROCE_VERSION_NUM` | `2` | Selects RoCEv2 for RDMA communication. |
| `NCCL_IB_ADDR_FAMILY` | `AF_INET6` | Selects IPv6 addresses for RoCE GID selection. |

#### NCCL Resiliency Test Parameters

The following parameters were used for the network degradation and failure scenarios. They enable NIC merging, port failover, and recovery mechanisms to maintain GPU communication when network connectivity is disrupted.

*Table 4: NCCL Resiliency Test Parameters*

| Environment Variable | Value | Description |
|---|---|---|
| `NCCL_IB_MERGE_NICS` | `1` | Enables merging of eligible NIC ports into a logical network device. |
| `NCCL_NET_MERGE_POLICY` | `ALL` | Configures the NIC merging policy to include all eligible network devices. |
| `NCCL_IB_RESILIENCY_PORT_FAILOVER` | `1` | Enables port failover when a network port becomes unavailable. |
| `NCCL_IB_RESILIENCY_PORT_RECOVERY` | `1` | Enables port recovery following restoration of network connectivity. |
| `NCCL_IGNORE_NET_MISMATCH` | `1` | Allows NCCL initialization when network device availability differs across ranks. |

#### NCCL NIC Merge Test Parameters

The following parameter was explicitly configured for the NIC merging performance scenarios.

*Table 5: NCCL NIC Merge Test Parameter*

| Environment Variable | Value | Description |
|---|---|---|
| `NCCL_IB_MERGE_NICS` | `1` | Enables merging of eligible NIC ports into a logical network device. |

The active/active measurements below were originally reported under the NIC merge test configuration (`NCCL_IB_MERGE_NICS=1`). The source record does not establish that the additional resiliency settings in Table 4 were enabled for those active/active runs.

### Test Results for Server Isolation

The following results summarize NCCL performance under Server-level isolation during network degradation and failure scenarios. The same NIC merging and resiliency configuration was used.

*Table 6: NCCL Performance Results for Server Isolation*

| Test | Mode | Out-of-place time (µs) | Out-of-place busbw (GB/s) | In-place time (µs) | In-place busbw (GB/s) | Avg busbw (GB/s) |
|---|---|---:|---:|---:|---:|---:|
| AllReduce | Twin-plane active/active | 51281.3 | 628.15 | 45598.0 | 706.44 | 667.294 |
| AllReduce | Single-plane degradation (before starting test) | 54795.6 | 587.86 | 51895.1 | 620.72 | 604.291 |
| AllReduce | Single-plane degradation (after starting test) | 130427 | 246.97 | 70483.3 | 457.02 | 351.997 |
| AllReduce | Single-plane failure (before starting test) | 84869.1 | 379.55 | 77020.5 | 418.23 | 398.891 |
| AlltoAll | Twin-plane active/active | 168098 | 95.81 | 160208 | 100.53 | 98.1734 |
| AlltoAll | Single-plane failure (before starting test) | 268622 | 59.96 | 264724 | 60.84 | 60.3998 |

### Test Results for GPU Isolation

The following results summarize NCCL performance under GPU-level isolation during network degradation and failure scenarios. The same NIC merging and resiliency configuration was used.

*Table 7: NCCL Performance Results for GPU Isolation*

| Test | Mode | Out-of-place time (µs) | Out-of-place busbw (GB/s) | In-place time (µs) | In-place busbw (GB/s) | Avg busbw (GB/s) |
|---|---|---:|---:|---:|---:|---:|
| AllReduce | Twin-plane active/active | 221140 | 77.69 | 212878 | 80.70 | 79.1952 |
| AllReduce | Single-plane degradation (after starting test) | 427105 | 40.22 | 369663 | 46.47 | 43.3492 |
| AllReduce | Single-plane failure (before starting test) | 457537 | 37.55 | 445813 | 38.54 | 38.0423 |
| AlltoAll | Twin-plane active/active | 218248 | 39.36 | 184804 | 46.48 | 42.92 |
| AlltoAll | Single-plane failure (before starting test) | 414220 | 20.74 | 332253 | 25.85 | 23.2956 |

## Multi-Node AI Inference Test Results

The following inference tests exercised Qwen3.8-2.4T-A95B-FP8 across two HPE Compute XD690 servers with 16 NVIDIA B300 GPUs interconnected by the twin-plane GPU Backend Fabric. The test suite compared two distributed model-parallel configurations using three application-oriented workloads.

### Inference Test Environment

*Table 8: Multi-Node Inference Test Environment and Configuration*

| Parameter | Test Configuration |
|---|---|
| GPU Servers | 2 × HPE Compute XD690; 8 × NVIDIA B300 288 GB GPUs per server (16 GPUs total) |
| GPU Backend Fabric | Twin-plane 400GbE Ethernet; RoCEv2 over IPv6; HPE Juniper Networking QFX5241-64OD |
| Model | `Qwen3.8-2.4T-A95B-FP8`; snapshot `d2dc35658bcf77e66643428cb52e774cc3b5bd29` |
| Inference serving | SGLang 0.5.17+qwen38.20260812.4e51ffc |
| Model-parallel layouts | TP=16; TP=8 with PP=2 (two nodes for both layouts) |
| KV cache and Mamba configuration | `--kv-cache-dtype fp8_e4m3`; `--mamba-radix-cache-strategy extra_buffer`; `--mamba-ssm-dtype bfloat16` |
| Inference optimizations | Prefix caching enabled; speculative decoding disabled |
| Inference networking | `NCCL_IB_ADDR_FAMILY=AF_INET6`; `NCCL_IB_ROCE_VERSION_NUM=2`; `NCCL_SOCKET_IFNAME=mgmt0_eth`; `GLOO_SOCKET_IFNAME=mgmt0_eth` |
| Load generator | NVIDIA AIPerf 0.7.0 |
| Load generator hardware | Supermicro Scaler server; Intel Xeon Gold 6426Y CPU; 512 GB RAM; NVIDIA ConnectX-5 100GbE |

### Inference Use Cases

The Conversational workload represents exchanges with a system prompt and detailed responses; RAG uses longer inputs containing retrieved content and shorter responses; and Orchestrator Planner represents tool-oriented planning requests. Input Sequence Length (ISL) and Output Sequence Length (OSL) are measured in tokens.

*Table 9: Inference Workloads and Concurrency Levels*

| Use Case | Input / Output Tokens (ISL / OSL) | Concurrency | Primary Observations |
|---|---|---|---|
| Conversational | 2000 / 1000 | 1, 8, 16, 32 | TTFT, ITL |
| RAG | 8000 / 400 | 1, 4, 16 | TTFT |
| Orchestrator Planner | 16000 / 2000 | 1, 2, 4 | TTFT, E2E latency |

### Inference Performance Measurements

The tables report Time to First Token (TTFT), Inter-Token Latency (ITL), token-generation throughput, request rate, and median end-to-end latency (E2E p50). The test run IDs use C for Conversational, R for RAG, and O for Orchestrator. Warm-up request counts matched concurrency, with a minimum of two warm-up requests.

*Table 10: Qwen3.8-2.4T Inference Results, Two Nodes, 16 B300 GPUs, TP=16*

| Run ID | Request Count | Concurrency | TTFT p50/p99 | ITL p50/p99 | Tokens/s per User | Output Tokens/s | Requests/s | E2E p50 |
|---|---:|---:|---|---|---:|---:|---:|---:|
| C-1 | 32 | 1 | 307/435 | 21.3/21.5 | 46.9 | 46.18 | 0.05 | 21616 |
| C-8 | 128 | 8 | 1055/1318 | 32.5/33.49 | 30.92 | 241.00 | 0.24 | 33361 |
| C-16 | 256 | 16 | 414/1946 | 39.1/40.3 | 25.51 | 399.5 | 0.40 | 40007 |
| C-32 | 512 | 32 | 408/3563 | 50.1/52.63 | 19.9 | 627.5 | 0.63 | 50441 |
| R-1 | 16 | 1 | 564/595 | 21.6/21.8 | 46.12 | 43.34 | 0.11 | 9226 |
| R-4 | 64 | 4 | 1683/1861 | 26.3/28.5 | 37.6 | 131.04 | 0.33 | 12167 |
| R-16 | 256 | 16 | 690/6919 | 40.1/54.1 | 24.04 | 343.81 | 0.86 | 16626 |
| O-1 | 8 | 1 | 926/982 | 21.6/21.7 | 46.29 | 45.3 | 0.02 | 44068 |
| O-4 | 16 | 2 | 1628/1769 | 24.0/24.25 | 41.59 | 80.42 | 0.04 | 49757 |
| O-16 | 32 | 4 | 2347/3399 | 27.45/28.59 | 36.3 | 138.62 | 0.07 | 57478 |

*Table 11: Qwen3.8-2.4T Inference Results, Two Nodes, 16 B300 GPUs, TP=8 and PP=2*

| Run ID | Request Count | Concurrency | TTFT p50/p99 | ITL p50/p99 | Tokens/s per User | Output Tokens/s | Requests/s | E2E p50 |
|---|---:|---:|---|---|---:|---:|---:|---:|
| C-1 | 32 | 1 | 219/279 | 20.3/20.6 | 49.24 | 48.69 | 0.05 | 20503 |
| C-8 | 128 | 8 | 783/1117 | 34.3/36.5 | 28.9 | 227.47 | 0.23 | 34919 |
| C-16 | 256 | 16 | 207/1427 | 39.7/42.2 | 25.29 | 398.74 | 0.40 | 40858 |
| C-32 | 512 | 32 | 231/2175 | 53.9/54.8 | 19.11 | 605.09 | 0.61 | 54517 |
| R-1 | 16 | 1 | 509/553 | 20.5/21.0 | 48.61 | 45.8 | 0.11 | 8713 |
| R-4 | 64 | 4 | 1126/1403 | 32.7/35.0 | 30.55 | 113.46 | 0.28 | 14061 |
| R-16 | 256 | 16 | 383/3827 | 41.0/45.1 | 24.94 | 374.38 | 0.94 | 16927 |
| O-1 | 8 | 1 | 921/932 | 20.3/20.4 | 49.21 | 48.08 | 0.02 | 41480 |
| O-2 | 16 | 2 | 1160/1395 | 29.7/30.1 | 33.61 | 65.93 | 0.03 | 60568 |
| O-4 | 32 | 4 | 1354/2205 | 32.2/33.0 | 31.27 | 121.23 | 0.06 | 65764 |

### Inference GPU Backend Fabric Telemetry

The following interface bandwidth and traffic snapshots were captured for representative Conversational, RAG, and Orchestrator inference workloads. Each pair presents interface measurements from the leaf and spine switches across both independent GPU Backend network planes. The snapshots are in the published PDF:

- *Figure 5: TP16, Use case Conversational-32, Interface Bandwidth*
- *Figure 6: TP16, Use case Conversational-32, Interface Traffic*
- *Figure 7: TP16, Use case RAG-16, Interface Bandwidth*
- *Figure 8: TP16, Use case RAG-16, Interface Traffic*
- *Figure 9: TP16, Use case Orchestrator-4, Interface Bandwidth*
- *Figure 10: TP16, Use case Orchestrator-4, Interface Traffic*
- *Figure 11: TP8PP2, Use case Conversational-32, Interface Bandwidth*
- *Figure 12: TP8PP2, Use case Conversational-32, Interface Traffic*
- *Figure 13: TP8PP2, Use case RAG-16, Interface Bandwidth*
- *Figure 14: TP8PP2, Use case RAG-16, Interface Traffic*
- *Figure 15: TP8PP2, Use case Orchestrator-4, Interface Bandwidth*
- *Figure 16: TP8PP2, Use case Orchestrator-4, Interface Traffic*

## Conclusion

The validation results demonstrate operation of the twin-plane IPv6 EVPN/VXLAN Type 5 GPU Backend Fabric with HPE Juniper Networking QFX5241-64OD switches and HPE Compute XD690 servers equipped with NVIDIA HGX B300 GPUs and ConnectX-8 SuperNICs. The network supports independent active/active planes, Layer 3 tenant connectivity, and RoCEv2 GPU communication for server-level and GPU-level isolation.

NCCL AllReduce and AlltoAll measurements document GPU communication during normal twin-plane active/active operation and selected single-plane degradation and failure scenarios. The results show continued collective communication under the tested reduced-connectivity conditions, with lower measured bandwidth in the affected scenarios. The server-level and GPU-level results provide quantitative data for the two tenant-isolation models.

The multi-node inference tests further demonstrate distributed execution of the Qwen3.8-2.4T-A95B-FP8 model across 16 NVIDIA B300 GPUs on two servers. Conversational, RAG, and Orchestrator Planner workloads were measured using TP=16 and TP=8/PP=2 configurations across multiple concurrency levels. The reported TTFT, ITL, throughput, request-rate, and end-to-end latency measurements document application performance for both layouts, while interface telemetry captures GPU Backend traffic on both network planes during representative inference workloads.

Together, the NCCL and inference measurements provide complementary evidence of the fabric’s support for tenant-isolated GPU communication, selected network resiliency scenarios, and distributed AI inference workloads. The results characterize the tested architecture and configurations without treating the NCCL failure scenarios as inference-failover measurements.

## Sources

- *Validated Design Test Report Brief: AIDCFabric B300 Twinplane Multitenancy Test Report Brief* — JVD-AIDCFABRIC-B300-TWINPLANE-MULTITENANCY-01-01 ([networkingdocs.hpe.com](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/test-report-brief-jvd-aidcfabric-b300-twinplane-multitenancy-01-01.pdf)). © Copyright 2026 Hewlett Packard Enterprise Development LP.
