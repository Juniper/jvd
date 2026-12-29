> Faithful markdown conversion of the published HPE Juniper Validated Design
> *3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director—Validated Design*
> (document id JVD-DCFABRIC-3STAGE-03-01, published 2026-10-19).
> The published guide on
> [networkingdocs.hpe.com](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/jvd-3-stage-datacenterdesign-with-juniper-apstra/index.html)
> ([PDF](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/jvd-3-stage-datacenterdesign-with-juniper-apstra/jvd-dcfabric-3stage-03-01.pdf)) is the source of truth.
> The validated device configurations are in [`../configuration/conf/`](../configuration/conf/).

# 3-Stage EVPN-VXLAN Fabric with HPE Networking Apstra Data Center Director — Validated Design

## About this Document

This document details a Validated Design to provision a 3-stage EVPN-VXLAN fabric with HPE Networking Apstra Data Center Director using Apstra’s Data Center Architecture design feature, consisting of two spines, three server leaf switches, and two border leaf switches. The validation was done using several combinations of device models, which are listed in the document. This document is intended for an audience familiar with HPE Juniper Networking technologies such as the Junos OS, QFX series switches, PTX and ACX devices and HPE Networking Apstra Data Center Director.

> Note: Edge-routed bridging (ERB) is the HPE Juniper Networking terminology for a network architecture that is referred to elsewhere in the industry as distributed VXLAN routing with EVPN or the distributed gateways model.

## Solution Benefits

This document offers comprehensive guidance on deploying a modern 3-stage fabric with EVPN-VXLAN. The 3-Stage Fabric with Apstra Data Center Director is designed to meet the needs of most of HPE Juniper Networking’s customers, has been extensively tested by HPE Juniper Networking, and is deployed by customers across the globe. Advanced validation testing by HPE Juniper Networking combined with widespread adoption simplifies troubleshooting and shortens the support cycle, leading to a more stable data center fabric, reducing operational costs.

The 3-Stage Fabric with Apstra Data Center Director is standard data center network architecture. Like all HPE Juniper data center validated designs it is based on best practices as determined by HPE’s subject matter experts, and HPE support teams have extensive training and resources necessary to support networks based on validated designs.

### HPE Validated Design Benefits

HPE validated designs are a prescriptive blueprint for building a data center fabric with well-documented capabilities and appropriate product selection. HPE validated designs must pass rigorous testing with real-world workloads to achieve validation, verifying that all products in the Building Blocks work together as expected and mitigating the risk faced while deploying a network. The core benefits of HPE validated designs are:

- Repeatability—Unlock value with repeatable network designs. Because validated designs are prescriptive designs used by multiple customers, all customers benefit from lessons learned through lab testing and real-world deployments.
- Reliability—Layered testing with real traffic. HPE validated designs are quantified and integrated best practice designs based on carefully chosen hardware platforms and software versions and tested with real-world traffic.
- Accelerated Deployment—Ease installation with step-by-step guidance. Simplify deployment with guidance, automation, and prebuilt integrations.
- Accelerated Decision-Making—Leave behind costly bespoke networks. Bridge business and technology in designs that meet the needs of most customers and consider how features behave and operate in real-world applications and conditions.
- Best Practice Networks—Better outcomes for a better experience. HPE Validated Designs have known characteristics and performance profiles to help you make informed decisions about your network.

### HPE Networking Apstra Data Center Director (Apstra)

Apstra is a multi-vendor, intent-based network fabric management solution that provides closed-loop automation and assurance. Apstra translates business intent and technical objectives to essential policy and device-specific configuration. Apstra continuously self-validates and resolves issues to assure compliance. The core benefits of Apstra are:

- **Intent-based networking**—Automates configuration generation and continuously validates operating state versus intent.
- **Network Automation**—Apstra is a multi-vendor network automation platform that is continuously updated to work with the latest hardware and exhaustively tested using modern DevOps practices.
- **Recoverability**—Built-in rollback capability restores known-working configuration in a fraction of the time.
- **Day 2+ Management**—Apstra’s rich analytics capabilities, including Flow Data, reduce Mean Time to Resolution (MTTR).
- **Simplicity**—Apstra simplifies network management. For example, by reducing the complexity of data center interconnection (DCI), making it easy to unify multiple data centers while isolating failure domains for high availability and resilience.

## Use Case and Reference Architecture

Traditional data center designs required chassis-based switches, which were complex to manage. As business demands change, data centers are changing. Today’s data centers need to support virtualization, span multiple geographies, incorporate hybrid cloud elements, and provide infrastructure for AI workloads. With each new class of workload, managing and supporting these data centers is getting ever more complex. The Edge-Routed Bridging (ERB) network architecture at the heart of the 3-Stage Fabric with Apstra Data Center Director simplifies data center design by distributing the traditional network chassis into a switching fabric that is far more resilient and flexible.

ERB is a distributed network architecture that can meet nearly any network requirement. As a result, ERB underlies all HPE Juniper Networking data center-validated designs. With HPE Juniper Networking data center switches running Junos OS and Apstra as an orchestration platform to manage these switches, customers can now provision, manage, and monitor data centers using Apstra software, as shown in [Figure 1](images/figure-01-lean-spines-server-leaf-switches-and-dci-capable-border-le.png). The ERB design is flexible, and with Apstra Data Center Director adding or removing leaf switches is easier.

Apstra Data Center Director is a multi-vendor Intent-Based Network System (IBNS). Apstra orchestrates data center deployments and manages small to large-scale data centers through Day-0 to Day-2 operations. It is an ideal tool for building data centers for AI clusters, providing invaluable Day-2 insights through monitoring and telemetry services. It supports provisioning 3-stage or 5-stage data center designs, including collapsed fabric for even smaller data center designs.

![Figure 1: Lean Spines, Server Leaf Switches and DCI Capable Border Leaf Switches](images/figure-01-lean-spines-server-leaf-switches-and-dci-capable-border-le.png)

*Figure 1: Lean Spines, Server Leaf Switches and DCI Capable Border Leaf Switches*

## Solution Architecture

The 3-Stage Fabric with Apstra is an EVPN-VXLAN based validated design based upon the ERB network architecture. Using an ERB network architecture provides the design increased resilience by assigning specific functions to each device role and ensuring that each device role can be scaled independently of the others. Each network switch participating in the design must occupy one of three roles:

- **Server Leaf Switches**

The leaf switch focuses on learning and advertising the local MAC Addresses to other remote switches through the BGP EVPN control plane. This means leaf switches can discover all the “remote” hosts without flooding the overlay with ARP/ND requests. Server switches can be single homed or multi-homed (ESI) leaf pair switches.

- **Border Leaf Switches**

Although a border leaf can function as a server leaf switch, it can also act as a gateway to external networks and hence require DCI features. DCI features include connecting to network overlays such as VMware NSX-T, MACSEC, deep buffers, and so on.

- **Spine Switches**

The spine switch only performs IP forwarding and relaying of routes to all server and border leaf switches. As a result, spine switches in ERB network architectures are referred to as lean spines.

- **Access Switches**

The access switches are connected to the leaf switches and form a Layer 2 aggregation tier to provide additional port density for end-hosts. This dedicated access layer offers flexible host connectivity, accommodating specific server-side port constraints where 1GbE or 2.5GbE copper interfaces are required.

The use of an ERB network architecture and the associated switch roles not only simplifies the data center design but also provides flexibility at the leaf layer so that new leaf switches can be introduced as traffic throughput increases. Another aspect of this design is the use of non-modular switches, such as the 1U QFX5130-32CD, which can perform high throughput functions at the leaf layer.

To summarize, the ERB network architecture, which underlies the 3-stage fabric with Apstra, can be thought of as a distributed chassis. In an ERB network, leaf switches are roughly analogous to a “line card” in a traditional modular chassis, while the lean spine means the network fabric is more flexible and resilient than a single modular chassis switch. This creates a network more capable and flexible than a traditional modular chassis-based switch, without requiring the purchase or maintenance of a modular chassis-based switch for most enterprise data center scenarios.

For those data center looking for scale that can only be achieved with chassis-based switches, the HPE Validation process does take this into account, validating modular chassis switch combinations in ERB network roles. The result is validated network fabrics that can scale from the needs of individual racks up to serving entire data centers and beyond.

[Figure 2: DC Architecture](images/figure-02-dc-architecture.png) shows a typical data center architecture deployed at customer sites. The scope of this validated design is only to cover the 3-stage Fabric DC1 and DC2. DC3 is a collapsed fabric that is covered separately. The DC1 topology, total number of leaves is 20 (including Border leaf device).

![Figure 2: DC Architecture](images/figure-02-dc-architecture.png)

*Figure 2: DC Architecture*

This validated design will cover the following 3-stage data center designs:

### 3-stage EVPN-VXLAN Data Center ERB Design without Access Switch

As shown in [Figure 2: DC Architecture](images/figure-02-dc-architecture.png), the three-stage data center ‘DC2’ does not have access switches, and hence the rack design will only consist of leaf switches connected to Spine switches as shown in [Figure 3: 3-stage Data Center Without Access Switch](images/figure-03-3-stage-data-center-without-access-switch.png). The fabric provisioning will be done using Apstra 6.2 and the border leaf switches will be connected to the External Gateway Router.

![Figure 3: 3-stage Data Center Without Access Switch](images/figure-03-3-stage-data-center-without-access-switch.png)

*Figure 3: 3-stage Data Center Without Access Switch*

### 3-stage EVPN-VXLAN Data Center ERB Design with Access Switch

For 3-stage data center with access switches, the leaf switches are connected to the access switches EX4400/EX4100. The access switch is used as aggregation layer to provide additional port density for end-hosts. The fabric provisioning will be done using Apstra 6.2 and the border leaf switches will be connected to the External Gateway Router.

![Figure 4: 3-stage EVPN-VXLAN Data Center ERB design with Access switch](images/figure-04-3-stage-evpn-vxlan-data-center-erb-design-with-access-swit.png)

*Figure 4: 3-stage EVPN-VXLAN Data Center ERB design with Access switch*

This validated design follows the 3-stage spine-leaf architecture with standard IPv4 underlay addressing and EVPN-VXLAN data center features as listed in [Validated Functionality](#validated-functionality).

### HPE Juniper Networking Hardware and Software Components

This section describes the HPE Juniper Networking products and software versions for this solution.

The design documented in this document is considered the baseline representation for the validated solution. As part of a complete solutions suite, we routinely swap hardware devices with other models during iterative use case testing. Each switch platform validated in this document goes through the same rigorous role-based testing using specified versions of Junos OS and Apstra management software.

**HPE Juniper Networking Hardware Components**

The following switches are tested and validated to work with the 3-Stage Fabric with Apstra Data Center Director in the following roles:

##### Table 1: Supported Devices and Positioning for 3-stage EVPN-VXLAN Fabric (ERB)

| Server Leaf Switches | Border Leaf Switches | Spine Switches | Access Switches |
|----|----|----|----|
|  |  |  | EX4400<br>EX4100 |
| QFX5110-48S |  |  |  |
| QFX5120-48Y/<br>QFX5120-48YM | QFX5120-48Y/<br>QFX5120-48YM/<br>QFX5120-32C | QFX5120-32C |  |
| QFX5130-32CD/ QFX5130E-32CD | QFX5130-32CD/<br>QFX5130E-32CD | QFX5130-32CD/<br>QFX5130E-32CD |  |
| QFX5130-48C/ QFX5130-48CM | QFX5130-48C/ QFX5130-48CM | QFX5130-48C/<br>QFX5130-48CM |  |
| QFX5700/ QFX5700E | QFX5700/ QFX5700E | QFX5700/<br>QFX5700E |  |
| QFX5140-24CD | QFX5140-24CD | QFX5140-24CD |  |
|  | ACX7100-48L |  |  |
|  | ACX7100-32C |  |  |
|  | PTX10001-36MR |  |  |
|  |  | QFX5200-32C |  |
|  |  | QFX5210-64C |  |
|  |  | QFX5220-32CD |  |
|  |  | QFX5230-64CD |  |
|  |  | QFX5240-64OD/<br>QFX5240-64QD |  |

> Note: The validated design assumes that other model variations of the tested device in the hardware series should also work. For instance, QFX5120-48YM covers all the rest of the variations such as QFX5120-48Y since the same chipset is used. However, there are some exceptions such as QFX5130-32CD/QFX5130E-32CD where scaling thresholds for routing tables vary. Please contact the HPE Juniper Networking account representative for more information.

##### Table 2: HPE Juniper Networking Software and Version

| HPE Juniper Networking Products | Software or Image Version |
|----|----|
| Apstra Data Center Director | 6.2 |
| Junos OS (QFX) | 25.2R2 |
| Junos OS (EX) | 23.4R2-S8 |
| Junos OS Evolved (QFX) | 25.2X100-D30 |
| Junos OS Evolved (PTX, ACX) | 25.4-R1 |

### Validated Functionality

The 3-Stage Fabric is validated for the following Baseline features:

##### Table 3: Apstra Intent Based DC Reference

| CATEGORY | FEATURES | HPE Juniper Networking Standard Document Link |
|----|----|----|
| **EVPN-VXLAN Edge Routed Bridging Fabric with Anycast Gateway** | Edge-routed bridging (ERB) architecture using a 3-stage Clos fabric. In this design, the spine devices provide only IP connectivity between the leaf devices. In this capacity we call the spine devices lean spines, as they require no VXLAN functionality. The leaf devices provide connectivity to attached workloads. In the ERB case, the leaf devices provide L2 and Layer 3 (L3) VXLAN functionality in the overlay network. L2 gateways provide bridging within the same VLAN. An L3 gateway handles traffic between VLANs (inter-VLAN), using integrated routing and bridging (IRB) interfaces. | [EVPN-VXLAN Edge Routed Bridging Fabric](https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/example/evpn-vxlan-collapsed-topology.html) |
| **IRB type** | By default in EVPN-VXLAN networks, Junos OS devices use the asymmetric IRB model with EVPN Type 2 routes to send traffic between subnets across the VXLAN tunnels. On supporting devices, you can alternatively enable the devices to use a symmetric model with EVPN Type 2 routes for inter-subnet routing. Symmetric EVPN Type 2 routing in an EVPN-VXLAN fabric with an edge-routed bridging (ERB) overlay. | [Symmetric Integrated Routing and Bridging with EVPN Type 2 Routes in EVPN-VXLAN Fabrics](https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/topic-map/evpn-sym-t2-routing-ov.html) |
| **EVPN Instance (MAC-VRF) for layer 2 multi-tenancy** | MAC-VRF is an Ethernet VPN (EVPN) instance type that provides layer 2 multitenancy by creating dedicated MAC address forwarding tables per tenant. Starting from Apstra 6.2, VLAN-bundle is also supported along with VLAN-aware service type. | [MAC-VRF Routing Instance Type Overview](https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/concept/mac-vrf-routing-instance-overview.html) |
| **External Gateway Routing** | Intra-subnet, Inter-subnet, Inter-VRF | [Configure External Router and Inter-VRF Routing](#configure-external-router-and-inter-vrf-routing) |
| **Underlay EBGP** | Underlay eBGP Peering session | [IP Fabric Underlay Network Design and Implementation](https://www.juniper.net/documentation/us/en/software/nce/sg-005-data-center-fabric/topics/task/ip-fabric-underlay-cloud-dc-configuring.html) |
| **Overlay EBGP** | Overlay eBGP Peering session | [Edge-Routed Bridging Overlay Design and Implementation](https://www.juniper.net/documentation/us/en/software/nce/sg-005-data-center-fabric/topics/task/edge-routed-overlay-cloud-dc-configuring.html) |
| **Load Balancing** | ECMP with EBGP session | [Understanding BGP Multipath](https://www.juniper.net/documentation/us/en/software/junos/bgp/topics/topic-map/load-balancing-bgp-session.html#id-understanding-bgp-multipath) |
| **Single Homing and Multi-homing** | ESI-LAG for single and Multi-homed (Active-Active). | [Understanding EVPN Multihoming Concepts](https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/concept/evpn-bgp-multihoming-overview.html#evpn-multihoming-overview__d2808e151) |
| **Bi-directional Forwarding Detection (BFD) liveness detection** | Apstra applies on EBGP underlay default BFD liveness detection with minimum-interval of 1000ms with multiplier of 3 before declaring BFD session down. | [BFD-Liveness-Detection (BFD) for BGP Understanding BFD for BGP](https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/statement/bfd-liveness-detection-edit-protocols-bgp.html) |
| **Type2 Type 5 coexistence** | Type2 and Type5 routes for same destination and the preference algorithm applied by switch. Remote routes use Type5 and local routes are Type2. | [EVPN Type 2 and Type 5 Route Coexistence Implementation](https://www.juniper.net/documentation/us/en/software/nce/sg-005-data-center-fabric/topics/topic-map/t2-t5-coexist-in-dcf-implem-configuring.html) |
| **Enabling Graceful Restart** | Graceful restart allows for uninterrupted packet forwarding and temporary suppression of all routing protocol updates during the restart process. | [Understanding Graceful Restart](https://www.juniper.net/documentation/us/en/software/junos/high-availability/topics/topic-map/graceful-restart-understanding.html) |

##### Table 4: Other Validated Features (Configured Using Gonfiglet)

| CATEGORY | FEATURES | HPE Juniper Networking Standard Document Link |
|----|----|----|
| **Security** | Storm control and Firewall filters for RE protection | [Control plane and data protection](#control-plane-and-data-plane-protection) |
| **DHCP** | Apstra supports DHCP config natively, however additional statements were applied using configlet | [Junos DHCP user guide](https://www.juniper.net/documentation/us/en/software/junos/dhcp/index.html) |
| **Telemetry** | SFLOW (Apstra Flow) | [sFlow Technology Overview](https://www.juniper.net/documentation/us/en/software/junos/network-mgmt/topics/concept/overview-of-sflow-monitoring.html)<br><br>[sFlow with Apstra Flow](https://www.juniper.net/documentation/us/en/software/jvd/jvd-sflow/jvd-evpn-vxlan-datacenter-sflow.pdf) |

##### Table 5: Apstra Probes

| CATEGORY | FEATURES | HPE Juniper Networking Standard Document Link |
|----|----|----|
| **Telemetry** | Apstra Data Center Director provides a comprehensive set of predefined Intent-Based Analytics (IBA) probes designed to monitor the health, traffic, and configuration of data center fabrics. | [Probes](#probes) |
|  |  |  |

## Configuration Walkthrough

This walkthrough summarizes the steps required to configure the 3-Stage Fabric with Apstra Data Center Director validated design. For more detailed step-by-step configuration information, see the [Apstra Data Center Director User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/ref/apstra-server-configuration-file.html). Additional guidance in this walkthrough is provided in the form of Notes.

This walkthrough details the configuration of the baseline design, as used during validation in the test lab. The baseline design consists of QFX5220-32CD switches in the spine role, QFX5130-32CD switches in the border leaf role, and QFX5120-48Y switches in the server leaf role. The goal of this design is to provide options so that any of these switch platforms can be replaced with a validated switch platform for that role, as described in [Table 1: Supported Devices and Positioning for 3-stage EVPN-VXLAN Fabric](#table-1-supported-devices-and-positioning-for-3-stage-evpn-vxlan-fabric-erb). In order to keep this walkthrough a manageable length, only the baseline design platforms will be used for the purposes of this document.

### Apstra: Configure Apstra Server and Apstra ZTP Server

This document does not cover the installation of Apstra. For more information about installation, see [Apstra Data Center Director User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/ztp.html).

The first step is to configuration of the Apstra server. A configuration wizard launches upon connecting to the Apstra server VM for the first time. At this point, passwords for the Apstra server, Apstra UI, and network configuration can be configured.

### Apstra: Management of Junos OS Device

There are two methods of adding HPE Juniper Networking devices into Apstra: manually or in bulk using ZTP:

**To add devices manually (recommended):**

In the Apstra UI navigate to **Devices** → **Agents** → **Create Offbox Agents**.

This requires minimum configuration of root password and management IP to be configured on the devices.

**To add devices through ZTP:**

From the Apstra ZTP server, to add devices, see the [Apstra Data Center Director User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/ztp.html). for more information on the ZTP of HPE Juniper Networking devices.

For this setup, a root password and management IPs were already configured on all switches prior to adding the devices to Apstra. To add switches to Apstra, first log into the Apstra Web UI, choose a method of device addition as per above, and provide the appropriate username and password preconfigured for those devices.

> Note: Apstra pulls the configuration from HPE Juniper Networking devices called a pristine configuration. The Junos OS configuration ‘groups’ stanza is ignored when importing the pristine configuration, and Apstra will not validate any group configuration listed in the inheritance model, see the Junos OS Configuration Groups to Quickly Configure Devices. However, it’s best practice to avoid setting loopbacks, interfaces (except management interface), routing-instances (except management-instance). Apstra will set the protocols LLDP and RSTP when device is successfully Acknowledged.

### Apstra Web UI: Create Agent Profile

For the purposes of this validated design, the root user and password are the same across all devices. An agent profile is created using the following procedure. Note that this also obscures the password, which keeps it secure.

1. Navigate to **Devices** → **Agent Profiles.**
2. Click **Create Agent Profile**.

![Figure 5: Create Agent Profile in Apstra](images/figure-05-create-agent-profile-in-apstra.png)

*Figure 5: Create Agent Profile in Apstra*

### Apstra Web UI: Enter IP Address or IP Address Range for Bulk Discovery of Devices

An IP address range can be provided to add multiple devices into Apstra.

1. Navigate to **Devices** → **Agents**.
2. Click **Create Offbox Agents**.

![Figure 6: Create Offbox Agent](images/figure-06-create-offbox-agent.png)

*Figure 6: Create Offbox Agent*

### Apstra Web UI: Add Pristine Configuration and Upgrade Junos OS

From **Devices → Managed Devices**, add the pristine configuration by collecting from the device or pushing from Apstra. The configuration applied as part of the pristine configuration should be the base configuration or minimal configuration required to reach the devices with the addition of any users, static routes to the management switch, and so on. This creates a backup of the base configuration in Apstra and allows devices to be reverted to the pristine configuration in case of any issues.

![Figure 7: Add Pristine Configuration](images/figure-07-add-pristine-configuration.png)

*Figure 7: Add Pristine Configuration*

> Note: If pristine configuration is updated using Apstra as shown in [Figure 7: Add Pristine Configuration](images/figure-07-add-pristine-configuration.png), make sure to run **Revert to Pristine**.

> Note: A maintenance window is required to perform any device upgrade as upgrades can be disruptive.
>
> Best practice recommendations for Upgrade:
>
> Upgrade devices using the Junos OS CLI as outlined in the [Junos OS Software Installation and Upgrade Guide](https://www.juniper.net/documentation/us/en/software/junos/junos-install-upgrade/index.html), along with the Junos OS version release notes, as Apstra currently only performs basic upgrade checks. However, this validated design summarizes Upgrade steps if Apstra is intended to be used for upgrades.
>
> In case if a device is added to Blueprint, then set the device to “undeploy” and unassign its serial number from blueprint and commit the changes, which reverts it back to pristine Configuration. Then proceed to upgrade. Once upgrade is complete, add the device back to Blueprint.

Apstra allows the upgrade of devices. However, Apstra performs basic checks and issues the upgrade command. To upgrade the device from Apstra, see [Figure 8: Upgrade Device from Apstra](images/figure-08-upgrade-device-from-apstra.png).

![Figure 8: Upgrade Device from Apstra](images/figure-08-upgrade-device-from-apstra.png)

*Figure 8: Upgrade Device from Apstra*

To register a Junos OS image on Apstra, either provide a link to the repository where all Junos OS images are stored or upload the Junos OS image as seen in the following. In the Apstra UI, navigate to **Devices → OS Images** and click **Register OS Images**.

![Figure 9: Upload OS Image](images/figure-09-upload-os-image.png)

*Figure 9: Upload OS Image*

![Figure 10: Register OS Image by Uploading or Provide Image URL](images/figure-10-register-os-image-by-uploading-or-provide-image-url.png)

*Figure 10: Register OS Image by Uploading or Provide Image URL*

### Apstra Fabric Provisioning

Check Discovered Devices and Acknowledge the Devices.

**Devices → Managed Devices**

Once the offbox agent has been added and the device information has been collected, click the checkbox interface to select all the devices and then click acknowledge. This places the switch under the management of the Apstra server.

Finally, ensure that the pristine configuration is collected once again as Apstra adds the configurations for LLDP and RSTP.

![Figure 11: Acknowledge Devices to Manage in Apstra](images/figure-11-acknowledge-devices-to-manage-in-apstra.png)

*Figure 11: Acknowledge Devices to Manage in Apstra*

Once a switch is acknowledged, the status icon under the “Acknowledged?” table header changes from a red X to a green checkmark. Verify this change for all switches. If there are no changes, repeat the procedure to acknowledge the switches again.

![Figure 12: Devices Managed by Apstra](images/figure-12-devices-managed-by-apstra.png)

*Figure 12: Devices Managed by Apstra*

> Note: After a device is managed by Apstra, all device configuration changes should be performed using Apstra. Do not perform configuration changes on devices outside of Apstra, as Apstra may revert those changes.

### Apstra Web UI: Identify and Create Logical Devices, Interface Maps with Device Profiles

In the following steps, we define the 3-stage fabric with the Apstra baseline architecture and devices. Before provisioning a blueprint, a replica of the topology is created. In the following steps, we define the ERB data center reference architecture and devices:

- This involves selecting logical devices for spine, leaf, and border leaf switches. Logical devices are abstractions of physical devices that specify common device form factors such as the amount, speed, and roles of ports. Vendor-specific information is not included, which permits building the network definition before selecting vendors and hardware device models. The Apstra software installation includes many predefined logical devices that can be used to create any variation of the logical device.
- Logical devices are then mapped to device profiles using interface maps. The ports mapped on the interface maps match the device profile and the physical device connections. Again, the Apstra software installation includes many predefined interface maps and device profiles.
- Finally, the racks and templates are defined using the configured logical devices and device profiles, which are then used to create a blueprint.

The [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/topic-map/device-config-lifecycle.html) explains the device lifecycle, which must be understood when working with Apstra blueprints and devices.

> Note: The 3-stage design provisioning steps use the Apstra Data Center Reference design.

Navigate to **Design** → **Logical Devices**, then review the devices listed based on the number of ports and speed of ports. Select the device that most closely resembles the device that should be added, then clone the logical device.

> Note: Apstra added or default logical devices cannot be changed.

The device profiles, logical devices and Interface Maps discussed in this validated design are commonly used devices considered as baseline devices. However all the devices that were validated as part of the validated design have been setup in Apstra using device profiles, logical devices and Interface maps.

#### Device Profiles

For all devices covered in this document the device profiles (defined in Apstra found under **Devices → Device Profiles**) were exactly matched by Apstra while adding devices into Apstra, as covered in Apstra: Management of Junos OS Device. During the validation of the supported devices, there are instances where device profiles had to be custom-made to suit the line card setup on the device, for instance, QFX5700. For more information on device profiles, see [Apstra User Guide for Device Profiles](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/device-profiles.html).

> Note: The device profiles covered in this validated design document are not modular chassis-based. For modular chassis-based devices such as QFX5700, the line card Profiles and Chassis Profile are available in Apstra and linked to the device profile. These cannot be edited; however, they can be cloned, and custom profiles can be created for line card, Chassis, and Device profile as shown in [Figure 13: QFX5700 Device Profile Linked to Chassis Profile and Linecard Profile](images/figure-13-qfx5700-device-profile-linked-to-chassis-profile-and-linec.png) and [Figure 14: QFX5700 Device Profile Linked to Linecard Profile](images/figure-14-qfx5700-device-profile-linked-to-linecard-profile.png).

![Figure 13: QFX5700 Device Profile Linked to Chassis Profile and Linecard Profile](images/figure-13-qfx5700-device-profile-linked-to-chassis-profile-and-linec.png)

*Figure 13: QFX5700 Device Profile Linked to Chassis Profile and Linecard Profile*

![Figure 14: QFX5700 Device Profile Linked to Linecard Profile](images/figure-14-qfx5700-device-profile-linked-to-linecard-profile.png)

*Figure 14: QFX5700 Device Profile Linked to Linecard Profile*

#### Spine Logical Device and Corresponding Interface Maps

The spine logical device is based on QFX5220-32CD (Junos OS). For the purposes of this solution, seven 100G links are used to connect to leaf switches. As shown in [Figure 15: Apstra Logical Device Spine Configuration](images/figure-15-apstra-logical-device-spine-configuration.png), 12 ports of 100 Gbps are enough for five spine switches to leaf switches connections.

![Figure 15: Apstra Logical Device Spine Configuration](images/figure-15-apstra-logical-device-spine-configuration.png)

*Figure 15: Apstra Logical Device Spine Configuration*

The spine logical device ports are mapped to the Device Profiles using the Interface map as shown in the following figure. The ports mapped on the interface maps match the device profile and the physical device connections.

![Figure 16: Spine Interface Map](images/figure-16-spine-interface-map.png)

*Figure 16: Spine Interface Map*

#### Server Leaf Switches Logical Device and Interface Maps

For the purposes of this validated design, there are three QFX5120-48Y server leaf switches. Two of them are ESI-supporting switches, and one of them is a non-ESI LAG switch. All three server leaf switches are connected to each spine using 100 GB interfaces, and the 10 GB interfaces connect to the generic servers.

For a single (non-redundant) leaf switch, no ESI is used, and only LACP (Active) is configured.

![Figure 17: Apstra Single Leaf Logical Device](images/figure-17-apstra-single-leaf-logical-device.png)

*Figure 17: Apstra Single Leaf Logical Device*

For ESI (redundant) leaf switches, ESI Lag is used for multi-homing. ESI lag is configured under the Rack in **Design** → **Rack Types**.

![Figure 18: Apstra Server Leaf Switches Logical Device](images/figure-18-apstra-server-leaf-switches-logical-device.png)

*Figure 18: Apstra Server Leaf Switches Logical Device*

The server leaf logical device is mapped to the device profile, see the following.

![Figure 19: Single Server Leaf Switches Interface Map](images/figure-19-single-server-leaf-switches-interface-map.png)

*Figure 19: Single Server Leaf Switches Interface Map*

![Figure 20: Server Leaf Switches Interface Map for ESI Leaf Switches](images/figure-20-server-leaf-switches-interface-map-for-esi-leaf-switches.png)

*Figure 20: Server Leaf Switches Interface Map for ESI Leaf Switches*

> Note: In this case, the single leaf and ESI server leaf pairs both have the same device profile, but due to differences in how the physical ports on the switches are connected towards the servers and the spine, two different logical devices were designed.

#### Border Leaf Switches Logical Device and Interface Maps

The border leaf logical device is a representation of the QFX5130-32CD switches used in this design. The physical cabling determines the ports allocated for the interface Maps.

![Figure 21: Border Leaf Switches Logical Device](images/figure-21-border-leaf-switches-logical-device.png)

*Figure 21: Border Leaf Switches Logical Device*

![Figure 22: Border Leaf Switches Interface Map](images/figure-22-border-leaf-switches-interface-map.png)

*Figure 22: Border Leaf Switches Interface Map*

The rest of the Logical Devices are described in the following. The interface maps are optional and can be omitted.

#### Generic Servers Logical Device

Generic servers define the network interface connections from the servers connected to the leaf switches (border and single).

Logical devices for the servers used are already pre-defined within Apstra. A similar generic system can be used for DCI (DCI will be covered in a separate validated design Extension document).

#### External Routers

External routers are connected to the border leaf switches.

Apstra does not manage external routers such as MX Series devices; hence, the MX Series router is classified as an external generic server with the relevant port and speed configuration.

> Note: A generic external system is added to the blueprint after a blueprint is created. An interface map is not needed for generic servers or external routers. The connectivity and features of external routers is beyond the scope of this document.

### Apstra Web UI: Racks, Templates, and Blueprints

#### Create Racks

After defining the logical devices and Interface maps, the next step is to create racks to place the logical devices in rack formation. The default design for this solution is two spines, five server leaf switches, and two border leaf switches. Any rack design can be created and used any number of times, so long as the spine switches have enough ports to support it.

In Apstra, create racks under **Design** → **Rack Types**. For this solution, there are four racks. One rack for border leaf switches and three racks for server leaf switches. For more information on creating racks, see [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/rack-types.html).

For this design, the L3 Clos rack structure is as follows:

**Server Leaf Switch (Single Leaf)**

![Figure 23: Single Leaf Rack Without ESI](images/figure-23-single-leaf-rack-without-esi.png)

*Figure 23: Single Leaf Rack Without ESI*

**Server Leaf Switches (Two Leaf Switches)**

![Figure 24: Server Leaf Switches with ESI Lag for Multihomed](images/figure-24-server-leaf-switches-with-esi-lag-for-multihomed.png)

*Figure 24: Server Leaf Switches with ESI Lag for Multihomed*

**Border Leaf Switches**

![Figure 25: Border Leaf Switches Rack](images/figure-25-border-leaf-switches-rack.png)

*Figure 25: Border Leaf Switches Rack*

> Note: Once the blueprint is created and functional, if you need to perform any changes to the racks follow this KB article: [https://supportportal.juniper.net/s/article/Juniper-Apstra-How-to-change-Leaf-Access-Switch-of-existing-rack-after-Day2-operations?language=en_US](https://supportportal.juniper.net/s/article/Juniper-Apstra-How-to-change-Leaf-Access-Switch-of-existing-rack-after-Day2-operations?language=en_US). During validation, the border leaf rack was modified to validate all devices listed in [Table 1: Supported Devices and Positioning for 3-stage EVPN-VXLAN Fabric](#table-1-supported-devices-and-positioning-for-3-stage-evpn-vxlan-fabric-erb).

#### Templates

Templates define the structure and the intent of the network. After creating the racks, the spine links need to be connected to each of the racks. In this design, the rack-based templates are used to define the racks to connect as top-of-rack (ToR) switches (or pairs of ToR switches).

As described in the spine logical devices section, there are 100G links assigned to each server leaf and border leaf. The spine logical device is assigned in the template. Since there are no super spines in this design, this is left out of the templates. For more information on templates, see [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/templates.html).

> Note: Templates are used as a base for creating the blueprints, Which are covered in the Next Section. Templates are used only once in the lifetime of a blueprint. Changing the template doesn’t modify the blueprint.

![Figure 26: DC Rack-based Template with Rack Assignment and Link Speed](images/figure-26-dc-rack-based-template-with-rack-assignment-and-link-speed.png)

*Figure 26: DC Rack-based Template with Rack Assignment and Link Speed*

![Figure 27: Rack-based Template Structure](images/figure-27-rack-based-template-structure.png)

*Figure 27: Rack-based Template Structure*

#### Blueprint

Each blueprint represents a data center. Templates are created under the **Design → Templates** section and will be available in the global catalog for the blueprints. Once the template is defined, it can be used to create a blueprint for the data center.

To create a blueprint, click **Blueprints → Create Blueprint**. For more information on creating the blueprint, see the [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/topic-map/blueprint-create.html).

![Figure 28: Create Blueprint with Dual Stack](images/figure-28-create-blueprint-with-dual-stack.png)

*Figure 28: Create Blueprint with Dual Stack*

Navigate to **Blueprint** → **Staged**. The topology shown can be expanded to view all connections. From here, the blueprint can be provisioned under Staged.

![Figure 29: Blueprint Created and Not Provisioned](images/figure-29-blueprint-created-and-not-provisioned.png)

*Figure 29: Blueprint Created and Not Provisioned*

As shown above, the blueprint is created but not provisioned. The topology can be inspected for any discrepancies, and if so, then the blueprint can be recreated after fixing the template or the rack. Alternatively, navigate to **Staged → Racks** to edit the rack by following the steps mentioned in this [article](https://supportportal.juniper.net/s/article/Juniper-Apstra-How-to-change-Leaf-Access-Switch-of-existing-rack-after-Day2-operations?language=en_US).

### Apstra Web UI: Provisioning and Defining the Network

Once the blueprint is created, the blueprint is ready to be staged and fabric can be provisioned. Review the tabs under the blueprint created.

To start provisioning, click **Staged tab → Physical** and then click Build from the right-hand side panel. For more information, see [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/task/asn-ip-assign.html).

![Figure 30: Blueprint Assign Resources Under Build](images/figure-30-blueprint-assign-resources-under-build.png)

*Figure 30: Blueprint Assign Resources Under Build*

#### Assign Resources

The first step is assigning IPs created in this section. For this design, following are the resource values used:

1. Click **Staged** → **Physical** → **Build** → **Resources** and update, see the following:

   1. DC1 ASNs—Spines & leaf switches: 64512 - 64999
   2. Loopback IPs—Spines & Leaf switches: 192.168.255.0/24
   3. Link IPs Spines & Leaf switches: MUST-FABRIC-Interface-IPs DC1-10.0.1.0/24

![Figure 31: ASN, Loopback IPs and Fabric Link IP Pools](images/figure-31-asn-loopback-ips-and-fabric-link-ip-pools.png)

*Figure 31: ASN, Loopback IPs and Fabric Link IP Pools*

![Figure 32: Resources Assigned](images/figure-32-resources-assigned.png)

*Figure 32: Resources Assigned*

#### Assign Interface Maps to Switches

From the blueprint, navigate to **Staged** → **Physical** → **Build** → **Device Profiles**.

Next, assign devices to interface maps created in the [Apstra Web UI: Identify and Create Logical Devices, Interface Maps with Device Profiles](#apstra-web-ui-identify-and-create-logical-devices-interface-maps-with-device-profiles) section of this document.

> Note: Any changes to logical devices should be performed using the Rack that is imported and embedded into the Blueprint. To perform changes to the Rack navigate to **Blueprint → Staged → Physical → Racks** and export this rack to global catalog and perform changes and re-import the Rack back to the Blueprint. If logical devices assigned in the Rack design has changed check if the intended Interface Map is imported in the Catalog by navigating to **Blueprint → Staged → Catalog**. Here Interface Map can be imported from Global Catalog (for example, created under **Design → Interface Map**) if the logical device is already imported into the **Blueprint’s Catalog**.

![Figure 33: Blueprint Assign Interface Maps in Device Profiles Under Build](images/figure-33-blueprint-assign-interface-maps-in-device-profiles-under-b.png)

*Figure 33: Blueprint Assign Interface Maps in Device Profiles Under Build*

![Figure 34: Interface Maps Assigned](images/figure-34-interface-maps-assigned.png)

*Figure 34: Interface Maps Assigned*

> Note: The assignment of interface maps to generic systems or servers is optional. The status of these parameters will be marked RED and they are also marked as optional.

#### Assign the System IDs and the Correct Management IPs

From the blueprint, navigate to **Staged → Physical → Build → Devices** and click Assigned System IDs. The system IDs are the devices serial numbers.

![Figure 35: Blueprint Staged Assign System IDs Under Build](images/figure-35-blueprint-staged-assign-system-ids-under-build.png)

*Figure 35: Blueprint Staged Assign System IDs Under Build*

> Note: The device hostname and the display name (on Apstra) for each node or device is different these can be changed using Apstra. No system IDs are assigned to generic servers and external routers, as these are not managed by Apstra.

Make sure all the devices are added to Apstra under **Devices** → **Managed Devices** before assigning system IDs (serial numbers of the devices).

#### Review Cabling

Apstra automatically assigns cabling ports on devices that may not be the same as physical cabling. However, the cabling assigned by Apstra can be overridden and changed to depict the actual cabling. This can be achieved by accessing the blueprint, navigating to **Staged → Physical → Links**, and clicking the **Edit Cabling Map** button. For more information, see [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/topic-map/cabling-map-edit-datacenter.html).

![Figure 36: Review and Edit Cabling](images/figure-36-review-and-edit-cabling.png)

*Figure 36: Review and Edit Cabling*

It is best practice to review the switch names, including the generic servers, to ensure the naming is consistent. To review and modify the names of the devices, navigate to **Staged → Physical → Nodes** and click the name of any of the devices listed to present a screen with the topology and connections to the device along with the panel on the right that shows the device properties, tags, and so on, as shown in [Figure 37](images/figure-37-review-device-link-properties.png)

![Figure 37: Review Device Link Properties](images/figure-37-review-device-link-properties.png)

*Figure 37: Review Device Link Properties*

#### Configlet and Property Sets

Configlets are configuration templates defined in the global catalog under **Design → Configlets**. Configlets are not managed by Apstra’s intent-based functionality, and these are to be managed manually. For more information on when not to use configlet see [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/configlets-design.html). Configlets should not be used to replace reference design configurations. Configlets can be declared as a Jinja template of the configuration snippet, such as Junos OS configuration JSON style or Junos OS set-based configuration. For more information on designing a configlet, see [Apstra Configlets user guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/task/configlet-create-design.html).

> Note: Improperly configured configlets may not raise warnings or restrictions. It is recommended that configlets are tested and validated on a separate dedicated service to ensure that the configlet performs exactly as intended.
>
> Passwords and other secret keys are not encrypted in configlets.

Property sets are data sets that define device properties. They work in conjunction with configlets and analytics probes. Property sets are defined in the global catalog under **Design → Property Sets**.

> Note: Configuration templates in Freeform blueprints also use property sets, but they’re not related to property sets in the design catalog.

Configlets and property sets defined in the global catalogue need to be imported into the required blueprint and if the configlet is modified then the same needs to be reimported into the blueprint, as is the case with property sets too. The following figure shows configlets and property sets located on a blueprint.

![Figure 38: Import Configlet into Blueprint](images/figure-38-import-configlet-into-blueprint.png)

*Figure 38: Import Configlet into Blueprint*

![Figure 39: Import Property Set into Blueprint](images/figure-39-import-property-set-into-blueprint.png)

*Figure 39: Import Property Set into Blueprint*

During 3-stage validation, several configlets were applied either as part of the general configuration for setup and management purposes (such as nameservers, NTP, and so on).

#### Fabric Setting

**Fabric policy**

This option allows for fabric-wide setting of various parameters such as MTU, route options and device specific overlay parameters for performance. For this validated design, the following parameters were used: View and modify these settings within the blueprint **Staged → Fabric Settings → Fabric Policy** within the Apstra UI.

![Figure 40: Fabric Policy Settings](images/figure-40-fabric-policy-settings.png)

*Figure 40: Fabric Policy Settings*

From the settings above here are some of the key settings that should be set up for Fabric to function efficiently:

1. MTU Settings: The **Fabric MTU** setting can be consistently configured across the Fabric. Ensure that the MTU of the server-leaf links does not exceed the MTU of the leaf-spine links considering the extra overhead of the VXLAN encapsulation. A higher MTU is configured on the physical interface so as to account for VXLAN encapsulation. As seen in (#reference-to-**Error! Reference source not found.**) the **Fabric MTU** leaf to spine link is set to 9170 where as the **Default SVI L3 MTU** is set (lower than 9170) to 9000. Apstra will detect this issue on the Blueprint → Uncommitted tab and throw an error if the **Default SVI L3 MTU** is same or higher than **Fabric MTU**, as seen in the following.

![Figure 41: Apstra Error for MTU Lower on Fabric Links to SVI L3 Links](images/figure-41-apstra-error-for-mtu-lower-on-fabric-links-to-svi-l3-links.png)

*Figure 41: Apstra Error for MTU Lower on Fabric Links to SVI L3 Links*

2. **MAC-VRF**: The Vendor-Specific setting **Junos EVPN routing instance mode** is set to MAC-VRF by default for all new blueprints that are created post Apstra version 4.2.

For any blueprint created prior to Apstra 4.2, the ‘default switch’ instance on non-Junos OS and non-Junos OS Evolved switches is allowed post upgrade of Apstra. However, it is recommended to set this option to **MAC-VRF** so as to normalize the configuration in a mixed setup of Junos OS and Junos OS Evolved. A VLAN-aware routing instance ‘evpn-1’ for MAC-VRF is created for only non-Junos Evolved devices. This option doesn’t affect Junos OS Evolved devices as Junos OS Evolved can only support MAC-VRF, and the same is already implemented by default.

> Note: If the blueprint is live and running in a production network, it is recommended to perform the above setting changes to MAC-VRF routing instance mode during a maintenance window as it is disruptive and requires a reboot of non-Junos Evolved leaf switches, in this case the QFX5120s.

3. **Junos EVPN Next-hop and Interface count maximums** For QFX5120, the default value of the **next-hop** table is 8K, and the default **interface-num** value is 4K which is low and can get exhausted and cause connectivity or performance issues.

The **next-hop** parameter indicates the number of next-hops to be used in the VXLAN overlay and underlay networks. The **maximum** number of entries is **48K (49152)**, shared between both overlay and underlay.

The **interface-num** parameter indicates the maximum number of physical interfaces for use in either an underlay network or an EVPN-VXLAN overlay network. The **maximum** count here is **12K (12288)**, which is again shared between the overlay and underlay networks. When interface-num is exhausted, no new IRB interfaces and no new routing instances can be created. Hence the Vendor specific setting of **Junos EVPN Max Next-Hop and Interface number** is enabled by default.

To simulate moderate traffic in datacenter, traffic scale testing was performed on devices to test the limits of Next-hop suggested in [Table 1: Supported Devices and Positioning for 3-stage EVPN-VXLAN Fabric](#table-1-supported-devices-and-positioning-for-3-stage-evpn-vxlan-fabric-erb), see the test report for more information on scale numbers.

> Note: If the Blueprint is live and running production network, it is recommended to perform the above setting during a maintenance window as it is disruptive.

For QFX5120 leaf switches configuration:

```junos
forwarding-options {
    vxlan-routing {
        next-hop 45056;
        interface-num 8192;
        overlay-ecmp;
    }
    evpn-vxlan {
        shared-tunnels;
    }
}
```

4. **Junos EX-Series Overlay ECMP** For EX4100 and EX4400 switches which are used as access switches, this setting is ‘**Enabled**’. The EX switches though are used as access switches do handle the EVPN traffic. Hence enabling this option adds the following lines of configuration on EX switches.

```junos
forwarding-options {
    vxlan-routing {
        overlay-ecmp;
    }
    evpn-vxlan {
        shared-tunnels;
    }
}
```

5. Route option ‘**Generate EVPN host routes from ARP/IPV6 ND ARP**’ is **Enabled** so as to allow all EVPN vteps (leaf switches) in the fabric to redistribute ARP/IPV4 ND (when possible on NOS type) as EVPN type 5 /32 routes in the routing table. This option is applicable to only HPE Juniper Networking switches.
6. Vendor Specific setting “**Junos Forwarding Table Profile**” is ‘**Enabled**’ for QFX5130/QFX5700 to set Unified Forwarding Table (UFT) profile ‘**host-profile**’ that allocates different amounts of memory for Layer 2 or Layer 3 entries depending on network. See section [Forwarding Table Memory Allocation with the Unified Forwarding Table](#forwarding-table-memory-allocation-with-the-unified-forwarding-table)

> Note: For QF5140-24CD, the ‘host-profile’ UFT profile was applied using configlet. If the Blueprint is live and running production network, it is recommended to perform the above setting during a maintenance window as it is disruptive.

1. ‘**Junos Graceful Restart’** is a vendor-specific setting and needs to be’**Enabled**’ on all Junos OS devices. Apstra applies the following configuration:

```junos
routing-options {
  graceful-restart;
}
```

> Note: If the Blueprint is live and running production network, it is recommended to perform the above setting during a maintenance window as it is disruptive.

#### Commit the Configuration

Once the cabling has been verified, the fabric is ready to be committed. This means that the control plane is set up, and all the leaf switches are able to advertise routes through BGP. Review changes and commit by navigating from the blueprint to **Blueprint → Blueprint-name → Uncommitted**.

As of Apstra 4.2, a new feature is introduced to perform a commit check before committing, which is introduced to check for semantic errors or omissions, especially if any configlets are involved.

> Note: If there are build errors, those need to be fixed. Otherwise, Apstra will not commit any changes until the errors are resolved.

For more information, see [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/uncommitted.html).

![Figure 42: Blueprint Committed](images/figure-42-blueprint-committed.png)

*Figure 42: Blueprint Committed*

### Apstra Fabric Configuration Verification

After reviewing the changes and committing them to the devices, a functional fabric should be created.

![Figure 43: Blueprint Nodes Deployed and IPv4 and IPv6 Loopback Assigned by Apstra](images/figure-43-blueprint-nodes-deployed-and-ipv4-and-ipv6-loopback-assign.png)

*Figure 43: Blueprint Nodes Deployed and IPv4 and IPv6 Loopback Assigned by Apstra*

The blueprint for the data center should indicate that no anomalies are present to show that everything is working. To view any anomalies with respect to blueprint deployment, navigate to **Blueprint → Blueprint-name → Active** to view anomalies raised with respect to BGP, cabling, interface down events, routes missing, and so on. For more information, see [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/topic-map/datacenter-active.html).

![Figure 44: Blueprint Deployed Shows the Active Tab with No Anomalies](images/figure-44-blueprint-deployed-shows-the-active-tab-with-no-anomalies.png)

*Figure 44: Blueprint Deployed Shows the Active Tab with No Anomalies*

![Figure 45: Data Center Blueprint Summary](images/figure-45-data-center-blueprint-summary.png)

*Figure 45: Data Center Blueprint Summary*

To verify that the fabric is functional and the changes are configured, log into the console or CLI of each of the spine switches. From the shell of each of the spine switches, enter the following Junos OS CLI command:

```
show bgp summary | no-more
```

The output of this command should resemble the following output. It shows that BGP is established from each spine to each of the seven leaf switches for loopback and fabric link IPs.

On Spine 1:

```
root@dc1-spine1> show bgp summary | no-more

Warning: License key missing; requires 'bgp' license

Threading mode: BGP I/O
Default eBGP mode: advertise - accept, receive - accept
Groups: 2 Peers: 14 Down peers: 0
Table          Tot Paths  Act Paths Suppressed    History Damp State    Pending
inet.0
                      49         42          0          0          0          0
bgp.evpn.0
                    8263       8263          0          0          0          0
Peer                     AS      InPkt     OutPkt    OutQ   Flaps Last Up/Dwn State|#Active/Received/Accepted/Damped...
10.0.1.5              64520     100256      98745       0      12 4w3d 15:44:08 Establ
  inet.0: 2/3/3/0
10.0.1.7              64518     100736      99371       0      31 4w3d 19:24:11 Establ
  inet.0: 2/3/3/0
10.0.1.9              64514      17957      17900       0      73 5d 18:19:16 Establ
  inet.0: 16/17/17/0
10.0.1.11             64515      17943      17889       0      34 5d 18:13:02 Establ
  inet.0: 16/17/17/0
10.0.1.13             64516     100735      99370       0      30 4w3d 19:23:45 Establ
  inet.0: 2/3/3/0
10.0.1.15             64517     100736      99373       0      34 4w3d 19:24:21 Establ
  inet.0: 2/3/3/0
10.0.1.27             64519     100255      98745       0      18 4w3d 15:44:09 Establ
  inet.0: 2/3/3/0
192.168.255.2         64514      21707      40706       0      92 5d 18:18:25 Establ
  bgp.evpn.0: 1149/1149/1149/0
192.168.255.3         64515      18907      43483       0      31 5d 18:12:36 Establ
  bgp.evpn.0: 1147/1147/1147/0
192.168.255.4         64516     124001     244758       0      30 4w3d 19:23:43 Establ
  bgp.evpn.0: 1216/1216/1216/0
192.168.255.5         64517     238893     138433       0      34 4w3d 19:24:20 Establ
  bgp.evpn.0: 1216/1216/1216/0
192.168.255.6         64518     102398     265528       0      31 4w3d 19:23:58 Establ
  bgp.evpn.0: 1137/1137/1137/0
192.168.255.7         64519     101447     217804       0      16 4w3d 15:43:55 Establ
  bgp.evpn.0: 1199/1199/1199/0
192.168.255.8         64520     101419     217814       0      12 4w3d 15:44:00 Establ
  bgp.evpn.0: 1199/1199/1199/0
```

On Spine 2:

```
root@dc1-spine2> show bgp summary | no-more

Warning: License key missing; requires 'bgp' license

Threading mode: BGP I/O
Default eBGP mode: advertise - accept, receive - accept
Groups: 3 Peers: 14 Down peers: 0
Table          Tot Paths  Act Paths Suppressed    History Damp State    Pending
inet.0
                      49         42          0          0          0          0
bgp.evpn.0
                    8263       8263          0          0          0          0
Peer                     AS      InPkt     OutPkt    OutQ   Flaps Last Up/Dwn State|#Active/Received/Accepted/Damped...
10.0.1.1              64520     100269      98778       0      15 4w3d 15:49:41 Establ
  inet.0: 2/3/3/0
10.0.1.3              64519     100267      98778       0      20 4w3d 15:49:40 Establ
  inet.0: 2/3/3/0
10.0.1.17             64518     100749      99375       0      35 4w3d 19:29:47 Establ
  inet.0: 2/3/3/0
10.0.1.19             64514      17968      17915       0      92 5d 18:24:04 Establ
  inet.0: 16/17/17/0
10.0.1.21             64515      17953      17903       0      36 5d 18:17:34 Establ
  inet.0: 16/17/17/0
10.0.1.23             64516     100748      99374       0      36 4w3d 19:29:25 Establ
  inet.0: 2/3/3/0
10.0.1.25             64517     100749      99378       0      40 4w3d 19:29:58 Establ
  inet.0: 2/3/3/0
192.168.255.2         64514      21711      40714       0      93 5d 18:23:41 Establ
  bgp.evpn.0: 1149/1149/1149/0
192.168.255.3         64515      18902      43498       0      28 5d 18:16:29 Establ
  bgp.evpn.0: 1147/1147/1147/0
192.168.255.4         64516     124014     243943       0      35 4w3d 19:29:20 Establ
  bgp.evpn.0: 1216/1216/1216/0
192.168.255.5         64517     238899     137577       0      39 4w3d 19:29:53 Establ
  bgp.evpn.0: 1216/1216/1216/0
192.168.255.6         64518     102416     264691       0      34 4w3d 19:29:44 Establ
  bgp.evpn.0: 1137/1137/1137/0
192.168.255.7         64519     101454     217761       0      21 4w3d 15:49:28 Establ
  bgp.evpn.0: 1199/1199/1199/0
192.168.255.8         64520     101424     217769       0      13 4w3d 15:49:32 Establ
  bgp.evpn.0: 1199/1199/1199/0
```

If the output of the *show bgp summary | no-more* command resembles the screenshot above, a bare-bones network fabric is now complete. However, it is not yet ready for production use as the overlay network with VRFs, VLANs, and VNIs still must be applied.

If the output of the *show bgp summary | no-more* command does not resemble the screenshot, it is essential to remedy any configuration errors before proceeding further.

### Configure Overlay Network

**Configure Routing Zone (VRF) for Red and Blue Tenants, and Specify a Virtual Network Identifier (VNI)**

1. From Blueprints → Staged → Virtual → Routing Zones.

2. Click Create Routing Zone and provide the following information:

   - VRF Name: blue
   - VLAN ID: 3
   - VNI: 20002
   - Routing Policies: Default immutable

3. Create another routing zone with the following information:

   - VRF Name: red
   - VLAN ID:2
   - VNI: 20001
   - Routing Policies: Default immutable

![Figure 46: Red and Blue Routing Zone](images/figure-46-red-and-blue-routing-zone.png)

*Figure 46: Red and Blue Routing Zone*

**Assign EVPN Loopback to Routing**

After creating the routing zones, assign the EVPN loopback to both the Red and Blue routing zones. Navigate to **Blueprint → Staged → Routing Zone** and assign resources from the right-hand side panel.

| Resources | Range |
|----|----|
| MUST-EVPN-Loopbacks-DC1 | 192.168.11.0/24 |

![Figure 47: Red Loopback Assigned](images/figure-47-red-loopback-assigned.png)

*Figure 47: Red Loopback Assigned*

![Figure 48: Blue Loopback Assigned](images/figure-48-blue-loopback-assigned.png)

*Figure 48: Blue Loopback Assigned*

### Create Virtual Networks in Red and Blue Routing Zones

Virtual networks should be associated with routing zones (VRF). Create the virtual networks (VNIs) and associate these Virtual Networks with the routing zone (VRF) created earlier. Optionally, create any additional routing zones and virtual networks for production environments based on individual requirements.

Following are the networks created and assigned to appropriate leaf switches in the fabric. The input fields are as follows:

**For Blue Network:**

1. Click **Create Virtual Networks**.

2. Set type of network VXLAN.

3. Provide name: **dc1_vn1_blue** and **dc1_vn2_blue**.

4. Select the **Blue** security zone for both networks:

5. Provide VNI:

   - 12001 for dc1_vn1_blue.
   - 12002 for dc1_vn2_blue.

6. IPv4 Connectivity – set **enabled**.

7. Create Connectivity Template for: Tagged.

8. Provide IPv4 Subnet and Virtual IP Gateway:

   - 10.12.1.0/24, 10.12.1.1 for dc1_vn1_blue
   - 10.12.2.0/24, 10.12.2.1 for dc1_vn2_blue

9. Assign to leaf switches.

**For Red Network:**

1. Click **Create Virtual Networks**.

2. Set type of network VXLAN.

3. Provide name: **dc1_vn1_red** and **dc1_vn2_red**.

4. Select the **Red** security zone for both networks:

5. Provide VNI:

   - 11001 for dc1_vn1_red
   - 11002 for dc1_vn2_red

6. IPv4 Connectivity – set **enabled**.

7. Create Connectivity Template for: Tagged.

8. Provide IPv4 Subnet and Virtual IP Gateway:

   - 10.11.1.0/24, 10.11.1.1 for dc1_vn1_red
   - 10.11.2.0/24, 10.11.2.1 for dc1_vn2_red

9. Assign to leaf switches.

![Figure 49: Virtual Networks Created](images/figure-49-virtual-networks-created.png)

*Figure 49: Virtual Networks Created*

An IRB Network is created, and a connectivity template is added and assigned to the leaf switches as shown in [Figure 51: Assign Connectivity Template for Each Network to Leaf Switches](images/figure-51-assign-connectivity-template-for-each-network-to-leaf-swit.png). For more information on connectivity templates, see the [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/connectivity-templates.html).

> Note: While creating a virtual network, if the create connectivity template is selected above as tagged, Apstra creates a connectivity template, which is generated automatically for the virtual network. If this was missed then create a connectivity template then create a fresh template as discussed below.

Navigate to **Blueprint → Staged → Connectivity Templates** to view the templates and assign them to leaf switches. When assigned to leaf switches, a tagged aggregated ethernet interface is created connecting the servers.

![Figure 50: Apstra Generated Connectivity Templates](images/figure-50-apstra-generated-connectivity-templates.png)

*Figure 50: Apstra Generated Connectivity Templates*

![Figure 51: Assign Connectivity Template for Each Network to Leaf Switches](images/figure-51-assign-connectivity-template-for-each-network-to-leaf-swit.png)

*Figure 51: Assign Connectivity Template for Each Network to Leaf Switches*

Then, navigate to **Blueprint → Uncommitted** to review the uncommitted changes and commit the overlay configuration. Alternatively, also review the configuration generated for each leaf switch to which the overlay network is created by navigating to **Blueprint → Staged → Physical → Nodes** and check the configuration.

### Verify Overlay Connectivity for Blue and Red Network

Having committed changes in the Apstra UI, these changes are now applied to the switches. To begin verifying the fabric’s configuration, log in to the console of each of the leaf switches. From the CLI of the leaf switches, enter the following commands:

```
!
//begin QFX leaf switch commands//
show interfaces irb terse
show vlans instance evpn-1 vn1101
show vlans instance evpn-1 vn1102
show vlans instance evpn-1 vn1201
show vlans instance evpn-1 vn1202
!
```

This output displays multiple IRB interfaces and the configured routing instances for the Blue and Red networks.

Red Network IRB on one of the leaf switches:

```
{master:0}
root@dc1-esi-001-leaf1> show interfaces irb terse | match 10.11.*.1/24
irb.1101                up    up   inet     10.11.1.1/24
irb.1102                up    up   inet     10.11.2.1/24
```

Blue Network IRB on one of the leaf switches:

```
{master:0}
root@dc1-esi-001-leaf1> show interfaces irb terse | match 10.12.*.1/24
irb.1201                up    up   inet     10.12.1.1/24
irb.1202                up    up   inet     10.12.2.1/24
```

Since Apstra now, by default, uses MAC-VRF routing mode, the same can be seen from the following command output for all the Red and Blue network VLANs.

```
{master:0}
root@dc1-esi-001-leaf1> show vlans instance evpn-1 vn1101

Routing instance        VLAN name             Tag          Interfaces
evpn-1                  vn1101                1101
                                                           vtep-15.32772*
                                                           xe-0/0/50:0.0*

{master:0}
root@dc1-esi-001-leaf1> show vlans instance evpn-1 vn1102

Routing instance        VLAN name             Tag          Interfaces
evpn-1                  vn1102                1102
                                                           vtep-15.32772*

{master:0}
root@dc1-esi-001-leaf1> show vlans instance evpn-1 vn1201

Routing instance        VLAN name             Tag          Interfaces
evpn-1                  vn1201                1201
                                                           ae1.0
                                                           ae3.0*
                                                           et-0/0/52.0*
                                                           et-0/0/53.0*
                                                           vtep-15.32771*
                                                           vtep-15.32772*
                                                           vtep-15.32776*
                                                           vtep-15.32777*
                                                           xe-0/0/50:0.0*

{master:0}
root@dc1-esi-001-leaf1> show vlans instance evpn-1 vn1202

Routing instance        VLAN name             Tag          Interfaces
evpn-1                  vn1202                1202
                                                           ae2.0*
                                                           et-0/0/52.0*
                                                           et-0/0/53.0*
                                                           vtep-15.32771*
                                                           vtep-15.32772*
                                                           vtep-15.32776*
                                                           vtep-15.32777*
```

### Verify that ERB is Configured on Leaf Switches

Within the CLI of the leaf switches, enter the following commands:

```
!
//begin QFX CLI commands//
show evpn database | match irb.110
show evpn database | match irb.120
!
```

The output of this command displays the distributed gateways on all switches.

The gateways display 10.11.1.1, 10.11.2.1 for the Red network, and 10.12.1.1, 10.12.2.1 for the Blue network. These IRB configurations apply only to devices assigned in the connectivity templates. No other fabric switches have this IRB configured unless assigned through the connectivity template.

```
{master:0}
root@dc1-esi-001-leaf1> show evpn database | match irb.110
     11001      00:1c:73:00:00:01  irb.1101                       Feb 28 11:33:36  10.11.1.1
     11002      00:1c:73:00:00:01  irb.1102                       Feb 28 11:33:36  10.11.2.1

{master:0}
root@dc1-esi-001-leaf1> show evpn database | match irb.120
     12001      00:1c:73:00:00:01  irb.1201                       Feb 28 11:33:22  10.12.1.1
     12002      00:1c:73:00:00:01  irb.1202                       Feb 28 11:33:22  10.12.2.1
```

### Verify the Leaf Switch Routing Table

Within the CLI of the leaf switches, enter the following commands:

```
!
//begin QFX CLI commands//
show route table red.inet.0 10.11.1.0/24
show route table red.inet.0 10.11.2.0/24
show route table blue.inet.0 10.12.1.0/24
show route table blue.inet.0 10.12.2.0/24
!
```

The output of this command displays the routes for the VRFs Red network for one of the leaf switches.

```
{master:0}
root@dc1-esi-001-leaf1> show route table red.inet.0 10.11.1.0/24

red.inet.0: 1811 destinations, 3372 routes (1811 active, 0 holddown, 0 hidden)
@ = Routing Use Only, # = Forwarding Use Only
+ = Active Route, - = Last Active, * = Both

10.11.1.0/24       *[Direct/0] 06:21:33
                    >  via irb.1101
                    [EVPN/170] 06:14:27
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 00:15:18
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 00:17:59
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
10.11.1.1/32       *[Local/0] 06:21:33
                       Local via irb.1101

{master:0}
root@dc1-esi-001-leaf1> show route table red.inet.0 10.11.2.0/24

red.inet.0: 3061 destinations, 4622 routes (3061 active, 0 holddown, 0 hidden)
@ = Routing Use Only, # = Forwarding Use Only
+ = Active Route, - = Last Active, * = Both

10.11.2.0/24       *[Direct/0] 06:23:38
                    >  via irb.1102
                    [EVPN/170] 06:16:32
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 00:17:43
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 00:19:44
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
10.11.2.1/32       *[Local/0] 06:23:38
                       Local via irb.1102
```

The output of this command displays the routes for the VRFs Blue network for one of the leaf switches.

```
{master:0}
root@dc1-esi-001-leaf1> show route table blue.inet.0 10.12.1.0/24

blue.inet.0: 3087 destinations, 4650 routes (3087 active, 0 holddown, 0 hidden)
@ = Routing Use Only, # = Forwarding Use Only
+ = Active Route, - = Last Active, * = Both

10.12.1.0/24       *[Direct/0] 06:26:21
                    >  via irb.1201
                    [EVPN/170] 06:26:02
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 06:26:04
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 06:19:10
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 05:58:16
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 00:19:51
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 00:22:32
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
10.12.1.1/32       *[Local/0] 06:26:21
                       Local via irb.1201

{master:0}
root@dc1-esi-001-leaf1> show route table blue.inet.0 10.12.2.0/24

blue.inet.0: 3087 destinations, 4650 routes (3087 active, 0 holddown, 0 hidden)
@ = Routing Use Only, # = Forwarding Use Only
+ = Active Route, - = Last Active, * = Both

10.12.2.0/24       *[Direct/0] 06:26:26
                    >  via irb.1202
                    [EVPN/170] 06:26:07
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 06:26:09
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 06:19:15
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 06:20:38
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 00:20:16
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
                    [EVPN/170] 00:22:17
                    >  to 10.0.1.12 via et-0/0/48.0
                       to 10.0.1.22 via et-0/0/49.0
10.12.2.1/32       *[Local/0] 06:26:26
                       Local via irb.1202
```

The following command shows the ESI leaf switches overlay. It shows that the remote leaf VNIs are exchanged between the ESI leaf switches.

```
{master:0}
root@dc1-esi-001-leaf1> show ethernet-switching vxlan-tunnel-end-point remote
Logical System Name       Id  SVTEP-IP         IFL   L3-Idx    SVTEP-Mode    ELP-SVTEP-IP
<default>                 0   192.168.255.4    lo0.0    0
RVTEP-IP         L2-RTT                   IFL-Idx   Interface    NH-Id   RVTEP-Mode  ELP-IP        Flags
 192.168.255.5    evpn-1                   671088642 vtep-15.32772 7000   RNVE
    VNID          MC-Group-IP
    11001         0.0.0.0
    11002         0.0.0.0
    12001         0.0.0.0
    12002         0.0.0.0
```

```
{master:0}
root@dc1-esi-001-leaf2> show ethernet-switching vxlan-tunnel-end-point remote
Logical System Name       Id  SVTEP-IP         IFL   L3-Idx    SVTEP-Mode    ELP-SVTEP-IP
<default>                 0   192.168.255.5    lo0.0    0
 RVTEP-IP      IFL-Idx     Interface    NH-Id   RVTEP-Mode  ELP-IP        Flags
 192.168.254.2   1388      vtep.32771   4989    RNVE
 192.168.255.2   1391      vtep.32774   4995    RNVE
 192.168.254.3   1389      vtep.32772   4991    RNVE
 192.168.255.3   1390      vtep.32773   4994    RNVE
 192.168.255.4   1393      vtep.32776   5392    RNVE
 192.168.255.6   1392      vtep.32775   4996    RNVE
 192.168.255.7   1381      vtep.32777   5811    RNVE
 192.168.255.8   1394      vtep.32770   5845    RNVE
L2-RTT                   IFL-Idx   Interface    NH-Id   RVTEP-Mode  ELP-IP        Flags
 192.168.255.4    evpn-1                   671088646 vtep-15.32776 5392   RNVE
    VNID          MC-Group-IP
    12002         0.0.0.0
    11002         0.0.0.0
    11001         0.0.0.0
    12001         0.0.0.0
```

### Configure External Router and Inter-VRF Routing

For this validated design, an MX204 router is used as an external router to perform external routing and also for inter-VRF route leaking between the Red and Blue networks. Configuring an external router is similar to adding a generic server. The MX204 router is connected to the border leaf switches, which act as an external gateway to the data center fabric.

To add the MX router as an external router, navigate to Apstra UI, **Blueprint → Staged → Topology,** and click the border leaf switch to add an external generic system and the connections to the external generic system, as shown in Figure 51.

On the following graphic, select the interface for border leaf1 and the MX204 device and its interface and click **Add Link**.

![Figure 52: Adding MX204 as External Generic System](images/figure-52-adding-mx204-as-external-generic-system.png)

*Figure 52: Adding MX204 as External Generic System*

Next navigate to **Stage → Policies → Routing Policies** and create an external routing policy to export the route to the external router. This policy is then applied to the connectivity template to allow for exporting Red and Blue network routes as is covered in the next steps.

![Figure 53: External Router Policy](images/figure-53-external-router-policy.png)

*Figure 53: External Router Policy*

Next, navigate to the connectivity template on the blueprint and add the following connectivity template to add IP links, BGP peering, and routing policy with MX204 (external router). For this validated design, the Red and Blue networks are routed towards the MX204, where inter-VRF routing is performed. VLAN 299 is used for the Red network and VLAN 399 for the Blue network.

![Figure 54: IP Links for Red and Blue VRF](images/figure-54-ip-links-for-red-and-blue-vrf.png)

*Figure 54: IP Links for Red and Blue VRF*

![Figure 55: BGP Peering to MX for Red and Blue VRF](images/figure-55-bgp-peering-to-mx-for-red-and-blue-vrf.png)

*Figure 55: BGP Peering to MX for Red and Blue VRF*

![Figure 56: Routing Policy for Red and Blue VRF](images/figure-56-routing-policy-for-red-and-blue-vrf.png)

*Figure 56: Routing Policy for Red and Blue VRF*

Then navigate to **Staged → Virtual → Routing Zone,** click **Red VRF Network,** and scroll the following to add IP interface links from both border leaf switches. The same is performed for Blue VRF networks.

![Figure 57: Adding IP Interface Links for Red Network](images/figure-57-adding-ip-interface-links-for-red-network.png)

*Figure 57: Adding IP Interface Links for Red Network*

![Figure 58: Adding IP Interface Links for Blue Network](images/figure-58-adding-ip-interface-links-for-blue-network.png)

*Figure 58: Adding IP Interface Links for Blue Network*

Commit the blueprint to push configs to the two border leaf switches.

> Note: The external router needs to be configured manually, as Apstra does not manage the MX204.

For the configuration of MX204 router, the interfaces are configured using the IPs used above in [Figure 57](images/figure-57-adding-ip-interface-links-for-red-network.png) and [Figure 58](images/figure-58-adding-ip-interface-links-for-blue-network.png).

MX204 configuration snippet for the Red and Blue networks:

```junos
xe-0/0/2:0 {
    vlan-tagging;
    unit 0 {
        vlan-id 0;
        family inet;
    }
    unit 299 {
        vlan-id 299;
        family inet {
            address 10.200.0.5/31;
        }
        family inet6 {
            address 2001:db8:dc1:10:200::5/127;
        }
    }
    unit 399 {
        vlan-id 399;
        family inet {
            address 10.200.0.9/31;
        }
        family inet6 {
            address 2001:db8:dc1:10:200::9/127;
        }
    }
}
xe-0/0/2:1 {
    vlan-tagging;
    unit 0 {
        vlan-id 0;
        family inet;
    }
    unit 299 {
        vlan-id 299;
        family inet {
            address 10.200.0.7/31;
        }
        family inet6 {
            address 2001:db8:dc1:10:200::7/127;
        }
    }
    unit 399 {
        vlan-id 399;
        family inet {
            address 10.200.0.11/31;
        }
        family inet6 {
            address 2001:db8:dc1:10:200::b/127;
        }
    }
}
```

For inter-VRF routing, a policy is configured on the MX device, as shown in the following, to enable inter-VRF routing between the Red and Blue VRF networks. Both VRFs are configured on the border leaf switches to BGP peer with the MX204 (external router). The MX204 uses a BGP routing policy to exchange inter-VRF routes.

MX204 configuration snippet for inter-VRF:

```junos
root@must-mx204-1> show configuration policy-options policy-statement RoutesToFabric
term 1 {
    from interface lo0.0;
    then accept;
}
term 2 {
    from {
        protocol [ static bgp ];
        route-filter 0.0.0.0/0 exact;
    }
    then accept;
}
term 3 {
    from {
        protocol [ static bgp ];
        rib inet6.0;
        route-filter::/0 exact;
    }
    then accept;
}
term 4 {
    then reject;
}

root@must-mx204-1> show configuration protocols bgp
group fabric {
    type external;
    multihop {
        ttl 1;
    }
    multipath {
        multiple-as;
    }
    neighbor 10.200.0.4 {
        export RoutesToFabric;
        peer-as 64514;
    }
    neighbor 2001:db8:dc1:10:200::4 {
        export RoutesToFabric;
        peer-as 64514;
    }
    neighbor 10.200.0.8 {
        export RoutesToFabric;
        peer-as 64514;
    }
    neighbor 2001:db8:dc1:10:200::8 {
        export RoutesToFabric;
        peer-as 64514;
    }
    neighbor 10.200.0.6 {
        export RoutesToFabric;
        peer-as 64515;
    }
    neighbor 2001:db8:dc1:10:200::6 {
        export RoutesToFabric;
        peer-as 64515;
    }
    neighbor 10.200.0.10 {
        export RoutesToFabric;
        peer-as 64515;
    }
    neighbor 2001:db8:dc1:10:200::a {
        export RoutesToFabric;
        peer-as 64515;
    }
}
```

### Apstra UI: Blueprint Dashboard, Analytics, Probes, Anomalies

The managed switches generate vast amounts of data about switch health and network health. To analyze these with respect to the data center network, Apstra uses Intent-Based Analytics that combines the intent from the graph with switch-generated data to provide the data center network view using the Apstra Dashboard.

> Note: Apstra uses a graph model to represent data center infrastructure, policies, and so on. All information about the network is modeled as nodes and relationships between them. The graph model can be queried for data and used for analysis and automation. For more information on Apstra graph model and queries see [Apstra user Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/topic-map/graph.html).

### Analytics Dashboard, Anomalies, Probes and Reports

Apstra also provides predefined dashboards that collect data from devices. With the help of IBA probes, Apstra combines intent with data to provide real-time insight into the network, which can be inspected using Apstra GUI or Rest API. The IBA probes can be configured to raise anomalies based on the thresholds. It recommended to analyze the amount of data generated by probes to ensure the disk space of Apstra server is able accommodate IBA operation. By adjusting the log rotation setting, the disk usage can be reduced.

Apstra allows the creation of custom dashboards, see the [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/analytics.html) for more information. From the blueprint, navigate to **Analytics → Dashboards** to view the analytics dashboard.

![Figure 59: Analytics Dashboard](images/figure-59-analytics-dashboard.png)

*Figure 59: Analytics Dashboard*

The analytics dashboard displays the status of all device health statuses. In case of anomalies, click the anomalies tab to view anomalies. The blueprint anomalies tab displays a “No Anomalies!” message in case no anomalies are detected by the IBA probes. For more information, see [Apstra User Guide](https://www.juniper.net/documentation/us/en/software/apstra6.2/apstra-user-guide/topics/concept/probes.html).

![Figure 60: Blueprint Anomalies](images/figure-60-blueprint-anomalies.png)

*Figure 60: Blueprint Anomalies*

To view the probes configured, navigate to **Blueprint → Analytics → Probes**. Here, actions can be performed to edit, clone, or delete probes. For instance, if a probe anomaly needs to be suppressed, the same can be performed by editing the probe.

### Probes

Probes are the basic unit of abstraction in Intent-Based Analytics (IBA) . IBA works by ingesting raw telemetry from collectors into probes to extract knowledge (ex: anomalies, aggregations and so on). A given collector publishes telemetry as a collection of metrics, where each metric has identity (viz, set of key-value pairs) and a value.

To view the probes configured, navigate to **Blueprint → Analytics → Probes**. Following are some of the Apstra defined Probes already available without any configuration needed.

**Routing and Control Plane Probes:**

- **BGP Monitoring Probe**—Monitors BGP session status and stability.
- **External Routes Probe**—Tracks the propagation and presence of external routes.
- **EVPN Host Flapping Probe**—Detects frequent movement of host MAC/IP addresses within EVPN.
- **EVPN-VXLAN Type-3 Route Validation Probe**—Validates Broadcast, Unknown Unicast, and Multicast (BUM) traffic replication routes.
- **EVPN-VXLAN Type-5 Route Validation Probe**:—Validates IP Prefix routes for inter-subnet routing.
- **VXLAN Flood List Validation Probe**—Ensures flood lists are correctly populated across the fabric.

**Traffic and Performance Probes:**

- **Bandwidth Utilization Probe**—Monitors overall bandwidth usage across interfaces.
- **Device Traffic Probe**—Analyzes traffic patterns at the device level.
- **Total East/West Traffic Probe**—Measures internal traffic between leaf and spine nodes.
- **Drain Traffic Anomaly Probe**—Validates that traffic is correctly diverted during device “drain” operations.
- **Packet Discard Percentage Probe**—Tracks the rate of dropped packets.
- **Hot/Cold Interface Counters**—Available for Fabric, Spine-to-Superspine, and Specific interfaces to identify highly utilized or idle links.

**Health & Environmental Probes:**

- **Device System Health Probe**—Monitors CPU, memory, and overall system status.
- **Device Environmental Checks Probe**—Tracks hardware health such as fans, power supplies, and temperature.
- **Device Telemetry Health Probe**—Monitors the health and performance of the telemetry services themselves.
- **Optical Transceivers Probe**—Monitors light levels and operational status of optical modules.
- **Multiagent Detector Probe**—Identifies potential conflicts in device management agents.

**Fabric & Infrastructure Consistency Probes:**

- **ECMP Imbalance Probes**—Detects uneven traffic distribution across Fabric, External, or Spine-to-Superspine interfaces.
- **ESI Imbalance Probe**—Identifies traffic imbalances across Ethernet Segment Identifiers (ESI) in multi-homing setups.
- **LAG and MLAG Imbalance Probes**—Monitors traffic distribution within Link Aggregation Groups and Multi-chassis LAGs.
- **Interface Flapping Probes**—Detects rapidly transitioning interfaces across different fabric layers.
- **Link Fault Tolerance Probe**—Assesses the impact of potential link failures in Leaf and Access LAGs.
- **MAC Monitor Probe**—Tracks MAC address table entries and changes.

**Virtual Infrastructure (VI) and Security Probes:**

- **Hypervisor and Fabric Config Mismatch**—Detects inconsistencies between hypervisors (for example, vCenter) and the network fabric for LAG or VLAN settings.
- **Hypervisor MTU Probes**—Checks for MTU mismatches or threshold violations, specifically for NSX-T.
- **Hypervisor Redundancy/LLDP Checks**—Ensures redundant connectivity and proper LLDP signaling from hosts.
- **VMs without Fabric Configured VLANs**—Identifies VMs attempting to use VLANs not provisioned on the fabric.
- **Interface Policy 802.1x Probe**—Monitors 802.1x authentication status on interfaces.

To use these, navigate to **Analytics → Probes → Create Probe** Instantiate Predefined Probe in the Apstra GUI . Here, actions can also be performed to edit, clone, or delete probes. For instance, if a probe anomaly needs to be suppressed, the same can be performed by editing the probe.

![Figure 61: Apstra Predefined Probes](images/figure-61-apstra-predefined-probes.png)

*Figure 61: Apstra Predefined Probes*

To raise or suppress an anomaly, mark or unmark the **Raise Anomaly** check box.

![Figure 62: Configure Probe Anomaly](images/figure-62-configure-probe-anomaly.png)

*Figure 62: Configure Probe Anomaly*

To generate reports, navigate to **Blueprints → Analytics → Reports**. Here, reports can be downloaded to analyze health, device traffic, and so on.

![Figure 63: Generate Health Report](images/figure-63-generate-health-report.png)

*Figure 63: Generate Health Report*

Root Cause Identification (RCI) is a technology integrated into Apstra software that automatically determines the root causes of complex network issues. RCI leverages the Apstra datastore for real-time network status and automatically correlates telemetry with each active blueprint intent. Root cause use cases include, for instance, link down, link miscabled, Interface down, link disconnect, and so on.

![Figure 64: Enable Root Cause Analysis](images/figure-64-enable-root-cause-analysis.png)

*Figure 64: Enable Root Cause Analysis*

![Figure 65: Root Cause Enabled for Connectivity](images/figure-65-root-cause-enabled-for-connectivity.png)

*Figure 65: Root Cause Enabled for Connectivity*

## Junos OS Configuration Overview

In this section some of the key HPE Juniper Networking configuration is explained from underlay to overlay configuration. Most of the configuration is natively applied by Apstra version 6.2, however there are some configuration that are applied using Apstra configlet to customise for this validated design.

### Apstra applied Underlay and overlay configuration

In an Apstra-managed IPv4 EVPN-VXLAN design, the configuration tasks are split between the physical transport (underlay) and virtualized tenancy services (overlay).

In Apstra the resource group concept is used to create IP Address Pools. Apstra statically assigns /31 IPv4 addresses assigned from a pool of IPv4 addresses reserved for the underlay. Each device on the point-to-point link is configured with one of the two usable IPv4 addresses in the corresponding /31 subnet. This allows efficient address assignments for the point-to-point links between leaf and spine nodes. All leaf and spine nodes are also configured with IPv4 addresses on the loopback interface (lo0.0).

Each link is automatically assigned unique addresses once the IP address resource pool is assigned, streamlining both deployment and ongoing maintenance. This is a significant advantage in environments with thousands of interfaces.

The underlay EBGP sessions are set up between the leaf and spine nodes, by explicitly configuring each neighbor, using the /31 IPv4 addresses assigned between them.

The EBGP configuration for this model includes each neighbor’s IPv4 address and Autonomous System (AS) number, the local Autonomous System (AS) number, and the export policy that allows the advertisement of routes to reach all the leaf and spine nodes in the fabric. These routes are standard IPv4 unicast advertising the IPv4 addresses assigned to the loopback interface (lo0.0).

EBGP routing protocol is also used in overlay peering configuration and hence the configuration is similar to the underlay configuration. The only difference being IPV4 loopback addresses are used to specify EBGP neighbors in the overlay. Another difference is that EVPN signalling is configured in the overlay configuration.

EBGP sessions between leaf and spine nodes are established using the IPv4 loopback addresses advertised by the underlay, with BGP multihop enabled. These overlay sessions carry the IPv4 prefixes corresponding to the point-to-point links between servers and leaf nodes.

**Graceful Restart**  
RFC 4724 defines a Graceful Restart Mechanism for BGP that allows a router to keep forwarding traffic while its BGP control plane restarts, preventing traffic loss and routing instability. However Bidirectional Forwarding Detection (BFD) is control plane dependent. By default, Junos OS prioritises Graceful Restart helper mode during a BFD drop, rendering BFD’s fast-failover capabilities completely unusable when a backup path is available. By configuring `dont-help-shared-fate-bfd-down` a control-plane-dependent BFD down event is treated strictly as a physical link/path failure, bypassing helper mode entirely and forcing immediate traffic convergence to an alternate path.

```junos
protocols {
    bgp {
        log-updown;
        graceful-restart {
            dont-help-shared-fate-bfd-down;
        }
        enable-oc-attr-set;
        multipath;
        group l3clos-l {
            type external;
            multipath {
                multiple-as;
            }
            bfd-liveness-detection {
                minimum-interval 1000;
                multiplier 3;
            }
            vpn-apply-export;
            neighbor 10.0.1.4 {
                description "facing_spine1";
                local-address 10.0.1.5;
                peer-as 64512;
                family inet {
                    unicast {
                        extended-nexthop;
                    }
                }
                family inet6 {
                    unicast;
                }
                export ( LEAF_TO_SPINE_FABRIC_OUT && BGP-AOS-Policy );
            }
            neighbor 10.0.1.14 {
                description "facing_spine2";
                local-address 10.0.1.15;
                peer-as 64513;
                family inet {
                    unicast {
                        extended-nexthop;
                    }
                }
                family inet6 {
                    unicast;
                }
                export ( LEAF_TO_SPINE_FABRIC_OUT && BGP-AOS-Policy );
            }
        }
        group l3clos-l-evpn {
            type external;
            multipath {
                multiple-as;
            }
            multihop {
                no-nexthop-change;
                ttl 1;
            }
            family evpn {
                signaling {
                    loops 2;
                }
            }
            bfd-liveness-detection {
                minimum-interval 3000;
                multiplier 3;
            }
            vpn-apply-export;
            neighbor 192.168.255.0 {
                description "facing_spine1-evpn-overlay";
                local-address 192.168.255.4;
                peer-as 64512;
                family evpn {
                    signaling;
                }
                export ( LEAF_TO_SPINE_EVPN_OUT && EVPN_EXPORT );
            }
            neighbor 192.168.255.1 {
                description "facing_spine2-evpn-overlay";
                local-address 192.168.255.4;
                peer-as 64513;
                family evpn {
                    signaling;
                }
                export ( LEAF_TO_SPINE_EVPN_OUT && EVPN_EXPORT );
            }
        }
    }
```

### Multiple MAC-VRF Apstra Support

MAC-VRF routing instance is a type of virtual-switch routing instance that creates isolated virtual bridging tables for MAC addresses, primarily used in EVPN-VXLAN fabrics. Junos OS devices support three types that supports VLAN-based, VLAN-bundle, and VLAN-aware services. From Apstra 6.2, Apstra introduces the concept of ‘**Switching Zone**’ to provision completely isolated Layer 2 bridge domains / MAC-VRF instances independently of Layer 3 Routing Zones (VRFs). Here are some of the advantages of Switching zone:

1. **MAC-VRF Isolation**—Maps directly to Junos OS instance-type mac-vrf stanzas.
2. **Isolated Bridge Tables**—Segregates MAC learning pools per tenant zone.
3. **Collision Prevention**—Permits duplicate VLANs across different zones.
4. **VLAN Normalization**—Integrates seamlessly with native VLAN ID overrides, see Overlapping VLANs (VLAN Overrides) using Apstra Connectivity Templates.

On Junos OS Evolved devices, only MAC-VRF is supported and on Junos OS devices such as QFX5120 both virtual-switch and MAC-VRF is supported. However, its recommended to use MAC-VRF across all devices for uniformity in configuration. In recent version of Apstra, MAC-VRF is enforced across Junos OS and Junos OS Evolved devices for newer blueprints, see more about configuring [Fabric setting](#fabric-setting) for setting Apstra to use MAC-VRF. Following is a sample MAC-VRF VLAN-aware configuration applied by Apstra as an example.

```junos
set routing-instances evpn-1 instance-type mac-vrf
set routing-instances evpn-1 protocols evpn encapsulation vxlan
set routing-instances evpn-1 protocols evpn default-gateway do-not-advertise
set routing-instances evpn-1 protocols evpn duplicate-mac-detection auto-recovery-time 9
set routing-instances evpn-1 protocols evpn <b>extended-vni-list all</b>
set routing-instances evpn-1 protocols evpn vni-options vni 10400 vrf-target target:10400:1
set routing-instances evpn-1 protocols evpn vni-options vni 10401 vrf-target target:10401:1 . . . <b><<This list assumes two VNIs but can be more>></b>
set routing-instances evpn-1 vtep-source-interface lo0.0
set routing-instances evpn-1 vtep-source-interface inet6
set routing-instances evpn-1 service-type vlan-aware
set routing-instances evpn-1 interface xe-0/0/2.0
set routing-instances evpn-1 interface ae1.0
set routing-instances evpn-1 interface ae2.0
set routing-instances evpn-1 route-distinguisher 192.168.255.5:65534
set routing-instances evpn-1 vrf-target target:100:100
set routing-instances evpn-1 vlans vn1400 description blue_all_1400
set routing-instances evpn-1 vlans vn1400 vlan-id 1400
set routing-instances evpn-1 vlans vn1400 l3-interface irb.1400
set routing-instances evpn-1 vlans vn1400 vxlan vni 11400
set routing-instances evpn-1 vlans vn1401 description blue_all_1401
set routing-instances evpn-1 vlans vn1401 vlan-id 1401
set routing-instances evpn-1 vlans vn1401 l3-interface irb.1401
set routing-instances evpn-1 vlans vn1401 vxlan vni 11401
```

### Overlapping VLANs (VLAN Overrides) Using Apstra Connectivity Templates

From Apstra 6.2, VLAN translation or override is supported natively in Apstra using combination of Virtual Network to define the network and Connectivity Templates where the override field is used to translate the VLAN at ingress, which is assigned to the device interface. Following are high level steps in Apstra to apply override VLAN (translation).

1. For this example, ‘Red’ Routing Zone is created as discussed in this design earlier.
2. Next create Switching Zone ‘swz_1’ to create EVPN Instance as VLAN-Aware service type.

![Figure 66: Switching-zone as MAC-VRF Instance](images/figure-66-switching-zone-as-mac-vrf-instance.png)

*Figure 66: Switching-zone as MAC-VRF Instance*

3. Then create Virtual Network ‘swz_1_401’ with Routing Zone (VRF) as ‘Red’ and Switching Zone as ‘swz_1’ shown in [Figure 67: Virtual Network with VLAN Assigned to Each Leaf Switch](images/figure-67-virtual-network-with-vlan-assigned-to-each-leaf-switch.png). Note that the VLAN Assigned to each leaf is **451**.

![Figure 67: Virtual Network with VLAN Assigned to Each Leaf Switch](images/figure-67-virtual-network-with-vlan-assigned-to-each-leaf-switch.png)

*Figure 67: Virtual Network with VLAN Assigned to Each Leaf Switch*

4. Next create Connectivity template and create Virtual Network (Single) primitive for VLAN **401** that corresponds to the Virtual Network ‘swz_1_401’ . Assign this connectivity template to the leaf switch interfaces. Multiple such Virtual Network (Single) primitive can be created in same connectivity template.

![Figure 68: Connectivity Template for VLAN Translation Applied to Leaf Interface](images/figure-68-connectivity-template-for-vlan-translation-applied-to-leaf.png)

*Figure 68: Connectivity Template for VLAN Translation Applied to Leaf Interface*

Once the above changes are committed in Apstra, the same is applied to the leaf switches as selected on the connectivity template. The configuration generated by Apstra is Service Provider Style configuration which is introduced from Apstra 6.2. This configuration is known as **Implicit Normalization With VLAN ID**.

In Service Provider style (flexible Ethernet services encapsulation) configurations, explicit frame-tag modification traditionally requires configuring stateless ingress/egress VLAN rewrite maps (input-vlan-map swap and output-vlan-map swap) to manipulate the outer 802.1Q headers.

**Junos OS Implicit VLAN Normalization** automates tag translation without complex code. By assigning a logical interface using one outer tag (vlan id 401) into a network bridge domain configured with a different tag (vlan id 451), the hardware handles the change automatically. The switch translates the tags on its own as traffic moves in and out of the port, completely removing the need to write `vlan-rewrite` configuration rules or `forwarding-instance identifier`.

> Note: While Implicit VLAN Normalization simplifies configuration within Apstra-managed EVPN-VXLAN environments, it is a specialized mechanism restricted to single-tag Layer 2 bridging structures. It cannot be applied universally to all VLAN rewrite scenarios. For Q-in-Q Encapsulation, Apstra applies the configuration natively if the encapsulation is selected to enabled when creating Virtual Network.

```junos
{master:0}
root@dc1-esi-001-leaf1> show configuration interfaces ae2
description to.dc1-esi-001-sys002;
flexible-vlan-tagging;
mtu 9216;
encapsulation flexible-ethernet-services;
esi {
    00:02:00:00:00:00:04:00:00:04;
    all-active;
}
aggregated-ether-options {
    lacp {
        active;
        system-id 02:00:00:00:00:04;
    }
}
unit 400 {
    description to.dc1-esi-001-sys002;
    encapsulation vlan-bridge;
    vlan-id 400;
}
unit 401 {
    description to.dc1-esi-001-sys002;
    encapsulation vlan-bridge;
    vlan-id 401;
}

 {master:0}
root@dc1-esi-001-leaf1> show configuration routing-instances swz_1
instance-type mac-vrf;
protocols {
    evpn {
        encapsulation vxlan;
        default-gateway do-not-advertise;
        duplicate-mac-detection {
            auto-recovery-time 9;
        }
        extended-vni-list all;
        vni-options {
            vni 104000 {
                vrf-target target:104000L:1;
            }
            vni 104001 {
                vrf-target target:104001L:1;
            }
        }
    }
}
vtep-source-interface lo0.0 inet6;
service-type vlan-aware;
route-distinguisher 192.168.255.6:10018;
vrf-target target:100:10000;
vlans {
    vn450 {
        description swz_1_400;
        vlan-id 450;
        interface ae2.400;   <<< This statement changes the tag of the ingress packet from 450 to 400
        l3-interface irb.450;
        vxlan {
            vni 104000;
        }
    }
    vn451 {
        description swz_1_401;
        vlan-id 451;
        interface ae2.401;  <<< This statement changes the tag of the ingress packet from 451 to 401
        l3-interface irb.451;
        vxlan {
            vni 104001;
        }
    }
 }
```

### Integrated Routing and Bridging interface

In the 3-stage validated design with ERB architecture, routing occurs on the leaf switches (VTEPs). The leaf switches support Integrated Routing and Bridging interface (IRB) that uses anycast distributed gateway which means the same interface is configured on all leaf switches and has same IP address and MAC address. The IRB interface is logical layer 3 Interface or default gateway that is used to connect to layer 2 VLANs to allow routing between different VLANs on same switch or across other leaf switch in a fabric.

By assigning the same MAC address to the IRB interface on every leaf switch, hosts will always use their directly connected leaf switch (configured with this shared MAC address) as their default Layer‑3 gateway. This design removes the need to advertise a separate redundant gateway or to synchronize gateway MAC addresses across the EVPN control plane. Consequently, each leaf must disable redundant default‑gateway advertisement by adding the `default-gateway do-not-advertise` statement under the `[edit protocols evpn]` hierarchy.

```junos
set interfaces irb unit 400 family inet6 mtu 9000
set interfaces irb unit 400 family inet6 address 2001:db8:dc1:10:01:00::1/96
set interfaces irb unit 400 mac 00:1c:73:00:00:01

set routing-instances evpn-1 protocols evpn default-gateway do-not-advertise
```

Apstra assigns the above configuration statement on all leaf switches that are allocated to the VLAN, however this depends on the method used for inter-subnet routing as covered in Symmetric and Asymmetric IRB for EVPN Type 2 Routes.

#### Symmetric and Asymmetric IRB for EVPN Type 2 Routes

The Internet Engineering Task Force (IETF) open standard document RFC 9135, Integrated Routing and Bridging in EVPN, defines two methods Symmetric and Asymmetric IRB for inter-subnet routing in EVPN fabric. Even if the outcome of both methods is the same inter-subnet routing. Asymmetric routing is default method of inter-subnet routing if symmetric IRB is not configured on the switches. Following are the differences between the two methods:

##### Table 6: Differences Between Asymmetric and Symmetric IRB

| Asymmetric IRB | Symmetric IRB |
|----|----|
| Enabled by default in EVPN-VXLAN networks | Must be configured on supported HPE Juniper Networking Switches |
| This method requires to configure all source and destination VLANs and their corresponding VNIs on each leaf device, even if a leaf doesn’t host traffic for some of those VLANs. | This method requires to configure only the VLANs on leaf switches that serves the hosts connected to the VLANs. |
| When the packet arrives at the source leaf switch/VTEP (from host) it **bridges** towards the destination VLAN IRB interfaces and then **routes** using L2 VNI to initiate VXLAN tunnel to forward traffic towards the destination VTEP. The destination VTEP only **bridges** the traffic towards the destination VLAN. **[bridge-route-bridge]** | In this method both source and destination VTEP perform **bridging** and **routing** and hence its called Symmetric IRB. **[bridge-route-route-bridge]**. A dedicated shared L3 VNI is used for each tenant VRF. |
| Since all the source and destination VLANs are required to be configured on all leaf switches, the IRB interfaces exists on all leaf switches. Hence every leaf switch maintains the ARP and MAC entries state for all hosts in the fabric which can present scaling issues for large data centers. | Symmetric IRB provides a more scalable approach as the only the required VLANs are configured on each VTEP/leaf switches. This method is suitable for larger data centers. |
|  |  |

![Figure 69: Symmetric IRB Packet Flow](images/figure-69-symmetric-irb-packet-flow.png)

*Figure 69: Symmetric IRB Packet Flow*

[Figure 69: Symmetric IRB Packet Flow](images/figure-69-symmetric-irb-packet-flow.png) shows packet flow for Symmetric IRB. The two VLANs 400 and 500 are associated to the same tenant (for example, RED). In symmetric IRB the VLANs are only configured on leaf switches that serve those VLANs. Hence VLAN400 and irb 400 are configured on leaf1 switch and VLAN 500 and irb 500 are configured on leaf2 switch. In symmetric IRB, the ARP entry and MAC Table are not same across all leaf switches in the fabric. And L3VNI VRF is used to route traffic within the same tenant from leaf1 switch to leaf2 switch.

1. When Host 1 connected to Leaf1 on VLAN400, sends a packet towards Host2 in VLAN 501 (connected to Leaf2 switch), it first sends ARP request to the default gateway, for example irb 500 which is configured on leaf1. On response from the irb.500 default gateway, it sends packet to irb.500 gateway’s MAC address with destination Host 2 IP address in the packet.

   Leaf1 does not host 500 as shown in the following output.

````
    {master:0}
    root@dc1-single-001-leaf1> show ethernet-switching mac-ip-table instance evpn-1 vlan-name vn500

    {master:0}
    root@dc1-single-001-leaf1>
    ```


</div>
    Leaf-2 hosts destination VN500
    <pre>
    root@dc1-borderleaf-001-leaf1> show ethernet-switching mac-ip-table instance evpn-1 vlan-name vn500

    MAC IP flags  (S - Static, D - Dynamic, L - Local , R - Remote, Lp - Local Proxy,
                Rp - Remote Proxy, K - Kernel, RT - Dest Route, (N)AD - (Not) Advt to remote,
                RE - Re-ARP/ND, RO - Router, OV - Override, Ur - Unresolved, B - Blocked,
                RTS - Dest Route Skipped, RGw - Remote Gateway, GBP - Group Based Policy,
                RTF - Dest Route Forced, SC - Static Config, P - Probe, NLC - No Local Config,
                LD - Local Down, BI - Blocked IP)
    <b>Routing instance : evpn-1
    VLAN : vn500</b>
    IP                           MAC                  Flags              GBP    Logical            Active
    address                      address                                 Tag    Interface          source
    10.1.0.1                     02:90:69:00:00:01    S,K                       irb.500
    2001:db8:dc1:10:1::1         02:90:69:00:00:01    S,K,RO                    irb.500
    fe80::6e62:fe01:f4c5:3658    02:90:69:00:00:01    S,K,RO                    irb.500
    </pre>
2.  On receipt of the packet on leaf1, leaf1 first performs IP lookup (10.1.0.1/23) in route table red.inet.0 and determines that the packet is to be routed using L3VNI ‘red’. Here the route prefix is shown.
    <div class="codeblock">
````

````
{master:0}
root@dc1-single-001-leaf1> show route table red.inet.0 10.1.0.1

red.inet.0: 196 destinations, 1052 routes (196 active, 0 holddown, 0 hidden)
Restart Complete
@ = Routing Use Only, # = Forwarding Use Only
+ = Active Route, - = Last Active, * = Both

10.1.0.0/23        @[EVPN/170] 01:43:38
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    [EVPN/170] 01:43:39
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    [EVPN/170] 01:43:41
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    [EVPN/170] 01:43:38
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    [EVPN/170] 01:43:39
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    [EVPN/170] 01:43:39
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    [EVPN/170] 01:43:39
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    [EVPN/170] 01:42:04
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    [EVPN/170] 01:43:22
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                #[Multipath/255] 01:43:38, metric2 0
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
                    to 10.0.1.30 via et-0/0/48.0
                    >  to 10.0.1.62 via et-0/0/49.0
```
````

```
3.  The packet is routed towards leaf2 using the L3VNI. The packet is encapsulated with VXLAN headers with L3VNI (20001).
<pre>
{master:0}
root@dc1-single-001-leaf1> show route table red.inet.0 10.1.0.1 extensive

red.inet.0: 196 destinations, 1052 routes (196 active, 0 holddown, 0 hidden)
Restart Complete
10.1.0.0/23 (10 entries, 1 announced)
        State: <CalcForwarding>
TSI:
KRT in-kernel 10.1.0.0/23 -> {list:composite(6979), composite(5733), composite(5734)}
        @EVPN   Preference: 170/-101
                Next hop type: Indirect, Next hop index: 0
                Address: 0x154cf494
                Next-hop reference count: 132
                Kernel Table Id: 0
                Next hop type: Router, Next hop index: 0
                Next hop: 10.0.1.30 via et-0/0/48.0
                Session Id: 0
                Next hop: 10.0.1.62 via et-0/0/49.0, selected
                Session Id: 0
                Protocol next hop: 192.168.255.3
                Composite next hop: 0x1ca7f288 6979 INH Session ID: 0
                Composite next hop: CNH non-key opaque: 0x0, CNH key opaque: 0x15d895d0
                  VXLAN tunnel rewrite:
                    MTU: 0, Flags: 0x0
                    Encap table ID: 0, Decap table ID: 115
                    <b>Encap VNI: 20001, Decap VNI: 20001</b>
                    Source VTEP: 192.168.255.12, Destination VTEP: 192.168.255.3
                    SMAC: 44:aa:50:b4:4a:20, DMAC: c8:13:37:21:95:00
                Indirect next hop: 0x85b9b60 132020 INH Session ID: 0
                Indirect next hop: INH non-key opaque: 0x0 INH key opaque: 0x0
                State: <Active Int Ext>
                Age: 1:56:35    Metric2: 0
                Validation State: unverified
                Localpref: 100
                Task: red-EVPN-L3-context
                AS path: 64512 64514 I
                Communities: 0:14 18:20007 21002:26000
                Thread: junos-main
                Route Record: Not-Recorded nexthop 0x154cf494
                              as-index: 51 (Not-Recorded) com-index 2462 (Not-Recorded)
                Composite next hops: 1
</pre>
4.  The inner packet is constructed by Leaf1 with its source MAC Address and destination MAC in the inner header as the leaf2’s IRB 500 MAC address.
<pre>
{master:0}
root@dc1-single-001-leaf1> show route table red.evpn.0 match-prefix *10.1.0.0* extensive

red.evpn.0: 2142 destinations, 4242 routes (2142 active, 0 holddown, 0 hidden)
Restart Complete
5:192.168.255.19:2::0::10.1.0.0::23/248 (2 entries, 1 announced)
        *BGP    Preference: 170/-101
                Route Distinguisher: 192.168.255.19:2
                Next hop type: Indirect, Next hop index: 0
                Address: 0x1d5da414
                Next-hop reference count: 3692
                Kernel Table Id: 0
                Source: 192.168.255.1
                Protocol next hop: 192.168.255.19
                Indirect next hop: 0x2 no-forward INH Session ID: 0
                Indirect next hop: INH non-key opaque: 0x0 INH key opaque: 0x0
                State: <Secondary Active Ext>
                Local AS: 64523 Peer AS: 64512
                Age: 2:23:03    Metric2: 0
                Validation State: unverified
                Task: BGP_64512.192.168.255.1
                Announcement bits (1): 0-red-EVPN-L3-context
                AS path: 64512 64530 I
                Communities: 0:14 3:20007 21002:26000 target:20001:1 encapsulation:vxlan(0x8) <b>router-mac:6c:62:fe:c5:36:58</b>
                Import Accepted
                Route Label: 20001
                Overlay gateway address: 0.0.0.0
                ESI 00:00:00:00:00:00:00:00:00:00
                Localpref: 100
                Router ID: 192.168.255.1
                Primary Routing Table: bgp.evpn.0
                Thread: junos-main
</pre>
Leaf-2 IRB MAC Address
<pre>
root@dc1-borderleaf-001-leaf1> show interfaces irb
Physical interface: irb, Enabled, Physical link is Up
  Interface index: 1243, SNMP ifIndex: 504
  Type: Ethernet, Link-level type: Ethernet, MTU: 9216, Speed: 1Gbps, Auto-negotiation: Disabled
  Device flags   : Present Running
  Interface flags: None No-Forwarding-Viable
  <b>Current address: 6c:62:fe:c5:36:58, Hardware address: 6c:62:fe:c5:36:58</b>
  Last flapped   : Never
  Input rate     : 0 bps (0 pps)
  Output rate    : 0 bps (0 pps)
</pre>
5.  When the packet reaches leaf2 switch, leaf2 switch decapsulates the packet as the inner ethernet header's MAC address is it own MAC (IRB MAC from above). It first performs a destination IP Lookup in the tenant L3 VRF to determine the target egress interface. From here the packet is routed from L3VNI to L2VNI and then bridged to the destination host (Host 2).
```

> Note: Its recommended to ensure that the switches support Symmetric IRB feature. Depending on the type of underlay IP Addressing (IPv4 or IPv6), the feature support with IPv4 underlay and IPV6 underlay on same switch may differ. Please contact HPE Juniper Networking account team representative for more information.

Apstra allows configuring asymmetric or symmetric IRB under **Blueprints → Staging → Virtual → Routing Zone** while creating Routing-Zone (also known as routing-instance).

This validated design configure symmetric IRB the additional configuration statement is as follows:

```junos
set routing-instances <l3-vrf-name> protocols evpn irb-symmetric-routing vni <l3-vni>
```

From the example provided above in [Figure 69: Symmetric IRB Packet Flow](images/figure-69-symmetric-irb-packet-flow.png) RED tenant is the L3 VRF with L3 VNI 20001 and hence the configuration to enable symmetric IRB for Type 2 routes would be the following:

```junos
set routing-instances RED protocols evpn irb-symmetric-routing vni 20001
```

![Figure 70: Asymmetric IRB Packet Flow](images/figure-70-asymmetric-irb-packet-flow.png)

*Figure 70: Asymmetric IRB Packet Flow*

[Figure 70: Asymmetric IRB Packet Flow](images/figure-70-asymmetric-irb-packet-flow.png) shows packet flow from Host1 in VLAN 400 to Host 2 in VLAN 401. In Asymmetric IRB, the VLANs and its corresponding IRB interfaces (irb 400 and irb 401) with same gateway MAC and IP is configured across all the leaf switches, irrespective of the leaf switch serving the VLAN or not. Hence the ARP and MAC tables on each leaf should look same across all leaf switches in the fabric:

1. When Host 1 connected to Leaf1 on VLAN400, sends a packet to Host2 in VLAN 401 (connected to Leaf2 switch), it first sends ARP request to the default gateway, for example irb 400 which is configured on leaf1. On response from the irb.400 default gateway, it sends packet to irb.400 gateway’s MAC address with destination Host 2 IP address.
2. On receipt of the packet on leaf1, leaf1 first performs IP lookup (2001:db8:dc1:10:1:1::/96) in route table red.inet6.0 and determines that the packet is to be routed to irb.401 gateway. And hence it knows to route packet to irb.401.

```
{master:0}
root@dc1-esi-001-leaf1> show route table <b>red.inet6.0</b>

red.inet6.0: 70 destinations, 112 routes (70 active, 0 holddown, 0 hidden)
Restart Complete
@ = Routing Use Only, # = Forwarding Use Only
+ = Active Route, - = Last Active, * = Both

2001:db8:dc1:10:1::/96
                   *[Direct/0] 01:14:05
                    >  <b>via irb.400</b>
                    [EVPN/170] 01:14:05
                       to fdf6:ed70:1fac:f2d1::4 via et-0/0/48.0
                    >  to fdf6:ed70:1fac:f2d1::e via et-0/0/49.0
                    [EVPN/170] 01:14:16
                       to fdf6:ed70:1fac:f2d1::4 via et-0/0/48.0
                    >  to fdf6:ed70:1fac:f2d1::e via et-0/0/49.0
2001:db8:dc1:10:1::1/128
                   *[Local/0] 01:14:05
                       <b>Local via irb.400</b>
2001:db8:dc1:10:1:1::/96
                   *[Direct/0] 01:14:05
<b>                    >  via irb.401</b>
                    [EVPN/170] 01:14:05
                       to fdf6:ed70:1fac:f2d1::4 via et-0/0/48.0
                    >  to fdf6:ed70:1fac:f2d1::e via et-0/0/49.0
                    [EVPN/170] 01:14:16
                       to fdf6:ed70:1fac:f2d1::4 via et-0/0/48.0
                    >  to fdf6:ed70:1fac:f2d1::e via et-0/0/49.0
2001:db8:dc1:10:1:1:0:1/128
                   *[Local/0] 01:14:05
                       <b>Local via irb.401</b>
```

3. After routing the packet to irb.401, Leaf1 switch then performs MAC lookup in the MAC-IP table for destination IP address for MAC-VRF (VLAN aware) ‘evpn-1’ which consists of all VLANs and picks the destination MAC address (Host 2). Here the columns Active source shows the loopback of leaf2 switch and also logical interface shows its vtep-17.32769 which means it’s a remote VTEP (or leaf switch).

```
{master:0}
root@dc1-esi-001-leaf1> show mac-vrf forwarding mac-ip-table instance evpn-1 vlan-name vn401

MAC IP flags  (S - Static, D - Dynamic, L - Local , R - Remote, Lp - Local Proxy,
               Rp - Remote Proxy, K - Kernel, RT - Dest Route, (N)AD - (Not) Advt to remote,
               RE - Re-ARP/ND, RO - Router, OV - Override, Ur - Unresolved, B - Blocked,
               RTS - Dest Route Skipped, RGw - Remote Gateway, GBP - Group Based Policy,
               RTF - Dest Route Forced, SC - Static Config, P - Probe, NLC - No Local Config,
               LD - Local Down)
 Routing instance : evpn-1
 VLAN : vn401
   IP                           MAC                  Flags              GBP    Logical            Active
   address                      address                                 Tag    Interface          source
   <b>2001:db8:dc1:10:1:1:0:a </b>     <b>00:10:94:01:01:0a</b>    DR,K,RT                   vtep-17.32769      fdf6:ed70:1fac:f2d1::1004
   2001:db8:dc1:10:1:1:0:1      00:1c:73:00:00:01    S,K,RO                    irb.401
   fe80::9a86:8b01:91d9:56a0    00:1c:73:00:00:01    S,K,RO                    irb.401
```

```
{master:0}
root@dc1-esi-001-leaf1> show ethernet-switching vxlan-tunnel-end-point remote | match <b>fdf6:ed70:1fac:f2d1::1004</b>
 fdf6:ed70:1fac:f2d1::1004 813 <b>vtep.32769 1948</b>  RNVE
```

4. Next using the MAC address of the destination address retrieved from the MAC-IP table, lookup is performed on the MAC table to determine the leaf switch this host is connected. The packet is then encapsulated with VXLAN header using the L2VNI (10401) in the outer header and transported through the fabric to the destination Leaf switch (for example, leaf2). As noticed from the following output the type 2 route is exchanged with all leaf switches, in this case on leaf1.

```
root@dc1-esi-001-leaf1> show mac-vrf forwarding mac-table 00:10:94:01:01:0a

MAC flags (S - static MAC, D - dynamic MAC, L - locally learned, P - Persistent static, C - Control MAC
           SE - statistics enabled, NM - non configured MAC, R - remote PE MAC, O - ovsdb MAC,
           B - Blocked MAC)


Ethernet switching table : 210 entries, 210 learned
Routing instance : evpn-1
   Vlan                MAC                 MAC       GBP    Logical                SVLBNH/      Active
   name                address             flags     tag    interface              VENH Index   source
   vn401               <b>00:10:94:01:01:0a</b>   DR               <b>vtep-17.32769</b>                       <b>fdf6:ed70:1fac:f2d1::1004</b>



{master:0}
root@dc1-esi-001-leaf1> show route table evpn-1.evpn.0 | match 2001:db8:dc1:10:1:1:0:a
<b>2</b>:<b>192.168.255.6:65534</b>::<b>10401</b>::<b>00:10:94:01:01:0a</b>::<b>2001:db8:dc1:10:1:1:0:a</b>/304 MAC/IP

192.168.255.6:65534 is the router ID which is used by EBgP session.
10401 is the L2VNI used to transport the packet
00:10:94:01:01:0a is the MAC address of destination Host 2
2001:db8:dc1:10:1:1:0:a is the IP address of Host 2
```

5. When the packet reaches leaf2 switch, leaf2 switch decapsulates the packet and performs a MAC lookup of the destination host (Host 2) in the mac-vrf forwarding table as shown in the following output. The packet is then sent to Host 2 using the interface (xe-0/0/0.0) returned in the following output.

```
{master:0}
root@dc1-single-001-leaf1> show mac-vrf forwarding mac-table <b>00:10:94:01:01:0a</b>

MAC flags (S - static MAC, D - dynamic MAC, L - locally learned, P - Persistent static, C - Control MAC
           SE - statistics enabled, NM - non configured MAC, R - remote PE MAC, O - ovsdb MAC,
           B - Blocked MAC)


Ethernet switching table : 210 entries, 210 learned
Routing instance : evpn-1
   Vlan                MAC                 MAC       GBP    Logical                SVLBNH/      Active
   name                address             flags     tag    interface              VENH Index   source
   <b>vn401</b>               <b>00:10:94:01:01:0a</b>   D                <b>xe-0/0/0.0</b>
```

6. The response from Host 2 (in VLAN 401) follows the same packet flow, but in the reverse direction. On Leaf‑2 switch, the packet is first bridged to IRB 401, then routed to IRB 400. The switch uses the Layer‑2 VNI (L2VNI 10400) to encapsulate the packet and establish a VXLAN tunnel toward Leaf‑1 switch, where the packet is forwarded to the destination host.

### Control Plane and Data Plane Protection

#### Firewall Filters to Protect the Routing Engine

The Loopback interface acts as the logical gateway for all control plane traffic destined for the Routing Engine (RE). Loopback firewall filters are applied to traffic sent to the Routing Engine to protect it from unwanted or malicious traffic. Both, inet and inet6 family filters are supported.

The firewall filter involves creating a strict, stateless firewall filter applied to the lo0.0 (loopback) interface. This filter ensures only authorized control plane traffic (BGP, OSPF/ISIS, SSH, SNMP,NTP, DHCP, and so on) reaches the CPU, blocking unauthorized traffic from the overlay or underlay.

A configlet for firewall filter was applied as a Junos group stanza across all devices, see [Appendix B – Loopback Firewall Filters to protect RE](#appendix-a--loopback-firewall-filters-to-protect-re).

#### Storm Control

A traffic storm occurs when broadcast messages on a network trigger receiving devices to send their own broadcast responses. This reaction repeats across the network, creating a chain reaction that rapidly escalates. As a result, the LAN becomes overwhelmed with packets, generating excessive traffic that can severely degrade performance or even cause a complete network outage.

Storm control is enabled by default on Enhanced Layer 2 Software (ELS) platforms and disabled by default on non-ELS platforms. If storm control is enabled, the default level is 80 percent of the available bandwidth for ingress traffic. The storm control level can be modified by configuring it as a specific bandwidth value using Apstra Configlet.

Storm control helps prevent this by continuously monitoring incoming traffic and identifying when broadcast, multicast, or unknown‑unicast levels exceed a predefined threshold—known as the storm‑control level. When that threshold is reached, the switch begins dropping excess packets, stopping the surge from spreading and protecting the network from further degradation. For the purposes of this validated design, the default storm control parameters that Junos OS provides.

> Note: It is recommended to first observe the normal levels of broadcast, multicast, and unknown‑unicast traffic on the LAN and use these baseline measurements to identify when traffic becomes abnormally high. Using this benchmark, configure storm control to define the threshold at which the switch should begin dropping broadcast, multicast, unknown‑unicast traffic—or any combination of these types—to prevent excessive flooding.

### Forwarding Table Memory Allocation with the Unified Forwarding Table

Traditionally, forwarding tables were allocated fixed amount of memory, a fixed amount was reserved for Layer 2 MAC addresses, another for Layer 3 host routes, and a third for Longest Prefix Match (LPM) entries.

With the introduction of Unified Forwarding Table (UFT) the memory pool can be partitioned between Layer 2 and Layer 3 specific addresses. UFT essentially combines the three distinct forwarding tables to create one table with flexible resource allocation. UFT allocates memory between MAC, host, and LPM entries, depending on the type of UFT profile selected. UFT provides five forwarding table profiles that best meet the network need that supports Layer 2 and Layer 3 network. For instance, a switch that handles a lot of Layer 2 traffic, example virtualized servers, a profile that allocates higher memory to MAC addresses can be selected. For an IP Fabric, UFT profile that maximizes the number of routing table entries by allocating higher memory percentage would be appropriate choice such as ‘l3-profile’. For more information on Unified Forwarding table, see [Junos OS guide](https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/layer-2-forwarding-tables.html).

For the purposes of this 3-stage validated design solution both Junos OS Evolved and Junos OS QFX series device models are used in the fabric as stated in [Table 1: Supported Devices and Positioning for 3-stage EVPN-VXLAN Fabric](#table-1-supported-devices-and-positioning-for-3-stage-evpn-vxlan-fabric-erb), the UFT profile can vary. By default the profile ‘l2-profile-three’ is enabled that allocates equal memory for MAC and Layer 3 host routes entries which is suitable for a EVPN-VXLAN network that supports Type2 and Type5 routes. Hence the QFX5120-48Y/QFX5120-48YM leaf switches use this default profile for memory allocation for MAC and Layer3 address. However for the border leaf switches QFX5130-32CD or QFX5700 the UFT profile “host-profile” was configured using configlet in Apstra, as this profile is recommended specifically for QFX5130 and QFX5700 devices in VXLAN Fabric for maximum address space compared to other profiles.

The configuration for applying ‘**host-profile**’ is applied using the `forwarding-profile` configuration statement at the `[edit system packet-forwarding-options]` for Junos OS Evolved devices, QFX5140. In Apstra, configlet is used to apply this configuration on QFX5140 switches.

```junos
system {
    packet-forwarding-options {
        forwarding-profile {
            host-profile;
        }
    }
}
```

The configuration for applying `l3-profile` is applied using the configuration statement at the `[edit chassis forwarding-options]` for Junos OS devices, QFX5120. Using this profile causes the switch’s Unified Forwarding Table (UFT) layout into a Layer 3 optimized mode. It reduces the space available for Layer 2 MAC addresses to assign more memory for L3 Host routes (IPv4 /32 and IPv6 /128) entries.

```junos
chassis {
  forwarding-options {
      l3-profile;
      }
  }
```

> Note: Before making any decisions regarding the Unified Forwarding Table (UFT) profile, comprehensive due diligence and thorough testing must be conducted to ensure the solution delivers the expected outcomes. Modifying the UFT profile can cause the PFE to restart and can be disruptive. And hence any changes to the profile must be done using Maintenance window. For more information on all the UFT profile values by device models, see [Layer 2 forwarding Tables](https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/layer-2-forwarding-tables.html) for each device type.

The associated maximum scale for MAC and host table entries are provided for the two profiles that are relevant for this validated design are shown in the following:

##### Table 7: Maximum MAC Addresses and IPv4 and IPv6 Host Unicast Entries for UFT Profiles Based on the Device Model

| UFT Profile Name | Device Model | MAC Addresses | IPv4 Unicast | IPv6 Unicast |
|----|----|----|----|----|
| l2-profile-three (default) | QF5120 | 160K | 144K | 72K |
| Host-profile | QFX5130 | 160K | 160K | 80K |
| l3-profile | QFX5120 | 96K | 208K | 104K |

> Note: An IPv6 unicast address occupies twice as much memory as an IPv4 unicast address.

From scale perspective, although the UFT profile is key for memory allocation management for the MAC, Host and LPM entries, there are other aspects such as VLANs, ARPs, NDP, BGP route table, EVPN Table size etc that also influence the overall scale in the fabric. The validation results published in test reports perform multi-dimensional tests and are not device maximums as the scale considers medium to large data center 3-stage fabric.

## Validation Framework

### Test Bed

The test bed environment consists of three 3-stage EVPN-VXLAN fabric managed by Apstra, with ESI server leaf switches configured as two redundant pairs, one single (non-redundant) server leaf (non-ESI), and two redundant border leaf switches connected to two spines. An external router is also connected to the border leaf switches. A traffic generator is connected to the test ports on the external router and the ESXi servers.

To ensure all the platforms specified in [Table 1: Supported Devices and Positioning for 3-stage EVPN-VXLAN Fabric](#table-1-supported-devices-and-positioning-for-3-stage-evpn-vxlan-fabric-erb) are validated, three data center topologies connected using DCI were used. Since there were multiple devices for each role, the devices were swapped, and the tests were repeated with each combination. For instance, border leaf switches were swapped with QFX5130-32CD, PTX10001-36MR, ACX7100-32CD, and so on.

![Figure 71: 3-Stage Lab Topology](images/figure-71-3-stage-lab-topology.png)

*Figure 71: 3-Stage Lab Topology*

### Platforms and Devices Under Test (DUT)

##### Table 8: Devices Under Test

| Server Leaf Switches | Border Leaf Switches | Spine Switches | Access Switches |
|----|----|----|----|
|  |  |  | EX4400<br>EX4100 |
| QFX5110-48S |  |  |  |
| QFX5120-48Y/<br>QFX5120-48YM | QFX5120-48Y/<br>QFX5120-48YM/<br>QFX5120-32C | QFX5120-32C |  |
| QFX5130-32CD/ QFX5130E-32CD | QFX5130-32CD/<br>QFX5130E-32CD | QFX5130-32CD/<br>QFX5130E-32CD |  |
| QFX5130-48C/ QFX5130-48CM | QFX5130-48C/ QFX5130-48CM | QFX5130-48C/<br>QFX5130-48CM |  |
| QFX5700/ QFX5700E | QFX5700/ QFX5700E | QFX5700/<br>QFX5700E |  |
| QFX5140-24CD | QFX5140-24CD | QFX5140-24CD |  |
|  | ACX7100-48L |  |  |
|  | ACX7100-32C |  |  |
|  | PTX10001-36MR |  |  |
|  |  | QFX5200-32C |  |
|  |  | QFX5210-64C |  |
|  |  | QFX5220-32CD |  |
|  |  | QFX5230-64CD |  |
|  |  | QFX5241-64QD/<br>QFX5241-64O |  |
|  |  | QFX5240-64OD/<br>QFX5240-64QD |  |
|  |  | QFX5241-32OD |  |
|  |  |  |  |

##### Table 9: Tested Optics

| Part number | Optics Name | Device Role | Device Model |
|----|----|----|----|
| 650-114387 | 2x100G QSFP28 VCP | Access | EX4400-48MP |
| 650-107357 | 4x25G SFP28 | Access | EX4400-48MP |
| 650-107358 | 4x10G SFP+ | Access | EX4400-48MP |
| 740-031980 | SFP+-10G-SR | Single Leaf | QFX5110-48S-4C |
| 740-058734 | QSFP-100GBASE-SR4 | Single Leaf | QFX5110-48S-4C |
| 740-032986 | QSFP+-40G-SR4 | Single Leaf | QFX5110-48S-4C |
| 740-061405 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5120-32C |
| 740-058734 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5120-32C |
| 740-032986 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-32C |
| 740-067442 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-32C |
| 740-054053 | QSFP+-4X10G-SR | ESI-Leaf | QFX5120-32C |
| 740-067443 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-32C |
| 740-031980 | SFP+-10G-SR | ESI-Leaf | QFX5120-48YM-8C |
| 740-083295 | 10GBASE-T | ESI-Leaf | QFX5120-48YM-8C |
| 740-061405 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5120-48YM-8C |
| 740-030658 | SFP+-10G-USR | ESI-Leaf | QFX5120-48YM-8C |
| 740-021308 | SFP+-10G-SR | ESI-Leaf | QFX5120-48YM-8C |
| 740-058734 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5120-48YM-8C |
| 740-046565 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-48YM-8C |
| 740-067443 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-48YM-8C |
| 740-054053 | QSFP+-4X10G-SR | ESI-Leaf | QFX5120-48YM-8C |
| 740-032986 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-48YM-8C |
| 740-061405 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5130-32CD |
| 740-067443 | QSFP+-40G-SR4 | ESI-Leaf | QFX5130-32CD |
| 740-067442 | QSFP+-40G-SR4 | ESI-Leaf | QFX5130-32CD |
| 24xQSFP112 | 8xOSFP | ESI-Leaf | QFX5130-32CD |
| 740-058734 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5130-32CD |
| 740-061405 | QSFP-100GBASE-SR4 | Border-Leaf | QFX5140-24CD80 |
| 740-031980 | SFP+-10G-SR | Border-Leaf | QFX5140-24CD80 |
| 740-058734 | QSFP-100GBASE-SR4 | Border-Leaf | QFX5140-24CD80 |
| 740-058734 | QSFP-100GBASE-SR4 | Spine | QFX5220-128C |
| 740-061405 | QSFP-100GBASE-SR4 | Spine | QFX5220-128C |
| 740-021308 | SFP+-10G-SR | Spine | QFX5220-128C |
| 740-031980 | SFP+-10G-SR | Spine | QFX5220-128C |
| 740-061003 | QSFP28-END-100G-4x25G | Spine | QFX5220-128C |
| 740-061003 | QSFP28-END-100G-4x25G | Spine | QFX5220-128C |
| 740-068639 | SFP28-25G-BASE-SR | Spine | QFX5220-128C |
| 740-068639 | SFP28-25G-BASE-SR | Border-Leaf | QFX5130-48CM |
| 740-021308 | SFP+-10G-SR | Border-Leaf | QFX5130-48CM |
| 740-031980 | SFP+-10G-SR | Border-Leaf | QFX5130-48CM |
| 740-061003 | QSFP28-END-100G-4x25G | Border-Leaf | QFX5130-48CM |
| 740-030658 | SFP+-10G-USR | Border-Leaf | QFX5130-48CM |
| 740-031980 | SFP+-10G-SR | Spine | QFX5130-48CM |
| 740-021308 | SFP+-10G-SR | ESI-Leaf | QFX5120-48Y-8C |
| 740-031980 | SFP+-10G-SR | ESI-Leaf | QFX5120-48Y-8C |
| 740-068639 | SFP28-25G-BASE-SR | ESI-Leaf | QFX5120-48Y-8C |
| 740-061405 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5120-48Y-8C |
| 740-031980 | SFP+-10G-SR | Single-leaf | QFX5120-48YM-8C |
| 740-021308 | SFP+-10G-SR | Access | EX4100-48P |
| 740-031980 | SFP+-10G-SR | Access | EX4100-48P |
| 740-068639 | SFP28-25G-BASE-SR | Access | EX4100-48P |
| 740-061405 | QSFP-100GBASE-SR4 | Access | EX4100-48P |
| 740-058734 | QSFP-100GBASE-SR4 | Access | EX4100-48P |
| 740-058734 | QSFP-100GBASE-SR4 | Border-Leaf | ACX7100-48L |
| 740-061405 | QSFP-100GBASE-SR4 | Border-Leaf | ACX7100-48L |
| 740-032986 | QSFP+-40G-SR4 | Border-Leaf | ACX7100-48L |
| 740-054053 | QSFP+-4X10G-SR | Border-Leaf | ACX7100-48L |
| 740-031980 | SFP+-10G-SR | Border-Leaf | ACX7100-48L |
| 740-021308 | SFP+-10G-SR | Border-Leaf | ACX7100-48L |
| 740-013111 | SFP-T | Border-Leaf | ACX7100-48L |
| 740-021308 | SFP+-10G-SR | Border-Leaf | PTX10001-36MR |
| 740-061003 | QSFP28-END-100G-4x25G | Border-Leaf | PTX10001-36MR |
| 740-030658 | SFP+-10G-USR | Border-Leaf | PTX10001-36MR |
| 740-031981 | SFP+-10G-LR | Border-Leaf | PTX10001-36MR |
| 740-068639 | SFP28-25G-BASE-SR | Border-Leaf | PTX10001-36MR |
| 740-031980 | SFP+-10G-SR | Border-Leaf | PTX10001-36MR |
| 740-031980 | SFP+-10G-SR | Spine | QFX5210-64C |
| 740-021308 | SFP+-10G-SR | Spine | QFX5210-64C |
| 740-013111 | SFP-T | Spine | QFX5210-64C |
| 740-061003 | QSFP28-END-100G-4x25G | Spine | QFX5210-64C |
| 740-030658 | SFP+-10G-USR | Spine | QFX5210-64C |
| 740-031981 | SFP+-10G-LR | Spine | QFX5210-64C |
| 740-068639 | SFP28-25G-BASE-SR | Spine | QFX5210-64C |
| 740-011613 | SFP-SX | Spine | QFX5210-64C |
| 740-061003 | QSFP28-END-100G-4x25G | Spine | QFX5210-64C |
| 740-061003 | QSFP28-END-100G-4x25G | ESI-Leaf | QFX5120-48Y-8C |
| 740-061003 | QSFP28-END-100G-4x25G | ESI-Leaf | QFX5120-48Y-8C |
| 740-011613 | SFP-SX | ESI-Leaf | QFX5120-48Y-8C |
| 740-031851 | SFP-SX | ESI-Leaf | QFX5120-48Y-8C |
| 740-057909 | SFP+-10G-LR | ESI-Leaf | QFX5120-48Y-8C |
| 740-067442 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-48Y-8C |
| 740-068639 | SFP28-25G-BASE-SR | Spine | QFX5130-48CM |
| 740-084668 | QSFP28-25G-BASE-AOC-10 | ESI-Leaf | QFX5120-48Y-8C |
| 740-030658 | SFP+-10G-USR | ESI-Leaf | QFX5120-48Y-8C |
| 740-061003 | SFP28-25G-BASE-CU-3M | ESI-Leaf | QFX5120-48Y-8C |
| 740-032986 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-48Y-8C |
| 740-058734 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5120-48Y-8C |
| 740-085351 | QSFP56-DD-400GBASE-D | ESI-Leaf | QFX5120-48Y-8C |
| 740-067443 | QSFP+-40G-SR4 | ESI-Leaf | QFX5120-48Y-8C |
| 740-054053 | QSFP+-4X10G-SR | ESI-Leaf | QFX5120-48Y-8C |
| 740-031980 | SFP+-10G-SR | ESI-Leaf | QFX5130-32CD |
| 740-068639 | SFP28-25G-BASE-SR | ESI-Leaf | QFX5130-32CD |
| 740-085351 | QSFP56-DD-400GBASE-D | ESI-Leaf | QFX5130-32CD |
| 740-021308 | SFP+-10G-SR | ESI-Leaf | QFX5130-32CD |
| 740-085351 | QSFP56-DD-400GBASE-D | ESI-Leaf | QFX5130-48CM |
| 740-031980 | SFP+-10G-SR | ESI-Leaf | QFX5130-48CM |
| 740-061405 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5130-48CM |
| 740-058734 | QSFP-100GBASE-SR4 | Border-Leaf | QFX5130-48CM |
| 740-061405 | QSFP-100GBASE-SR4 | Border-Leaf | QFX5130-48CM |
| 740-054053 | QSFP+-4X10G-SR | Border-Leaf | QFX5130-48CM |
| 740-067442 | QSFP+-40G-SR4 | Border-Leaf | QFX5130-48CM |
| 740-011613 | SFP-SX | Border-Leaf | QFX5130-48C |
| 740-021308 | SFP+-10G-SR | Border-Leaf | QFX5130-48C |
| 740-061405 | QSFP-100GBASE-SR4 | Border-Leaf | QFX5130-48C |
| 740-031980 | SFP+-10G-SR | Border-Leaf | QFX5130-48C |
| 740-058734 | QSFP-100GBASE-SR4 | Border-Leaf | QFX5130-48C |
| 740-061405 | QSFP-100GBASE-SR4 | Single-leaf | QFX5120-48YM |
| 740-058734 | QSFP-100GBASE-SR4 | Single-leaf | QFX5120-48YM |
| 740-061405 | QSFP-100GBASE-SR4 | ESI-Leaf | PTX10001-36MR |
| 740-058734 | QSFP-100GBASE-SR4 | ESI-Leaf | PTX10001-36MR |
| 740-061405 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5110-48S-4C |
| 740-058734 | QSFP-100GBASE-SR4 | ESI-Leaf | QFX5110-48S-4C |
| 740-061405 | QSFP-100GBASE-SR4 | Spine | QFX5200-32C |
| 740-058734 | QSFP-100GBASE-SR4 | Spine | QFX5200-32C |

> Note: The optics qualified are with respect to the lab setup however the list of optics is not limited to the ones listed in this validated design. For more information on optics and supported platforms see [HPE Juniper Networking Hardware compatibility tool](https://apps.juniper.net/hct).

### Test Bed Configuration

Contact your HPE Juniper Networking representative to obtain the full archive of the test bed configuration used for this validated design.

## Test Objectives

The primary objective of this validated design testing is the qualification testing of the 3-stage fabric with Apstra. The design is based on an ERB (Type 2 and Type 5) EVPN-VXLAN fabric with the spine, server leaf, and border leaf switches. The goal is to ensure the design is well-documented and will produce a reliable, predictable deployment for the customer. The qualification objectives include validation of blueprint deployment, device upgrade, incremental configuration pushes and provisioning, telemetry and analytics checking, failure mode analysis, and verification of host traffic.

### Test Goals

The testing goals of this 3-Stage Fabric with Apstra Data Center Director are as follows:

1. Apstra Deployment Validation:

- Validate 3-stage EVPN-VXLAN Datacenter deployment using Apstra Data Center Director.
- Validate IP4 underlay in the fabric with Apstra 6.2
- Validate solution supports overlay and underlay eBGP built using Apstra Data Center Director. Apstra manages BGP peering and discovers neighbors.
- Initial design and blueprint deployment with IPv4 underlay using Apstra, with/without access switches.
- Validation of fabric operation and monitoring through Apstra analytics and telemetry dashboard.
- Validation of new features in Apstra6.2 such as Multiple MAC-VRF and Overlapping VLAN.

2. Validate HPE Juniper Networking devices listed in [Table 8 : Devices Under Test (DUT)](#table-8-devices-under-test) supported by Apstra and are suitable for their respective roles.

3. Validated optics are listed in [Table 9 : Tested Optics](#table-9-tested-optics)

4. Validation of end-to-end traffic flow

5. System health, ARP, ND, MAC, BGP (route, next hop), interface traffic counters.

6. Test for anomalies

7. Scale testing (see the test report for more information)

8. In order to pass validation, the 3-stage fabric with Apstra Data Center Director must also pass the following scenarios:

   - Node Reboot - simulated real-world switch outage.
   - Field scenarios like interface down/up and Laser on/off impact to the fabric and check anomalies reporting in Apstra.
   - Traffic recovery was validated after all failure scenarios.
   - Node Drain test using Apstra to ensure traffic is re-routed and configuration changes are applied correctly.

See the test report for more information.

### Test Non-Goals

Following features are out of scope of this validated design and were not tested:

- Data center Interconnectivity (DCI which is covered in separate validated design)
- IPv6 underlay and overlay design (covered in separate validated design)
- Host connectivity between fabric-connected hosts created by Apstra towards NSX-managed hosts

## Results Summary and Analysis

For a detailed test results report including scale test numbers, see the Test Report Brief for more information on the tests performed.

## Recommendations

The 3-Stage EVPN-VXLAN Fabric with Apstra Data Center Director follows an industry-standard ERB design. It simplifies the data center provisioning process. Not only does it help in managing the data center for Day-0 and Day-1 operations, but it also simplifies Day-2 operations by enabling customers to upgrade devices, manage devices, and monitor device telemetry. As an inherently multi-vendor management platform, Apstra also provides customers the ability to choose vendors, something that is especially valuable today, as data center technology is evolving rapidly with the advent of AI technology.

HPE Networking Apstra 6.2 introduces native support for Multiple MAC-VRF instances (switching zones) using both VLAN-Aware and VLAN-Bundle service types. By integrating native VLAN translation, Apstra seamlessly handles overlapping VLANs across isolated multi-tenant fabrics. This completely eliminates Layer 2 address conflicts and streamlines tenant provisioning workflows.

The recommended Junos OS and Junos OS Evolved versions are 25.2X100-D30 and 25.2R2 for QFX devices. For PTX and ACX series devices, 25.4-R1 is recommended.

The HPE Juniper Networking hardware listed in [Table 8 : Devices Under Test (DUT)](#table-8-devices-under-test) are the best suited switch platforms in terms of features, performance, and the roles that are specified in this validated design. This validated design will be updated as further HPE Juniper Networking platforms and capabilities are validated.

## Revision History

Table 8: Revision History

| Date | Version | Description |
|----|----|----|
| October 2026 | JVD-DCFABRIC-3STAGE-03-01 | Supported devices update, Junos OS update, topology update, Apstra 6.2. |
| January 2025 | JVD-DCFABRIC-3STAGE-02-01 | Recommended Junos OS version updated to 23.4R2-S3 from 22.2R3-S3 |
| January 2024 | JVD-DCFABRIC-3STAGE-01-02 | Recommended Junos OS version updated to 22.2R3-S3 |
| October 2023 | JVD-DCFABRIC-3STAGE-01-01 | Initial Publish |

## Appendix A – Loopback Firewall Filters to Protect RE

Firewall filter configuration applied on the loopback 0 interface.

```junos
set groups PROTECT_RE_CONFIGLET interfaces lo0 unit 0 family inet filter input cpp-filter
set groups PROTECT_RE_CONFIGLET interfaces lo0 unit 0 family inet6 filter input cpp-filter-ipv6
set groups PROTECT_RE_CONFIGLET policy-options prefix-list BGP_NEIGHBORS_V4 apply-path "protocols bgp group <*> neighbor <*>"
set groups PROTECT_RE_CONFIGLET policy-options prefix-list BGP_VRF_NEIGHBOURS_V4 apply-path "routing-instances <*> protocols bgp group <*> neighbor <*>"
set groups PROTECT_RE_CONFIGLET policy-options prefix-list REMOTE_MGMT_NETS_V4 10.0.0.0/8
set groups PROTECT_RE_CONFIGLET policy-options prefix-list REMOTE_MGMT_NETS_V4 66.0.0.0/8
set groups PROTECT_RE_CONFIGLET policy-options prefix-list REMOTE_MGMT_NETS_V4 172.0.0.0/8
set groups PROTECT_RE_CONFIGLET policy-options prefix-list REMOTE_MGMT_NETS_V4 192.0.0.0/8
set groups PROTECT_RE_CONFIGLET policy-options prefix-list DNS_SERVERS_V4 apply-path "system name-server <*>"
set groups PROTECT_RE_CONFIGLET policy-options prefix-list NTP_SERVERS_V4 apply-path "system ntp server <*>"
set groups PROTECT_RE_CONFIGLET policy-options prefix-list NTP_SERVERS_PEERS apply-path "system ntp peer <*>"
set groups PROTECT_RE_CONFIGLET policy-options prefix-list LOOPBACKS_V4 apply-path "interfaces lo0 unit 0 family inet address <*>"
set groups PROTECT_RE_CONFIGLET policy-options prefix-list LOCAL_IPV4 apply-path "interfaces <*> unit <*> family inet address <*>"
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bgp from protocol tcp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bgp from destination-port 179
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bgp from source-prefix-list BGP_NEIGHBORS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bgp from source-prefix-list BGP_VRF_NEIGHBOURS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bgp then count cpp_bgp_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bgp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ssh from protocol tcp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ssh from destination-port ssh
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ssh from source-prefix-list REMOTE_MGMT_NETS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ssh then count cpp_ssh_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ssh then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term no_icmp_fragments_v4 from is-fragment
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term no_icmp_fragments_v4 from protocol icmp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term no_icmp_fragments_v4 then count no_icmp_fragments_v4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term no_icmp_fragments_v4 then log
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term no_icmp_fragments_v4 then discard
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term icmp from protocol icmp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term icmp from icmp-type echo-request
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term icmp from icmp-type echo-reply
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term icmp from icmp-type unreachable
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term icmp from icmp-type time-exceeded
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term icmp then policer 5MB_CP_POLICER
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term icmp then count cpp_icmp_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term icmp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dns from source-prefix-list DNS_SERVERS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dns from protocol [udp tcp]
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dns from source-port domain
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dns then count cpp_dns_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dns then policer 1MB_CP_POLICER
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dns then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ntp from source-prefix-list NTP_SERVERS_PEERS
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ntp from source-prefix-list NTP_SERVERS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ntp from protocol udp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ntp from destination-port ntp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ntp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dhcp from protocol udp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dhcp from port dhcp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dhcp then policer 5MB_CP_POLICER
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dhcp then count dhcp_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term dhcp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term netconf_grpc from protocol tcp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term netconf_grpc from destination-port 830
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term netconf_grpc from destination-port 50051
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term netconf_grpc from destination-port 32767
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term netconf_grpc from source-prefix-list REMOTE_MGMT_NETS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term netconf_grpc then count cpp_netconf_grpc_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term netconf_grpc then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd from source-prefix-list BGP_NEIGHBORS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd from source-prefix-list BGP_VRF_NEIGHBOURS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd from protocol udp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd from destination-port 3784
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd from destination-port 3785
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd from destination-port 4784
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd then count cpp_bfd_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd-rep from source-prefix-list BGP_NEIGHBORS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd-rep from source-prefix-list BGP_VRF_NEIGHBOURS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd-rep from protocol udp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd-rep from source-port 3784
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd-rep from source-port 3785
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd-rep from source-port 4784
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd-rep then count cpp_bfd_rep_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term bfd-rep then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term snmp from protocol udp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term snmp from destination-port snmp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term snmp from source-prefix-list REMOTE_MGMT_NETS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term snmp from destination-prefix-list LOCAL_IPV4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term snmp then policer 5MB_CP_POLICER
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term snmp then count cpp_snmp_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term snmp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ospf from protocol ospf
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ospf then count cpp_ospf_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term ospf then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term tcp-established from protocol tcp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term tcp-established from tcp-established
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term tcp-established then count cpp_tcp_established_accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term tcp-established then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term synflood from source-prefix-list REMOTE_MGMT_NETS_V4
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term synflood from protocol tcp
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term synflood from tcp-flags "(syn & !ack) | fin | rst"
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term synflood then policer 1MB_CP_POLICER
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term synflood then accept
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term discard-rest then count cpp_discard_rest
set groups PROTECT_RE_CONFIGLET firewall family inet filter cpp-filter term discard-rest then discard
set groups PROTECT_RE_CONFIGLET firewall policer 5MB_CP_POLICER if-exceeding bandwidth-limit 5m
set groups PROTECT_RE_CONFIGLET firewall policer 5MB_CP_POLICER if-exceeding burst-size-limit 1m
set groups PROTECT_RE_CONFIGLET firewall policer 5MB_CP_POLICER then discard
set groups PROTECT_RE_CONFIGLET firewall policer 1MB_CP_POLICER if-exceeding bandwidth-limit 1m
set groups PROTECT_RE_CONFIGLET firewall policer 1MB_CP_POLICER if-exceeding burst-size-limit 200k
set groups PROTECT_RE_CONFIGLET firewall policer 1MB_CP_POLICER then discard
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ssh from next-header tcp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ssh from destination-port ssh
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ssh then count cpp_ssh_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ssh then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from next-header icmp6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type echo-request
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type echo-reply
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type time-exceeded
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type membership-query
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type membership-report
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type neighbor-advertisement
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type neighbor-solicit
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type router-advertisement
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type router-solicit
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type packet-too-big
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 from icmp-type parameter-problem
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 then policer 5MB_CP_POLICER
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term icmp6 then count cpp_icmp_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bgp from next-header tcp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bgp from destination-port bgp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bgp then count cpp_bgp_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bgp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dns from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dns from destination-port 53
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dns then count cpp_dns_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dns then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dns-rep from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dns-rep from source-port 53
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dns-rep then count cpp_dns_rep_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dns-rep then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ntp from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ntp from destination-port ntp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ntp then count cpp_ntp_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ntp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ntp-rep from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ntp-rep from source-port ntp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ntp-rep then count cpp_ntp_rep_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ntp-rep then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcp from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcp from destination-port 546
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcp from destination-port 547
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcp then count cpp_dhcp_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcpv6-from-server from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcpv6-from-server from source-port 547
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcpv6-from-server then count cpp_dhcp_from_server_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term dhcpv6-from-server then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term netconf from next-header tcp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term netconf from destination-port 830
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term netconf then count cpp_netconf_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term netconf then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd from destination-port 3784
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd from destination-port 4784
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd from destination-port 3785
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd then count cpp_bfd_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd-rep from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd-rep from source-port 3784
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd-rep from source-port 3785
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd-rep from source-port 4784
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd-rep then count cpp_bfd_rep_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term bfd-rep then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term snmp from destination-port snmp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term snmp from next-header udp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term snmp then count cpp_snmp_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term snmp then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ospf from next-header ospf
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ospf then count cpp_ospf_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term ospf then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term openssl from next-header tcp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term openssl from destination-port 32767
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term openssl then count cpp_openssl_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term openssl then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term tcp-established from next-header tcp
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term tcp-established from tcp-established
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term tcp-established then count cpp_tcp_established_accept_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term tcp-established then accept
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term discard-rest then count cpp_discard_rest_v6
set groups PROTECT_RE_CONFIGLET firewall family inet6 filter cpp-filter-ipv6 term discard-rest then discard
set apply-groups PROTECT_RE_CONFIGLET
```

## Validated Platforms and Software

Review all network devices and Junos/ Junos Evo OS versions validated for compatibility with the JVD solution.

The table on the [published page](https://networkingdocs.hpe.com/documentation/us/en/software/jvd/jvd-3-stage-datacenterdesign-with-juniper-apstra/validated-platforms.html) is generated when the page loads and is not reproduced here; see Table 2 above and the [test report brief](test-report-brief.md) for the releases under test.
