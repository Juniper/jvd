# Solution Overview — 3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director

> **JVD-DCFABRIC-3STAGE-03-01** · HPE Juniper Validated Design · 3-stage EVPN-VXLAN ERB fabric
> Source: *Validated Design Solution Overview: 3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director—Validated Design* ([PDF on networkingdocs.hpe.com](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/sol-overview-3stage-dcdesign-juniper-apstra.pdf), dated 2026-10-19; the document prints no id or version of its own, and its platforms and software are those of version 03-01). The figure is referred to the PDF by number and caption.
> Companion docs: [design-guide.md](design-guide.md) · [test-report-brief.md](test-report-brief.md) · [datasheet.md](datasheet.md)

## Executive Summary

Data center operators must deliver and maintain a reliable network infrastructure while managing complexity and meeting scalability needs. Data centers are hosting increasingly varied workloads with a growing diversity of networking requirements. Meeting these needs with bespoke network designs introduces a unique troubleshooting burden on networking teams. The 3-Stage Data Center Design with Juniper Apstra is a HPE Juniper Networking Validated Design that provides organizations with a data center network that is fast, adaptable to change, scalable, and reliable.

## Solution Overview

The 3-Stage Data Center Design with Juniper Apstra is the most common Juniper data center network architecture and offers comprehensive guidance on deploying a modern 3-stage data center fabric with EVPN-VXLAN. Juniper Apstra automation and network management fully support this design. The use of an ERB network architecture and the associated switch roles not only simplifies the data center design but also provides flexibility at the leaf layer so that new leaf switches can be introduced as traffic throughput increases. Figure 1: 3-Stage Data Center Design ERB design shows the recommended setup.

*Figure 1: 3-Stage Data Center Design ERB design (see the PDF).*

Each network switch participating in the design must occupy one of three roles:

- **Server Leaf Switches**

  The leaf switch focuses on learning and advertising the local MAC Addresses to other remote switches through the BGP EVPN control plane. This means leaf switches can discover all the “remote” hosts without flooding the overlay with ARP/ND requests. Server switches can be single homed or multi-homed (ESI) leaf pair switches.

- **Border Leaf Switches**

  Although a border leaf can function as a server leaf switch, it can also act as a gateway to external networks and hence require DCI features. DCI features include connecting to network overlays such as VMware NSX-T, MACSEC, deep buffers, and so on.

- **Spine Switches**

  The spine switch only performs IP forwarding and relaying of routes to all server and border leaf switches. As a result, spine switches in ERB network architectures are referred to as lean spines.

- **Access Switches**

  The access switches are connected to the leaf switches and form a Layer 2 aggregation tier to provide additional port density for end-hosts. This dedicated access layer offers flexible host connectivity, accommodating specific server-side port constraints where 1GbE or 2.5GbE copper interfaces are required.

HPE Juniper Networking has extensively tested the design, with customers deploying it across the globe. Advanced validated testing combined with widespread adoption simplify troubleshooting and shorten the support cycle, leading to a more stable data center fabric and reduced operational costs.

This validated design consists of an ERB-based network architecture with spine, leaf, and border leaf switches in a high-availability configuration. All hardware components and software versions are tested extensively with simulated and real-world traffic.

## Benefits

- **Repeatability**—prescriptive designs, where all validated design customers benefit from lessons from worldwide deployments.
- **Reliability**—integrated, best practice designs tested with real-world traffic and described with measured results.
- **Velocity**—streamlined deployment with step-by-step guidance, automation, and prebuilt integrations.

## Solution Components

| Server Leaf Switches | Border Leaf Switches | Spine | Access Switch |
|---|---|---|---|
|  |  |  | EX4400<br>EX4100 |
| QFX5110-48S |  |  |  |
| QFX5120-48Y/ QFX5120-48YM | QFX5120-48Y/ QFX5120-48YM/ QFX5120-32C | QFX5120-32C |  |
| QFX5130-32CD/ QFX5130E-32CD | QFX5130-32CD/ QFX5130E-32CD | QFX5130-32CD/ QFX5130E-32CD |  |
| QFX5130-48C/ QFX5130-48CM | QFX5130-48C/ QFX5130-48CM | QFX5130-48C/ QFX5130-48CM |  |
| QFX5700/ QFX5700E | QFX5700/ QFX5700E | QFX5700/ QFX5700E |  |
| QFX5140-24CD | QFX5140-24CD | QFX5140-24CD |  |
|  | ACX7100-48L |  |  |
|  | ACX7100-32C |  |  |
|  | PTX10001-36MR |  |  |
|  |  | QFX5200-32C |  |
|  |  | QFX5210-64C |  |
|  |  | QFX5220-32CD |  |
|  |  | QFX5230-64CD |  |
|  |  | QFX5240-64OD/ QFX5240-64QD |  |

The minimum configuration for the 3-Stage Data Center Design with Juniper Apstra is two spine switches, two leaf switches, and two border leaf switches. This validated design can scale up to eight lean spines and 128 leaf switches while maintaining low or no oversubscription. Fully scaled, the 3-stage fabric can provide up to 6144 single ports, or 3072 high-availability ports, while retaining expected functionality. Juniper Apstra version 6.2 and Junos OS Evolved Release 25.2X100-D30 and Junos OS Release 25.2R2 are the software components.

## About Validated Designs

Validated designs are the product of cross-functional collaboration among HPE Networking’s top experts, product teams, solution architects, support, development, and testing. The program’s goal is to deliver well characterized, multidimensional solutions that reduce complexity and support burden for networking teams. We select designs based on industry standards and real-world customer usage, targeting the most common use cases with practical, economical, fully tested solutions. Each design undergoes end-to-end validation testing to confirm best practices, with extensive lab testing quantifying performance across multiple teams. Once the required physical infrastructure is built, the design undergoes rigorous validation to prove solution viability, with results documented in test reports. Throughout validation, our engineers work directly with software developers to resolve issues quickly. Ongoing regression testing then confirms functionality, performance, reliability, and security across new software versions.
