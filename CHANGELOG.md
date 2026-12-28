# JVD Repository Changelog

Release notes for the Juniper Validated Design (JVD) configuration repository.

---

## 2026-12-28

Added the documentation of the current **3-Stage Data Center** validation, converted to markdown
from its publication on networkingdocs.hpe.com.

### New content

- **[3-Stage Data Center documentation](data_center/adc/3stage_dc_update/documentation)**: the design guide of version
  3.1 in full (narrative, tables, all 71 figures and the configuration examples), the solution
  overview, the test report brief with its devices, scale and test lists, and a one-page datasheet
  with the version history.
- **[3-Stage Data Center](data_center/adc/3stage_dc_update)**: the README links the four documents.
  The configurations are unchanged.

### What this means for you

- Read the current 3-stage design next to its configurations: multiple MAC-VRF instances,
  overlapping VLANs, symmetric IRB, Routing Engine protection and the Apstra 6.2 walkthrough. The
  publication on hpe.com remains the source of truth.

---

### By the numbers

Changes since the previous December 28 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center | 76 | 0 | 0 | 1 | 2 |
| **Total** | **76** | **0** | **0** | **1** | **2** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center | 3156 | 0 | +3156 |
| **Total** | **3156** | **0** | **+3156** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Documentation (`documentation/*.md`) | 4 | 3068 |
| Figures and their README (`documentation/images/`) | 72 | 77 |
| README | 1 | 11 |
| **Total** | **77** | **3156** |

</details>

---

## 2026-12-28

The design guide of the **3-Stage Data Center with IPv6 Underlay and Overlay** JVD is now in that
JVD's own folder, next to its configurations.

### Changes

- **[3-Stage Data Center with IPv6 Underlay and Overlay](data_center/adc/3stage_dc_ipv6_update)**: the
  [design guide](data_center/adc/3stage_dc_ipv6_update/documentation/design-guide.md) moved here from the
  documentation of [3-Stage Data Center (2025, archived)](data_center/adc/3stage_dc), and the README
  has a Documentation section that also links the publication. Only the guide's relative links
  changed; its text is unchanged.
- **JVD AI Assistant for 3-Stage Data Center (2025, archived)**: the assistant no longer lists the
  IPv6 design guide among its documents. It is instructed to point to the IPv6 JVD instead.

### What this means for you

- Update any link you saved to the guide's old address in the `3stage_dc` folder.

---

### By the numbers

Changes since the previous December 28 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center with IPv6 Underlay and Overlay | 1 | 1 | 0 | 1 | 1 |
| Data Center / 3-Stage Data Center (2025, archived) | 0 | 0 | 0 | 6 | 2 |
| Portal | 0 | 0 | 0 | 4 | 0 |
| **Total** | **1** | **1** | **0** | **11** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center with IPv6 Underlay and Overlay | 15 | 5 | +10 |
| Data Center / 3-Stage Data Center (2025, archived) | 46 | 52 | -6 |
| Portal | 61 | 69 | -8 |
| **Total** | **122** | **126** | **-4** |

</details>

---

## 2026-12-28

The two validations of the **3-Stage Data Center** JVD now carry names that tell them apart. The
current validation has the plain name; the earlier one is marked with its year.

### Changes

- **Portal JVD catalog**: the current validation is now listed as
  [3-Stage Data Center](data_center/adc/3stage_dc_update) (previously "3-Stage Data Center
  Update"), and the earlier one as
  [3-Stage Data Center (2025, archived)](data_center/adc/3stage_dc). The Config Explorer and the
  assistant launcher show the same names. No folder moved, so existing links keep working.
- **[3-Stage Data Center (2025, archived)](data_center/adc/3stage_dc)**: the README now says that
  the folder holds version 2.1 of the JVD (published 2025; its configurations were captured on
  Junos OS 22.2R3-S3) and links to the current validation. The README of the
  [current validation](data_center/adc/3stage_dc_update) uses the new names too.
- **JVD AI Assistant for 3-Stage Data Center (2025, archived)**: the assistant is instructed to
  say at the start which validation it covers and to link to the design guide and configurations of
  the current one. When something is not in the 2025 validation, it is instructed to say so and
  point to the current one.

### What this means for you

- Starting a new 3-stage fabric: use the configurations in
  [3-Stage Data Center](data_center/adc/3stage_dc_update).
- Running the 2025 validation: its configurations, snippets and assistant stay where they are.

---

### By the numbers

Changes since the previous December 28 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center (2025, archived) | 0 | 0 | 0 | 7 | 2 |
| Data Center / 3-Stage Data Center | 0 | 0 | 0 | 1 | 1 |
| Portal | 0 | 0 | 0 | 11 | 0 |
| **Total** | **0** | **0** | **0** | **19** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center (2025, archived) | 87 | 12 | +75 |
| Data Center / 3-Stage Data Center | 2 | 2 | 0 |
| Portal | 341 | 240 | +101 |
| **Total** | **430** | **254** | **+176** |

</details>

---

## 2026-12-28

Maintenance of the portal's build dependencies. Nothing visible on the site changes.

### Changes

- **Portal**: three packages used only by the portal's build and lint tooling (`cross-spawn`,
  `minimatch` and `semver`) are raised to patched versions, and the other build dependencies
  receive routine patch and minor updates. Nothing visible changes.
- **Portal dependency audit**: the weekly audit of the portal's locked dependencies now also runs
  on pull requests that change them.

---

### By the numbers

Changes since the December 17 entries, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 0 | 0 | 0 | 2 | 0 |
| Portal dependency audit workflow (`.github/`) | 0 | 0 | 0 | 1 | 0 |
| **Total** | **0** | **0** | **0** | **3** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 213 | 145 | +68 |
| Portal dependency audit workflow (`.github/`) | 5 | 0 | +5 |
| **Total** | **218** | **145** | **+73** |

</details>

---

## 2026-12-17

Added the documentation of the **AI Data Center Twin Plane and Multitenancy Fabric with NVIDIA HGX
B300 GPU Servers** JVD, converted to markdown from its publication on networkingdocs.hpe.com.

### New content

- **[Twin-plane B300 documentation](data_center/aidc/aiml_twinplane_multitenancy_backend/documentation)**:
  the design guide in full (narrative, tables, all 41 figures and the configuration examples), the
  solution overview, the test report brief with its NCCL and inference results tables, and a
  one-page datasheet.
- **[AI Data Center Twin Plane and Multitenancy Fabric with NVIDIA HGX B300 GPU Servers](data_center/aidc/aiml_twinplane_multitenancy_backend)**:
  the README links the four documents. The configurations are unchanged.
- **Portal catalog search**: picks up the README's new documentation links.

### What this means for you

- Read the twin-plane design, its tenancy models and its test results next to the configurations,
  without leaving the repository. The publication on hpe.com remains the source of truth.

---

### By the numbers

Changes since the previous December 17 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / AI Twin Plane and Multitenancy (B300) | 46 | 0 | 0 | 1 | 2 |
| Portal | 0 | 0 | 0 | 1 | 0 |
| **Total** | **46** | **0** | **0** | **2** | **2** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / AI Twin Plane and Multitenancy (B300) | 3136 | 0 | +3136 |
| Portal | 1 | 1 | 0 |
| **Total** | **3137** | **1** | **+3136** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Documentation (`documentation/*.md`) | 4 | 3088 |
| Figures and their README (`documentation/images/`) | 42 | 47 |
| README | 1 | 1 |
| **Total** | **47** | **3136** |

</details>

---

## 2026-12-17

Added the first building block to the **3-Stage Data Center Update**: **Unknown Unicast Discard**,
the statements that drop unknown-unicast traffic per VLAN in MAC-VRF `evpn-1` on the ESI-LAG
server leaves.

### New content

- **[Unknown Unicast Discard](data_center/adc/3stage_dc_update/configuration/building-blocks/unknown-unicast-discard)**:
  a building block for the [3-Stage Data Center Update](data_center/adc/3stage_dc_update). It sets
  unknown-unicast forwarding to `drop` for the 50 VLANs of MAC-VRF `evpn-1` on an ESI-LAG server
  leaf of the QFX5120 family, in hierarchical and `set` form. It was captured on a development build
  of Junos OS; no validated release is listed yet.
- **[3-Stage Data Center Update](data_center/adc/3stage_dc_update)**: the README has a new Building
  blocks section.

### What this means for you

- To stop flooding unknown-unicast traffic in a VLAN on a QFX5120 ESI-LAG server leaf, add the
  [Unknown Unicast Discard](data_center/adc/3stage_dc_update/configuration/building-blocks/unknown-unicast-discard)
  statement for that VLAN to your `evpn-1` MAC-VRF.
- Check the release before you deploy: the building block lists no validated release yet.

---

### By the numbers

Changes since the previous December 17 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center Update | 3 | 0 | 0 | 1 | 2 |
| **Total** | **3** | **0** | **0** | **1** | **2** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center Update | 232 | 0 | +232 |
| **Total** | **232** | **0** | **+232** |

</details>

---

## 2026-12-17

Added the GPU Backend configurations of the **AI Data Center Twin Plane and Multitenancy Fabric
with NVIDIA HGX B300 GPU Servers** JVD: two independent QFX5241-64OD planes, in hierarchical and
`set` format.

### New content

- **[AI Data Center Twin Plane and Multitenancy Fabric with NVIDIA HGX B300 GPU Servers](data_center/aidc/aiml_twinplane_multitenancy_backend)**
  (JVD-AIDCFABRIC-B300-TWINPLANE-MULTITENANCY-01-01): the GPU Backend fabric of the twin-plane AI
  data center design. Two independent, active/active planes connect the NVIDIA HGX B300 servers.
  Each NVIDIA ConnectX-8 SuperNIC has one 400GbE link to each plane. Each plane is a QFX5241-64OD
  leaf-spine fabric with an IPv6 eBGP underlay and an EVPN/VXLAN Type 5 overlay, with one IP-VRF
  per rail. There are 8 device configurations, two spines and two leaves per plane, and the README
  links the published JVD.
- **[AI/ML Data Center](data_center/aidc)**: the folder table lists the new JVD.
- **Portal JVD catalog**: lists the new JVD, and its README is included in the catalog search.

### Changes

- **Portal**: routine patch and minor updates to the portal's build dependencies. Nothing visible
  changes.

### What this means for you

- Building a twin-plane GPU Backend for NVIDIA HGX B300 servers: start from the
  [twin-plane configurations](data_center/aidc/aiml_twinplane_multitenancy_backend). Each plane has
  its own spines, leaves, IP-VRFs and VNIs.
- Read the published JVD, linked from the README, for the design, sizing and validation scope.

---

### By the numbers

Changes since the December 11 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / AI Twin Plane and Multitenancy (B300) | 17 | 0 | 0 | 0 | 1 |
| Data Center / AI/ML Data Center folder | 0 | 0 | 0 | 1 | 1 |
| Portal | 0 | 0 | 0 | 4 | 0 |
| **Total** | **17** | **0** | **0** | **5** | **2** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / AI Twin Plane and Multitenancy (B300) | 28527 | 0 | +28527 |
| Data Center / AI/ML Data Center folder | 1 | 0 | +1 |
| Portal | 152 | 147 | +5 |
| **Total** | **28680** | **147** | **+28533** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Device configurations, hierarchical (`configuration/conf/`) | 8 | 20999 |
| Device configurations, `set` format (`configuration/set/`) | 8 | 7497 |
| README | 1 | 31 |
| **Total** | **17** | **28527** |

</details>

---

## 2026-12-11

The BYOAI JVD Assistant section no longer marks Claude as the recommended web assistant. ChatGPT
now works as well, so the two web tiles are presented as equals. The BYOAI guide's tested-models
table records three new manual tests from December 11, including ChatGPT's free tier.

### Changes

- **BYOAI launch tiles**: the Claude tile no longer carries the Recommended badge, and its tip
  now reads "Haiku is a fast, consistent option." The Claude and ChatGPT tiles are presented as
  equals, and the Claude row of the
  [Tested & confirmed working](portal/public/USING-BYOAI.md#tested--confirmed-working) table no
  longer ends with a Recommended marker. The VS Code tile's "Recommended for engineers" tip is
  about the client, not the model, and stays.
- **BYOAI guide, tested models**: three rows added for manual tests on 2026-12-11, all on the
  Scale-Out IPsec assistant in both design and configuration mode: Claude Sonnet 5.5 (Medium),
  ChatGPT GPT-6.2 (High) and ChatGPT's free tier. Each fetched the prompt directly and completed
  both modes. The guide's bottom-line callout and its last-updated date now reflect these
  tests.
- **Unchanged**: no snippet, assistant prompt or BYOAI bundle changed, and the configuration the
  Service Generator produces is the same as before.

### What this means for you

- Pick whichever web assistant you already use, Claude or ChatGPT, including ChatGPT's free
  tier: all are tested in both design and configuration mode.

---

### By the numbers

Changes since the December 10 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 0 | 0 | 0 | 2 | 0 |
| **Total** | **0** | **0** | **0** | **2** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 8 | 7 | +1 |
| **Total** | **8** | **7** | **+1** |

</details>

---

## 2026-12-10

Two answers in the FAQ of the portal's BYOAI JVD Assistant section now match how the assistant
is launched and tested today: they describe how the VS Code command loads the prompt, and they
name the GitHub Copilot model note from the tested-models table. An unused portal component was
removed. The Metro Ethernet Business Services assistant can now generate IPv6 L3VPN VRFs with
PE-CE eBGP on the five devices the lab validates them on.

### Changes

- **BYOAI FAQ, "Which model should I use?"**: still recommends a fast utility-tier model, and
  now adds that in GitHub Copilot, Claude Sonnet 5 can cut off some longer configuration answers
  (DC MAC-VRF/Type-5, scale-out firewall NAT/IPsec, NG-MVPN), with GPT-5.6 Sol as the model to
  pick for those.
- **BYOAI FAQ, "Does my AI need web access?"**: yes for the Claude and ChatGPT tiles, which fetch
  the prompt from a URL and then read the JVD's documentation and snippets from GitHub. The VS
  Code option is different: the prompt is installed locally as a slash command, so loading it
  needs no fetch, though the assistant still fetches the JVD content from GitHub.
- **Portal**: the unused resizable-panel component (`portal/src/components/ui/resizable.tsx`)
  and the `react-resizable-panels` package that only it used are removed. Nothing you see on the
  portal changes.
- **Metro Ethernet Business Services assistant, IPv6 L3VPN with PE-CE eBGP**: the
  [form tiers](service_provider/metro_ethernet_business_services/configuration/snips/byoai/TIERS.md#ipv6-l3vpn-vrfs-with-pe-ce-ebgp)
  now list the service, with a `minimum` entry on each device the lab validates it on:
  `an3_acx7100-48l` and `ma3_acx7100-48l` (EVO), `ma4_mx204`, `mse1_mx304` and `mse2_mx304`
  (Junos). The [menu](service_provider/metro_ethernet_business_services/configuration/snips/byoai/MENU.md)
  offers `Generate N IPv6 L3VPN VRFs with PE-CE eBGP` and no longer lists it as not yet
  generatable. As with IPv4, the import and export policies are prerequisites the assistant
  names; it does not generate them.
- **Metro Ethernet Business Services lab defaults**: two additions to the
  [lab defaults](service_provider/metro_ethernet_business_services/configuration/snips/byoai/DEFAULTS.md):
  - a **PE-CE links v6** row, `2001:db8:100:<site-id>::/64` with the PE on `::1` and the CE on
    `::2` (RFC 3849 documentation range);
  - an **IPv6 L3VPN VRF** block: vrf-ids from 3001 and instance names
    `METRO_BGPv6_L3VPN_<N>`, as the lab numbers and names them, route distinguisher
    `64512:<N>`, route target `target:64512:<N>`, and the PE and CE IPv6 addresses from the new
    row with `<site-id>` = `<N>`.
- **Metro Ethernet Business Services, IPv6 L3VPN VRF snippets**: the three IPv6 PE-CE eBGP VRF
  snippets now pair with the `inet6-vpn` member of the BGP overlay
  (`variant:mebs-bgp-overlay families=inet6-vpn`), and the Junos one also with the `GR-L3VPN`
  baseline group (`junos/groups/gr-l3vpn.conf`), matching the validated lab: every device they are
  validated on runs `family inet6-vpn`, and `ma4_mx204`, `mse1_mx304` and `mse2_mx304` apply
  `GR-L3VPN` to all their L3VPN instances. The IPv4 snippets already declare `inet-vpn` and, on
  Junos, `GR-L3VPN`.
- **Unchanged**: no snippet body and no assistant prompt changed, and the configuration the
  Service Generator produces is the same as before.

### What this means for you

- If you launch the JVD Assistant from VS Code, the prompt loads without web access; the
  assistant still needs GitHub to read the JVD content.
- In GitHub Copilot, choose GPT-5.6 Sol for long configurations (DC MAC-VRF/Type-5, scale-out
  firewall NAT/IPsec, NG-MVPN).
- In the Metro Ethernet Business Services assistant, ask for IPv6 L3VPN VRFs with PE-CE eBGP on
  one of the five devices and give the attachment interface; in auto mode it fills the rest. The
  PE-CE addresses it fills are documentation addresses (`2001:db8:100:<N>::/64`): replace them
  with your own before you commit the configuration.
- The IPv6 PE-CE eBGP form now lists its overlay-family prerequisite like the IPv4 one: the
  assistant names the `inet6-vpn` overlay, and on Junos the `GR-L3VPN` group, as something that
  must already run on the device.

---

### By the numbers

Changes since the December 9 entry, counting only hand-written files. Excluded: this changelog,
the portal lockfile, and builder-generated files (the snippet data `portal/src/data/snips.json`,
`portal/public/snips.json` and `portal/public/snip-dependencies.json`; each JVD's `TIERS.md`,
`MANIFEST.json`, bundle and prompt; and the portal's copy of the BYOAI files).
`_composition.json` is counted, because the IPv6 form in it was written by hand.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| `service_provider/metro_ethernet_business_services` | 0 | 0 | 0 | 6 | 0 |
| Portal | 0 | 0 | 1 | 2 | 0 |
| **Total** | **0** | **0** | **1** | **8** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| `service_provider/metro_ethernet_business_services` | 52 | 4 | +48 |
| Portal | 13 | 45 | -32 |
| **Total** | **65** | **49** | **+16** |

</details>

---

## 2026-12-09

When the JVD Assistant is missing a value it needs, it now asks for it instead of refusing, in
17 more assistant libraries. Three libraries also gained lab values or naming fixes that remove
a refusal or a mismatch. The BYOAI guide's table of tested models now includes GitHub Copilot,
and the Metro Ethernet Business Services assistant follows one consistent set of rules for what
it asks, what it refuses and what it lists as a prerequisite.

### Changes

- **17 assistant libraries** (every one except Metro Ethernet Business Services, which
  already worked this way, and 3-Stage Data Center): each library's lab defaults
  (`configuration/snips/byoai/DEFAULTS.md`) now say that a value the defaults do not list is
  asked for, every missing value in one question, and is never answered with the "I cannot
  generate this from the snip library" refusal. That sentence is kept for a service, form or
  device the library does not contain.
- **AI Data Center Frontend Fabric for Inference**: the
  [lab defaults](data_center/aidc/aiml_inference_frontend/configuration/snips/byoai/DEFAULTS.md)
  for the frontend cluster VLAN now include its description, `FrontEnd-Cluster-VN3` to
  `FrontEnd-Cluster-VN6` (one per leaf), the one value of the VLAN and IRB snippet that was
  not listed.
- **Metro Fabric Broadband Edge**: the subscriber password (`$USER_PASS`), the RADIUS secrets
  and the subscriber-redundancy shared key are now treated as credentials: the assistant never
  fills them in; it asks, or emits the `<USER_PASS>`-style placeholder the published
  configurations carry. The PPPoE and DHCP pseudowire-headend
  [lab defaults](service_provider/broadband_edge/configuration/snips/byoai/DEFAULTS.md) now
  list `$USER_PASS` (the placeholder) and, for DHCP, `$DOMAIN_NAME` (`example.net`).
- **Enterprise WAN / Finance**: the NG-MVPN receiver
  [lab defaults](enterprise_wan/ewan_finance/configuration/snips/byoai/DEFAULTS.md) now use
  the snippets' names for the two attachment interfaces, `$AC_IFL_A` and `$AC_IFL_B` (they
  said `$AC_IFL_1` and `$AC_IFL_2`).
- **EVPN-VXLAN DCI and Collapsed DC Fabric**: the assistant's output format now asks for
  every snippet line to be rendered as written, never condensing a block onto one line or
  eliding repeated blocks, such as the per-VNI blocks of a large MAC-VRF.
- **BYOAI guide**: the
  [Tested & confirmed working](portal/public/USING-BYOAI.md#tested--confirmed-working) table
  now records GitHub Copilot results in agent mode for GPT-5.6 Sol and Claude Sonnet 5, in
  design and configuration mode across 18 JVD assistants. GPT-5.6 Sol completed every
  configuration answer. Claude Sonnet 5 answered design questions cleanly but cut some
  configuration answers off before completion: DC MAC-VRF/Type-5, scale-out firewall NAT/IPsec
  and NG-MVPN.
- **Metro Ethernet Business Services assistant**: its instructions, lab defaults, output format
  and menu now agree with each other:
  - **What it asks**: only the attachment the generated configuration uses (the attachment
    circuit, or the pseudowire-subscriber anchor for a floating pseudowire). It no longer asks
    for a UNI port, a transport colour or customer prefixes the `minimum` form does not use,
    and it never asks again for a value you already gave. A two-ended service requested on one
    device (EVPN-VPWS, L2Circuit, Kompella L2VPN) is generated for that device, with the far end
    listed in Notes instead of asked for. The
    [lab defaults](service_provider/metro_ethernet_business_services/configuration/snips/byoai/DEFAULTS.md)
    now give the EVPN-VPWS and EVPN-ELAN route-distinguisher and route-target numbers, the
    EVPN-ELAN bridge-domain name and the VPWS service-id pair (1 and 2; the far end swaps
    them), as the lab configures them.
  - **What it refuses**: a request for only the overlay, the underlay or a device turn-up, and
    any device that is not validated for the requested service (it no longer generates for an
    unknown device "by pattern"). A request for a larger form or the overlay together with a
    service now gets the `minimum` service, with the rest listed in Notes. The EVO, Junos and
    Mixed device shortcuts pick only devices validated for the requested service.
  - **What it names as a prerequisite**: everything the device must already run, each stated
    as something that must already exist on the device, for example "`ae11.2400` must already
    exist on `an3_acx7100-48l` - not generated here".
  - The [menu](service_provider/metro_ethernet_business_services/configuration/snips/byoai/MENU.md)
    lists IPv6 L3VPN VRFs with PE-CE eBGP as not yet generatable.
- **Variable glossary**: `$CLASSIFIER`, the name of the DSCP classifier a routing instance
  applies, is now registered in the shared
  [variable glossary](.github/glossary/var-glossary.json).
- **Unchanged**: no snippet changed, and the configuration the Service Generator produces is
  the same as before.

### What this means for you

- If the JVD Assistant needs a value you did not give and its lab defaults do not cover,
  answer its question and it generates the configuration.
- In Broadband Edge output, replace `<USER_PASS>` with your subscriber password before you
  commit the configuration.
- If you use GitHub Copilot in VS Code, choose GPT-5.6 Sol for DC MAC-VRF/Type-5, scale-out
  firewall and NG-MVPN configurations until the Claude Sonnet 5 cut-off is understood.
- In the Metro Ethernet Business Services assistant, name the device and the attachment
  circuit; it fills the rest from the lab defaults and lists what your device must already run.
  If it refuses a device, pick one it offers for that service.

---

### By the numbers

Changes since the December 8 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| `data_center/adc/5stage_evpn_vxlan` | 0 | 0 | 0 | 3 | 0 |
| `data_center/adc/collapsed_dc_fabric` | 0 | 0 | 0 | 4 | 0 |
| `data_center/adc/collapsed_dc_fabric_with_access` | 0 | 0 | 0 | 3 | 0 |
| `data_center/adc/evpn_vxlan_dci` | 0 | 0 | 0 | 4 | 0 |
| `data_center/aidc/aiml_inference_frontend` | 0 | 0 | 0 | 3 | 0 |
| `data_center/aidc/aiml_multitenancy_backend` | 0 | 0 | 0 | 3 | 0 |
| `enterprise_wan/ewan_adv_core_edge` | 0 | 0 | 0 | 3 | 0 |
| `enterprise_wan/ewan_core_edge` | 0 | 0 | 0 | 3 | 0 |
| `enterprise_wan/ewan_dc_edge` | 0 | 0 | 0 | 3 | 0 |
| `enterprise_wan/ewan_finance` | 0 | 0 | 0 | 3 | 0 |
| `optical/dci_over_ipodwdm` | 0 | 0 | 0 | 3 | 0 |
| `security/scale_out_firewall_nat` | 0 | 0 | 0 | 3 | 0 |
| `security/scale_out_ipsec` | 0 | 0 | 0 | 3 | 0 |
| `service_provider/broadband_edge` | 0 | 0 | 0 | 5 | 0 |
| `service_provider/low_latency_queueing` | 0 | 0 | 0 | 3 | 0 |
| `service_provider/metro_as_a_service` | 0 | 0 | 0 | 3 | 0 |
| `service_provider/metro_ethernet_business_services` | 0 | 0 | 0 | 7 | 0 |
| `service_provider/srv6_core_edge` | 0 | 0 | 0 | 3 | 0 |
| `.github/glossary` | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 68 | 0 |
| **Total** | **0** | **0** | **0** | **131** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| `data_center/adc/5stage_evpn_vxlan` | 10 | 2 | +8 |
| `data_center/adc/collapsed_dc_fabric` | 16 | 4 | +12 |
| `data_center/adc/collapsed_dc_fabric_with_access` | 10 | 2 | +8 |
| `data_center/adc/evpn_vxlan_dci` | 16 | 4 | +12 |
| `data_center/aidc/aiml_inference_frontend` | 18 | 10 | +8 |
| `data_center/aidc/aiml_multitenancy_backend` | 10 | 2 | +8 |
| `enterprise_wan/ewan_adv_core_edge` | 10 | 2 | +8 |
| `enterprise_wan/ewan_core_edge` | 10 | 2 | +8 |
| `enterprise_wan/ewan_dc_edge` | 10 | 2 | +8 |
| `enterprise_wan/ewan_finance` | 14 | 6 | +8 |
| `optical/dci_over_ipodwdm` | 10 | 2 | +8 |
| `security/scale_out_firewall_nat` | 10 | 2 | +8 |
| `security/scale_out_ipsec` | 10 | 2 | +8 |
| `service_provider/broadband_edge` | 26 | 10 | +16 |
| `service_provider/low_latency_queueing` | 10 | 2 | +8 |
| `service_provider/metro_as_a_service` | 10 | 2 | +8 |
| `service_provider/metro_ethernet_business_services` | 193 | 128 | +65 |
| `service_provider/srv6_core_edge` | 10 | 2 | +8 |
| `.github/glossary` | 7 | 0 | +7 |
| Portal | 497 | 241 | +256 |
| **Total** | **907** | **427** | **+480** |

</details>

---

## 2026-12-08

Two snippet libraries now document every placeholder their snippets use: each value a snippet
asks you for is explained in that JVD's variable glossary, which the BYOAI JVD Assistant also
reads.

### Changes

- **Metro Ethernet Business Services**: the
  [variable glossary](service_provider/metro_ethernet_business_services/configuration/snips/_variables.md)
  now lists `$CLASSIFIER`, the name of the DSCP classifier a routing instance applies
  (example `DSCP`), used by
  [`routing-instance-dscp-classifier.conf`](service_provider/metro_ethernet_business_services/configuration/snips/junos/class-of-service/routing-instance-dscp-classifier.conf).
- **Enterprise WAN / Data Center Edge**: the
  [variable glossary](enterprise_wan/ewan_dc_edge/configuration/snips/_variables.md) now lists
  `$GROUP_A` / `$GROUP_B` / `$GROUP_C`, the ordered configuration-group names of an
  `apply-groups` list (example `global` / `re0` / `re1`), used by the four
  `groups/apply-global-*` snippets.
- **Unchanged**: no snippet changed, and the configuration the Service Generator produces is
  the same as before.

### What this means for you

- When a Metro Ethernet Business Services or Data Center Edge snippet uses one of these
  placeholders, look it up in that JVD's variable glossary for its meaning and an example.

---

### By the numbers

Changes since the December 4 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| `service_provider/metro_ethernet_business_services` | 0 | 0 | 0 | 3 | 0 |
| `enterprise_wan/ewan_dc_edge` | 0 | 0 | 0 | 3 | 0 |
| Portal | 0 | 0 | 0 | 7 | 0 |
| **Total** | **0** | **0** | **0** | **13** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| `service_provider/metro_ethernet_business_services` | 6 | 4 | +2 |
| `enterprise_wan/ewan_dc_edge` | 4 | 2 | +2 |
| Portal | 17 | 15 | +2 |
| **Total** | **27** | **21** | **+6** |

</details>

---

## 2026-12-04

The portal opens much faster: the page no longer carries the whole snippet library, so it
appears as soon as its own content has loaded, and the library follows in the background.

### Changes

- **Faster first load**: the portal's page script is 0.67 MB instead of 52.9 MB (about
  0.17 MB instead of 2.0 MB compressed). In side-by-side tests on one machine, the home
  page appeared in about 0.5 s instead of 3.5 s, and the Config Explorer page was ready in
  about 0.9 s instead of 3.9 s. On a slow 1.5 Mbps connection the home page appeared in
  about 2 s instead of 14 s.
- **The snippet library loads in the background**: once a page has appeared, the library
  of 2,951 snippets (about 1.9 MB compressed) downloads on its own. The Config Explorer
  and Service Generator pages fetch it at once, and opening search or typing in the
  catalog search starts it straight away. Its file changes only when the library changes,
  so your browser can reuse it until then.
- **While it loads**: the Config Explorer and the Service Generator show a loading panel.
  Search lists matching designs, technologies and use cases at once, with "Loading
  snippet library…" where the snippet results will appear, and the catalog search applies
  your text when the library has arrived. If the library cannot load, the panel says so
  and offers **Try again**.
- **Unchanged**: search results, Config Explorer views and links, and the configuration
  the Service Generator produces are the same as before.

### What this means for you

- Pages appear without waiting for the whole snippet library.
- If you search the moment a page opens, design results show at once and snippet results
  follow as soon as the library arrives.

---

### By the numbers

Changes since the last December 3 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 3 | 0 | 0 | 5 | 0 |
| **Total** | **3** | **0** | **0** | **5** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 538 | 48 | +490 |
| **Total** | **538** | **48** | **+490** |

</details>

---

## 2026-12-03

The home page's **Service Generator** section now shows what the Generator covers before
you open it: its service types, how they break down into technologies and options, and the
steps from choosing a service to downloading configuration.

### Changes

- **At a glance**: three facts under the heading: 12 Layer 2 VPN services, Junos + Junos
  EVO, and 42 validated parameters. They are counted from the Generator itself, so they
  change when it does.
- **Service fan**: each service type fans out into its technologies, which lead into the
  options. E-Line has 7 technologies (EVPN-VPWS, L2VPN, BGP-VPLS point-to-point, and two
  each of EVPN-FXC and L2Circuit), E-LAN has 4 (three EVPN-ELAN variants and BGP-VPLS),
  E-Tree has EVPN E-Tree, and PWHT shows its two roles, the access node and the headend.
  The options panel beside the fan lists the tier (Minimum or With CoS), UNI policing
  (color-agnostic or color-aware), transport color (gold or bronze), homing (single-homed
  or multihomed) and UNI VLAN (single VLAN or S-VLAN map). Each service type in the fan
  opens the Service Generator; point at or tab to one to highlight its paths, and screen
  readers hear each one with its technologies, or PWHT with its roles. On screens narrower
  than 1024 px the fan is a stacked list.
- **Three steps**: Choose a service → Enter your parameters → Download Junos or EVO
  config, under the fan, in one line on screens 768 px and wider.
- **Open the Service Generator**: the button sits under the facts and opens the
  [Service Generator](https://juniper.github.io/jvd/portal/generator/) page, which works
  as before.

### What this means for you

- Check which service types, technologies and options the Service Generator covers on the
  home page before you open it.
- Start from "Open the Service Generator": the Generator and the configuration it produces
  are unchanged.

---

### By the numbers

Changes since the earlier December 3 entries, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 3 | 0 | 0 | 1 | 0 |
| **Total** | **3** | **0** | **0** | **1** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 771 | 8 | +763 |
| **Total** | **771** | **8** | **+763** |

</details>

---

## 2026-12-03

The **Service Generator** has its own page, and the Design section's assistant is now
the **BYOAI JVD Assistant**, with a short explanation of Bring Your Own AI where you
launch it.

### Changes

- **Its own page**: the Service Generator moves to
  [juniper.github.io/jvd/portal/generator/](https://juniper.github.io/jvd/portal/generator/),
  titled "Service Generator · JVD Portal", where it works as before. The home page keeps
  a short Service Generator section with a button to the page, and the Generator link in
  the navigation and the Build step on the home page open the page.
- **Existing links**: links to `#generator` on the portal home page, including bookmarks
  and README links, open the new page with the same address details, in one step, so
  Back returns to where you were.
- **Search**: picking a JVD in the portal search on the Service Generator page opens the
  catalog on the home page.
- **BYOAI JVD Assistant**: the JVD AI Assistant in the Design section is renamed. One
  sentence under the heading explains Bring Your Own AI: the button opens your own AI tool
  with a link to the JVD's published prompt, and the assistant reads the JVD's
  documentation and snippets from GitHub and answers from them. The same explanation is
  the first FAQ entry, "What does BYOAI mean?", and the Learn & Design step on the home
  page uses the new name.
- **VS Code**: the VS Code tile reads "Recommended for engineers" instead of marking the
  option experimental, and [Using BYOAI](portal/public/USING-BYOAI.md) names VS Code as
  the recommended option for engineers.

### What this means for you

- Bookmark the [Service Generator](https://juniper.github.io/jvd/portal/generator/) page.
  Links to `#generator` you already have keep working and open it.
- To see what BYOAI means, read the line under the BYOAI JVD Assistant heading in the
  Design section, or the first entry in its FAQ.

---

### By the numbers

Changes since the earlier December 3 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 0 | 0 | 0 | 5 | 0 |
| **Total** | **0** | **0** | **0** | **5** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 174 | 49 | +125 |
| **Total** | **174** | **49** | **+125** |

</details>

---

## 2026-12-03

The portal's links to the full Juniper Validated Design library now go to the
[HPE Networking documentation](https://networkingdocs.hpe.com/documentation/validated-designs/),
and the **Why JVDs** section says what each area of the library covers. In the **Config
Explorer**, groups opened by a search can now be closed, and use cases list their JVDs by
name.

### Changes

- **Library links**: the JVD Docs button on each catalog card, the catalog introduction,
  the Why JVDs section and the footer link to the Juniper Validated Design library in the
  HPE Networking documentation, where the juniper.net addresses they used already
  redirect. The card button's tooltip names the HPE Networking documentation.
- **Catalog introduction**: it no longer gives a number of designs for the full library.
- **Why JVDs**: each area tile has one line on what the area covers, in a four-column grid
  on screens 1024 px and wider. Branch and Campus, library areas with no designs in this
  repository, follow as tiles marked "HPE library" that link to their area pages.
- **Footer**: Resources links to HPE Networking Data Center Director (Apstra), and Connect
  links to HPE Networking.
- **Config Explorer search**: a search or JVD filter still opens the groups with matches,
  and those groups can now be closed and reopened while it applies; the search keeps
  filtering what they list. A group closed during a search stays closed while the search
  text changes. Clearing both the search and the JVD filter returns the tree to how it was
  before, and a snippet picked during the search stays in view. With the keyboard, Left
  Arrow closes an open row during a search, as at any other time.
- **Use cases by role**: in Use Cases with the Roles view, the JVDs under each use case
  are listed by name, as in the Snips view.

### What this means for you

- Use the JVD Docs button on a catalog card to open that area of the library in the HPE
  Networking documentation.
- For Branch and Campus designs, follow their tiles in Why JVDs to the HPE library.
- To narrow a long Config Explorer search, close the groups you don't need.

---

### By the numbers

Changes since the December 2 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 0 | 0 | 0 | 3 | 0 |
| **Total** | **0** | **0** | **0** | **3** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 259 | 136 | +123 |
| **Total** | **259** | **136** | **+123** |

</details>

---

## 2026-12-02

The **Config Explorer** has its own page, opens in the Roles view and, on desktop, keeps
every way of browsing in one navigation rail. The Technology view is retired, and the
explorer now works with the keyboard and with the browser's Back and Forward buttons.

### Changes

- **Its own page**: the Config Explorer moves to
  [juniper.github.io/jvd/portal/explorer/](https://juniper.github.io/jvd/portal/explorer/).
  The home page keeps a short Config Explorer section with live counts and links to the
  page. Existing links to `#snips` on the portal home page, including bookmarks, README
  and JVD AI Assistant bundle links and search results, open the new page with the same
  selection.
- **Roles by default**: the explorer opens in the Roles view, which is no longer marked
  Beta. 18 of the 19 JVDs publish device roles; 3-Stage Data Center, which has no
  device-role data yet, opens in the Snips view with a short note. Links that name a view
  keep it.
- **Use cases by role**: Use Cases has a Roles view too, listing each use case's JVDs with
  their device roles and categories.
- **Navigation rail**: on screens 1024 px and wider, the left column holds JVDs or Use
  Cases, Roles or Snips, the tree, and links on to Design and Build. The toolbar keeps the
  OS filter and the search box. Smaller screens keep the stacked layout and show the
  portal journey above the explorer.
- **Technology view retired**: it grouped 1,637 of the 2,951 snippets under "General".
  Links to it open the Snips view with their other settings (search, OS, JVD, snippet),
  and technology families such as Chassis or EVPN stay searchable.
- **Keyboard navigation**: Tab into the snippet tree, use the arrow keys to move and to
  open or close groups, Home and End to jump, and Enter or Space to open a snippet or
  role.
- **Back and Forward**: the browser's Back and Forward buttons step through the
  snippets, roles, devices, views and filters you selected. Typing in the search box does
  not add steps.
- **Search and empty views**: the search box shows how many snippets it covers. When the
  OS filter alone empties a JVD, role or device, the explorer says so and offers to switch
  the filter.
- **Catalog cards**: the Design and Generator links on a JVD card open Design and the
  Generator again.
- **Accessibility**: tree rows are announced by their text, and the clear-search button
  has a name.

### What this means for you

- Open the [Config Explorer](https://juniper.github.io/jvd/portal/explorer/): it starts
  in the Roles view; switch to Snips for the full snippet list of each JVD.
- Existing links keep working, including links to the Technology view, which now open
  the Snips view.
- To find snippets by technology, search for the family (for example `Chassis` or
  `EVPN`).

---

### By the numbers

Changes since the November 30 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 4 | 0 | 0 | 9 | 0 |
| Portal build workflow (`.github/`) | 0 | 0 | 0 | 1 | 0 |
| **Total** | **4** | **0** | **0** | **10** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 1813 | 393 | +1420 |
| Portal build workflow (`.github/`) | 5 | 1 | +4 |
| **Total** | **1818** | **394** | **+1424** |

</details>

---

## 2026-11-30

The **Config Explorer Roles view** now lists the snippets of each device, groups them in
collapsible categories, and counts each snippet once in its totals.

### Changes

- **Devices in a role**: select a device in a role's Devices table to list only the
  snippets seen on it. The table shows each device's snippet count, and the link to the
  view names the device. Selecting a device captured in several scenario folders (Metro
  as a Service, EVPN-VXLAN Data Center Interconnect) lists its snippets from every
  folder.
- **Collapsible snippet groups**: the snippets of a role or device are grouped by
  category, collapsed by default, with Expand all and Collapse all. Open groups are
  remembered for the browser session.
- **Back to the role**: a snippet opened from a role keeps the role and device in its
  link and offers **Back to** the role, which shows the snippet again in its group.
- **Roles view totals**: JVD and solution-area totals count each snippet once. A snippet
  seen on several roles is still listed under each of them, but Metro Ethernet Business
  Services now shows its 585 snippets instead of 1,508, and Service Provider 1,369
  instead of 2,686.

### What this means for you

- Open a role in the
  [Config Explorer Roles view](https://juniper.github.io/jvd/portal/#snips?view=roles)
  and select a device to see the snippets for that router.
- Existing links to roles and snippets keep working.

---

### By the numbers

Changes since the November 29 entries, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 0 | 0 | 0 | 2 | 0 |
| **Total** | **0** | **0** | **0** | **2** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 328 | 87 | +241 |
| **Total** | **328** | **87** | **+241** |

</details>

---

## 2026-11-29

The **SP Core & Edge SRv6** snippet library is rebuilt with measured dependencies from the
13 validated device configurations, and the Config Explorer Roles view now includes it.

### New content

- **[SP Core & Edge SRv6 snippet library](service_provider/srv6_core_edge/configuration/snips)**:
  284 snippets (198 Junos OS, 86 Junos OS Evolved) measured from the 13 published device
  configurations replace the earlier 47 topic snippets. They cover the SRv6 micro-SID blocks
  and locators of each router (one literal snippet per router) and their IS-IS
  advertisement over Flexible Algorithms FA-0, FA-128 and FA-129, the IS-IS and BGP
  configuration groups, the inter-AS Option C eBGP sessions and the iBGP route reflection
  for the SRv6 services, the L3VPN (µDT46 SID, static or dynamic), EVPN Type 5 and
  EVPN-VPWS (µDX2 SID) service instances, SRv6 dynamic tunnels, routing policies and
  communities, interfaces and units, the CPE virtual routers and bridge domains, and the
  system and chassis statements. Block, locator and other object names stay as in the
  published design; values that differ between devices are `$VAR` placeholders, and every
  credential is a placeholder variable. Every active statement in the configurations is
  reproduced by a snippet; only diagnostic `traceoptions`, deactivated configuration and
  the software version stamps are excluded. Each snippet lists the devices it was
  validated on, its source instance count and, where verified, its peer.
- **SP Core & Edge SRv6 dependencies**: 88 snippets list 117 measured `Pair with`
  prerequisites, and 85 snippets carry 111 typed requirements (for example, an L3VPN
  instance needs its attachment and loopback units, and an IS-IS stanza needs the Flexible
  Algorithm definitions it uses). The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 2,375 answers for
  this JVD: 383 resolved, 12 not needed, and 1,980 for references that the published
  configuration of edge2 does not define. The assistant bundle was regenerated: it lists
  each snippet's Needs and offers the `minimum` form of 29 services, from L3VPN over SRv6
  on each Flexible Algorithm and EVPN-VPWS to EVPN Type 5, inter-AS Option C and route
  reflection. The four routers' literal locator definitions, about 1 MB each, come last in
  the bundle, and a note at its top names them.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes SP Core & Edge SRv6,
  with the five roles of the Device roles table of the
  [JVD datasheet](service_provider/srv6_core_edge/documentation/datasheet.md#device-roles):
  border router, core router, edge (PE), multi-service edge and the helper CPE routers
  (13 routers).
- **Shared variable glossary**: [`var-glossary.json`](.github/glossary/var-glossary.json)
  gains 12 entries: `$AE_BFD_PEER_V6`, `$IBGP_PEER_V6`, `$INTER_AS_LOCAL_V6`,
  `$INTER_AS_PEER_V6`, `$KEY_CHAIN_SECRET`, `$LOCATOR_SUPERNET`, `$MGMT_IFD`, `$MGMT_IFL`,
  `$MGMT_V4_PFX`, `$MICRO_DX2_SID`, `$ROUTE_TAG` and `$ROUTE_TAG2`.

### Fixes and maintenance

- The measurement records (`_bindings.json`, `_peers.json`) of the seventeen rebuilt
  snippet libraries are refreshed: the measuring tools now resolve approved source
  exclusions through one index of each configuration, so a library with thousands of
  excluded blocks is measured in seconds. No other snippet, binding, peer or dependency
  result changed.

### Known limitations

- The design guide describes 14 features that the validated configurations deactivate on
  some routers (for example IS-IS hello and LSP authentication on all nine routers other than
  the CPE routers); they are excluded with the rest of the deactivated configuration. The library
  [README](service_provider/srv6_core_edge/configuration/snips/README.md#design-features-deactivated-in-the-validated-configurations)
  lists each feature with its routers.
- On edge2, 3,974 references name units of the ports `et-5/0/0`, `et-5/0/7` and
  `et-0/0/6`, which the published configuration does not configure. The snippets reproduce
  them as configured, and the dependency links and the assistant bundle list them as not
  defined. See the library
  [README](service_provider/srv6_core_edge/configuration/snips/README.md#known-limitations-of-the-published-configurations).
- The published configurations carry `"<REMOVED>"` for every encrypted password and
  key-chain secret; the snippets use placeholder variables instead.
- 100 constructs carry no peer claim (constructs without a peer rule and sessions whose
  peer the configurations do not verify).

### What this means for you

- Build SP Core & Edge SRv6 configurations from snippets that match the published devices
  exactly, with `$VAR` placeholders for deployment values and credentials. See the library
  [README](service_provider/srv6_core_edge/configuration/snips/README.md) and
  [variable glossary](service_provider/srv6_core_edge/configuration/snips/_variables.md).
- When building from these snippets, include every `Pair with` entry. For needs that depend
  on your router's configuration, use the Needs list in the JVD AI Assistant bundle, or look
  up your router in [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier snippet file names no longer resolve; use the topic
  index of the library README.

---

### By the numbers

Changes since the November 29 entries, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / 5-Stage EVPN-VXLAN Data Center | 0 | 0 | 0 | 2 | 0 |
| Data Center / AI Data Center Frontend Fabric for Inference | 0 | 0 | 0 | 2 | 0 |
| Data Center / AI/ML Multitenancy Backend | 0 | 0 | 0 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric | 0 | 0 | 0 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 0 | 0 | 0 | 2 | 0 |
| Data Center / EVPN-VXLAN Data Center Interconnect | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Core and Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Finance | 0 | 0 | 0 | 2 | 0 |
| Optical / DCI over IPoDWDM | 0 | 0 | 0 | 2 | 0 |
| Security / Scale-Out IPsec | 0 | 0 | 0 | 2 | 0 |
| Security / Scale-Out Stateful Firewall and NAT | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Broadband Edge | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Low Latency QoS Design for 5G | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Metro as a Service | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 2 | 0 |
| Service Provider / SP Core & Edge SRv6 | 290 | 0 | 47 | 13 | 2 |
| Shared glossary | 0 | 0 | 0 | 1 | 0 |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / 5-Stage EVPN-VXLAN Data Center | 2 | 2 | 0 |
| Data Center / AI Data Center Frontend Fabric for Inference | 2 | 2 | 0 |
| Data Center / AI/ML Multitenancy Backend | 2 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric | 2 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 2 | 2 | 0 |
| Data Center / EVPN-VXLAN Data Center Interconnect | 2 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 2 | 2 | 0 |
| Enterprise WAN / Core and Edge | 2 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 2 | 2 | 0 |
| Enterprise WAN / Finance | 2 | 2 | 0 |
| Optical / DCI over IPoDWDM | 2 | 2 | 0 |
| Security / Scale-Out IPsec | 2 | 2 | 0 |
| Security / Scale-Out Stateful Firewall and NAT | 2 | 2 | 0 |
| Service Provider / Broadband Edge | 2 | 2 | 0 |
| Service Provider / Low Latency QoS Design for 5G | 2 | 2 | 0 |
| Service Provider / Metro as a Service | 2 | 2 | 0 |
| Service Provider / Metro Ethernet Business Services | 3 | 3 | 0 |
| Service Provider / SP Core & Edge SRv6 | 612267 | 8368 | +603899 |
| Shared glossary | 84 | 0 | +84 |
| Portal | 262991 | 10704 | +252287 |
| **Total** | **875377** | **19107** | **+856270** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet library (`configuration/snips/`, excluding assistant bundles) | 373 | 410455 |
| JVD AI Assistant bundle (with portal copy) | 21 | 403803 |
| Snippet catalog (`snips.json`, two copies) | 2 | 37154 |
| Shared variable glossary (`.github/glossary/var-glossary.json`) | 1 | 84 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 23881 |
| **Total** | **398** | **875377** |

</details>

---

## 2026-11-29

The **Metro as a Service** snippet library is rebuilt with measured dependencies from the
validated service captures, now published as one configuration file per router per service,
and the Config Explorer Roles view now includes it.

### New content

- **[Metro as a Service snippet library](service_provider/metro_as_a_service/configuration/snips)**:
  145 snippets (71 Junos OS, 74 Junos OS Evolved) measured from the 58 per-router service
  captures of the 13 routers replace the earlier 131 topic snippets. They cover the
  attachment units and their ports, the UNI filters with their three-color policers, the
  class-of-service classifiers, rewrite rules, scheduler maps and interface bindings, the
  communities and routing policies, and the service instances: EVPN-VPWS (including
  flexible cross-connect), BGP L2VPN, BGP-VPLS, L2 circuits (hot-standby and floating
  pseudowire), EVPN E-LAN (VLAN-based, VLAN-bundle, port-based, with an IRB gateway and
  with Type 5 routes), EVPN E-Tree and E-Access local switching. Every active statement in
  the captures is reproduced by a snippet; each snippet lists the captures it was validated
  on, its source instance count and, where verified, its peer. Variable names come from the
  shared glossary; no new names are added.
- **Metro as a Service dependencies**: 32 snippets list 77 measured `Pair with`
  prerequisites (for example, a UNI filter needs its three-color policers, and a
  class-of-service interface binding needs its classifier, rewrite rule or scheduler map). The [per-router dependency links](portal/public/snip-dependencies.json) gain
  293 answers for this JVD: 255 resolved, 7 not needed, and 31 references that the published
  captures do not define. The assistant bundle was regenerated: it lists each snippet's
  Needs and offers the `minimum` form of 20 services, from EVPN-VPWS and BGP L2VPN E-Lines
  to EVPN E-LAN, E-Tree and E-Access local switching.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes Metro as a Service,
  with the four roles of the Device roles table of the
  [JVD datasheet](service_provider/metro_as_a_service/documentation/datasheet.md#device-roles):
  Access Node, Metro Access, Metro Edge Gateway and Multi-Services Edge (13 routers).

### Fixes and maintenance

- **Metro as a Service configurations**: each of the 19
  [service captures](service_provider/metro_as_a_service/configuration/conf) held several
  routers with their CLI prompts. Each service is now a folder with one file per router
  (58 files); every configuration line is unchanged, and the `apply-groups` lines of the
  captures are not part of the files. Eight captures that ended one closing brace short are
  closed. The [JVD README](service_provider/metro_as_a_service/README.md) links the new
  folders.
- **Metro as a Service datasheet**: the combined Access Node / Metro Access row of the
  Device roles table is split into its two roles, and the rows for roles that have no
  configuration in this JVD move to a note below the table, with their text unchanged.
- **Service Generator**: the [portal](https://juniper.github.io/jvd/portal/) Service
  Generator for Metro as a Service renders every service, OS and color exactly as before.
  The snippet bodies it uses, which the rebuilt library no longer carries, are kept in
  [`metro_as_a_service.templates.json`](portal/src/data/generator/metro_as_a_service.templates.json)
  with their provenance, and the generator references them as `template:<id>`. The library
  [README](service_provider/metro_as_a_service/configuration/snips/README.md#service-generator-portal)
  describes how references resolve.

### Known limitations

- The captures hold the service, test and class-of-service groups of each service test.
  Transport, system and chassis configuration is not captured, so the library has no
  transport or device-baseline snippets.
- 31 references are not defined in the capture that uses them (21 communities, 2 filters,
  and the pseudowire-service device capacity and tunnel PIC on the two Multi-Services Edge
  routers). The snippets reproduce them as configured, and the dependency links and the
  assistant bundle list them as not defined. The two filters are defined in another
  service capture of the same router. See the library
  [README](service_provider/metro_as_a_service/configuration/snips/README.md#known-limitations-of-the-published-configurations).
- One Metro Access router holds the E-LAN port-based service twice; both captures are
  reproduced. The attachment circuits face the test equipment, not validated customer
  devices.

### What this means for you

- Build Metro as a Service configurations from snippets that match the published captures
  exactly, with `$VAR` placeholders for deployment values. See the library
  [README](service_provider/metro_as_a_service/configuration/snips/README.md) and
  [variable glossary](service_provider/metro_as_a_service/configuration/snips/_variables.md).
- When building from these snippets, include every `Pair with` entry. For needs that depend
  on your router's configuration, use the Needs list in the JVD AI Assistant bundle, or look
  up your router in [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier snippet and configuration file names no longer resolve;
  use the topic index of the library README and the service folders under
  `configuration/conf/`.

---

### By the numbers

Changes since the earlier November 29 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / Metro as a Service | 170 | 10 | 112 | 45 | 3 |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / Metro as a Service | 51407 | 45761 | +5646 |
| Portal | 34875 | 21960 | +12915 |
| **Total** | **86282** | **67721** | **+18561** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet library (`configuration/snips/`, excluding assistant bundles) | 250 | 10644 |
| Device configurations (one file per router per service; source correction) | 72 | 28636 |
| JVD AI Assistant bundle (with portal copy) | 24 | 24285 |
| Service Generator (`portal/src`) | 4 | 2518 |
| Snippet catalog (`snips.json`, two copies) | 2 | 17203 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 2950 |
| JVD README | 1 | 39 |
| JVD datasheet | 1 | 7 |
| **Total** | **355** | **86282** |

</details>

---

## 2026-11-29

Three snippet libraries now declare the class-of-service rewrite rules that their interfaces
apply, so the dependency links, catalog and assistant bundles list them.

### Fixes and maintenance

- **Rewrite-rule dependencies in three libraries**: a class-of-service interface unit that
  applies a configured rewrite rule (`rewrite-rules { dscp NAME; }`, and likewise `exp`,
  `ieee-802.1` and the other rewrite protocols) now requires the snippet that defines the
  rule. The snippets that gain the requirement:
  - [5-Stage EVPN-VXLAN Data Center](data_center/adc/5stage_evpn_vxlan/configuration/snips): 4;
  - [EWAN Advanced Core and Edge Services](enterprise_wan/ewan_adv_core_edge/configuration/snips): 4;
  - [Low Latency QoS Design for 5G](service_provider/low_latency_queueing/configuration/snips): 16.

  21 of them name the defining snippet in their `Pair with` header. Where more than one
  snippet can define the rule (for example a leaf and a spine variant), the requirement is
  recorded in the library's `_composition.json` with the rule written `protocol/name`, for
  example `dscp/rw1`: each rewrite protocol has its own rule names, so the protocol is part
  of the reference. The built-in rule `default` needs no snippet. The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 14 answers, all
  resolved, and the three assistant bundles list the new Needs. No snippet body, binding or
  peer changed, and no other library's dependencies changed.
- The measurement records (`_bindings.json`, `_peers.json`) of the sixteen rebuilt snippet
  libraries are refreshed: the measuring tools now handle very long lists of literal
  statements in one pass and also recognize rewrite-rule and three-color policer references.
  No other snippet, binding, peer or dependency result changed.

### What this means for you

- When you build from these three libraries, include the rewrite-rule snippet that an
  interface needs, as listed in its `Pair with` header, in the Needs of the JVD AI Assistant
  bundle, or in [`snip-dependencies.json`](portal/public/snip-dependencies.json) for your
  router.
- Pull the latest `main` for the regenerated catalog, dependency links, assistant bundles
  and manifests.

---

### By the numbers

Changes since the November 27 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / 5-Stage EVPN-VXLAN Data Center | 0 | 0 | 0 | 7 | 0 |
| Data Center / AI Data Center Frontend Fabric for Inference | 0 | 0 | 0 | 2 | 0 |
| Data Center / AI/ML Multitenancy Backend | 0 | 0 | 0 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric | 0 | 0 | 0 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 0 | 0 | 0 | 2 | 0 |
| Data Center / EVPN-VXLAN Data Center Interconnect | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 0 | 0 | 0 | 8 | 0 |
| Enterprise WAN / Core and Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Finance | 0 | 0 | 0 | 2 | 0 |
| Optical / DCI over IPoDWDM | 0 | 0 | 0 | 2 | 0 |
| Security / Scale-Out IPsec | 0 | 0 | 0 | 2 | 0 |
| Security / Scale-Out Stateful Firewall and NAT | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Broadband Edge | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Low Latency QoS Design for 5G | 0 | 0 | 0 | 21 | 0 |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 2 | 0 |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / 5-Stage EVPN-VXLAN Data Center | 70 | 6 | +64 |
| Data Center / AI Data Center Frontend Fabric for Inference | 2 | 2 | 0 |
| Data Center / AI/ML Multitenancy Backend | 2 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric | 2 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 2 | 2 | 0 |
| Data Center / EVPN-VXLAN Data Center Interconnect | 2 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 50 | 10 | +40 |
| Enterprise WAN / Core and Edge | 2 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 2 | 2 | 0 |
| Enterprise WAN / Finance | 2 | 2 | 0 |
| Optical / DCI over IPoDWDM | 2 | 2 | 0 |
| Security / Scale-Out IPsec | 2 | 2 | 0 |
| Security / Scale-Out Stateful Firewall and NAT | 2 | 2 | 0 |
| Service Provider / Broadband Edge | 2 | 2 | 0 |
| Service Provider / Low Latency QoS Design for 5G | 84 | 36 | +48 |
| Service Provider / Metro Ethernet Business Services | 3 | 3 | 0 |
| Portal | 665 | 141 | +524 |
| **Total** | **896** | **220** | **+676** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet libraries (`configuration/snips/`, excluding assistant bundles) | 56 | 100 |
| JVD AI Assistant bundle (with portal copy) | 12 | 262 |
| Snippet catalog (`snips.json`, two copies) | 2 | 391 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 143 |
| **Total** | **71** | **896** |

</details>

---

## 2026-11-27

The **Scale-Out IPsec** snippet library is rebuilt with measured dependencies from the six
validated device configurations, and the Config Explorer Roles view now includes it.

### New content

- **[Scale-Out IPsec snippet library](security/scale_out_ipsec/configuration/snips)**: 103
  Junos OS snippets measured from the six published device configurations replace the
  earlier 23 topic snippets. The configurations cover the two SRX4600 Multinode High
  Availability pairs that terminate IKEv2 AutoVPN, the MX304 that distributes IPsec flows
  across them, and the MX304 IPsec initiator gateway that emulates the remote sites. The
  snippets cover:
  - on the SRX4600s: the IKEv2 AutoVPN responder and the IPsec AutoVPN on `st0.1` with
    Multinode High Availability link encryption, the security zones, intra-zone policies
    and global address book (each as a whole), Multinode High Availability with its
    services-redundancy group and activeness probe, the flow and distribution settings,
    and the virtual routers with their eBGP groups to the MX;
  - on the MX304: the Traffic Load Balancer instance for the IKE anycast address with its
    network-monitoring profiles, the filter that redirects that traffic to the
    load-balancer forwarding instance, and the trust, untrust and MNHA virtual routers;
  - on the initiator gateway: the IKEv2 initiator with five gateways, five route-based
    IPsec VPNs and their next-hop service sets on the AMS interface;
  - the routing policies with signal-route conditions and AS-path prepending,
    aggregated Ethernet, VLAN, AMS and tunnel interfaces, loopbacks, LLDP, SNMP and the
    chassis and system settings.

  Security and IKE/IPsec object names stay as in the published design; values that
  differ between devices are `$VAR` placeholders, and every credential (pre-shared keys,
  RADIUS secrets, encrypted passwords, the SNMP community) is a placeholder variable.
  Every active statement in the six configurations is reproduced by a snippet; only
  diagnostic `traceoptions` and deactivated configuration are excluded. Each snippet lists
  the devices it was validated on, its source instance count and, where verified, its
  peer.
- **Scale-Out IPsec dependencies**: 22 snippets list a measured `Pair with` prerequisite
  (for example, an IPsec VPN needs its IKE gateway and tunnel unit, and a service set needs
  its AMS units and IPsec VPN), and 24 snippets carry 32 typed requirements (for example, a
  routing policy needs its signal-route condition or route filter list, and the intra-zone
  security policies need their zone). The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 89 answers for
  this JVD: 75 resolved, and 14 references that the published configurations do not
  define. The assistant bundle was regenerated: it lists each snippet's Needs and offers
  the `minimum` form of 15 services, from the IKE and IPsec AutoVPN responder and the
  initiator VPNs to the Traffic Load Balancer and the scale-out virtual routers.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes Scale-Out IPsec,
  with the three roles of the Device roles table of the
  [JVD datasheet](security/scale_out_ipsec/documentation/datasheet.md#device-roles): the
  MX304 forwarding and load-balancing router, the IPsec initiator gateway and the four
  SRX4600 security gateways.
- **Shared variable glossary**: [`var-glossary.json`](.github/glossary/var-glossary.json)
  gains 6 entries: `$IKE_PSK`, `$MNHA_PROBE_SRC_V4`, `$MNHA_PROBE_DST_V4`,
  `$AMS_MEMBER_IFD`, `$NAME_SERVER_V4` and `$DOMAIN_SEARCH`.

### Fixes and maintenance

- **Credentials in the Scale-Out IPsec configurations**: five of the six
  [published configurations](security/scale_out_ipsec/configuration/conf) carried their
  IKE pre-shared keys and RADIUS secrets in Junos `$9$` form, which is reversible. The 13
  values are replaced by the `"$9$SANITIZED"` placeholder; no other statement changed.
- **Scale-Out IPsec datasheet**: the optional QFX distribution row of the Device roles table
  describes a device that is not part of this JVD; it is now a note below the table, with
  its text unchanged.

### Known limitations

- The MX and the SRX nodes apply the configuration groups `global` and `re0` (all but one
  SRX node also `re1`); the published configurations define none of them (14 references).
  The snippets reproduce the references as configured, and the dependency links and the
  assistant bundle list them as not defined. See the library
  [README](security/scale_out_ipsec/configuration/snips/README.md#known-limitations-of-the-published-configurations).
- The initiator gateway emulates the remote sites of the test bed; its snippets reproduce
  that emulation as configured.
- 53 constructs carry no peer claim (security, IKE/IPsec, Traffic Load Balancer,
  network-monitoring, service-set, SNMP and system constructs, the virtual-router and
  BGP-group eBGP sessions and the aggregated Ethernet interfaces).

### What this means for you

- Build Scale-Out IPsec configurations from snippets that match the published devices
  exactly, with `$VAR` placeholders for deployment values and credentials. See the library
  [README](security/scale_out_ipsec/configuration/snips/README.md) and
  [variable glossary](security/scale_out_ipsec/configuration/snips/_variables.md).
- If you copied credentials from the earlier published configurations, treat them as
  exposed lab values and do not reuse them.
- When building from these snippets, include every `Pair with` entry. For needs that
  depend on your router's configuration, use the Needs list in the JVD AI Assistant
  bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier snippet file names no longer resolve; use the topic
  index in the library
  [README](security/scale_out_ipsec/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundle and manifest.

---

### By the numbers

Changes since the November 26 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Security / Scale-Out IPsec | 109 | 0 | 23 | 20 | 2 |
| Shared variable glossary | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 13 | 1 |
| **Total** | **109** | **0** | **23** | **34** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Security / Scale-Out IPsec | 14386 | 4032 | +10354 |
| Shared variable glossary | 42 | 0 | +42 |
| Portal | 21165 | 4502 | +16663 |
| **Total** | **35593** | **8534** | **+27059** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet library (`configuration/snips/`, excluding assistant bundles) | 134 | 6821 |
| JVD AI Assistant bundle (with portal copy) | 22 | 15268 |
| Snippet catalog (`snips.json`, two copies) | 2 | 12528 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 919 |
| Shared variable glossary (`.github/glossary/var-glossary.json`) | 1 | 42 |
| Device configurations (source correction) | 5 | 13 |
| JVD datasheet | 1 | 2 |
| **Total** | **166** | **35593** |

</details>

---

## 2026-11-26

The **Scale-Out Stateful Firewall and NAT** snippet library is rebuilt with measured
dependencies from the six validated device configurations, and the Config Explorer
Roles view now includes it.

### New content

- **[Scale-Out Stateful Firewall and NAT snippet library](security/scale_out_firewall_nat/configuration/snips)**:
  81 Junos OS snippets measured from the six published device configurations replace
  the earlier 21 topic snippets. The configurations cover the two SRX4600 Multinode High
  Availability pairs, the MX304 that distributes flows across them, and the gateway
  emulator (MX304). The snippets cover:
  - on the SRX4600s: the security zones, security policies, source NAT (NAPT44 and
    NAT64 pools) and NAT64 destination NAT, and the global address book, each as a
    whole; Multinode High Availability with its services-redundancy group, signal-route
    condition and inter-chassis link virtual router;
  - on the MX304: the Traffic Load Balancer instances (IPv4 and IPv6, trust and
    untrust) with their network-monitoring profiles, the filters that redirect traffic
    to the load-balancer forwarding instances, and the trust, untrust and MNHA virtual
    routers with their eBGP groups to the SRX nodes;
  - the routing policies that advertise the NAT pool and firewall prefixes with
    AS-path prepending per node, aggregated Ethernet and VLAN interfaces, loopbacks,
    SNMP and the chassis and system settings.

  Security object names (zones, NAT pools and rule sets, address-book entries,
  policies, Traffic Load Balancer groups and real services) stay as in the published
  design; values that differ between devices are `$VAR` placeholders. Every active
  statement in the six configurations is reproduced by a snippet; only each
  configuration's software version stamp and one diagnostic `traceoptions` block are
  excluded. Each snippet lists the devices it was validated on, its source instance
  count and, where verified, its peer.
- **Scale-Out Stateful Firewall and NAT dependencies**: 16 snippets list a measured
  `Pair with` prerequisite (for example, a load-balancer filter needs its forwarding
  instance, and the NAT and security-policy snippets need the security zones), and 24 snippets carry 35 typed requirements (for example, a routing policy
  needs its signal-route condition or route filter list, and a security policy its
  address-book entry). The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 104 answers
  for this JVD: 86 resolved, and 18 references that the published configurations do
  not define. The assistant bundle was regenerated: it lists each snippet's Needs and
  offers the `minimum` form of 14 services, from source NAT and the security policies
  to the Traffic Load Balancer instances and the scale-out virtual routers.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes Scale-Out
  Stateful Firewall and NAT, with the three roles of the Device roles table of the
  [JVD datasheet](security/scale_out_firewall_nat/documentation/datasheet.md#device-roles):
  the MX304 forwarding and load-balancing router, the four SRX4600 security service
  nodes and the gateway emulator.
- **Shared variable glossary**: [`var-glossary.json`](.github/glossary/var-glossary.json)
  gains 15 entries:
  - Multinode High Availability: `$MNHA_LOCAL_ID`, `$MNHA_PEER_ID`, `$MNHA_PEER_V4`,
    `$MNHA_MONITOR_SRC_V4` and `$MNHA_MONITOR_DST_V4`;
  - NAT and the Traffic Load Balancer: `$NAT_POOL_V4_PFX`, `$REAL_SERVICE_V4` and
    `$REAL_SERVICE_V6`;
  - SNMP: `$SNMP_COMMUNITY` and `$SNMP_TRAP_TARGET_V4`;
  - other: `$ASN_LOCAL`, and the names used earlier by Metro Ethernet Business Services
    and not yet registered: `$CONDITION_NAME`, `$GROUP_A`, `$GROUP_B` and `$GROUP_C`.

### Fixes and maintenance

- **Source correction in the Scale-Out Stateful Firewall and NAT configurations**: each
  of the six [published configurations](security/scale_out_firewall_nat/configuration/conf)
  carried a lab-tool comment line after its version statement. The line is removed; no
  configuration statement changed.

### Known limitations

- Every device applies the configuration groups `global` and `re0` (the MX304s also
  `re1`), and the four MX Traffic Load Balancer instances name `lo0.0` as their
  interface; the published configurations define none of these (18 references). The
  snippets reproduce the references as configured, and the dependency links and the
  assistant bundle list them as not defined. See the library
  [README](security/scale_out_firewall_nat/configuration/snips/README.md#known-limitations-of-the-published-configurations).
- 31 constructs carry no peer claim (security, Traffic Load Balancer, network-monitoring,
  SNMP and system constructs, the virtual-router eBGP sessions and the aggregated
  Ethernet interfaces).

### What this means for you

- Build Scale-Out Stateful Firewall and NAT configurations from snippets that match the
  published devices exactly, with `$VAR` placeholders for deployment values. See the
  library [README](security/scale_out_firewall_nat/configuration/snips/README.md) and
  [variable glossary](security/scale_out_firewall_nat/configuration/snips/_variables.md).
- When building from these snippets, include every `Pair with` entry. For needs that
  depend on your router's configuration, use the Needs list in the JVD AI Assistant
  bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier snippet file names no longer resolve; use the topic
  index in the library
  [README](security/scale_out_firewall_nat/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundle and manifest.

---

### By the numbers

Changes since the November 25 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Security / Scale-Out Stateful Firewall and NAT | 87 | 0 | 21 | 20 | 2 |
| Shared variable glossary | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 13 | 1 |
| **Total** | **87** | **0** | **21** | **34** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Security / Scale-Out Stateful Firewall and NAT | 13422 | 4703 | +8719 |
| Shared variable glossary | 105 | 0 | +105 |
| Portal | 19265 | 5089 | +14176 |
| **Total** | **32792** | **9792** | **+23000** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet library (`configuration/snips/`, excluding assistant bundles) | 110 | 6131 |
| JVD AI Assistant bundle (with portal copy) | 22 | 14738 |
| Snippet catalog (`snips.json`, two copies) | 2 | 10737 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 1081 |
| Shared variable glossary (`.github/glossary/var-glossary.json`) | 1 | 105 |
| Device configurations (source correction) | 6 | 0 |
| **Total** | **142** | **32792** |

</details>

---

## 2026-11-25

Four Data Center snippet libraries now declare the route filter lists that their routing
policies match, so the dependency links, catalog and assistant bundles list them.

### Fixes and maintenance

- **Route filter list dependencies in four Data Center libraries**: a routing policy that
  matches a route filter list (`from route-filter-list NAME`) now requires the snippet
  that defines the list. The snippets that gain the requirement:
  - [Collapsed Data Center Fabric](data_center/adc/collapsed_dc_fabric/configuration/snips): 2;
  - [Collapsed Data Center Fabric with Access Switches](data_center/adc/collapsed_dc_fabric_with_access/configuration/snips): 2;
  - [5-Stage EVPN-VXLAN Data Center](data_center/adc/5stage_evpn_vxlan/configuration/snips): 2;
  - [EVPN-VXLAN Data Center Interconnect](data_center/adc/evpn_vxlan_dci/configuration/snips): 9.

  The [per-router dependency links](portal/public/snip-dependencies.json) gain 66
  answers, all resolved, and the four assistant bundles list the new Needs. No snippet
  body, binding or peer changed, and no other library's dependencies changed.
- The measurement records (`_bindings.json`, `_peers.json`) of the fourteen rebuilt
  snippet libraries are refreshed. No snippet, binding, peer or dependency result changed.

### What this means for you

- When you build from these four libraries, include the route filter list snippet that a
  routing policy needs, as listed in the Needs of the JVD AI Assistant bundle or in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json) for your router.
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundles and manifests.

---

### By the numbers

Changes since the November 23 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / Collapsed Data Center Fabric | 0 | 0 | 0 | 5 | 0 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 0 | 0 | 0 | 5 | 0 |
| Data Center / 5-Stage EVPN-VXLAN Data Center | 0 | 0 | 0 | 5 | 0 |
| Data Center / EVPN-VXLAN Data Center Interconnect | 0 | 0 | 0 | 5 | 0 |
| Data Center / AI Data Center Frontend Fabric for Inference | 0 | 0 | 0 | 2 | 0 |
| Data Center / AI/ML Multitenancy Backend | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Core and Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Finance | 0 | 0 | 0 | 2 | 0 |
| Optical / DCI over IPoDWDM | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Broadband Edge | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Low Latency QoS Design for 5G | 0 | 0 | 0 | 2 | 0 |
| Portal | 0 | 0 | 0 | 11 | 0 |
| **Total** | **0** | **0** | **0** | **51** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / Collapsed Data Center Fabric | 62 | 5 | +57 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 62 | 5 | +57 |
| Data Center / 5-Stage EVPN-VXLAN Data Center | 78 | 5 | +73 |
| Data Center / EVPN-VXLAN Data Center Interconnect | 347 | 9 | +338 |
| Data Center / AI Data Center Frontend Fabric for Inference | 2 | 2 | 0 |
| Data Center / AI/ML Multitenancy Backend | 2 | 2 | 0 |
| Enterprise WAN / Core and Edge | 2 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 2 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 2 | 2 | 0 |
| Enterprise WAN / Finance | 2 | 2 | 0 |
| Optical / DCI over IPoDWDM | 2 | 2 | 0 |
| Service Provider / Metro Ethernet Business Services | 3 | 3 | 0 |
| Service Provider / Broadband Edge | 2 | 2 | 0 |
| Service Provider / Low Latency QoS Design for 5G | 2 | 2 | 0 |
| Portal | 1578 | 64 | +1514 |
| **Total** | **2148** | **109** | **+2039** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet libraries (`configuration/snips/`, excluding assistant bundles) | 32 | 276 |
| JVD AI Assistant bundle (with portal copy) | 16 | 588 |
| Snippet catalog (`snips.json`, two copies) | 2 | 551 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 733 |
| **Total** | **51** | **2148** |

</details>

---

## 2026-11-23

The **EVPN-VXLAN Data Center Interconnect** snippet library is rebuilt with measured
dependencies from the 44 validated device configurations of its three interconnect
scenarios, and the Config Explorer Roles view now includes it.

### New content

- **[EVPN-VXLAN Data Center Interconnect snippet library](data_center/adc/evpn_vxlan_dci/configuration/snips)**:
  269 snippets (117 Junos OS, 152 Junos OS Evolved) measured from the 44 published device
  configurations replace the earlier 13 topic snippets. The configurations cover three
  scenarios, each in its own folder: Over-the-Top between DC1 and DC2, Type 2 seamless
  stitching between DC1 and DC3, and Type 2 + Type 5 seamless stitching between DC1 and
  DC4. The snippets cover the spines (QFX5220-32CD, QFX5120-48Y-8C), border leaves
  (QFX5130-32CD, QFX5700) and leaves (QFX5120-48Y) of DC1, DC2 and DC3, and the DC4 super
  spines (QFX5230-64CD) and POD spines and leaves (QFX5210-64C, QFX5220-32CD,
  QFX5120-48YM, QFX5130-32CD, QFX5130-48C):
  - the eBGP underlay and EVPN overlay groups of each tier, with their tier communities
    and policies;
  - on the DCI gateways: eBGP to the remote gateway over the DCI link, the multihop DCI
    overlay eBGP, the EVPN interconnect with VNI translation and its multihoming peer
    gateways, and MACsec with a static CAK on the DCI interfaces;
  - the VLAN-aware MAC-VRFs (with an EVPN interconnect on the gateways) and the EVPN
    Type 5 VRFs with IRB units, DHCP relay, an EVPN interconnect or eBGP to the external
    router;
  - fabric, loopback, trunk and IRB units, aggregated Ethernet bundles (including
    ESI-LAG) and their member ports;
  - control-plane protection filters, IPv6 router advertisements, LLDP, RSTP and the
    system settings.

  Constructs that match an existing library keep its snippet body and variable names,
  and a construct with the same body on both operating systems is published as an
  identical Junos OS and Junos OS Evolved pair. Every active statement in the 44
  configurations is reproduced by a snippet; only each configuration's software version
  stamp is excluded, and the published configurations contain no traceoptions and no
  deactivated configuration. Each snippet lists the devices it was validated on (by
  scenario folder and file name, for example `dc1-dc2_ott/dc1_borderleaf1_qfx5130-32cd`),
  its source instance count and, where verified, its peer on the other end of a BGP
  session.
- **EVPN-VXLAN Data Center Interconnect dependencies**: 32 snippets list a measured `Pair
  with` prerequisite (for example, a policy needs its tier or DCI community, and the
  control-plane protection filter needs its policer), and 93 snippets carry 128 typed
  requirements. The [per-router dependency links](portal/public/snip-dependencies.json)
  gain 647 answers for this JVD: 608 resolved, and 39 not needed on these routers. The
  assistant bundle was regenerated from the new library. It lists each snippet's Needs
  and offers the `minimum` form of 23 services across the three scenarios: the
  EVPN-VXLAN MAC-VRFs (10 to 50 VLANs, with an EVPN interconnect and VNI translation on
  the DCI gateways), and the EVPN Type 5 VRFs of the leaves and DCI gateways with IRB
  units, DHCP relay, an EVPN interconnect, or eBGP to the external router.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes EVPN-VXLAN Data
  Center Interconnect. It groups the snippets under the twelve roles named in the Device
  roles table of the
  [JVD datasheet](data_center/adc/evpn_vxlan_dci/documentation/datasheet.md#device-roles):
  the DC1 and DC2 spines and border leaves, the ESI and server leaves, the DC1 and DC3
  leaves, and the DC4 super spines and the compute, storage and services POD spines and
  leaves. A device captured in several scenario folders is listed once in its role, with
  the folders it appears in.
- **Shared variable glossary**: [`var-glossary.json`](.github/glossary/var-glossary.json)
  gains 11 entries, all introduced by this library:
  - the DCI sessions: `$DCI_PEER_V4`, `$DCI_LINK_PEER_V4`, `$DCI_LINK_LOCAL_V4` and
    `$ASN_DCI_PEER`;
  - the EVPN interconnect: `$INTERCONNECT_PEER_GW`;
  - MACsec: `$MACSEC_CA`, `$MACSEC_CKN` and `$MACSEC_CAK`;
  - other: `$DHCP_SERVER_V4`, `$MULTIHOP_TTL` and `$PIC_PORT`.

### Fixes and maintenance

- **Source corrections in the EVPN-VXLAN Data Center Interconnect configurations**: two
  sanitized placeholders were incomplete in the
  [published configurations](data_center/adc/evpn_vxlan_dci/configuration/conf):
  - In `dc1-dc2_ott/dc2_borderleaf1_qfx5700`, the MACsec pre-shared key statement
    `cak "secret"` now ends with its semicolon.
  - In 15 configurations (all 14 in `dc1-dc2_ott` and `dc1-dc3_type2_seamless/dc3_leaf2`),
    the `aos_grpc` local certificate carried only a comment. It now carries the
    `"secret";` placeholder used by the same hosts in the other scenario folders.

  No key material is published.
- **Portal**: the role table in the Config Explorer lists each device once per host and
  platform. Libraries whose configurations are not in scenario folders display as before.
  The portal's dependency updates are included.

### Known limitations

- The DC1, DC2 and DC4 fabrics reuse the same IPv6 link addresses, so several underlay
  and overlay groups carry no peer claim. The ESI-LAG bundle, MACsec, the EVPN
  interconnect and the VRF, MAC-VRF and system constructs also carry no peer claim. See
  the library
  [README](data_center/adc/evpn_vxlan_dci/configuration/snips/README.md#known-limitations-of-the-published-configurations).

### What this means for you

- Build EVPN-VXLAN Data Center Interconnect configurations from snippets that match the
  published devices exactly, with `$VAR` placeholders for deployment values. See the
  library [README](data_center/adc/evpn_vxlan_dci/configuration/snips/README.md) and
  [variable glossary](data_center/adc/evpn_vxlan_dci/configuration/snips/_variables.md).
  Render a service on the devices of one scenario.
- When building from these snippets, include every `Pair with` entry. For needs that
  depend on your router's configuration, use the Needs list in the JVD AI Assistant
  bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier EVPN-VXLAN DCI snippet file names no longer resolve;
  use the topic index in the library
  [README](data_center/adc/evpn_vxlan_dci/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundle and manifest.

---

### By the numbers

Changes since the November 22 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / EVPN-VXLAN Data Center Interconnect | 275 | 0 | 13 | 29 | 2 |
| Shared variable glossary | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 16 | 1 |
| **Total** | **275** | **0** | **13** | **46** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / EVPN-VXLAN Data Center Interconnect | 67326 | 2493 | +64833 |
| Shared variable glossary | 77 | 0 | +77 |
| Portal | 114909 | 3129 | +111780 |
| **Total** | **182312** | **5622** | **+176690** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet library (`configuration/snips/`, excluding assistant bundles) | 290 | 30856 |
| JVD AI Assistant bundle (with portal copy) | 21 | 73010 |
| Snippet catalog (`snips.json`, two copies) | 2 | 71562 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 6723 |
| Shared variable glossary (`.github/glossary/var-glossary.json`) | 1 | 77 |
| Device configurations (source corrections) | 15 | 16 |
| JVD datasheet | 1 | 16 |
| Portal application and dependencies | 3 | 52 |
| **Total** | **334** | **182312** |

</details>

---

## 2026-11-22

The **5-Stage EVPN-VXLAN Data Center** snippet library is rebuilt from the fifteen
validated device configurations with measured dependencies, and the Config Explorer
Roles view now includes it.

### New content

- **[5-Stage EVPN-VXLAN Data Center snippet library](data_center/adc/5stage_evpn_vxlan/configuration/snips)**:
  218 snippets (103 Junos OS, 115 Junos OS Evolved) measured from the fifteen published
  device configurations replace the earlier 10 topic snippets. They cover the super
  spines (QFX5230-64CD), the compute, storage and services POD spines (QFX5210-64C,
  QFX5220-32CD) and leaves (QFX5120-48YM, QFX5130-32CD, QFX5130-48C), and the external
  gateway (MX): the dual-stack eBGP underlay and the EVPN overlay groups of each tier with
  their tier communities and policies, fabric, loopback, trunk and IRB units with virtual
  gateway addresses, the ESI-LAG and other aggregated Ethernet bundles and their member
  ports, the VLAN-aware EVPN-VXLAN MAC-VRFs with 51 VLANs and IGMP snooping (with OISM on
  the Junos OS Evolved leaves), the EVPN Type 5 VRFs with IRB units, DHCP relay, or OSPF,
  PIM and OISM, the border leaves' Type 5 VRFs with eBGP to the external gateway, the
  gateway's own OSPF, PIM rendezvous point, eBGP and default routes, class of service
  (classifiers, rewrite rules, schedulers, congestion notification and buffer
  profiles), dynamic load balancing, storm control, control-plane protection filters,
  IPv6 router advertisements, LLDP, RSTP and the system settings. Constructs that match
  an existing library keep its snippet body and variable names, and a construct with the
  same body on both operating systems is published as an identical Junos OS and Junos OS
  Evolved pair. Every active statement on the fifteen devices is reproduced by a snippet;
  only each device's software version stamp is excluded, and the published
  configurations contain no traceoptions and no deactivated configuration. Each snippet
  lists the devices it was validated on, its source instance count and, where verified,
  its peer on the other end of a fabric link or BGP session.
- **5-Stage EVPN-VXLAN Data Center dependencies**: 35 snippets list a measured `Pair
  with` prerequisite (for example a policy needs its tier community, a firewall filter
  its policer, and a class-of-service interface binding its classifier, rewrite rule and
  scheduler map), and 61 snippets carry 83 typed requirements. The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 235 answers
  for this JVD: 229 resolved, and 6 not needed on these routers. The assistant bundle was
  regenerated from the new library: it lists each snippet's Needs and offers the
  `minimum` form of eleven services: the EVPN-VXLAN MAC-VRF with 51 VLANs (with or
  without OISM), and the EVPN Type 5 VRFs of the leaves and border leaves with IRB units,
  DHCP relay, OSPF, PIM and OISM, or eBGP to the external gateway.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes 5-Stage
  EVPN-VXLAN Data Center, grouping its snippets under its eight roles (super spines,
  the compute, storage and services POD spines and leaves, and the external gateway), as
  named in the Device roles table of the
  [JVD datasheet](data_center/adc/5stage_evpn_vxlan/documentation/datasheet.md#device-roles).
- **Shared variable glossary**: [`var-glossary.json`](.github/glossary/var-glossary.json)
  gains 12 entries: seven names that earlier libraries already used (for example
  `$CORE_INTF`, `$VGA` and `$TS_FPC`), and five that this library introduces
  (`$UNDERLAY_PEER_V6`, `$UNDERLAY_LOCAL_V6`, `$IRB_ADDR_V6`, `$PE_PEER_V6` and
  `$DHCP_RELAY_GROUP`).

### Fixes and maintenance

- The measurement records (`_bindings.json`, `_peers.json`) of the twelve snippet
  libraries rebuilt earlier (Metro Ethernet Business Services, Broadband Edge, the four
  Enterprise WAN libraries, DCI over IPoDWDM, Low Latency QoS Design for 5G, the two AI
  data center libraries and the two Collapsed Data Center Fabric libraries) are
  refreshed. No snippet, binding, peer or dependency result changed.

### Known limitations

- A few templates are subsets of others on some devices (for example the leaf DSCP
  rewrite rule inside the spines' larger one); each keeps its own count. The external
  gateway's eBGP group, the ESI-LAG bundle and the VRF, MAC-VRF and system constructs
  carry no peer claim. See the library
  [README](data_center/adc/5stage_evpn_vxlan/configuration/snips/README.md#known-limitations-of-the-published-configurations).

### What this means for you

- Build 5-Stage EVPN-VXLAN Data Center configurations from snippets that match the
  published devices exactly, with `$VAR` placeholders for deployment values; see the
  library [README](data_center/adc/5stage_evpn_vxlan/configuration/snips/README.md) and
  [variable glossary](data_center/adc/5stage_evpn_vxlan/configuration/snips/_variables.md).
- When building from these snippets, include every `Pair with` entry. For needs that
  depend on your router's configuration, use the Needs list in the JVD AI Assistant
  bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier 5-Stage EVPN-VXLAN snippet file names no longer
  resolve; use the topic index in the library
  [README](data_center/adc/5stage_evpn_vxlan/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundle and manifest.

---

### By the numbers

Changes since the November 15 entries, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / 5-Stage EVPN-VXLAN Data Center | 224 | 0 | 10 | 14 | 2 |
| Data Center / Collapsed Data Center Fabric | 0 | 0 | 0 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 0 | 0 | 0 | 2 | 0 |
| Data Center / AI Data Center Frontend Fabric for Inference | 0 | 0 | 0 | 2 | 0 |
| Data Center / AI/ML Multitenancy Backend | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Core and Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Finance | 0 | 0 | 0 | 2 | 0 |
| Optical / DCI over IPoDWDM | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Broadband Edge | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Low Latency QoS Design for 5G | 0 | 0 | 0 | 2 | 0 |
| Shared variable glossary | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 13 | 1 |
| **Total** | **224** | **0** | **10** | **52** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / 5-Stage EVPN-VXLAN Data Center | 42892 | 1935 | +40957 |
| Data Center / Collapsed Data Center Fabric | 2 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 2 | 2 | 0 |
| Data Center / AI Data Center Frontend Fabric for Inference | 2 | 2 | 0 |
| Data Center / AI/ML Multitenancy Backend | 2 | 2 | 0 |
| Enterprise WAN / Core and Edge | 2 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 2 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 2 | 2 | 0 |
| Enterprise WAN / Finance | 2 | 2 | 0 |
| Optical / DCI over IPoDWDM | 2 | 2 | 0 |
| Service Provider / Metro Ethernet Business Services | 3 | 3 | 0 |
| Service Provider / Broadband Edge | 2 | 2 | 0 |
| Service Provider / Low Latency QoS Design for 5G | 2 | 2 | 0 |
| Shared variable glossary | 84 | 0 | +84 |
| Portal | 72184 | 3051 | +69133 |
| **Total** | **115185** | **5011** | **+110174** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet libraries (`configuration/snips/`, excluding assistant bundles) | 260 | 20177 |
| JVD AI Assistant bundle (with portal copy) | 21 | 45598 |
| Snippet catalog (`snips.json`, two copies) | 2 | 46858 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 2467 |
| Shared variable glossary (`.github/glossary/var-glossary.json`) | 1 | 84 |
| JVD datasheet | 1 | 1 |
| **Total** | **286** | **115185** |

</details>

---

## 2026-11-15

The **Collapsed Data Center Fabric with Access Switches** snippet library is rebuilt from
the four validated device configurations with measured dependencies, and the Config
Explorer Roles view now includes it.

### New content

- **[Collapsed Data Center Fabric with Access Switches snippet library](data_center/adc/collapsed_dc_fabric_with_access/configuration/snips)**:
  54 Junos OS snippets measured from the four published device configurations replace the
  earlier 6 topic snippets. They cover the two QFX5120-48Y collapsed-spine leaves and the
  two EX4400-48MP access switches: the interconnect links, the ESI-LAG and other
  aggregated Ethernet bundles and their member ports, trunk, IRB and loopback units, the
  VLAN-aware EVPN-VXLAN MAC-VRF with its 40 VLANs on the leaves and its bridging-only
  counterpart on the access switches, the EVPN Type 5 VRFs with their eBGP sessions to
  the external router, the eBGP underlay and EVPN overlay groups of each switch pair, EVPN
  options, routing policies, communities and route-filter lists, per-packet load
  balancing, LLDP, RSTP, Layer 2 learning telemetry, and the system services including
  gRPC over SSL. Constructs the two libraries share have the same snippet bodies and
  variable names as in the Collapsed Data Center Fabric library. Every active
  statement on the four devices is reproduced by a snippet; the published configurations
  contain no traceoptions, no software version stamp and no deactivated configuration.
  Each snippet lists the devices it was validated on, its source instance count and,
  where verified, its peer on the other switch of the pair.
- **Collapsed Data Center Fabric with Access Switches dependencies**: 1 snippet lists a
  measured `Pair with` prerequisite (a policy needs the `FABRIC_COMMUNITIES` community),
  and 17 snippets carry 21 typed requirements. The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 48 answers for
  this JVD: 46 resolved, and 2 not needed on these routers. The assistant bundle was
  regenerated from the new library: it lists each snippet's Needs and offers the
  `minimum` form of three services, the EVPN-VXLAN MAC-VRF with 40 VLANs on the leaves,
  the bridging MAC-VRF with 40 VLANs on the access switches, and the EVPN Type 5 VRF with
  eBGP to the external router.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes Collapsed Data
  Center Fabric with Access Switches, grouping its snippets under the collapsed-spine leaf
  pair and the access switch pair, as named in the Device roles table of the
  [JVD datasheet](data_center/adc/collapsed_dc_fabric_with_access/documentation/datasheet.md#device-roles),
  which now names the external router below the table, since its configuration is not
  published.

### Known limitations

- The external router the VRFs peer with is not part of the published configurations;
  its side of each eBGP session is not modeled. The local certificate's private key is
  removed from the published configurations; supply your own certificate and key. See
  the library
  [README](data_center/adc/collapsed_dc_fabric_with_access/configuration/snips/README.md#known-limitations-of-the-published-configurations).

### What this means for you

- Build Collapsed Data Center Fabric with Access Switches configurations from snippets
  that match the published devices exactly, with `$VAR` placeholders for deployment
  values; see the library
  [README](data_center/adc/collapsed_dc_fabric_with_access/configuration/snips/README.md)
  and
  [variable glossary](data_center/adc/collapsed_dc_fabric_with_access/configuration/snips/_variables.md).
- When building from these snippets, include every `Pair with` entry. For needs that
  depend on your router's configuration, use the Needs list in the JVD AI Assistant
  bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier Collapsed Data Center Fabric with Access Switches
  snippet file names no longer resolve; use the topic index in the library
  [README](data_center/adc/collapsed_dc_fabric_with_access/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundle and manifest.

---

### By the numbers

Changes since the earlier November 15 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / Collapsed Data Center Fabric with Access Switches | 60 | 0 | 6 | 14 | 2 |
| Portal | 0 | 0 | 0 | 15 | 1 |
| **Total** | **60** | **0** | **6** | **29** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / Collapsed Data Center Fabric with Access Switches | 12813 | 1820 | +10993 |
| Portal | 21467 | 2580 | +18887 |
| **Total** | **34280** | **4400** | **+29880** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet library (`configuration/snips/`, excluding the assistant bundle) | 68 | 5908 |
| JVD AI Assistant bundle (with portal copy) | 21 | 13917 |
| Snippet catalog (`snips.json`, two copies) | 2 | 13912 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 491 |
| Portal dependency updates (`portal/package.json`, `bun.lock`) | 2 | 49 |
| JVD datasheet | 1 | 3 |
| **Total** | **95** | **34280** |

</details>

---

## 2026-11-15

The **Collapsed Data Center Fabric** snippet library is rebuilt from the two validated
device configurations with measured dependencies, and the Config Explorer Roles view now
includes it.

### New content

- **[Collapsed Data Center Fabric snippet library](data_center/adc/collapsed_dc_fabric/configuration/snips)**:
  41 Junos OS snippets measured from the two published device configurations replace the
  earlier 6 topic snippets. They cover the leaf-to-leaf interconnect links, the ESI-LAG
  access bundles toward the servers and their trunk units, IRB and loopback units, the
  VLAN-aware EVPN-VXLAN MAC-VRF with its 40 VLANs, the EVPN Type 5 VRFs with their eBGP
  sessions to the external router, the eBGP underlay and EVPN overlay between the two
  leaves, EVPN options, routing policies, communities and route-filter lists, per-packet
  load balancing and hashing, LLDP, RSTP, Layer 2 learning telemetry, and the system
  services including gRPC over SSL, on QFX5120-48Y collapsed-spine leaves. Every active
  statement on the two devices is reproduced by a snippet except the NETCONF
  `traceoptions`, which are excluded; the published configurations contain no software
  version stamp and no deactivated configuration. Each snippet lists the devices it was
  validated on, its source instance count and, where verified, its peer on the other
  leaf.
- **Collapsed Data Center Fabric dependencies**: 1 snippet lists a measured `Pair with`
  prerequisite (a policy needs the `FABRIC_COMMUNITIES` community), and 11 snippets carry
  14 typed requirements. The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 28 answers for
  this JVD, all resolved. The assistant bundle was regenerated from the new library: it
  lists each snippet's Needs and offers the `minimum` form of two services, the
  EVPN-VXLAN MAC-VRF with 40 VLANs and the EVPN Type 5 VRF with eBGP to the external
  router.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes Collapsed Data
  Center Fabric, grouping its snippets under the collapsed-spine leaf pair, as named in the
  Device roles table of the
  [JVD datasheet](data_center/adc/collapsed_dc_fabric/documentation/datasheet.md#device-roles),
  which now names the external router below the table, since its configuration is not
  published.
- **Shared variable glossary**: [`var-glossary.json`](.github/glossary/var-glossary.json)
  gains 10 entries: the 2 names this library introduces, and 8 names that earlier
  libraries established.

### Known limitations

- The external router the VRFs peer with is not part of the published configurations;
  its side of each eBGP session is not modeled. The local certificate's private key is
  removed from the published configurations; supply your own certificate and key. See
  the library
  [README](data_center/adc/collapsed_dc_fabric/configuration/snips/README.md#known-limitations-of-the-published-configurations).

### What this means for you

- Build Collapsed Data Center Fabric configurations from snippets that match the
  published devices exactly, with `$VAR` placeholders for deployment values; see the
  library [README](data_center/adc/collapsed_dc_fabric/configuration/snips/README.md) and
  [variable glossary](data_center/adc/collapsed_dc_fabric/configuration/snips/_variables.md).
- When building from these snippets, include every `Pair with` entry. For needs that
  depend on your router's configuration, use the Needs list in the JVD AI Assistant
  bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier Collapsed Data Center Fabric snippet file names no
  longer resolve; use the topic index in the library
  [README](data_center/adc/collapsed_dc_fabric/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundle and manifest.

---

### By the numbers

Changes since the November 14 entries, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / Collapsed Data Center Fabric | 47 | 0 | 6 | 14 | 2 |
| Shared variable glossary | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 13 | 1 |
| **Total** | **47** | **0** | **6** | **28** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / Collapsed Data Center Fabric | 7497 | 1635 | +5862 |
| Shared variable glossary | 70 | 0 | +70 |
| Portal | 12840 | 2962 | +9878 |
| **Total** | **20407** | **4597** | **+15810** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet library (`configuration/snips/`, excluding the assistant bundle) | 55 | 3349 |
| JVD AI Assistant bundle (with portal copy) | 21 | 8399 |
| Snippet catalog (`snips.json`, two copies) | 2 | 8291 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 295 |
| Shared variable glossary (`.github/glossary/var-glossary.json`) | 1 | 70 |
| JVD datasheet | 1 | 3 |
| **Total** | **81** | **20407** |

</details>

---

## 2026-11-14

The **AI Data Center Frontend Fabric for Inference** and **AI/ML Multitenancy Backend**
snippet libraries are rebuilt from their validated device configurations with measured
dependencies, the Config Explorer Roles view now includes both, and the published leaf3
configuration of the inference frontend is corrected so that its links to spine2 use
spine2's subnets.

### New content

- **[AI Data Center Frontend Fabric for Inference snippet library](data_center/aidc/aiml_inference_frontend/configuration/snips)**:
  35 Junos OS Evolved snippets measured from the six published device configurations
  replace the earlier 16 topic snippets. They cover the 3-stage Clos fabric links and port
  breakouts, loopback and IRB interfaces, the server access ports and the cluster VLAN,
  the leaf and spine eBGP underlay groups with BFD and their fabric-tier export policies,
  per-packet load balancing with ECMP fast reroute, LLDP, RSTP, Layer 2 learning
  telemetry, and the gRPC service over SSL in the management instance, on QFX5130-32CD
  leaves and QFX5220-32CD spines. Every active statement on the six devices is reproduced
  by a snippet except each device's software version stamp, which is excluded; the
  published configurations contain no `traceoptions` and no deactivated configuration.
- **[AI/ML Multitenancy Backend snippet library](data_center/aidc/aiml_multitenancy_backend/configuration/snips)**:
  56 Junos OS Evolved snippets measured from the eight published device configurations
  replace the earlier 23 topic snippets. They cover the 3-stage Clos fabric links and
  port breakouts, GPU server links, loopback and IRB units, the per-tenant EVPN Type 5
  VRFs, the eBGP underlay and EVPN overlay groups with BFD and their tier-tagging export
  policies, the lossless RoCEv2 class of service (DSCP classifier, forwarding classes,
  PFC and congestion notification, ECN schedulers, shared and dedicated buffers), hash
  keys and dynamic load balancing in flowlet mode, IPv6 router advertisements, LLDP,
  RSTP, Layer 2 learning telemetry, and the NETCONF and gRPC services, on QFX5240-64OD
  leaves and spines. Every active statement on the eight devices is reproduced by a
  snippet; the published configurations contain no software version stamp, no
  `traceoptions` and no deactivated configuration, so nothing is excluded.
- **Dependencies**: in the inference frontend library, 2 snippets list a measured
  `Pair with` prerequisite (the fabric-tier export policies need the
  `FROM_SPINE_FABRIC_TIER` community) and 7 snippets carry 7 typed requirements; in the
  multitenancy backend library, 7 snippets list one (the tier-tagging policies need their
  tier communities; the scheduler map, classifier and interface binding need the
  class-of-service objects they name) and 13 snippets carry 15 typed requirements. The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 102 answers
  (30 and 72), all resolved. Each snippet lists the devices it was validated on, its
  source instance count and, where verified, its peer on another device. Both assistant
  bundles were regenerated from the new libraries: they list each snippet's Needs and
  offer the `minimum` form of their services (the inference frontend's cluster VLAN with
  its IRB gateway; the multitenancy backend's tenant VRF with two or with four GPU server
  links).
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes both JVDs,
  grouping their snippets under Leaf and Spine, as named in the Device roles tables of
  the
  [inference frontend datasheet](data_center/aidc/aiml_inference_frontend/documentation/datasheet.md#device-roles),
  which now describes the client-facing and GPU-facing leaves in one Leaf row, and the
  [multitenancy backend datasheet](data_center/aidc/aiml_multitenancy_backend/documentation/datasheet.md#device-roles),
  whose roles section is now titled Device roles.
- **Shared variable glossary**: [`var-glossary.json`](.github/glossary/var-glossary.json)
  gains 29 entries: the 14 names these libraries introduce, and 15 names that earlier
  libraries established.

### Fixes and maintenance

- **AI Inference Frontend leaf3 configuration**: leaf3's two links to spine2 carried
  10.0.5.45/31 and 10.0.5.47/31, which are not the subnets spine2 configures toward
  leaf3, so leaf3's eBGP underlay sessions to spine2 could not establish. The links now
  carry 10.0.5.41/31 and 10.0.5.43/31, the local addresses leaf3's BGP configuration
  already uses, and the first link's description names spine2's et-0/0/4.

### Known limitations

- **AI Data Center Frontend Fabric for Inference**: leaf3 carries no
  `management-instance` statement; the other devices do. See the library
  [README](data_center/aidc/aiml_inference_frontend/configuration/snips/README.md#known-limitations-of-the-published-configurations).
- **AI/ML Multitenancy Backend**: the published configurations number the eBGP underlay
  with IPv4 /31 addresses; the design documentation describes an IPv6 link-local
  (unnumbered) underlay. The leaves carry IRB units that no VLAN or routing instance
  references. See the library
  [README](data_center/aidc/aiml_multitenancy_backend/configuration/snips/README.md#known-limitations-of-the-published-configurations).
- In both JVDs the local certificate's key is sanitized in the published
  configurations; supply your own certificate and key.

### What this means for you

- Build AI Data Center Frontend Fabric for Inference and AI/ML Multitenancy Backend
  configurations from snippets that match the published devices exactly, with `$VAR`
  placeholders for deployment values; see each library's README and variable glossary
  ([inference frontend](data_center/aidc/aiml_inference_frontend/configuration/snips/_variables.md),
  [multitenancy backend](data_center/aidc/aiml_multitenancy_backend/configuration/snips/_variables.md)).
- When building from these snippets, include every `Pair with` entry. For needs that
  depend on your router's configuration, use the Needs list in the JVD AI Assistant
  bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- If you used leaf3's spine2-facing addresses from an earlier copy of the inference
  frontend configuration, use 10.0.5.41/31 and 10.0.5.43/31.
- Links or bookmarks to the earlier snippet file names of either JVD no longer resolve;
  use the topic index in each library README
  ([inference frontend](data_center/aidc/aiml_inference_frontend/configuration/snips/README.md#topic-index),
  [multitenancy backend](data_center/aidc/aiml_multitenancy_backend/configuration/snips/README.md#topic-index)).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundles and manifests.

---

### By the numbers

Changes since the earlier November 14 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / AI Data Center Frontend Fabric for Inference | 41 | 0 | 16 | 15 | 2 |
| Data Center / AI/ML Multitenancy Backend | 62 | 0 | 23 | 14 | 2 |
| Shared variable glossary | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 23 | 2 |
| **Total** | **103** | **0** | **39** | **53** | **6** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / AI Data Center Frontend Fabric for Inference | 4644 | 2754 | +1890 |
| Data Center / AI/ML Multitenancy Backend | 7733 | 3820 | +3913 |
| Shared variable glossary | 203 | 0 | +203 |
| Portal | 19974 | 7459 | +12515 |
| **Total** | **32554** | **14033** | **+18521** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet libraries (`configuration/snips/`, excluding the assistant bundles) | 146 | 6065 |
| JVD AI Assistant bundles (with portal copies) | 42 | 12836 |
| Snippet catalog (`snips.json`, two copies) | 2 | 12391 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 1053 |
| Device configurations (`configuration/conf/`) | 1 | 3 |
| Shared variable glossary (`.github/glossary/var-glossary.json`) | 1 | 203 |
| JVD datasheets | 2 | 3 |
| **Total** | **195** | **32554** |

</details>

---

## 2026-11-14

Private keys are removed from the published configurations of three data center JVDs.

### Fixes and maintenance

- **Data center configurations**: the published configurations of
  [Collapsed Data Center Fabric](data_center/adc/collapsed_dc_fabric/configuration/conf),
  [Collapsed Data Center Fabric with Access Switches](data_center/adc/collapsed_dc_fabric_with_access/configuration/conf)
  and [EVPN-VXLAN Data Center sFlow with Juniper Apstra](data_center/adc/evpn_vxlan_sflow_apstra/configuration/set)
  carried the private key of the Apstra gRPC local certificate (`security certificates
  local aos_grpc`). Each key is replaced with the `<REMOVED>` placeholder; the
  certificate itself is unchanged. No snippet library, assistant bundle or portal file
  contained a key.

### What this means for you

- Do not use certificate keys from earlier copies of these configurations. Supply your
  own certificate and key for the gRPC service.
- Pull the latest `main`.

### By the numbers

Changes since the November 13 entries, excluding this changelog: 23 lines in 23 files
(one line each).

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / Collapsed Data Center Fabric | 0 | 0 | 0 | 2 | 0 |
| Data Center / Collapsed Data Center Fabric with Access Switches | 0 | 0 | 0 | 4 | 0 |
| Data Center / EVPN-VXLAN Data Center sFlow with Juniper Apstra | 0 | 0 | 0 | 17 | 0 |
| **Total** | **0** | **0** | **0** | **23** | **0** |

---

## 2026-11-13

The **Low Latency QoS Design for 5G** snippet library is rebuilt from the thirteen
validated device configurations with measured dependencies, the Config Explorer Roles
view now includes it, and the shared variable glossary gains the names used by the three
most recent libraries.

### New content

- **[Low Latency QoS Design for 5G snippet library](service_provider/low_latency_queueing/configuration/snips)**:
  215 snippets (84 Junos, 131 Junos Evolved) measured from the thirteen published device
  configurations replace the earlier 70 topic snippets. They cover the eight-class CoS
  model (forwarding classes, schedulers, classifiers, rewrite rules and their bindings on
  interfaces and units), multifield filters, IS-IS segment routing, BGP labeled unicast,
  VPN and EVPN groups across the two autonomous systems, MPLS, Ethernet CFM, EVPN-VPWS
  and flexible cross-connect, L2 circuits, EVPN-ELAN, BGP-VPLS and L3VPN instances, on
  ACX7024, ACX7100-48L, ACX7100-32C, ACX7509, PTX10001-36MR, MX204, MX480, MX304 and
  QFX5210 platforms. Every active statement on the thirteen devices is reproduced by a
  snippet; the published configurations contain no `traceoptions` and no deactivated
  configuration, so nothing is excluded. Each snippet lists the devices it was validated
  on, its source instance count and, where verified, its peer on another device.
- **Low Latency QoS dependencies**: 52 snippets list a measured `Pair with`
  prerequisite, and 57 snippets carry 69 typed requirements. The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 184 answers
  for this JVD, each resolved (180) or not needed on its router (4). The assistant bundle
  was regenerated from the new library: it lists each snippet's Needs and offers the
  `minimum` form of ten services.
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes Low Latency QoS
  Design for 5G, grouping its snippets under Access Node / Cell Site Router, Aggregation
  (hub site and helper routers), Core Router, Services Aggregation Gateway and O-DU
  switch, as named in the Device roles table of the
  [JVD datasheet](service_provider/low_latency_queueing/documentation/datasheet.md#device-roles),
  which now matches the published devices.
- **Shared variable glossary**: [`var-glossary.json`](.github/glossary/var-glossary.json)
  gains 43 entries: the names this library introduces, and names the EWAN Advanced Core
  and Edge Services and DCI over IPoDWDM libraries introduced earlier.

### Fixes and maintenance

- **Low Latency QoS configurations**: the published ag2_1, ag3_1 and du configurations no
  longer begin with the command used to capture them (`show configuration | no-more`),
  which was not configuration.

### Known limitations

- The L3VPN instances' eBGP peers and the attachment circuits face a test traffic
  generator, and the du switch stands in for the O-DU side. The family ccc multifield
  filters match the MAC addresses of the lab endpoints; replace them for a deployment.
  The sag loopback carries the same ISO address as cr2. See the library
  [README](service_provider/low_latency_queueing/configuration/snips/README.md#known-limitations-of-the-published-configurations).

### What this means for you

- Build Low Latency QoS Design for 5G configurations from snippets that match the
  published devices exactly, with `$VAR` placeholders for deployment values; see the
  library [README](service_provider/low_latency_queueing/configuration/snips/README.md)
  and [variable glossary](service_provider/low_latency_queueing/configuration/snips/_variables.md).
- When building from these snippets, include every `Pair with` entry. For needs that
  depend on your router's configuration, use the Needs list in the JVD AI Assistant
  bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier Low Latency QoS snippet file names no longer
  resolve; use the topic index in the library
  [README](service_provider/low_latency_queueing/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundle and manifest.

---

### By the numbers

Changes since the earlier November 13 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / Low Latency QoS Design for 5G | 216 | 5 | 65 | 17 | 2 |
| Shared variable glossary | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 13 | 1 |
| **Total** | **216** | **5** | **65** | **31** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / Low Latency QoS Design for 5G | 26611 | 7602 | +19009 |
| Shared variable glossary | 301 | 0 | +301 |
| Portal | 42574 | 10185 | +32389 |
| **Total** | **69486** | **17787** | **+51699** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet libraries (`configuration/snips/`, excluding assistant bundles) | 288 | 12851 |
| JVD AI Assistant bundles (with portal copies) | 21 | 27636 |
| Snippet catalog (`snips.json`, two copies) | 2 | 26817 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 1879 |
| Device configurations (`configuration/conf/`) | 3 | 0 |
| Shared variable glossary (`.github/glossary/var-glossary.json`) | 1 | 301 |
| JVD datasheet | 1 | 2 |
| **Total** | **317** | **69486** |

</details>

---

## 2026-11-13

The **DCI over IPoDWDM** snippet library is rebuilt from the three validated router
configurations with measured dependencies, and the Config Explorer Roles view now
includes it.

### New content

- **[DCI over IPoDWDM snippet library](optical/dci_over_ipodwdm/configuration/snips)**:
  49 snippets (23 Junos, 26 Junos Evolved) measured from the three published router
  configurations replace the earlier 9 transport-only snippets. They cover the 400G
  coherent optics and DWDM core aggregates, OSPF with traffic engineering, RSVP and the
  MPLS LSP mesh, iBGP for VPNv4 routes, the 100 L3VPN routing instances on each router,
  and system settings, on PTX10001-36MR, MX304 and ACX7100-48L platforms. Every active
  statement on the three routers is reproduced by a snippet; the published
  configurations contain no `traceoptions` and no deactivated configuration, so nothing
  is excluded. Each snippet lists the devices it was validated on and its source
  instance count.
- **DCI over IPoDWDM dependencies**: 10 snippets carry 12 typed requirements, for
  example an L3VPN routing instance needs its customer-facing logical interface and the
  forwarding-table export needs its load-balance policy. Each refers to its object
  through a `$VAR` value, so no snippet needs a fixed `Pair with` prerequisite. The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 18 answers
  for this JVD, all resolved. The assistant bundle was regenerated from the new library:
  it lists each snippet's Needs, ships `MANIFEST.json` and `TIERS.md`, and offers the
  `minimum` form (the L3VPN routing instance itself).
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes DCI over
  IPoDWDM, grouping its snippets under DCI Edge, as named in the new Device roles table
  of the [JVD datasheet](optical/dci_over_ipodwdm/documentation/datasheet.md#device-roles).

### Fixes and maintenance

- The measurement records (`_bindings.json`, `_peers.json`) of the Metro Ethernet
  Business Services, Broadband Edge and four Enterprise WAN snippet libraries are
  refreshed. No snippet, binding, peer or dependency result changed.

### Known limitations

- The published dci2 configuration carries a malformed `ae12` address
  (`10.12..1.2/30`), and dci3 uses 11.1.1.x addresses while dci1 and dci2 address it as
  10.1.1.3. The snippets reproduce each router as configured. The MPLS snippet carries
  all 200 LSPs of a router, the validated scale configuration. See the library
  [README](optical/dci_over_ipodwdm/configuration/snips/README.md#known-limitations-of-the-published-configurations).

### What this means for you

- Build DCI over IPoDWDM configurations from snippets that match the published routers
  exactly, with `$VAR` placeholders for deployment values; see the library
  [README](optical/dci_over_ipodwdm/configuration/snips/README.md) and
  [variable glossary](optical/dci_over_ipodwdm/configuration/snips/_variables.md).
- For needs that depend on your router's configuration, use the Needs list in the JVD
  AI Assistant bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Links or bookmarks to the earlier DCI over IPoDWDM snippet file names no longer
  resolve; use the topic index in the library
  [README](optical/dci_over_ipodwdm/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundle and manifest.

---

### By the numbers

Changes since the November 10 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 2 | 0 |
| Service Provider / Broadband Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Core and Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Finance | 0 | 0 | 0 | 2 | 0 |
| Optical / DCI over IPoDWDM | 55 | 0 | 9 | 16 | 3 |
| Portal | 0 | 0 | 0 | 13 | 1 |
| **Total** | **55** | **0** | **9** | **41** | **4** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 3 | 3 | 0 |
| Service Provider / Broadband Edge | 2 | 2 | 0 |
| Enterprise WAN / Core and Edge | 2 | 2 | 0 |
| Enterprise WAN / Advanced Core and Edge Services | 2 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 2 | 2 | 0 |
| Enterprise WAN / Finance | 2 | 2 | 0 |
| Optical / DCI over IPoDWDM | 9833 | 1972 | +7861 |
| Portal | 15243 | 3404 | +11839 |
| **Total** | **25089** | **5389** | **+19700** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet libraries (`configuration/snips/`, excluding assistant bundles) | 78 | 4657 |
| JVD AI Assistant bundles (with portal copies) | 22 | 10442 |
| Snippet catalog (`snips.json`, two copies) | 2 | 9781 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 183 |
| JVD README and datasheet | 2 | 26 |
| **Total** | **105** | **25089** |

</details>

---

## 2026-11-10

The **Enterprise WAN: Advanced Core and Edge Services** snippet library is rebuilt from
the eight validated device configurations with measured dependencies, and the
**Enterprise WAN: Core and Edge** library now declares its measured dependencies. The
**JVD AI Assistant** bundles say what a snippet uses that its validated configuration
never defines.

### New content

- **[Enterprise WAN: Advanced Core and Edge Services snippet library](enterprise_wan/ewan_adv_core_edge/configuration/snips)**:
  186 snippets (79 Junos, 107 Junos Evolved) measured from the eight published device
  configurations replace the earlier 51 topic snippets. They cover EVPN-VPWS, EVPN
  flexible cross-connect, EVPN-ELAN and EVPN Type 5 routing instances, the OSPF,
  segment routing, LDP and MPLS core, iBGP with route reflectors, firewall filters and
  flow routes, and the class-of-service model, on MX304, MX10004, MX480, ACX7509,
  ACX7100-48L, PTX10003 and PTX10001-36MR platforms. Every active statement on the
  eight devices is reproduced by a snippet except `traceoptions`, which are recorded as
  excluded with their source locations. Each snippet lists the devices it was validated
  on, its source instance count and, where verified, its peer on another device.
- **Advanced Core and Edge Services dependencies**: 19 snippets list a measured
  `Pair with` prerequisite, and 55 snippets carry 71 typed requirements. The
  [per-router dependency links](portal/public/snip-dependencies.json) gain 131 answers
  for this JVD, each resolved (123) or not needed on its router (8). The assistant
  bundle was regenerated from the new library: it lists each snippet's Needs and offers
  the `minimum` form (the service instance itself).
- **Device roles in the Config Explorer**: the Roles view of the
  [Config Explorer](https://juniper.github.io/jvd/portal/) now includes Advanced Core and
  Edge Services, grouping its snippets under WAN Edge (PE), Core / P router and L2-mode
  helper switch, as named in the JVD datasheet.
- **Core and Edge dependencies**: 16 snippets in the
  [Core and Edge library](enterprise_wan/ewan_core_edge/configuration/snips) gain
  measured `Pair with` prerequisites (26 entries); existing entries are kept. The
  per-router dependency links gain 131 answers for this JVD: 114 resolved, 5 not needed
  and 12 for objects the validated configuration references but never defines. The
  assistant bundle lists each snippet's Needs and ships `MANIFEST.json`. A new
  [`evo/groups/rest-api.conf`](enterprise_wan/ewan_core_edge/configuration/snips/evo/groups/rest-api.conf)
  snippet covers the REST API configuration group applied on wanedge4.
- **Not included in the JVD AI Assistant**: some validated configurations reference an
  object they never define, for example a VRF that lists interface units no
  `interfaces` stanza creates. The assistants for Metro Ethernet Business Services,
  Broadband Edge and the four Enterprise WAN JVDs with snippet libraries deliver such a
  snippet as validated, state what is not included and why, never write that
  configuration themselves, and give a link to report it. In Core and Edge, 9 snippets
  carry a **Not included** block: the NG-MVPN VRF access units and a few LDP and Layer 2
  circuit units.

### Fixes and maintenance

- **Core and Edge loopbacks**: the published ce1 and p1 configurations define
  `lo0 unit 0` again. The loopback was in a configuration group that had not been
  carried into the published files.
- A routine portal dependency update.

### Known limitations

- The published Advanced Core and Edge Services configurations carry no MACsec, and
  enable `hierarchical-scheduler` on one port each of wanedge1 and wanedge2 without
  schedulers or traffic-control profiles, so no MACsec or HQoS snippet is offered. See
  the library [README](enterprise_wan/ewan_adv_core_edge/configuration/snips/README.md#scope).

### What this means for you

- Build Advanced Core and Edge Services configurations from snippets that match the
  published devices exactly, with `$VAR` placeholders for deployment values; see the
  library [README](enterprise_wan/ewan_adv_core_edge/configuration/snips/README.md) and
  [variable glossary](enterprise_wan/ewan_adv_core_edge/configuration/snips/_variables.md).
- When building from Core and Edge or Advanced Core and Edge Services snippets, include
  every `Pair with` entry. For needs that depend on your router's configuration, use the
  Needs list in the JVD AI Assistant bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- When an assistant reports that something is not included, supply that object from
  your own design, and use the link it gives to report the gap.
- Links or bookmarks to the earlier Advanced Core and Edge Services snippet file names
  no longer resolve; use the topic index in the library
  [README](enterprise_wan/ewan_adv_core_edge/configuration/snips/README.md#topic-index).
- Pull the latest `main` for the regenerated catalog, dependency links, assistant
  bundles and manifests.

---

### By the numbers

Changes since the November 6 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 3 | 0 |
| Service Provider / Broadband Edge | 0 | 0 | 0 | 3 | 0 |
| Enterprise WAN / Core and Edge | 2 | 0 | 0 | 32 | 2 |
| Enterprise WAN / Advanced Core and Edge Services | 190 | 2 | 49 | 13 | 2 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 3 | 0 |
| Enterprise WAN / Finance | 0 | 0 | 0 | 3 | 0 |
| Portal | 1 | 0 | 0 | 33 | 2 |
| **Total** | **193** | **2** | **49** | **90** | **6** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 30 | 4 | +26 |
| Service Provider / Broadband Edge | 30 | 4 | +26 |
| Enterprise WAN / Core and Edge | 8051 | 205 | +7846 |
| Enterprise WAN / Advanced Core and Edge Services | 22305 | 6012 | +16293 |
| Enterprise WAN / Data Center Edge | 30 | 4 | +26 |
| Enterprise WAN / Finance | 30 | 4 | +26 |
| Portal | 48495 | 9365 | +39130 |
| **Total** | **78971** | **15598** | **+63373** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Snippet libraries (`configuration/snips/`, excluding assistant bundles) | 268 | 11956 |
| JVD AI Assistant bundles (with portal copies) | 59 | 37060 |
| Snippet catalog (`snips.json`, two copies) | 2 | 27168 |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 2711 |
| Device configurations (`configuration/conf/`) | 2 | 18 |
| Portal dependencies (`package.json`, `bun.lock`) | 2 | 58 |
| **Total** | **334** | **78971** |

</details>

---

## 2026-11-06

Snippet dependencies in the **Metro Ethernet Business Services** and **Enterprise WAN:
Finance** libraries are now measured from the validated device configurations, and the
**JVD AI Assistant** bundles for four JVDs list each snippet's configuration-dependent
needs. New checks keep snippet headers, the published catalog and the dependency data
consistent.

### New content

- **Measured `Pair with` prerequisites**: the `Pair with` headers in
  [Metro Ethernet Business Services](service_provider/metro_ethernet_business_services/configuration/snips)
  and [Enterprise WAN: Finance](enterprise_wan/ewan_finance/configuration/snips) now
  list prerequisites taken from the validated configurations. 30 entries were added
  where a referenced object has exactly one provider on every router that uses the
  snippet, and 12 were removed where the target is not the provider on every router in
  the snippet's `Seen on`; the typed requirements carry those needs with every
  provider. 12 snippets that said `Pair with: none` now list their prerequisites.
  Metro Ethernet Business Services has 496 `Pair with` entries (was 476) and Finance
  has 59 (was 61). 31 snippet headers changed; no snippet bodies changed.
- **Simpler typed requirements**: 86 typed requirements that repeated a
  single-provider `Pair with` entry were removed. Metro Ethernet Business Services has
  568 (was 598), Broadband Edge 49 (was 86), Enterprise WAN: Data Center Edge 36 (was
  42) and Enterprise WAN: Finance 37 (was 50). The
  [per-router dependency links](portal/public/snip-dependencies.json) were regenerated:
  2,178 answers, each resolved or not needed on its router.
- **Needs in the JVD AI Assistant**: the snippet bundles for Metro Ethernet Business
  Services, Broadband Edge, Enterprise WAN: Data Center Edge and Enterprise WAN: Finance
  list each snippet's typed requirements under it as **Needs**: the object kind, the
  names it applies to, whether it is always required or depends on the router's
  configuration, and the snippets that provide it. That is 690 Needs entries (568, 49,
  36 and 37). Each assistant prompt treats the list as part of the dependencies to
  supply.

### Contract and checks

- **`Pair with: none` clarified**: in the [snippet contract](.github/SNIP-CONTRACT.md),
  `none` means the snippet has no fixed or variant entries. Typed requirements are
  published in the catalog, so `none` alone does not mean a snippet has no
  requirements.
- **Headers must match the catalog**: the Snip contract workflow checks every
  snippet's `Pair with` entries against `portal/public/snips.json` across all 1,640
  snippets. A header changed without regenerating the catalog fails the check.

### What this means for you

- When building from Metro Ethernet Business Services or Enterprise WAN: Finance
  snippets, include every `Pair with` entry: each is a prerequisite measured on the
  validated routers.
- For needs that depend on your router's configuration, use the Needs list in the JVD
  AI Assistant bundle, or look up your router in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- Pull the latest `main` for the regenerated catalog, tiers, assistant bundles and
  manifests.

---

### By the numbers

Changes since the November 3 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 36 | 0 |
| Service Provider / Broadband Edge | 0 | 0 | 0 | 7 | 0 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 7 | 0 |
| Enterprise WAN / Finance | 0 | 0 | 0 | 8 | 0 |
| Portal | 0 | 0 | 0 | 26 | 0 |
| Repository (contract and CI) | 1 | 0 | 0 | 2 | 0 |
| **Total** | **1** | **0** | **0** | **86** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 1586 | 1141 | +445 |
| Service Provider / Broadband Edge | 192 | 1416 | -1224 |
| Enterprise WAN / Data Center Edge | 173 | 210 | -37 |
| Enterprise WAN / Finance | 141 | 434 | -293 |
| Portal | 3067 | 9591 | -6524 |
| Repository (contract and CI) | 57 | 1 | +56 |
| **Total** | **5216** | **12793** | **-7577** |

</details>

---

## 2026-11-03

The portal now publishes **per-router snippet dependency links** for the four JVDs
whose snippet libraries carry typed dependencies, and the portal build checks that
they match the published snippet catalog.

### New content

- **Per-router dependency links**: [`portal/public/snip-dependencies.json`](portal/public/snip-dependencies.json)
  records, for each snippet with typed requirements, each router in its `Seen on` list
  and each requirement, the snippets that router's validated configuration uses to
  meet it. It holds 2,579 answers: Metro Ethernet Business Services 2,137, Broadband
  Edge 271, Enterprise WAN: Finance 92 and Enterprise WAN: Data Center Edge 79. Every
  requirement resolves or is not needed on its router. A requirement met through a
  fixed `Pair with` or variant dependency names that dependency, and the ESI LAG member
  needs on the Data Center Edge leaf switches resolve to `ifd-lag-member-ether`. The
  JVD MCP Server reads the same file.
- **Metro Ethernet Business Services VRF IRBs**: on MSE1 and MSE2 the VRF IRB
  interfaces are gateways of top-level bridge domains. The Junos `ri-l3vpn-irb` snippet
  now carries the same IRB-service requirement as its Junos Evolved form and resolves
  to `bridge-domain-irb` on those routers. No snippet bodies or headers changed.

### Fixes and maintenance

- The portal build stops when the dependency links were built from a different
  snippet catalog, so the two are always published together.
- Portal dependencies moved to patched releases for three advisories (`zod`,
  `source-map-js` and `minimatch`), plus a routine dependency update.

### What this means for you

- To see which snippets a validated router used for a requirement, look up the
  snippet, router and requirement in
  [`snip-dependencies.json`](portal/public/snip-dependencies.json).
- If you generate Metro Ethernet Business Services L3VPN configurations for MSE1 or
  MSE2, include `bridge-domain-irb` for the VRF IRB interfaces.

---

### By the numbers

Changes since the October 28 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 4 | 0 |
| Portal | 1 | 0 | 0 | 7 | 0 |
| Repository (CI) | 0 | 0 | 0 | 2 | 0 |
| **Total** | **1** | **0** | **0** | **13** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 100 | 4 | +96 |
| Portal | 26642 | 50 | +26592 |
| Repository (CI) | 24 | 6 | +18 |
| **Total** | **26766** | **60** | **+26706** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Per-router dependency links (`portal/public/snip-dependencies.json`) | 1 | 26448 |
| Snippet catalog (`snips.json`, two copies) | 2 | 101 |
| Composition matrix, manifest, tiers and assistant bundle (with portal copies) | 7 | 153 |
| Portal dependencies (`package.json`, `bun.lock`) | 2 | 40 |
| CI and qualification policy (`.github`) | 2 | 24 |
| **Total** | **14** | **26766** |

</details>

---

## 2026-10-28

The portal's fifth journey stage is renamed **Automate**, and the **Metro Ethernet
Business Services** composition matrix now matches the snippets and the generated
tiers.

### Changes

- **Portal**: the fifth stage of the portal journey is **Automate** (was Deploy). It
  introduces the JVD MCP Server, which brings validated JVD knowledge into an AI
  assistant and does not deploy configuration. Existing `#mcp` links keep working.
- **Metro Ethernet Business Services composition matrix**: device applicability for
  all 17 service forms now comes only from their entry snippets' `Seen on` rows; the
  per-form role lists that restated it are removed. Each form links to its section in
  the generated
  [TIERS.md](service_provider/metro_ethernet_business_services/configuration/snips/byoai/TIERS.md).
  The tiers, catalog and snippets are unchanged.
- **Portal dependencies**: two routine dependency updates.

### What this means for you

- Find the JVD MCP Server under the **Automate** stage of the portal.
- No action is needed for Metro Ethernet Business Services: the generated tiers and
  snippets are unchanged.

---

### By the numbers

Changes since the October 18 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 3 | 0 |
| **Total** | **0** | **0** | **0** | **4** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / Metro Ethernet Business Services | 22 | 109 | -87 |
| Portal | 139 | 137 | +2 |
| **Total** | **161** | **246** | **-85** |

</details>

---

## 2026-10-18

Added **three Data Center JVDs** with their full validated device configurations:
the updated **3-Stage Data Center** validation, a new **3-Stage EVPN/VXLAN fabric with
an IPv6 underlay and overlay**, and the **Telco Cloud and EVPN-VXLAN Data Center
Fabric**. All three appear in the portal JVD catalog.

### New content

- **[3-Stage Data Center Update](data_center/adc/3stage_dc_update)**: the updated
  validation of the 3-Stage EVPN/VXLAN ERB fabric with Juniper Apstra, at full tested
  scale. It spans six PODs, each a complete fabric with a different platform mix:
  - Spine: QFX5120, QFX5130, QFX5210, QFX5220 and QFX5230
  - Border leaf: QFX5120, QFX5130, QFX5140, PTX10001-36MR and ACX7100-48L
  - Server leaf: QFX5110, QFX5120, QFX5130 and PTX10001-36MR
  - Access: EX4100 and EX4400

  The configurations include multiple MAC-VRF instances and overlapping VLANs.
  There are 85 device configurations in hierarchical and `set` format, plus the
  Apstra blueprint for each POD. The earlier release remains in
  [3-Stage Data Center](data_center/adc/3stage_dc).
- **[3-Stage Data Center with IPv6 Underlay and Overlay](data_center/adc/3stage_dc_ipv6_update)**:
  a 3-stage EVPN/VXLAN fabric in which both the underlay eBGP sessions and the EVPN
  overlay eBGP sessions run over IPv6. It spans four PODs and has 54 device
  configurations in hierarchical and `set` format, plus the Apstra blueprint for each
  POD.
- **[Telco Cloud and EVPN-VXLAN Data Center Fabric](data_center/adc/hybrid_telco_dc_fabric)**
  (JVD-TELCO-DC-01-01): an IPv6 bridged-overlay fabric for private telco clouds,
  managed by Apstra Data Center Director 6.2. Anycast IRB gateways run on the border
  leaf switches. Kubernetes workloads connect through Juniper Cloud-Native Router
  over MPLS-over-UDP, and SR-IOV workloads connect through Q-in-Q. A PTX10002-36QDD
  offramp gateway provides inter-VRF and inter-tenant routing. The JVD includes
  11 device configurations (QFX5230-64CD spines, QFX5130 server and border leaves,
  PTX10002-36QDD), the full
  [design guide](data_center/adc/hybrid_telco_dc_fabric/documentation/design-guide.md)
  with all 41 figures, and a
  [datasheet](data_center/adc/hybrid_telco_dc_fabric/documentation/datasheet.md).

### What this means for you

- Use the POD that matches your platform mix: each POD folder under `configuration/conf/`
  and `configuration/set/` is a complete fabric. Decompress the
  `configuration/apstra/*.json.gz` blueprints to inspect the Apstra design.
- If you are planning an IPv6-only fabric, start from the
  [IPv6 underlay and overlay configurations](data_center/adc/3stage_dc_ipv6_update).
- For private telco cloud designs, read the Telco Cloud
  [datasheet](data_center/adc/hybrid_telco_dc_fabric/documentation/datasheet.md) first,
  then the design guide.

---

### By the numbers

Changes in this release, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center Update | 177 | 0 | 0 | 0 | 1 |
| Data Center / 3-Stage IPv6 Underlay and Overlay | 113 | 0 | 0 | 0 | 1 |
| Data Center / Telco Cloud DC Fabric | 68 | 0 | 0 | 0 | 2 |
| Portal (JVD catalog) | 0 | 0 | 0 | 1 | 0 |
| **Total** | **358** | **0** | **0** | **1** | **4** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Data Center / 3-Stage Data Center Update | 4440982 | 0 | +4440982 |
| Data Center / 3-Stage IPv6 Underlay and Overlay | 2924503 | 0 | +2924503 |
| Data Center / Telco Cloud DC Fabric | 473748 | 0 | +473748 |
| Portal (JVD catalog) | 70 | 0 | +70 |
| **Total** | **7839303** | **0** | **+7839303** |

</details>

<details>
<summary>Content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| Device configurations, hierarchical (`configuration/conf/`) | 150 | 5180445 |
| Device configurations, `set` format (`configuration/set/`) | 150 | 2654510 |
| Apstra blueprints (`configuration/apstra/`, gzip) | 10 | — |
| Telco Cloud design guide, datasheet and figures (`documentation/`) | 44 | 3939 |
| READMEs and README image | 4 | 339 |
| **Total** | **358** | **7839233** |

</details>

---

## 2026-10-10

Rebuilt the **configuration snippet library for the Enterprise WAN: Core and Edge JVD**:
**207 snippets** (105 Junos, 102 Junos Evolved) measured from the eight published
device configurations, covering L3VPN with VRRP and hub-and-spoke, BGP-VPLS, Layer 2
circuits, NG-MVPN VRFs, the OSPF/LDP/MPLS core, native-multicast PIM and the
class-of-service model.

### New content

- **[Enterprise WAN: Core and Edge snippet library](enterprise_wan/ewan_core_edge/configuration/snips)**:
  every in-scope statement on the eight design devices is reproduced by a snippet,
  except a lab REST management group on wanedge4. Each snippet lists the devices it
  was validated on, its source instance count and, where verified, its peer on
  another device. The earlier 37 topic snippets are replaced.
- **Scope**: deactivated statements, `traceoptions`, lab MACsec and GRE test
  configuration on wanedge2, and the P-router route-reflector BGP configuration
  (whose peers are not devices of this JVD) are recorded as excluded with their
  source locations.
- **JVD AI Assistant**: the Core and Edge assistant bundle was regenerated from the
  new library. Configuration mode renders single service building blocks and lists
  the prerequisites to supply on the device.
- **Shared variable vocabulary**: new entries for BGP group, VRRP, VRF loopback and
  multicast source variables, so other JVDs reuse the same names.

### Known limitations

- Some interfaces and loopbacks referenced by the published configurations are not
  defined in them, including the access units of the wanedge3 and wanedge4 NG-MVPN
  VRFs, so the dependencies between snippets are not yet fully declared.
- The published WAN-edge BGP sessions do not carry MVPN signaling, and the published
  configurations carry no active HQoS, so no HQoS snippet is offered.
- See the library [README](enterprise_wan/ewan_core_edge/configuration/snips/README.md#scope)
  for details.

### What this means for you

- Build Core and Edge service configurations from snippets that match the published
  devices exactly, with `$VAR` placeholders for deployment values; see the library
  [README](enterprise_wan/ewan_core_edge/configuration/snips/README.md) and
  [variable glossary](enterprise_wan/ewan_core_edge/configuration/snips/_variables.md).
- Treat each snippet as a building block: supply the attachment interfaces, underlay
  and overlay the service requires on your device.
- Links or bookmarks to the earlier Core and Edge snippet file names no longer
  resolve; use the topic index in the library README.

---

### By the numbers

Changes since the October 9 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Enterprise WAN / Core and Edge | 213 | 0 | 38 | 13 | 2 |
| Portal | 0 | 0 | 1 | 11 | 1 |
| Repository (glossary) | 0 | 0 | 0 | 1 | 0 |
| **Total** | **213** | **0** | **39** | **25** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Enterprise WAN / Core and Edge | 20735 | 3818 | +16917 |
| Portal | 29125 | 5525 | +23600 |
| Repository (glossary) | 35 | 0 | +35 |
| **Total** | **49895** | **9343** | **+40552** |

</details>

---

## 2026-10-09

Rebuilt the **configuration snippet library for the Enterprise WAN: Finance JVD**:
**118 snippets** (69 Junos, 49 Junos Evolved) measured from the nine validated device
configurations, covering the IP/MPLS core, L3VPN and NG-MVPN services, EVPN
virtual switches, the customer virtual routers and the Finance class-of-service model.

### New content

- **[Enterprise WAN: Finance snippet library](enterprise_wan/ewan_finance/configuration/snips)**:
  every in-scope statement on the nine design devices is reproduced by a snippet.
  Each snippet lists the devices it was validated on, its source instance count,
  the snippets it requires on the same device and, where verified, its peer on
  another device. The earlier topic snippets are replaced.
- **Source configurations**: five device configurations are corrected so they
  commit as published — a stray closing brace, a `description` keyword typo, and
  BGP export policy names that were missing their `PS-` prefix. The wanedge1
  export now matches the other routers in the iBGP mesh.
- **Scope**: MVPN `traceoptions` on the WAN-edge sender VRFs are diagnostic only and
  are recorded as excluded.
- **JVD AI Assistant**: the Finance assistant bundle was regenerated from the new
  library.
- **Shared variable vocabulary**: new entries for multicast, provider-peering and
  ordered-set variables, so other JVDs reuse the same names.
- **AI assistant bundle check**: pull requests now check the assistant bundle of
  every JVD whose snippet library they change, not only Metro Ethernet Business
  Services. JVDs with a modernized library are included automatically.

### What this means for you

- Build Finance configurations from snippets that match the validated devices
  exactly, with `$VAR` placeholders for deployment values; see the library
  [README](enterprise_wan/ewan_finance/configuration/snips/README.md) and
  [variable glossary](enterprise_wan/ewan_finance/configuration/snips/_variables.md).
- Links or bookmarks to the earlier Finance snippet file names no longer resolve;
  use the topic index in the library README.
- If you change a modernized snippet library, regenerate its assistant bundle in
  the same pull request; the check reports a stale bundle.

---

### By the numbers

Changes since the October 8 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Enterprise WAN / Finance | 124 | 0 | 38 | 18 | 2 |
| Portal | 0 | 0 | 0 | 12 | 1 |
| Repository (CI and glossary) | 0 | 0 | 0 | 2 | 0 |
| **Total** | **124** | **0** | **38** | **32** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Enterprise WAN / Finance | 18304 | 5771 | +12533 |
| Portal | 24518 | 7715 | +16803 |
| Repository (CI and glossary) | 152 | 25 | +127 |
| **Total** | **42974** | **13511** | **+29463** |

</details>

---

## 2026-10-08

Rebuilt the **configuration snippet library for the Broadband Edge JVD**:
**140 snippets** (77 Junos, 63 Junos Evolved) measured from the twelve validated
access, aggregation, BNG and core device configurations, covering EVPN-VPWS and
EVPN-FXC transport, pseudowire headend termination for PPPoE and IPoE/DHCP
subscribers, and the Internet and RADIUS VRFs.

### New content

- **[Broadband Edge snippet library](service_provider/broadband_edge/configuration/snips)**:
  every in-scope statement on the twelve design devices is reproduced by a
  snippet. Each snippet lists the devices it was validated on, its source
  instance count, the snippets it requires on the same device and, where
  verified, its peer on another device. The 48 earlier snippets are replaced.
- **Service forms and roles**: the library describes EVPN-VPWS, EVPN-FXC, PWHT
  PPPoE, PWHT IPoE, L3VPN Internet and L3VPN RADIUS services across the access
  node, aggregation, BNG and core router roles. Where several per-BNG
  forms of the same object exist, such as the `dhcp-subs` subscriber VRF, every
  eligible form is listed and you pick the one validated on your BNG.
- **JVD AI Assistant**: the Broadband Edge assistant bundle was regenerated from
  the new library.
- **Source configurations**: the Broadband Edge device configurations were
  cleaned of CLI capture lines, and subscriber passwords and redundancy keys are
  replaced with placeholders.
- **Snippet contract**: a snippet may select a statement or block beneath
  ancestors that only provide context for it, where the configuration grammar
  allows that boundary. The Metro Ethernet Business Services and Data Center
  Edge measurement records were refreshed; their snippet counts, values and
  peer evidence are unchanged.

### What this means for you

- Build Broadband Edge configurations from snippets that match the validated
  devices exactly, with `$VAR` placeholders for deployment values; see the
  library [README](service_provider/broadband_edge/configuration/snips/README.md)
  and [variable glossary](service_provider/broadband_edge/configuration/snips/_variables.md).
- Links or bookmarks to the earlier Broadband Edge snippet file names no longer
  resolve; use the topic index in the library README.

---

### By the numbers

Changes since the October 7 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / Broadband Edge | 139 | 7 | 41 | 38 | 2 |
| Service Provider / MEBS | 0 | 0 | 0 | 2 | 0 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 2 | 0 |
| Portal | 0 | 0 | 0 | 12 | 1 |
| Repository (contracts and glossary) | 0 | 0 | 0 | 3 | 0 |
| **Total** | **139** | **7** | **41** | **57** | **3** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / Broadband Edge | 21712 | 8513 | +13199 |
| Service Provider / MEBS | 5 | 5 | 0 |
| Enterprise WAN / Data Center Edge | 4 | 4 | 0 |
| Portal | 30597 | 9698 | +20899 |
| Repository (contracts and glossary) | 197 | 6 | +191 |
| **Total** | **52515** | **18226** | **+34289** |

</details>

---

## 2026-10-07

Catalog, contribution and snippet-contract updates: the Enterprise Data Center
Edge catalog entry lists every validated platform, new JVD folders are checked
for the standard layout, and the snippet contract covers JVDs that keep helper
devices in their configurations.

### New content

- **Catalog**: the [Enterprise Data Center Edge](enterprise_wan/ewan_dc_edge)
  entry in the [portal](https://juniper.github.io/jvd/portal/) now lists the
  ACX5448-D WAN edge and PTX10003-80C provider router named in its validated
  hardware tables.
- **Layout check**: every pull request is checked for what it adds or renames. A
  new JVD folder must use a lowercase `snake_case` name, include `README.md` and
  `configuration/conf` or `configuration/set`, and appear in the portal catalog;
  images added to a JVD belong under `images/` or `documentation/images/`.
  Existing JVD folders are not re-checked.
- **Snippet contract**: a device whose entire configuration is excluded from a
  snippet library, such as a test helper, needs no OS identity for paired Junos /
  Junos Evolved snippet files. It stays listed with its exclusions, and every
  other device still needs an unambiguous OS. The Metro Ethernet Business
  Services and Data Center Edge measurement records were refreshed; their
  snippet counts and values are unchanged.

### What this means for you

- Platform filters in the portal now find Enterprise Data Center Edge for the
  ACX5448-D and PTX10003-80C.
- If you contribute a new JVD, follow the folder layout above; the pull request
  reports anything that does not match.

---

### By the numbers

Changes since the October 6 entry, excluding this changelog.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Repository (CI and contracts) | 2 | 0 | 0 | 1 | 0 |
| Enterprise WAN / Data Center Edge | 0 | 0 | 0 | 1 | 0 |
| Service Provider / MEBS | 0 | 0 | 0 | 1 | 0 |
| Portal | 0 | 0 | 0 | 1 | 0 |
| **Total** | **2** | **0** | **0** | **4** | **0** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Repository (CI and contracts) | 87 | 1 | +86 |
| Enterprise WAN / Data Center Edge | 1 | 1 | 0 |
| Service Provider / MEBS | 1 | 1 | 0 |
| Portal | 4 | 2 | +2 |
| **Total** | **93** | **5** | **+88** |

</details>

---

## 2026-10-06

Added a **configuration snippet library for the Enterprise Data Center Edge JVD**:
**111 snippets** (89 Junos, 22 Junos Evolved) measured from the twelve validated
device configurations, covering the EVPN-VXLAN to EVPN-MPLS interconnect, the data
center fabric and the WAN edge.

### New content

- **Interconnect and fabric services**: [Data Center Edge snippets](enterprise_wan/ewan_dc_edge/configuration/snips)
  include the gateway VLAN-based and VLAN-bundle interconnect instances with
  all-active interconnect ESI, leaf MAC-VRF instances, WAN-edge EVPN-MPLS instances,
  ESI-LAG attachments and anycast-gateway IRB units.
- **Underlay and control plane**: complete per-device BGP and OSPF area 0 forms,
  LFA / remote LFA options, MPLS and LDP forms, routing and forwarding-table
  policies, chassis port profiles and shared VXLAN tunnel settings.
- **Configuration groups**: each device's `global` group (loopback addresses,
  router-id, `dump-on-panic`), the routing-engine and member groups, and the
  `apply-groups` statements that apply them in source order.
- **Applicability and examples**: every snippet lists the exact devices it was
  measured on and its per-device count. Source bindings record which device
  values each template reproduces; a variable glossary documents the placeholders,
  including the separate fabric-side and WAN-side route targets used inside an
  interconnect block.
- **Explicit model scope**: reviewed lab management settings, test scaffolding, a
  debug `traceoptions` block and a disabled routing trial remain in the source
  configurations but are excluded from reusable forms, each with its reason.
  Large fixed-size instances (20-member bridge-domain and VRF lists) are measured
  and listed in the library README but not yet templated.
- **Independent audit follow-up**: software `version` stamps, a deactivated LLDP
  block and two IRB addresses that duplicate another device's address are also
  excluded, so those IRB units now match the common anycast-gateway form.
- **AI assistant and datasheet**: a [bring-your-own-AI assistant](enterprise_wan/ewan_dc_edge/configuration/snips/byoai)
  generates the interconnect, leaf MAC-VRF and WAN-edge EVPN service instances
  from the snippet library and answers design questions from the JVD
  documentation, starting with a new
  [datasheet](enterprise_wan/ewan_dc_edge/documentation/datasheet.md). Its
  [service tiers](enterprise_wan/ewan_dc_edge/configuration/snips/byoai/TIERS.md)
  are generated from the library's declared dependencies.
- **Metro Ethernet Business Services assistant**: now offers only the `minimum`
  form (the service instance itself). The larger tiers remain listed per device
  in its [service tiers](service_provider/metro_ethernet_business_services/configuration/snips/byoai/TIERS.md)
  and stay unavailable until their dependencies can be fully resolved.
- **Portal**: the [Config Explorer](https://juniper.github.io/jvd/portal/) lists
  the new library alongside the existing JVDs. Each snippet now opens as one page,
  in order: Configuration, Variables, Pair with, Highlights, Seen On, Peers with
  and Count. Section buttons under the snippet title jump to each part and show
  its size. Peers with and Count start collapsed, and every section except
  Configuration can be collapsed. On wide screens the section buttons stay below
  the site header while you scroll. Browse mode, Snips/Roles view, OS filter,
  search and the result count now share one filter row.
- **Roles view**: now covers Metro Ethernet Business Services and Data Center
  Edge. Role names and descriptions come from each JVD's datasheet. Selecting a
  role shows what it does in the design, its devices with platform and OS, and
  the snippets seen on those devices, grouped by category. Metro Ethernet
  Business Services role names now match its datasheet, for example
  Multiservice Edge (MSE).

### What this means for you

- Start from the snippet that matches the device role and service, and read its
  `Seen on` and `Pair with` fields before combining it with other snippets.
- Substitute every `$VAR` from your own deployment. Example values in the headers
  come from the validated lab and are not a deployment plan.
- Large-scale instances listed under the library's *Scope* section are available
  only in the full device configurations for now.
- To use the assistant, paste the prompt from its `SYSTEM_PROMPT.md` into your AI
  of choice and pick Configuration or Design mode. It generates the service
  instance for a device that already runs its interfaces and BGP overlay, names
  those prerequisites, and declines anything the snippet library does not cover.
- In the Config Explorer, use the section buttons under a snippet's title to jump
  to its variables, dependencies, devices and counts. Existing Explorer links
  keep working.
- To start from a device role, switch the Config Explorer to the Roles view and
  select a role to see its devices and the snippets validated on them.

---

### By the numbers

Changes since the October 5 entry. File and line totals exclude this changelog
and include generated bindings, evidence and catalog files, and the assistant
bundle with its portal mirror. The twelve archived device configurations are
unchanged.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Enterprise WAN / Data Center Edge | 132 | 0 | 0 | 1 | 3 |
| Service Provider / MEBS | 0 | 0 | 0 | 10 | 1 |
| Portal | 10 | 0 | 0 | 15 | 2 |
| **Total** | **142** | **0** | **0** | **26** | **6** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Enterprise WAN / Data Center Edge | 17,025 | 8 | +17,017 |
| Service Provider / MEBS | 79 | 137 | -58 |
| Portal | 25,202 | 1,112 | +24,090 |
| **Total** | **42,306** | **1,257** | **+41,049** |

</details>

<details>
<summary>Snippet library size</summary>

| Library | Before | After | Change |
| --- | ---: | ---: | ---: |
| Data Center Edge - Junos | 0 | 89 | +89 |
| Data Center Edge - Junos Evolved | 0 | 22 | +22 |
| **Data Center Edge - total** | **0** | **111** | **+111** |
| **All JVDs - total** | **1,187** | **1,298** | **+111** |

</details>

---

## 2026-10-05

Added the **Enterprise Data Center Edge JVD**: twelve validated device
configurations with the design guide, solution overview and test report brief.

### New content

- **Validated configurations**: [Enterprise Data Center Edge](enterprise_wan/ewan_dc_edge)
  includes MX480 and MX10003 data center edge routers, MX204 and ACX5448-M WAN edge
  routers, ACX7100-48L and PTX10001-36MR provider routers, QFX5200 spines,
  QFX5120-48T leaves and EX4200-48T top-of-rack switches, captured on Junos and
  Junos Evolved 21.4R2.
- **Documentation**: the design guide, solution overview and test report brief are
  available as Markdown with figures, alongside a hardware and configuration table
  in the JVD README.
- **Sanitized for reuse**: credentials, AAA, logging, NTP/DNS, SNMP, lab accounts,
  management interfaces and lab routes are removed; hostnames and descriptions use
  role names.
- **MEBS cleanup**: the standalone relationship ledger file was removed from the
  MEBS snippet folder. Per-snippet `Peers with` fields and the portal relationship
  records are unchanged.

### What this means for you

- Use the Data Center Edge configurations as the validated reference for the
  EVPN-VXLAN to EVPN-MPLS gateway design; reusable snippets follow in the next
  entry.
- MEBS users do not need to change anything; relationship information remains in
  the snippet headers and the portal.

---

### By the numbers

Changes since the October 1 entry. File and line totals exclude this changelog and
include a portal dependency update. The MEBS line removal is the relationship
ledger file.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Enterprise WAN / Data Center Edge | 28 | 0 | 0 | 0 | 2 |
| Service Provider / MEBS | 0 | 0 | 1 | 5 | 0 |
| Portal | 0 | 0 | 0 | 6 | 0 |
| Repository support | 0 | 0 | 0 | 1 | 0 |
| **Total** | **28** | **0** | **1** | **12** | **2** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Enterprise WAN / Data Center Edge | 294,735 | 0 | +294,735 |
| Service Provider / MEBS | 7 | 1,858,834 | -1,858,827 |
| Portal | 29 | 34 | -5 |
| Repository support | 1 | 1 | 0 |
| **Total** | **294,772** | **1,858,869** | **-1,564,097** |

</details>

---

## 2026-10-01

Expanded **Metro Ethernet Business Services (MEBS)** from **523 to 557 snippets**
with exact physical-port, interface-parent, aggregate-member and dual-stack forms.
Required attachment choices cover additional E-LAN, VPLS and VPWS services,
preserving the distinct configurations in the validated source archives.

### New content

- **Recovered device and service configuration**: additional native forms cover
  EVPN gateway-community behavior, explicit-target E-LAN, the validated VPLS
  virtual-switch/VLAN form, routing policies, prefix lists, chassis enhanced-IP,
  consumed 4x10G breakout, and FAT-PW group application. LLDP `interface all` and
  device-global `$ASN` are represented on all 20 validated source devices.
  `$ASN_CUSTOMER` names the separate PE-CE peer ASN without changing its values.
- **Explicit model scope**: reviewed diagnostic traceoptions, unused ports,
  management/test routes and one unconsumed pre-provisioned breakout parent remain
  in the source archives but are excluded from reusable reconstruction. Excluded
  diagnostic children no longer hide otherwise valid service occurrences.
- **Native attachment forms**: [MEBS snippets](service_provider/metro_ethernet_business_services/configuration/snips)
  include physical Ethernet-bridge and Ethernet-VPLS ports, flexible-Ethernet
  parents, and a combined IPv4/IPv6 logical interface. Source-specific descriptions,
  speed, MTU and group applications remain part of their respective forms.
- **Required parent and member context**: plain and ESI bridge attachments retain
  their physical parents, aggregate members and required groups. PS service units
  retain their matching transport unit and chassis prerequisites. Internet-VRF
  attachments retain both address families. Local-switching VPWS requires
  both measured endpoint forms without adding an unrelated remote-BGP dependency.
- **Required service choices**: the [portal](https://juniper.github.io/jvd/portal/)
  exposes attachment alternatives for port-based and two-UNI E-LAN, BGP-VPLS VLAN,
  and exported VPWS, alongside the existing base-VPWS choices. Alternatives remain
  within the selected native OS and show their validated device applicability.
  Interface details also expose declared physical-parent and member-form choices,
  including single-provider requirements.
- **Two-UNI validation**: explicit selections retain both logical interfaces when
  they use the same template. Conflicting settings for the same interface or
  shared physical parent are rejected even when supplied by different templates.
- **Configured peer metadata**: four BGP overlay forms include complete corroborated
  peer sets, including the directly connected CR1/MSE1 and CR2/MSE2 eBGP pairs.
  Another 26 local configuration fragments explicitly carry `Peers with: n/a`.
  The library has 67 grouped peer fields and 379 `n/a` fields; 91 unresolved fields
  remain absent. This metadata is not a physical port-to-port connection map.

### What this means for you

- Select the attachment form that matches the intended service and retain its
  required parent settings. Alternatives are choices, not instructions to combine
  every listed form.
- Supply the required attachment inputs before treating a selection as complete.
  A matching service template alone does not establish a deployable configuration.
- Continue to use the retained service mappings and source examples. The remaining
  33 mapping sections and unresolved peer claims are not removed or inferred by
  this update. Validate the assembled candidate before deployment.

---

### By the numbers

Changes since the September 30 entry. File and line totals exclude this changelog
and include generated evidence, catalog and assistant bundles. All 20 archived
MEBS configurations and all 602 other-JVD catalog records remain unchanged.
The customer-AS placeholder rename preserves rendered values and occurrences;
two existing service Counts increase only for recovered trace-bearing source forms.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / MEBS | 34 | 0 | 0 | 38 | 1 |
| Portal | 0 | 0 | 0 | 15 | 0 |
| Repository support | 0 | 0 | 0 | 2 | 0 |
| **Total** | **34** | **0** | **0** | **55** | **1** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / MEBS | 4,552 | 293 | +4,259 |
| Portal | 7,980 | 277 | +7,703 |
| Repository support | 16 | 0 | +16 |
| **Total** | **12,548** | **570** | **+11,978** |

</details>

<details>
<summary>Snippet library size</summary>

| Library | Before | After | Change |
| --- | ---: | ---: | ---: |
| MEBS - Junos | 242 | 253 | +11 |
| MEBS - Junos Evolved | 281 | 304 | +23 |
| **MEBS - total** | **523** | **557** | **+34** |
| **All JVDs - total** | **1,125** | **1,159** | **+34** |

</details>

---

## 2026-09-30

Expanded **Metro Ethernet Business Services (MEBS)** from **510 to 523 snippets**
with source-backed configuration groups and physical attachment forms. Required
interface dependencies and portal navigation make service assembly requirements
more explicit while preserving the archived configuration variants.

### New content

- **Native configuration forms**: [MEBS snippets](service_provider/metro_ethernet_business_services/configuration/snips)
  include nine group definitions and four physical Ethernet-CCC attachment forms.
  Group names, wildcard scope, application boundaries and distinct unit settings
  are preserved; uncolored services are not promoted to color-mapped forms.
- **Required attachments**: missing interface prerequisites are declared across
  Kompella, L2Circuit, FXC, L3VPN and VPLS forms. Base EVPN-VPWS requires a choice
  of a source-supported attachment, including its physical-port variants.
- **Dependency navigation and grouped peers**: the portal displays fixed and
  variant dependencies with links, and exposes required VPWS attachment choices.
  Five VPWS peer headers retain corroborated multihomed counterpart groups without
  adding or removing configured device relationships.
- **Verified source examples**: the [MEBS snippet guide](service_provider/metro_ethernet_business_services/configuration/snips/README.md#archived-service-examples)
  includes per-device service, interface, RD/RT, policy and explicit ESI details.
  The redundant local-switching service-mapping section is removed; the other
  33 legacy sections remain pending complete information conservation.

### What this means for you

- Include the selected interface's parent configuration and required dependencies;
  a routing-instance template alone is not a complete service configuration.
- Treat attachment alternatives as choices, not a list to include together.
  Base VPWS now exposes previously missing required inputs rather than reporting
  an incomplete selection as closed.
- Use the exact source form for the intended device and service. Remaining
  attachment and peer-evidence gaps are not deployment approvals or inferred
  platform support. Validate assembled configuration before deployment.

---

### By the numbers

Changes since the September 29 entry, including
[#236](https://github.com/Juniper/jvd/pull/236) and this MEBS cleanup.
File and line totals exclude this changelog and include generated evidence,
catalog and assistant bundles. All 20 archived MEBS configurations and all
602 other-JVD snippet records remain unchanged.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / MEBS | 13 | 0 | 0 | 48 | 1 |
| Portal | 1 | 0 | 0 | 14 | 0 |
| **Total** | **14** | **0** | **0** | **62** | **1** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / MEBS | 1,625 | 444 | +1,181 |
| Portal | 3,834 | 947 | +2,887 |
| **Total** | **5,459** | **1,391** | **+4,068** |

</details>

<details>
<summary>Snippet library size</summary>

| Library | Before | After | Change |
| --- | ---: | ---: | ---: |
| MEBS — Junos | 235 | 242 | +7 |
| MEBS — Junos Evolved | 275 | 281 | +6 |
| **MEBS — total** | **510** | **523** | **+13** |
| **All JVDs — total** | **1,112** | **1,125** | **+13** |

</details>

---

## 2026-09-29

Expanded the **Metro Ethernet Business Services (MEBS)** library from **488 to
510 snippets**, adding native Junos and Junos Evolved representations and
required configuration prerequisites. Source-instance counts make the archived
evidence visible in snippet headers, the catalog, and the portal. Configured-peer
metadata adds source-backed relationship details to 416 MEBS snippets.

### New content

- **Source-instance Counts** — [MEBS snippets](service_provider/metro_ethernet_business_services/configuration/snips)
  include per-device `Count` rows and a total, displayed as **Source instances**
  in the portal. Counts describe distinct matched source instances, not requested
  deployment quantities or a sum of unique services across overlapping templates.
- **Configured peers** — 416 MEBS headers include `Peers with`: 63 describe grouped
  device relationships and 353 identify snippets where peers are not applicable.
  The remaining 94 fields stay absent pending verification. All 34 existing
  service mappings remain available alongside the peer metadata.
- **Native OS mirrors** — twenty additional representations make validated
  forms available in their own OS directories. The scheduler family includes
  [PTX transmit-rate](service_provider/metro_ethernet_business_services/configuration/snips/evo/class-of-service/schedulers/sc-2-priority-model-ptx.conf)
  and [legacy-ACX shaping-rate](service_provider/metro_ethernet_business_services/configuration/snips/junos/class-of-service/schedulers/sc-2-priority-model-legacy-acx.conf)
  forms. Other additions cover interface, routing, policy, group and filter
  configuration without changing the existing snippet bodies.
- **Automatic-RD prerequisite** — transport-class forms explicitly require the
  [automatic route-distinguisher seed](service_provider/metro_ethernet_business_services/configuration/snips/junos/routing-options/route-distinguisher-id.conf),
  also available in [Junos Evolved form](service_provider/metro_ethernet_business_services/configuration/snips/evo/routing-options/route-distinguisher-id.conf).
  `$RD_SEED_AUTO` preserves the independently configured value rather than
  assuming that it equals the primary loopback address.
- **Stronger dependency and evidence checks** — literal `Pair with` targets
  stay within the declaring OS directory. Missing native mirrors and foreign-OS
  variant selections block changed snippets and applicability-complete libraries;
  unchanged partial libraries retain warnings. The
  [catalog](portal/public/snips.json) and
  [MEBS assistant content](service_provider/metro_ethernet_business_services/configuration/snips/byoai/README.md)
  include the published peer metadata; MEBS peer coverage remains partial.
- **Compact evidence display** — Source instances shows the total immediately,
  with expandable per-device counts. Configured peers is collapsed by default
  and expands to show the available relationship details.
- **Portal maintenance** — dependency updates and affected-content validation
  improve maintenance while retaining the existing source-reconstruction checks.

### What this means for you

- Select the native OS representation and retain its required dependencies.
  Cross-OS source observations do not replace a native mirror.
- Use recovered source bindings or explicit deployment inputs; do not treat
  illustrative addresses as defaults for another device.
- Read Configured peers as relationships corroborated by archived configuration,
  not proof of live reachability. An absent field means unresolved or unverified,
  not that the snippet has no peers.
- Treat reconstruction and provenance separately from assembly disjointness.
  Known overlapping forms and five fail-closed MEBS underlay batches remain;
  arbitrary batches are not certified as disjoint or deployable. Validate the
  assembled candidate for the target platform and software before deployment.

---

### By the numbers

Changes since the September 27 entry, including PRs
[#232](https://github.com/Juniper/jvd/pull/232),
[#233](https://github.com/Juniper/jvd/pull/233),
[#234](https://github.com/Juniper/jvd/pull/234), and this update's MEBS changes.
File and line totals exclude this changelog entry and include generated catalog,
evidence and assistant content. All 20 archived MEBS configurations and all
602 snippet records from other JVDs are unchanged by the MEBS changes.

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Service Provider / MEBS | 23 | 0 | 0 | 499 | 0 |
| Portal | 7 | 0 | 0 | 29 | 1 |
| Repository support | 0 | 0 | 0 | 3 | 0 |
| **Total** | **30** | **0** | **0** | **531** | **1** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider / MEBS | 20,930 | 896 | +20,034 |
| Portal | 33,179 | 2,444 | +30,735 |
| Repository support | 169 | 75 | +94 |
| **Total** | **54,278** | **3,415** | **+50,863** |

</details>

<details>
<summary>Snippet library size</summary>

| Library | Before | After | Change |
| --- | ---: | ---: | ---: |
| MEBS — Junos | 222 | 235 | +13 |
| MEBS — Junos Evolved | 266 | 275 | +9 |
| **MEBS — total** | **488** | **510** | **+22** |
| **All JVDs — total** | **1,090** | **1,112** | **+22** |

</details>

---

## 2026-09-27

Published a machine-readable snippet catalog with source traceability, restored
the repository overview, and updated portal dependencies and repository safeguards.

### New content

- **Snippet catalog export** — the [published catalog](portal/public/snips.json)
  includes source and integrity metadata to support consistent reuse by
  downstream tools and integrations.
- **Repository navigation** — the [repository overview](README.md) is again
  the GitHub landing page, providing direct access to the JVD areas and portal.
- **Portal maintenance** — updated dependencies, additional integrity checks
  and ongoing dependency monitoring support reliable delivery of repository content.

### What this means for you

- Use the published catalog when integrating JVD snippets into your tools.
  Existing configuration examples and snippet bodies are unchanged.

---

### By the numbers

Changes since the September 26 entry, covering PRs #227–#230 and excluding this
changelog update. Line totals include generated catalog data, not new device
configuration content.

<details>
<summary>Per-area changes</summary>

| Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Portal | 2 | 0 | 0 | 4 | 0 |
| Repository support | 2 | 1 | 0 | 7 | 1 |
| **Total** | **4** | **1** | **0** | **11** | **1** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal | 78,851 | 1,160 | +77,691 |
| Repository support | 93 | 8 | +85 |
| **Total** | **78,944** | **1,168** | **+77,776** |

</details>

---

## 2026-09-26

Expanded the **Metro Ethernet Business Services (MEBS)** configuration snippet
library from **335 to 488 snippets**, covering additional infrastructure and
service attachment forms across the design's **20 archived devices**. This
update strengthens source-bound configuration assembly: dependencies are selected
for the actual interface, routing process or service instance, rather than
assuming that one configuration form applies everywhere on a device.

### Improvements

#### Service Provider

- **Broader transport and routing coverage** — the
  [MEBS snippet library](service_provider/metro_ethernet_business_services/configuration/snips)
  adds IS-IS interface and process forms, SR-MPLS and Flex-Algo configuration,
  loopback and interface-route settings, and policy and transport-class
  dependencies. Colour-resolution forms retain their archived statement order
  and the policies and transport classes they require.
- **Complete interface prerequisites within the requested scope** — logical
  interfaces can be assembled with their matching parent settings and aggregate
  members. Required tagging, encapsulation, MTU, LACP and applied-group settings
  are preserved. Member selection follows the configured aggregate association,
  including differences between physical-interface forms.
- **Pseudowire-subscriber transport and service interfaces** — new
  [PS service-unit](service_provider/metro_ethernet_business_services/configuration/snips/junos/interfaces/ifl-ps-vlan-bridge-esi.conf),
  [device-allocation](service_provider/metro_ethernet_business_services/configuration/snips/junos/chassis/pseudowire-service.conf)
  and [tunnel-services](service_provider/metro_ethernet_business_services/configuration/snips/junos/chassis/tunnel-services.conf)
  snippets complement the existing transport interface. Source-bound selection
  keeps service units on the same PS device as transport unit 0, aligns the
  anchor with its FPC/PIC, and checks the configured device allocation.
- **Additional service attachment forms** — the library includes outer-tag
  802.1ad cross-connect interfaces, plain VLAN-bridge units and described
  all-active ESI interfaces. These forms extend local-switching, EVPN and VPLS
  assembly without removing configuration that distinguishes one attachment
  from another.
- **Instance-specific service dependencies** — the
  [composition model](service_provider/metro_ethernet_business_services/configuration/snips/_composition.json)
  follows actual import/export policy references, policy-to-community references
  and shared IRB interfaces when selecting prerequisites. Scheduler maps select
  the validated six-scheduler form while retaining forwarding-class dependencies.
  Required declarations remain explicit, including when a different source-backed
  provider form is selected.
- **More precise applicability and source references** — per-device
  [instance counts and bindings](service_provider/metro_ethernet_business_services/configuration/snips/_bindings.md)
  identify repeated occurrences separately from alternative variable assignments.
  Junos and Junos Evolved representations retain their validated device lists.
  The archived MEG2 configuration also includes the multipath-resolution policy
  required by its resolution configuration.

#### Configuration Assembly and JVD AI Assistant

- **Stronger reconstruction checks** — selected configuration is checked against
  the archived source, including required parent, member, policy and service
  statements. Shared statements are emitted once. Missing or ambiguous
  prerequisites prevent a configuration from being presented as complete.
- **Updated configuration guidance** — the
  [MEBS assistant](service_provider/metro_ethernet_business_services/configuration/snips/byoai/README.md)
  and [service tiers](service_provider/metro_ethernet_business_services/configuration/snips/byoai/TIERS.md)
  reflect the expanded library. Source-bound requests require the exact device
  and service scope; changed deployments require explicit inputs and must not
  be presented as exact replays of an archived configuration.

### What this means for you

- Use the expanded library for the infrastructure and attachment configuration
  surrounding a MEBS service, not just its routing instance.
- Check device applicability and recovered bindings before selecting a snippet;
  similar names or matching example values do not establish interchangeability.
- Supply the service, interface and role inputs required for your request.
  Source-bound validation does not establish that arbitrary new deployment
  values are supported on every platform or software release.
- Provision physical port speeds separately. The library remains scoped to
  reusable configuration and does not represent every device setting or replace
  platform-specific commit and operational validation.

---

### By the numbers

The following content totals cover changes since the September 22 entry,
including [PR #226](https://github.com/Juniper/jvd/pull/226). File-change totals
exclude this changelog entry. One archived device configuration is updated;
the other 19 are unchanged.

<details>
<summary>Changes by area</summary>

| Area | Files | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: | ---: |
| Portal | 27 | 36,672 | 17,332 | +19,340 |
| Service Provider | 194 | 40,667 | 8,139 | +32,528 |
| Library metadata and validation | 6 | 91 | 5 | +86 |
| **Total** | **227** | **77,430** | **25,476** | **+51,954** |

</details>

<details>
<summary>Snippet library size</summary>

| Library | Before | After | Change |
| --- | ---: | ---: | ---: |
| MEBS — Junos | 157 | 222 | +65 |
| MEBS — Junos Evolved | 178 | 266 | +88 |
| **MEBS — total** | **335** | **488** | **+153** |
| **All JVDs — total** | **937** | **1,090** | **+153** |

</details>

<details>
<summary>MEBS source and coverage scope</summary>

| Measure | Value |
| --- | ---: |
| Archived devices | 20 |
| Snippet/device reconstruction comparisons | 9,760 |
| Existing catalog JVDs with snippets | 18 |
| Physical port-speed statement rows outside extracted coverage | 38 |

</details>

---

## 2026-09-22

Completed the **Metro Ethernet Business Services (MEBS)** service composition
model and brought the JVD AI Assistant into agreement with it. Every supported
way of building a service — each combination of service form, validated device
and configuration tier — now resolves to a complete set of snippets. All **163
such combinations** resolve cleanly, drawing on the **335-snippet** MEBS
library, and the assistant answers from that same model rather than from a fixed
script.

The previous release rebuilt the MEBS snippet library. This release makes the
library *composable*: it records which services are validated on which devices,
which building blocks a service pulls in, and which decisions are genuinely
yours to make rather than defaults someone has to guess.

### Improvements

#### Service Provider

- **Every supported service combination now resolves completely** — the
  [MEBS composition model](service_provider/metro_ethernet_business_services/configuration/snips/_composition.json)
  describes **17 service forms**, 16 of them buildable, and each one closes
  across every validated device and tier it applies to. That yields **163
  supported combinations** of form, device and tier, and every one of them
  resolves to a complete snippet set with no unresolved parameters. The one form
  that is not buildable says so explicitly rather than failing part-way through.
- **Deterministic bindings separated from real choices** — where a construct has
  exactly one validated provider for a service, it is bound for you. Where the
  JVD validates several and none is a default, it is presented as a choice. Each
  choice now records the service families it applies to, so the transport colour
  is asked only for E-Line, E-LAN, E-Tree and E-Access services, and the PE-CE
  export policy only for L3VPN.
- **EVPN Type-5 binds its export policy directly** — an EVPN Type-5 IP-prefix
  VRF is an IRB-family service and resolves to a single validated export policy,
  so it is no longer treated as an open choice. You are still asked for the
  customer prefixes that policy advertises, because those are yours.
- **Tier guidance generated from the model** — the per-service tier listings are
  produced directly from the composition model, so `minimum`,
  `self-contained` and `as-deployed` for a given device always name snippets
  that exist and match what the model resolves.
- **One further snippet published** — the MEBS library grows to **335
  snippets**, up from 334, and the repository catalog to **937 across 18 JVDs**.

#### JVD AI Assistant

- **Asks for what your request actually needs** — the assistant derives the
  outstanding inputs from the service, devices and tier you asked for, then asks
  for all of them once, grouped, instead of walking a fixed list of questions.
  Anything you have already supplied is never asked for again, and an
  acknowledgement such as "go ahead" is not treated as supplying a value.
- **Only asks for values your configuration uses** — required inputs are
  established from the snippets your request actually resolves to. A value that
  belongs to a different variant of a building block — for example a
  route-reflector address used by a templated overlay when your device resolves
  to its own complete deployed form — is no longer requested, defaulted or
  treated as missing.
- **Generated configuration is traceable to the library** — every generation
  declares the snippets it used and emits each one under its source path, and
  the declared and emitted sets must match exactly, using the full library path
  in both places.
- **Configuration is reproduced, not rewritten** — rendering substitutes only a
  snippet's declared variables and preserves every other keyword, brace and
  statement from the source. A snippet that declares no variables is copied
  verbatim, and where such a snippet carries deployed literals that differ from
  the values you supplied, the assistant says so and asks you to reconcile them
  at deployment rather than silently substituting.

### What this means for you

- Ask for any of the 16 buildable MEBS service forms on any device it is
  validated for and expect a complete set of building blocks, not a partial one.
- Expect to be asked only for decisions that are genuinely yours — the transport
  colour on a Layer 2 service, the export policy on an L3VPN, the customer
  prefixes, and the physical attachment points.
- Check the `snips_used` list at the top of any generated configuration to see
  exactly which library snippets produced it, then read those snippets directly.
- Treat preserved deployed literals as a deliberate signal: where generated
  output keeps a validated device's own address, reconcile it with your
  addressing plan before you commit.

---

### By the numbers

No device configuration was changed in this release.

<details>
<summary>Changes by area</summary>

| Area | Files | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: | ---: |
| Portal | 30 | 5,343 | 873 | +4,470 |
| Service Provider | 45 | 1,834 | 723 | +1,111 |
| Repository tooling | 2 | 96 | 16 | +80 |
| **Total** | **77** | **7,273** | **1,612** | **+5,661** |

</details>

<details>
<summary>MEBS composition coverage</summary>

| Measure | Value |
| --- | ---: |
| Service forms described | 17 |
| Forms buildable | 16 |
| Supported form x device x tier combinations | 163 |
| Combinations resolving completely | 163 |
| Unresolved combinations | 0 |

</details>

<details>
<summary>Snippet library size</summary>

| Library | Before | After | Change |
| --- | ---: | ---: | ---: |
| MEBS — total | 334 | 335 | +1 |
| All JVDs — total | 936 | 937 | +1 |

</details>

---

## 2026-09-21

Rebuilt the **Metro Ethernet Business Services (MEBS)** configuration snippet
library — the largest expansion of a single JVD's reusable building blocks to
date. The library grows from **163 to 334 snippets**, is reorganized to mirror
the Junos configuration hierarchy, and every snippet is now one self-contained
construct named for what its body configures.

Previously the library mixed compound files that combined unrelated objects,
folders named after the platform keyword that happened to implement a service,
and names that described where a stanza was found rather than what it builds.
Each snippet is now a single construct with an exact list of the validated
devices that run it, so you can assemble a service from small reusable parts and
know precisely which published configurations each part came from.

### Improvements

#### Service Provider

- **Metro Ethernet Business Services — library rebuilt and doubled** — the
  [MEBS snippet library](service_provider/metro_ethernet_business_services/configuration/snips)
  grows from 163 to **334 snippets** (157 Junos, 177 Junos Evolved), organized
  into eleven categories that follow the Junos configuration hierarchy —
  `interfaces`, `routing-instances`, `policy-options`, `protocols`,
  `routing-options`, `class-of-service`, `firewall`, `forwarding-options`,
  `chassis`, `bridge-domains` and `groups` — so a snippet lives where you would
  look for the configuration it writes.
- **Expanded service coverage** — the library now covers EVPN-VPWS and EVPN
  Flexible Cross-Connect (two, three and four user-network interfaces, including
  the VLAN-aware form), EVPN-ELAN (VLAN-based, VLAN-bundle, port-based and IRB),
  EVPN E-Tree, BGP-VPLS and LDP-VPLS, Kompella L2VPN, L2Circuit hot-standby,
  floating-pseudowire and local-switching, L3VPN with PE-CE eBGP and OSPF for
  IPv4 and IPv6, EVPN Type-5 IP-prefix VRFs, and the attachment circuits and IRB
  interfaces that land traffic in each of them.
- **Infrastructure the services depend on** — IS-IS and Segment Routing
  (including flex-algorithm prefix-segment indices), connectivity fault
  management, class-of-service classifiers, schedulers, rewrite rules and
  per-interface application, transport-class resolution, aggregate routes,
  per-packet load balancing, aggregated-Ethernet bundles, MPLS hash keys and
  rate-limit policers.
- **Smaller, reusable constructs** — compound files were decomposed into the
  objects they actually define. The shared BGP community palette becomes one
  snippet per community, so a policy that needs one no longer pulls in eleven;
  parent interfaces are separated from the logical interfaces they carry; and
  L3VPN import and export policies are independent objects a VRF can reference
  on its own.
- **Configured names treated as values** — policy, community, load-balancing and
  service-instance names that differ only in spelling between devices now
  collapse into a single construct that carries the name as a variable, instead
  of one near-duplicate snippet per spelling.

#### Configuration snippet contract

- **Construct boundary** — the
  [snippet contract](.github/SNIP-CONTRACT.md) now states where a construct
  ends: when a snippet selects a named child instance, the surrounding
  configuration is context rather than part of the claim. The statements that
  introduce a named instance are published in a versioned registry that the
  parser and validation share.
- **Names as bindings** — where a deployment varies the name of the object a
  body defines or references, that name is a value the snippet carries.
- **Header scope** — a header describes the body and nothing else; validation
  now reports header content that sits outside a declared field.
- **Stronger dependency modelling** — MEBS declared dependencies grow from 281
  to **384**, with 170 of 334 snippets naming at least one prerequisite. Every
  dependency resolves to a real snippet on the same platform, including the
  per-VRF route-target community that EVPN Type-5 import and export policies
  match on.
- **Exact provenance** — every snippet lists exactly the validated devices whose
  published configuration reproduces its templated body, and the instance count
  and variable bindings for each device are recorded alongside the library.

#### Portal and JVD AI Assistant

- **Config Explorer scales with the expanded library** — snippets are now
  grouped by their configuration category everywhere in
  [Config Explorer](https://juniper.github.io/jvd/portal/#snips), including
  inside the MEBS role view, so a large role-specific set is browsable by
  category instead of arriving as one flat list. The largest MEBS role covers
  213 snippets across 10 categories. Counts, the OS filter, search and
  expand/collapse all follow the new level.
- **Config Explorer reflects the rebuilt library** — the catalog now carries
  **936 snippets across 18 JVDs**, up from 765, with the MEBS categories,
  names and cross-platform links updated throughout.
- **Assistant corpus complete and current** — the MEBS assistant bundle now
  contains all 334 snippets (previously 163), its tier guidance points only at
  snippets that exist, and the variable glossary documents **125 variables**,
  matching exactly what the snippet bodies use.

### What this means for you

- Build a MEBS service from small, named parts: pick the routing instance for
  the service family you want, then follow its declared prerequisites to the
  attachment circuit, policies and communities it needs.
- Use a snippet's `Seen on:` list as an exact statement of where that
  configuration is validated — every device listed reproduces the body as
  written.
- Look for configuration where Junos puts it: the folder names now match the
  configuration hierarchy rather than a service label, in the repository and in
  Config Explorer.
- Browse a device role by category when you want the building blocks for one
  role without reading the whole library.
- Ask the JVD AI Assistant for any MEBS service and expect the full current
  library behind the answer.

---

### By the numbers

The MEBS snippet library more than doubled, and the 334 snippets reproduce
**238,660 configured instances** across the twenty published MEBS device
configurations. No device configuration was changed in this release.

<details>
<summary>Snippet library size</summary>

| Library | Before | After | Change |
| --- | ---: | ---: | ---: |
| MEBS — Junos | 74 | 157 | +83 |
| MEBS — Junos Evolved | 89 | 177 | +88 |
| **MEBS — total** | **163** | **334** | **+171** |
| All JVDs — total | 765 | 936 | +171 |

</details>

<details>
<summary>MEBS snippets by configuration category</summary>

| Category | Junos | Junos Evolved | Total |
| --- | ---: | ---: | ---: |
| Policy options | 60 | 66 | 126 |
| Routing instances | 29 | 34 | 63 |
| Interfaces | 20 | 22 | 42 |
| Protocols | 12 | 20 | 32 |
| Class of service | 11 | 11 | 22 |
| Groups | 10 | 12 | 22 |
| Routing options | 9 | 8 | 17 |
| Firewall | 2 | 2 | 4 |
| Bridge domains | 2 | 0 | 2 |
| Chassis | 1 | 1 | 2 |
| Forwarding options | 1 | 1 | 2 |
| **Total** | **157** | **177** | **334** |

</details>

<details>
<summary>Snippet file movement (MEBS)</summary>

| Change | Snippets |
| --- | ---: |
| Added | 193 |
| Renamed or moved | 136 |
| Removed (decomposed into smaller constructs) | 22 |
| Modified in place | 4 |
| **Categories** | **8 → 11** |

</details>

<details>
<summary>Coverage and metadata (MEBS)</summary>

| Measure | Before | After |
| --- | ---: | ---: |
| Configured instances reproduced | — | 238,660 |
| Validated device configurations | 20 | 20 |
| Declared dependencies | 281 | 384 |
| Snippets declaring a prerequisite | 106 | 170 |
| Template variables documented | 94 | 125 |
| Snippets in the assistant bundle | 163 | 334 |

</details>

<details>
<summary>Files changed by area</summary>

| Area | Files |
| --- | ---: |
| MEBS snippet library | 361 |
| Portal published assets | 57 |
| Other JVD assistant prompts | 32 |
| Portal tooling | 5 |
| MEBS assistant bundle | 5 |
| Snippet contract and glossaries | 3 |
| MEBS provenance data | 2 |
| Portal snippet data | 1 |
| Portal application | 1 |
| **Total** | **467** |

</details>

<details>
<summary>Lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Portal published assets | 19,644 | 9,044 | +10,600 |
| MEBS assistant bundle | 19,592 | 8,992 | +10,600 |
| Portal snippet data | 18,869 | 5,428 | +13,441 |
| MEBS snippet library | 8,363 | 1,919 | +6,444 |
| MEBS provenance data | 1,051 | 0 | +1,051 |
| Snippet contract and glossaries | 356 | 16 | +340 |
| Portal tooling | 237 | 15 | +222 |
| Other JVD assistant prompts | 32 | 32 | 0 |
| Portal application | 26 | 15 | +11 |
| **Total** | **68,170** | **25,461** | **+42,709** |

</details>

<details>
<summary>Quality gates</summary>

| Check | Result |
| --- | ---: |
| Snippet contract validation errors | 0 |
| Automated contract tests | 47 / 47 |
| Unresolved dependency targets | 0 |
| Cross-platform dependency violations | 0 |
| Device configuration files modified | 0 |

</details>

## 2026-08-31

Made **Metro Ethernet Business Services (MEBS)** BGP-overlay signalling
**role-aware**: each service now selects its target device's own deployed overlay
form automatically, instead of relying on a single fixed overlay reference.

A service snippet previously pointed at one overlay form. A service now declares
the overlay address-family it needs, and the exact published deployed overlay for
the target device is selected by that family — so every device gets its own
validated overlay, and none is offered where the device has no deployed form.
Selection is deterministic and fails closed: where no exact form applies, the
overlay is withheld rather than approximated.

### Improvements

#### Service Provider

- **Metro Ethernet Business Services — role-aware BGP overlay** — the 21 MEBS
  [service snippets](service_provider/metro_ethernet_business_services/configuration/snips)
  now select the target device's own-role BGP overlay by signalling family (EVPN,
  L2VPN, or L3VPN), drawn from the exact published deployed forms. The JVD AI
  Assistant's tier guidance follows the same deterministic rule, offering the
  overlay only where a device's validated form exists and withholding it otherwise.

#### Portal

- **Config Explorer — browse by device role (Beta)** — the
  [Config Explorer](https://juniper.github.io/jvd/portal/#snips) adds a **Roles**
  view to JVD browse: configuration snippets are grouped by the network device
  role of the devices that run them (Access Node, Metro Access, Metro Distribution
  Router, Metro Service Edge, Metro Edge Gateway, Aggregation, Core Router), so you
  can see every building block a given role uses. Selecting a snippet opens it
  side-by-side with the role tree. Available for Metro Ethernet Business Services
  to start.

## 2026-08-30

Gave the repository's **configuration snippet library** a verifiable provenance
contract, and made **Metro Ethernet Business Services (MEBS)** the first library
whose snippet applicability is complete and enforced.

The snippet library already let large validated configurations be reused as
building blocks, but a snippet's *"Seen on"* device list was a convention rather
than a checkable claim. It is now a contract: each snippet header is
machine-validated, every listed device must reproduce the snippet's configuration
exactly, dependencies between snippets are explicit and directional, and Junos and
Evolved-OS forms cross-link for easy navigation. Continuous integration enforces
the contract on every change.

### Improvements

#### Configuration snippet contract

- **Executable provenance** — a snippet's `Seen on:` list is an exact
  applicability claim: every listed device reproduces the snippet's configuration
  under one consistent set of variables. Approximate or aspirational device lists
  were corrected to their exact reproducing sets. The rules are published in the
  snippet contract (`SNIP-CONTRACT.md`).
- **Deterministic validation in CI** — a shared parser and typed validation checks
  run in continuous integration, so a snippet header means the same thing to the
  portal and to the validator.
- **Directional dependencies** — snippet *"Pair with"* relationships are explicit
  same-device prerequisites with a defined direction; reversed, dangling, and
  overly broad edges were corrected.
- **Cross-OS navigation** — the Junos and Evolved-OS forms of the same snippet are
  linked, and selecting the other-OS form keeps it visible in the portal.
- **Per-library readiness signal** — each JVD can declare whether its snippet
  applicability is fully audited (`complete`) or still in progress (`partial`).

#### Service Provider

- **Metro Ethernet Business Services — first fully-audited snippet library** —
  every
  [MEBS snippet](service_provider/metro_ethernet_business_services/configuration/snips)'s
  device applicability was re-derived from the published device configurations and
  corrected where it was approximate, advancing MEBS to `complete`. Reusable
  policies, community definitions, and variables were consolidated so snippets
  share one exact form instead of near-duplicates, and BGP-overlay output is
  limited to the exact published deployed forms rather than over-claiming support
  for other roles.

## 2026-08-27

Restored the JVD design guides across **all five solution areas** — Service
Provider, data center, security, Enterprise WAN, and optical transport — to
full-fidelity conversions of their published designs. Every one of these guides
had previously been reduced to a short summary that dropped most of the design
detail, tables, and diagrams. The complete content is now back in the repository,
so the design guides — and the JVD AI Assistant that reads them — reflect the
published designs faithfully.

In total, **21 design guides across 17 JVDs** were restored, adding back more
than **19,000 net lines** of design content — the solution rationale, validation
frameworks, deployment walkthroughs, command-line verification, and every table
and diagram from the published documents.

### Improvements

#### Service Provider

- **Metro Ethernet Business Services — full design guide** — the
  [design guide](service_provider/metro_ethernet_business_services/documentation/design-guide.md)
  is restored with its complete narrative, all 7 tables, and 13 figures, including
  the Metro Ring / Flexible Algorithm and inter-ring leaking design rationale.
- **5G xHaul Low-Latency Queueing — full design guide** — the
  [design guide](service_provider/low_latency_queueing/documentation/design-guide.md)
  now carries the complete CoS/latency design, all 38 tables (including the
  per-topology latency matrices), and all 32 figures.
- **Metro Fabric + Broadband Edge — full design guide** — the
  [design guide](service_provider/broadband_edge/documentation/design-guide.md) is
  restored with all 16 figures, all 12 tables, and the BNG redundancy and
  EVPN-VPWS service detail.
- **SP Core & Edge SRv6 — full design guide** — the
  [design guide](service_provider/srv6_core_edge/documentation/design-guide.md) now
  includes the complete IS-IS/BGP/Flex-Algo design, all 6 figures and tables, and
  the full per-device test-bed configuration reproduced inline.

#### Data center

- **Collapsed Data Center Fabric (with and without access switches) — full design
  guides** — the
  [Collapsed Fabric with Access Switches](data_center/adc/collapsed_dc_fabric_with_access/documentation/design-guide.md)
  and [Collapsed DC Fabric](data_center/adc/collapsed_dc_fabric/documentation/design-guide.md)
  guides now carry the complete Apstra deployment walkthrough, command-line
  verification, and all tables, with the topology and test-environment diagrams
  placed.
- **5-Stage EVPN-VXLAN — full design guide** — the
  [5-Stage guide](data_center/adc/5stage_evpn_vxlan/documentation/design-guide.md) is
  restored with the complete solution architecture, validated-functionality list,
  optics and scaling tables, and the architecture and lab-network diagrams.
- **EVPN-VXLAN Data Center Interconnect — full design guide** — the
  [DCI guide](data_center/adc/evpn_vxlan_dci/documentation/design-guide.md) now
  includes the three DCI methods (OTT, Type 2 and Type 2/Type 5 seamless stitching),
  the CLI flow-verification, and all nine tables.
- **AI Inference Frontend Fabric — full design guide** — the
  [AI Inference guide](data_center/aidc/aiml_inference_frontend/documentation/design-guide.md)
  is restored with the complete benchmark methodology, traffic-flow descriptions, and
  all fifteen tables.
- **AI GPU Multitenancy — design narrative restored** — the
  [AI GPU Multitenancy guide](data_center/aidc/aiml_multitenancy_backend/documentation/design-guide.md)
  now carries the full design narrative (server- vs GPU-level isolation, pure Type-5
  vs VLAN-aware implementation options, Type-5 control/forwarding-plane design, and
  the rail-optimized stripe architecture); the per-device configuration and
  appendices are linked to the validated configurations.
- **3-Stage EVPN/VXLAN Fabric — three full design guides** — the
  [base 3-Stage guide](data_center/adc/3stage_dc/documentation/design-guide.md), the
  [VMware NSX-T integration guide](data_center/adc/3stage_dc/documentation/design-guide-nsxt-integration.md),
  and the [IPv6-underlay guide](data_center/adc/3stage_dc_ipv6_update/documentation/design-guide.md)
  are all restored with their complete walkthroughs, validation results, and tables.

#### Security

- **Scale-Out Stateful Firewall and NAT — full design guides** — the
  [Enterprise (SFW + Source NAT)](security/scale_out_firewall_nat/documentation/design-guide-enterprise.md)
  and [Service Provider (SFW + CGNAT)](security/scale_out_firewall_nat/documentation/design-guide-service-provider.md)
  guides now carry the complete reference architecture, validated topologies,
  validation and event-testing frameworks, and the load-balancing solution
  details (ECMP consistent hashing and the Traffic Load Balancer), with all
  feature and traffic-profile tables reproduced.
- **Scale-Out IPsec — full design guides** — the
  [Enterprise](security/scale_out_ipsec/documentation/design-guide-enterprise.md)
  and [Mobile Service Provider](security/scale_out_ipsec/documentation/design-guide-mobile-sp.md)
  guides now include the complete use-case and reference architecture, deployment
  scenarios, validation framework, and the solution-architecture detail (traffic
  path, SRX MNHA, ECMP consistent hashing, and the Traffic Load Balancer for
  scale-out IPsec), with all validated-features and traffic-profile tables
  reproduced.

#### Enterprise WAN

- **Enterprise WAN for Finance and Stock Exchange — full design guide** — the
  [Finance/Stock guide](enterprise_wan/ewan_finance/documentation/design-guide.md)
  now carries the complete solution architecture (NG-MVPN with MPLS/RSVP-TE, RP
  redundancy and Anycast RP, EVPN single-active, L3VPN, TWAMP SLA monitoring, and
  Class of Service), the network-deployment model, and the validation framework,
  with the architecture, topology, and traffic-flow diagrams placed and the
  queue-priority and scaling tables reproduced.
- **Enterprise WAN — Advanced Core and Edge Services — full design guide** — the
  [Advanced Core & Edge guide](enterprise_wan/ewan_adv_core_edge/documentation/design-guide.md)
  now includes the layered solution architecture (underlay MPLS transport, EVPN
  overlay services — VPWS/ELAN/Type 5, and the network security layer), the key
  feature list, and the full validation framework, with the reference and
  validation topologies placed and the platform-summary, scale/performance, and
  network-convergence tables reproduced.
- **Enterprise WAN Edge and Core — full design guide** — the
  [EWAN Core & Edge guide](enterprise_wan/ewan_core_edge/documentation/design-guide.md)
  now carries the complete MPLS-backbone design (VPLS, L2 Circuit, and L3VPN with
  VRRP, NG-MVPN with S-PMSI, LDP, LFA/FRR, BFD, and ECMP), the key feature list,
  and the full validation goals/non-goals, with the typical-enterprise, design,
  and test-bed topology diagrams placed and the traffic-flow and scale-summary
  tables reproduced.

#### Optical transport

- **Data Center Interconnect over IPoDWDM (CORA) — full design guide** — the
  [DCI over IPoDWDM guide](optical/dci_over_ipodwdm/documentation/design-guide.md)
  now carries the complete Converged Optical Routing Architecture (CORA) rationale,
  the amplified and unamplified coherent-optics test beds, the validation
  framework for Juniper 400G Coherent Optics (JCO400), and the Junos, Junos
  Evolved, and ADTRAN FSP3000C Open Line System configuration templates reproduced
  inline.

#### Portal

- **Config Explorer label** — the Config Explorer card action now reads **Explore**
  to match the navigation and journey ladder used elsewhere in the portal.

### What this means for you

- Pull the latest `main` to get the complete design guides across every solution
  area, with their full tables and diagrams.
- If you use the JVD AI Assistant in **Learn & Design** mode, its answers for the
  restored JVDs are now grounded in the complete published content instead of a
  short summary.
- For the deployment guides, the Apstra UI screenshots are referenced by figure
  number and the resulting validated device configurations remain in each JVD's
  `configuration/conf/` directory. The SRv6 guide's inline test-bed configuration
  is a ready reference for the validated Apply-Groups, interfaces, IS-IS, BGP, and
  services stanzas, while the security guides link their exhaustive per-device
  configuration examples to `configuration/conf/` to stay readable.

---

### By the numbers

Twenty-one design guides across seventeen JVDs restored to full-fidelity
conversions of their published designs, adding back **+19,090 net lines** of
design content.

<details>
<summary>Net content restored, by area</summary>

| Area | Design guides | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: | ---: |
| Data center | 9 | 11,492 | 685 | +10,807 |
| Service Provider | 4 | 7,152 | 1,212 | +5,940 |
| Security | 4 | 2,813 | 1,441 | +1,372 |
| Enterprise WAN | 3 | 1,236 | 382 | +854 |
| Optical transport | 1 | 245 | 128 | +117 |
| Portal | — | 1 | 1 | 0 |
| **Total** | **21** | **22,939** | **3,849** | **+19,090** |

</details>

<details>
<summary>Service Provider — by JVD</summary>

| JVD | Lines added | Lines removed | Net | Figures |
| --- | ---: | ---: | ---: | ---: |
| Metro Ethernet Business Services | 1,142 | 216 | +926 | 13 |
| 5G xHaul Low-Latency Queueing | 2,165 | 521 | +1,644 | 32 |
| Metro Fabric + Broadband Edge | 1,128 | 390 | +738 | 16 |
| SP Core & Edge SRv6 | 2,717 | 85 | +2,632 | 6 |
| **Total** | **7,152** | **1,212** | **+5,940** | **67** |

51 new figure images were wired in and 16 SRv6 figures reused existing repo images.

</details>

<details>
<summary>Data center — by JVD</summary>

| JVD | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Collapsed Fabric with Access Switches | 2,272 | 31 | +2,241 |
| Collapsed DC Fabric | 1,292 | 43 | +1,249 |
| 5-Stage EVPN-VXLAN | 1,063 | 68 | +995 |
| EVPN-VXLAN DCI | 1,757 | 101 | +1,656 |
| AI Inference Frontend | 476 | 129 | +347 |
| AI GPU Multitenancy | 911 | 98 | +813 |
| 3-Stage EVPN/VXLAN (three guides) | 3,721 | 215 | +3,506 |
| **Total** | **11,492** | **685** | **+10,807** |

</details>

<details>
<summary>Security — by JVD</summary>

| JVD | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Scale-Out SFW+NAT — Enterprise (SNAT) | 699 | 424 | +275 |
| Scale-Out SFW+NAT — Service Provider (CGNAT) | 773 | 410 | +363 |
| Scale-Out IPsec — Enterprise | 672 | 346 | +326 |
| Scale-Out IPsec — Mobile SP | 669 | 261 | +408 |
| **Total** | **2,813** | **1,441** | **+1,372** |

The exhaustive per-device configuration-example sections are summarized and linked
to `configuration/conf/` rather than duplicated inline.

</details>

<details>
<summary>Enterprise WAN — by JVD</summary>

| JVD | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| EWAN Finance & Stock Exchange | 674 | 179 | +495 |
| EWAN Advanced Core & Edge Services | 377 | 143 | +234 |
| EWAN Core & Edge | 185 | 60 | +125 |
| **Total** | **1,236** | **382** | **+854** |

</details>

<details>
<summary>Optical transport — by JVD</summary>

| JVD | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| DCI over IPoDWDM (CORA) | 245 | 128 | +117 |
| **Total** | **245** | **128** | **+117** |

</details>

---

## 2026-08-13

Reliability and usability improvements to the Bring Your Own AI (BYOAI) launch
across every JVD, plus a configuration-accuracy fix in the Metro-as-a-Service
L2VPN snippets.

### Improvements

- **Faster, more reliable one-click launch** — the launch instructions now guide
  the assistant to recover gracefully when its browser tool declines the first
  fetch, so ChatGPT and Claude reach the JVD assistant with less delay. This
  applies to every JVD's assistant. The date-stamped, per-model behavior is
  documented in [USING-BYOAI.md](portal/public/USING-BYOAI.md).
- **Suggested questions match your mode** — in the JVD AI Assistant, the example
  questions now follow whether you pick **Learn & Design** or **Configure**,
  instead of showing the same generic set regardless of mode.
- **Quicker launch, clearer default** — press **Enter** in the question box to
  launch, and **Claude** is now flagged as the recommended, fastest-to-launch
  option.
- **Metro-as-a-Service L2VPN accuracy** — the BGP L2VPN (Kompella) service
  snippets now emit a distinct route-distinguisher and route-target, matching the
  validated per-PE convention (a unique route-distinguisher per PE, a shared
  route-target). See
  [l2vpn-kompella-vlan-based.conf](service_provider/metro_as_a_service/configuration/snips/evo/services/l2vpn-kompella-vlan-based.conf)
  and
  [l2vpn-kompella-port-based.conf](service_provider/metro_as_a_service/configuration/snips/junos/services/l2vpn-kompella-port-based.conf).

### What this means for you

- Pull the latest `main` — the BYOAI one-click launch is more resilient across AI
  providers, and the assistant's suggested questions now track your chosen mode.
- If you generate Metro-as-a-Service L2VPN configuration, regenerate it to pick up
  the corrected route-distinguisher / route-target handling.
- When choosing an assistant, start with Claude for the fastest, most consistent
  launch.

---

### By the numbers

<details>
<summary>Net lines changed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| portal | 369 | 255 | +114 |
| service_provider | 85 | 57 | +28 |
| data_center | 77 | 63 | +14 |
| enterprise_wan | 33 | 27 | +6 |
| security | 22 | 18 | +4 |
| optical | 11 | 9 | +2 |
| **Total** | **597** | **429** | **+168** |

</details>

<details>
<summary>What changed</summary>

Portal: mode-aware suggested questions, Enter-to-launch, a "recommended" marker,
and the refreshed BYOAI usage guide. Every JVD: a uniform update to the assistant
launch instructions. Metro-as-a-Service: the two BGP L2VPN (Kompella) snippets
corrected for distinct route-distinguisher / route-target.

</details>

---

## 2026-08-12

A reliability fix for the one-click **Bring Your Own AI (BYOAI)** launch.

### One-click BYOAI launch works again on Claude and ChatGPT

- **What happened** — Claude and ChatGPT recently tightened their web-fetch
  tools to refuse a URL unless it first appeared in a search. That safety check
  (not a blocked domain) caused the one-click launch to fail when the assistant
  tried to fetch the JVD prompt.
- **The fix** — the launch message now tells the assistant to search for the
  prompt and retry (or fetch it directly) if the first attempt is refused, and
  the prompts themselves no longer construct file URLs by hand. Confirmed
  working again on both Claude and ChatGPT across all BYOAI-equipped JVDs.
- **If you ever hit a snag** — you can still download the prompt and attach it,
  or use the portal's **Config Generator** (Stage 4 · Build), which needs no AI.

## 2026-08-06

A portal experience redesign. The JVD Portal gets a cleaner, more premium look, a
clearer five-stage journey, and a faster way to put your own AI to work — plus
mobile support and sharper copy throughout.

### The portal, redesigned

- **A clear five-stage journey** — Discover → Explore → Learn & Design → Build →
  Deploy is now front and center, with bold stage labels and an inviting
  call-to-action on each step, so it's obvious where to start and where to go next.
- **Clearer names** — the configuration browser is the **Explore** stage (Config
  Explorer), and the assistant is the **JVD AI Assistant**, grouped under a single
  **Learn & Design** stage.
- **A more premium look** — elevated cards with real depth and richer hover, an
  accent-highlighted catalog search that's easy to spot, refined typography and
  spacing, and a subtle animated network graphic on the landing page.
- **Works on mobile** — a new menu makes the full navigation available on phones
  and tablets.

### Ask your AI a question — right from the portal

- **Ask-a-question launch** — the **JVD AI Assistant** section adds an optional
  question box: type what you need and, if you like, choose **Learn & Design** or
  **Configure**, then launch straight into Claude or ChatGPT already loaded with
  the design's validated prompt and your question.
- **Guidance on model choice** — a new FAQ explains that most everyday
  ("utility-tier") models work well, with quick recommendations, and the fine
  print is consolidated into readable, normal-size answers.
- **Smoother browsing** — the design catalog is now swipeable, and copy across
  every section has been sharpened to make each tool's purpose clearer.

---

## 2026-08-03

A library-wide quality pass. The configuration building-block library gains more
accurate relationships and metadata, the portal's **Technology** and **Use Case**
browsers are redesigned to make designs and building blocks far easier to find,
the Config Generator picks up a batch of correctness and usability fixes, and
Metro Ethernet Business Services gains new L2 hot-standby building blocks.

### Building-block library

- **Accurate "pairs with" relationships** — across every design, misleading
  building-block links were pruned so that a "pairs with" relationship now means
  a genuine same-device dependency. The dependency graph reflects how the
  configuration actually fits together, instead of over-connecting unrelated
  blocks.
- **Correct "seen on" attribution** — the list of devices each building block was
  validated on is now reported accurately, including designs that share the same
  configuration across Junos and Junos Evolved.
- **Cleaner, fully-templated blocks** — remaining hardcoded identifiers in the
  Metro-as-a-Service building blocks were replaced with clearly-named variables,
  so every block renders cleanly for your own values.
- **New L2Circuit hot-standby blocks** — Metro Ethernet Business Services adds
  Hub and PE hot-standby pseudowire building blocks, aligned with the
  Metro-as-a-Service design and documented in the variable glossary.

### Browse and discovery

- **Redesigned Technology browser** — every building block now sits under a
  meaningful technology family and sub-group — EVPN, EVPN-ELAN, EVPN-VPWS, L3VPN,
  VPLS, IS-IS / SR, IRB and bridge domains, CCC cross-connects, classifiers and
  schedulers, firewall filters, and more. The old catch-all "Other" bucket and
  duplicate categories are gone, so expanding a technology now leads somewhere
  useful.
- **Intent-based Use Case browser** — all 18 designs in the building-block library
  are tagged by what they actually deliver — Carrier Ethernet (MEF), Business VPN
  Services, Data Center Interconnect, CGNAT, Mobile Backhaul and Fronthaul, SRv6,
  Coherent Optics, and more — so you can start from an outcome and find every
  design that supports it.

### Config Generator

- **L2Circuit hot-standby** now generates a correct three-device configuration,
  with a redesigned wizard — per-device cards, input validation, a per-device
  VLAN-normalization toggle, and batch entry.
- **Custom values accepted** — optional and enumerated fields such as MTU and
  label-block size now accept your own values without a false "not a validated
  value" warning; validated values remain available as suggestions.
- **Encapsulation preserved** — the no-normalize path keeps the interface
  encapsulation intact.

### AI assistant (BYOAI)

- The VS Code assistants run in a **read-only agent mode** and now fetch each
  design's validated corpus automatically, so answers stay grounded without any
  manual setup steps.
- Added a companion **model-context-protocol (MCP) server** teaser and refreshed
  the portal landing page and tools section.

### Enterprise WAN

- The Enterprise WAN core-and-edge design gains complete configuration and
  documentation, and inaccurate device references were removed.

### How we test before rolling out

- Every change is verified by rebuilding the entire portal — **all 18 designs,
  676 configuration building blocks, zero warnings** — and each building block is
  reconstructed and confirmed against its validated source configuration before
  release.

---

## 2026-07-23

The bring-your-own-AI (BYOAI) assistants gain a new one-click launch path for
VS Code, and we've published how BYOAI is designed for transparency and trust.

### AI assistant (BYOAI)

- **Open in VS Code** — alongside Claude and ChatGPT, every design's AI assistant
  can now be launched directly in **VS Code with GitHub Copilot Chat**. One click
  installs that design's assistant as a reusable **slash-command** — no copy-paste,
  and it stays available for every future session without returning to the portal.
  Available across all **17 validated designs**.
- **Read-only by design** — the VS Code assistant runs in a question-and-answer
  mode that does not edit files or run commands on your machine. Installing the
  assistant and running it are separate, deliberate steps that stay under your
  control.
- **Security & trust, documented** — the BYOAI guide now includes a plain-English
  **Security & trust** section. Every assistant prompt is a public, reviewable,
  narrowly-scoped task guide that works alongside — never overrides — your AI's own
  safety rules, and every response is grounded in validated, published content.

### How we test before rolling out

- **Hands-on across providers and tiers** — each assistant launch path is exercised
  by hand across multiple AI providers and model tiers, and the results are captured
  in a **date-stamped compatibility matrix** in the BYOAI guide, so you can see
  exactly what has been confirmed working and when.
- **Provably faithful building blocks** — the configuration the assistants draw from
  is validated by reconstructing each building block and confirming that every
  resulting statement appears, exactly, in the design's validated source
  configuration.
- **Verified end to end** — the new VS Code launch path was tested through the full
  install-and-run flow before release, and the portal is rebuilt and verified — all
  17 designs, 638 configuration building blocks, zero warnings — as part of every
  change.

### Fixes

- Corrected the title displayed on the Data Center Interconnect over IPoDWDM
  AI-assistant bundle.

---

## 2026-07-21

Six more validated designs join the library — spanning AI/ML data center
fabrics, collapsed and multi-stage EVPN-VXLAN, data center interconnect, and
coherent optical transport — each with full documentation, validated
configuration building blocks, and an AI assistant. The portal's AI assistants
also gain a built-in feedback loop.

### New designs

- **AI/ML Inference Frontend** — the frontend EVPN-VXLAN fabric for an AI/ML
  inference cluster (built with Juniper Apstra): documentation corpus, validated
  configuration building blocks, and an AI-assistant bundle.
- **EVPN-VXLAN Data Center Interconnect (DCI)** — the DCI extension that stitches
  data center fabrics together over an EVPN-VXLAN core, across both Junos and
  Junos Evolved platforms.
- **5-Stage EVPN-VXLAN Fabric** — the five-stage Clos data center design, scaled
  beyond a single pod.
- **Collapsed Data Center Fabric** — the two-switch collapsed-spine EVPN-VXLAN
  design for smaller sites.
- **Collapsed Data Center Fabric with Access Switches** — the collapsed design
  extended with an EX4400 access-switch layer for port expansion.
- **Data Center Interconnect over IPoDWDM** — high-capacity DCI using Converged
  Optical Routing Architecture (CORA): Juniper 400G Coherent Optics plugged
  directly into PTX, MX, and ACX routers, with no external transponder.

Each new design ships with a solution overview, design guide, test-report brief,
datasheet quick-reference, a library of templated Junos / Junos Evolved
configuration building blocks, and a bring-your-own-AI (BYOAI) assistant bundle
that can both generate grounded configuration and answer design questions.

### Portal

- **Bigger library** — the portal now indexes **17 validated designs** and
  **638 configuration building blocks**.
- **Service Configuration Generator** is now clearly marked **Under
  Construction** while more services and designs are wired in.

### AI assistant (BYOAI)

- **Built-in feedback loop** — every design's AI assistant now invites you to
  flag anything that looks off, re-checks the validated documentation, and
  corrects itself — and points you to the project's GitHub Issues to report a
  problem with a design.

---

## 2026-07-20

A new Scale-Out security design joins the library — complete with full
documentation, validated configuration building blocks, and an AI assistant —
alongside a library-wide quality pass that makes every configuration building
block provably faithful to the design it was validated on.

### New design: Scale-Out Stateful Firewall & NAT

- **Full design corpus** — the Connected Security Distributed Services (CSDS)
  ScaleOut stateful-firewall-and-NAT design is now documented end to end:
  solution overviews, design guides, and test-report briefs for **both**
  deployment focuses — Enterprise (Source NAT) and Service Provider (CGNAT) —
  plus a one-page datasheet quick-reference and a figure catalog.
- **Validated configuration building blocks** — 21 templated Junos
  configuration snippets covering the MX304 stateless load balancer (ECMP
  consistent-hashing and Traffic Load Balancer), the SRX stateful firewall and
  NAPT44 source/carrier-grade NAT, SRX Multinode High Availability, the
  eBGP/BFD transport, and the supporting interfaces, zones, and policies.
- **AI assistant (BYOAI)** — a bring-your-own-AI bundle for this design that can
  generate grounded configuration and answer design questions, automatically
  framing its answers for an Enterprise (Source NAT) or Service Provider (CGNAT)
  audience.

### Configuration library quality

- **Provable fidelity** — every configuration building block across the library
  was validated by rebuilding its configuration from the template and confirming
  that every resulting statement exists, exactly, in the design's validated
  source configuration. Six designs were corrected or verified so their building
  blocks now round-trip cleanly.
- **Clearer variables** — previously undocumented template variables were added
  to the glossaries for several designs (Metro Ethernet Business Services,
  3-Stage Data Center, and Enterprise WAN Advanced Core/Edge), and instance-name
  templating was made consistent — so the building blocks are easier to reuse
  correctly.
- **Cleaner source configuration** — a stray command-capture line that had
  leaked into 14 source device configurations (Broadband Edge and Low-Latency
  Queueing) was removed, so every configuration file now begins with real Junos
  configuration.

### Portal

- **Bigger library** — the portal now indexes **11 validated designs** and
  **578 configuration building blocks**, including the new Scale-Out Stateful
  Firewall & NAT design and its AI-assistant bundle.

### AI assistant (BYOAI)

- **More faithful design answers** — the AI-assistant bundle for every design
  now answers design questions grounded strictly in that design's validated
  documentation: it explains only what the design documents, says plainly when
  the documentation doesn't cover a point (instead of guessing), and attributes
  each explanation to its source document and section.

### What this means for you

- A complete, ready-to-use Scale-Out security design — documentation, validated
  configuration, and an AI assistant — for both enterprise and service-provider
  NAT use cases.
- Greater confidence that every configuration building block in the library
  faithfully reflects the design it was validated on, with clearer, better-
  documented variables when you adapt one to your network.
- When you ask a design assistant *why* something is configured a certain way,
  it answers from the validated design — or tells you the design doesn't say —
  rather than inventing a plausible-sounding rationale.

### By the numbers

| Item | Count |
|---|---|
| New design published (docs + configs + AI assistant) | 1 |
| New design documents (overviews, design guides, test briefs, datasheet) | 7 |
| New configuration building blocks | 21 |
| Designs with configuration-fidelity corrections/verification | 6 |
| Designs with hardened AI-assistant grounding | 11 |
| Source configuration files cleaned | 14 |
| Designs in the portal library | 11 |
| Configuration building blocks in the portal library | 578 |

---

## 2026-07-17

The JVD Portal gains a powerful global search and more accurate hardware
details, making it far easier to find the right design — and the exact
configuration — for what you need.

### Portal

- **Global search** — a new search bar on the home page (also opened with ⌘K or
  the `/` key) searches everything at once: validated designs, the full library
  of configuration building blocks, technologies, and use cases. Results are
  grouped and ranked, and jump you straight to the right place.
- **Search that understands the designs** — searching a technology, platform, or
  feature (for example `EVPN-VXLAN`, `SRX4700`, `pseudowire`, or `flex-algo`)
  now returns every design that actually uses it — matched against each design's
  documentation and validated configuration, not just its title.
- **Typo tolerance** — if a search finds nothing, the portal suggests close
  matches (`bpg` → `bgp`), so a small slip still gets you there.
- **More accurate hardware** — each design's platform list was reconciled
  against its documentation and configuration files, so the hardware shown
  reflects what the design actually validates.

### What this means for you

- Find the right JVD — or the exact config snippet — in seconds, from anywhere
  on the page.
- Trust that a search for a platform or technology surfaces every design that
  truly uses it.

---

## 2026-07-16

The JVD Portal gets a usability, discoverability, and shareability refresh —
making it faster to find the right design, clearer why the portal exists
alongside the published JVDs, and better looking when shared or indexed.

### Portal

- **Find a design faster** — a new catalog search bar filters the full JVD
  library by name, description, area, platform, or OS, and every design card now
  links straight to both its GitHub configuration and its documentation on
  juniper.net.
- **"Why this portal" at a glance** — a new home-page band explains the portal
  in five seconds: the full designs are published on juniper.net, and the portal
  is where you act on them — find the right design, learn how it's built, plan
  it, and generate validated configuration.
- **Better link previews** — shared portal links now render a branded preview
  card with a title, summary, and image on Slack, Teams, LinkedIn, and X.
- **Easier to discover** — the portal now exposes structured catalog data and a
  no-JavaScript fallback, so search engines and AI assistants can index every
  validated design in the library.
- **Curated platform tags** — each design's platform tags were tidied so they
  reflect the switches and routers actually validated in that design (for
  example, EX-series access switches now appear on the collapsed-fabric-with-
  access design).

### What this means for you

- Jump to the right JVD in seconds, then go straight to its configuration or its
  full documentation.
- Share portal links that look intentional and on-brand in chat and social.
- Find validated designs more easily through search engines and AI assistants.

---

## 2026-07-15

Four more Juniper Validated Designs gain the full treatment — an AI-assisted
design assistant plus a complete documentation corpus — and the Data Center
track joins the program for the first time. SP Core & Edge SRv6 and Enterprise
WAN for Finance & Stock Exchange are joined by the first two Data Center
designs: the 3-Stage EVPN-VXLAN fabric and the AI Data Center Multitenancy GPU
backend. The Bring Your Own AI experience also gains a usage guide and clearer
launch guidance.

### New content

- **SP Core & Edge SRv6 — design assistant and documentation** — the SRv6 JVD
  gains an AI-assisted design assistant and a full documentation corpus in
  [`service_provider/srv6_core_edge/`](service_provider/srv6_core_edge/):
  design guide, solution overview, test report brief, datasheet, and topology
  figures. Covers SRv6 micro-SID transport with IS-IS Flex-Algo, TI-LFA fast
  reroute, inter-AS Option C, and GRT / L3VPN / EVPN E-Line services, validated
  on Junos OS / Junos OS Evolved 24.4R2.
- **Enterprise WAN for Finance & Stock Exchange — design assistant and
  documentation** — a full corpus in
  [`enterprise_wan/ewan_finance/`](enterprise_wan/ewan_finance/): an
  ultra-low-latency, multicast-centric MPLS/RSVP-TE WAN delivering NG-MVPN
  (SPT-only, RSVP-TE P2MP), EVPN virtual-switch Active/Standby ESI multihoming,
  L3VPN VRFs, and a core-router virtual-router context with TWAMP SLA
  monitoring, across MX304/MX10004, ACX7100, and PTX10001/10003.
- **3-Stage Data Center (EVPN-VXLAN) — first Data Center design with the full
  treatment** — [`data_center/adc/3stage_dc/`](data_center/adc/3stage_dc/) gains
  a design assistant and documentation for the EVPN-VXLAN edge-routed-bridging
  fabric built with Juniper Apstra: a VLAN-aware MAC-VRF and EVPN Type-5 VRFs
  over an eBGP Clos underlay + EVPN overlay, across QFX5220 spines, QFX5120
  server leaves, and QFX5130/QFX5120 border leaves. Includes companion
  documentation for the VMware NSX-T integration and IPv6-underlay variants.
- **AI Data Center Multitenancy with EVPN/VXLAN — first AI design with the full
  treatment** —
  [`data_center/aidc/aiml_multitenancy_backend/`](data_center/aidc/aiml_multitenancy_backend/)
  gains a design assistant and documentation for the GPU backend fabric that
  delivers GPU as a Service (GPUaaS): per-tenant EVPN Type-5 IP-VRFs on a
  rail-optimized stripe of QFX5240 switches, with RoCEv2 lossless transport,
  DCQCN congestion management, and Dynamic Load Balancing.

### Portal

- **Bring Your Own AI — usage guide and launch clarity** — a new Using BYOAI
  guide documents which AI models and tiers are tested and working, how to
  verify your AI can fetch the design content, and how to attach or paste the
  assistant prompt when your AI can't browse the web. Launch guidance is
  corrected to make clear the assistant needs an AI with web access.

### What this means for you

- Explore SRv6, Enterprise WAN Finance, and the first two Data Center designs
  (3-Stage EVPN-VXLAN and AI Multitenancy) in the portal's Design & Planner —
  ask architecture and scaling questions and get answers cited to the validated
  design.
- Generate ready-to-deploy configuration for any of these designs with your own
  AI assistant or the portal Config Generator.
- Before launching the assistant, check the Using BYOAI guide to pick an AI
  model/tier that can fetch the design content — or use the attach / paste
  fallback.

---

### By the numbers

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| service_provider/srv6_core_edge | 23 | 0 | 0 | 0 | 3 |
| enterprise_wan/ewan_finance | 33 | 0 | 0 | 0 | 3 |
| data_center/adc/3stage_dc | 25 | 0 | 0 | 0 | 3 |
| data_center/aidc/aiml_multitenancy_backend | 19 | 0 | 0 | 0 | 3 |
| portal | 39 | 0 | 0 | 2 | 0 |
| **TOTAL** | **139** | **0** | **0** | **2** | **12** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| service_provider/srv6_core_edge | 6,710 | 0 | +6,710 |
| enterprise_wan/ewan_finance | 5,230 | 0 | +5,230 |
| data_center/adc/3stage_dc | 6,128 | 0 | +6,128 |
| data_center/aidc/aiml_multitenancy_backend | 3,723 | 0 | +3,723 |
| portal | 19,018 | 6 | +19,012 |
| **Total** | **40,809** | **6** | **+40,803** |

</details>

## 2026-07-14

Two more JVDs — Metro Ethernet Business Services and Enterprise WAN
Advanced Core and Edge Services — gain full design documentation, a
concise datasheet, and an AI-assisted design assistant. Enterprise WAN
is the first non-Metro design to get the complete treatment. The portal's
Config Generator and Design & Planner are hardened for reliability.

### New content

- **Metro Ethernet Business Services documentation** — the Metro EBS JVD
  gains a full design corpus in
  [`service_provider/metro_ethernet_business_services/documentation/`](service_provider/metro_ethernet_business_services/documentation/):
  a design guide, solution overviews and test report briefs for both the
  `03-01` foundation and the `03-03` platform refresh, a one-page
  datasheet, and topology diagrams. Covers the Cloud Metro fabric +
  multi-ring architecture across ACX7024/ACX7100/ACX7348/ACX7509 (EVO),
  MX204/MX304/MX10004 (Junos), and PTX10001-36MR, with EVPN-VPWS, EVPN-FXC,
  EVPN-ELAN, EVPN Type-5, and SR-MPLS transport.
- **Enterprise WAN Advanced Core and Edge Services — design assistant and
  documentation** — the Enterprise WAN JVD gains its first AI-assisted
  design assistant plus a full documentation corpus in
  [`enterprise_wan/ewan_adv_core_edge/`](enterprise_wan/ewan_adv_core_edge/):
  a design guide, solution overview, test report brief, datasheet, and
  topology diagrams. This MPLS-backbone design delivers EVPN-VPWS,
  EVPN-ELAN, and EVPN Type-5 services over mixed Segment Routing + LDP
  transport, with MACsec encryption and BGP FlowSpec DDoS protection,
  validated across MX304/MX10004, ACX7509/ACX7100-48L, and
  PTX10003-80C/PTX10001-36MR.
- **Per-JVD datasheets** — Metro-as-a-Service, Metro EBS, and Enterprise
  WAN each now ship a concise one-page datasheet summarizing device roles,
  featured platforms, protocols, services, and use cases — a fast reference
  before diving into the full design guide.

### Portal

- **Config Generator reliability** — the EVPN-FXC builder now
  auto-increments VLAN IDs across bundled UNIs (so multi-UNI services no
  longer collapse into one), flags overlaps inline, and offers a
  downloadable `$VAR` template alongside the rendered config.
- **Design & Planner (Bring Your Own AI)** — the assistant now starts
  reliably on any account and adds a **Design mode** grounded in each JVD's
  published documentation, so you can ask architecture and scaling
  questions and get answers cited to the validated design. Metro EBS and
  Enterprise WAN join Metro-as-a-Service as AI-equipped designs.

### Repository

- **Licensing clarity** — a `NOTICE` file and README statement clarify that
  this is an official Juniper resource under Apache 2.0, with guidance on
  derived works and trademarks.

### What this means for you

- Pull the latest `main` to get the Metro EBS and Enterprise WAN
  documentation, the three new datasheets, and the updated portal.
- Start from a JVD's **datasheet** for a one-minute overview, then follow
  it into the design guide for depth.
- Launch **Design & Planner** and pick Design mode to explore an
  architecture with answers grounded in the published JVD documentation.

---

### By the numbers

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Modified |
| --- | ---: | ---: |
| `enterprise_wan/ewan_adv_core_edge` | 22 | 0 |
| `service_provider/metro_ethernet_business_services` | 22 | 2 |
| `service_provider/metro_as_a_service` | 1 | 3 |
| `portal` | 9 | 13 |
| `.github` + repo root | 3 | 5 |
| **TOTAL** | **57** | **23** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Enterprise WAN (docs + assistant) | 5,708 | 0 | +5,708 |
| Metro EBS (docs + assistant) | 1,277 | 287 | +990 |
| Metro-as-a-Service (datasheet) | 308 | 127 | +181 |
| Portal (generator, assistant, bundles) | 6,903 | 526 | +6,377 |
| Automation + repo root | 200 | 54 | +146 |
| **Total** | **14,379** | **968** | **+13,411** |

</details>

---

## 2026-07-08

The Metro-as-a-Service (MaaS) JVD gains a validated configuration snip
library, and the JVD portal adds two ways to turn those designs into
config: a deterministic Config Generator and an AI-assisted design
workflow. The portal is reorganized into a four-step path — Discover,
Learn, Design, Build.

### New content

- **Metro-as-a-Service snip library** — a validated library of Junos and
  Junos EVO configuration snippets in
  [`service_provider/metro_as_a_service/configuration/snips/`](service_provider/metro_as_a_service/configuration/snips/).
  Covers the MEF Carrier Ethernet service families: E-Line (EVPN-VPWS,
  L2VPN, BGP-VPLS, EVPN-FXC), E-LAN (EVPN-ELAN VLAN-based, VLAN-bundle and
  port-based, BGP-VPLS), E-Tree (EVPN E-Tree), and Pseudowire Headend
  Termination. Validated across ACX7024/ACX7100/ACX7509 (EVO), MX204/MX304
  (Junos), and PTX10001-36MR. Each snip carries source provenance, a
  variable glossary, and pair-with references.

### Portal

- **Config Generator** — a deterministic builder that renders
  download-ready Junos / Junos EVO service configuration from the validated
  snip library. Metro-as-a-Service E-Line, E-LAN, E-Tree, EVPN-FXC, and
  PWHT are available, with per-service options for homing, VLAN handling,
  route-target export, and class-of-service.
- **Design & Planner (Bring Your Own AI)** — a conversation-driven workflow
  that pairs the AI you already use with a JVD's validated snip library to
  plan a design and build configuration.
- **New layout** — the portal is organized as Discover (JVD Catalog), Learn
  (Config Explorer), Design (Design & Planner), and Build (Service
  Configuration Generator), with links between each step.

### What this means for you

- Pull the latest `main` to get the Metro-as-a-Service snip library and the
  updated portal.
- If you are building a Metro Carrier Ethernet service, start from the
  Config Generator or the snip library instead of writing configuration
  from scratch.
- Use the Design & Planner when you want design and scaling guidance
  grounded in a validated design.

---

### By the numbers

<details>
<summary>Per-area changes</summary>

| Area | Added | Modified | Files | Lines added |
| --- | ---: | ---: | ---: | ---: |
| `service_provider/metro_as_a_service` (snip library) | 35 | 12 | 47 | 13,224 |
| `portal` (Config Generator, Design & Planner, layout) | 13 | 5 | 18 | 17,842 |
| `Documentation` | 1 | 0 | 1 | 51 |
| **Total** | **49** | **17** | **66** | **31,117** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| service_provider/metro_as_a_service | 13,224 | 75 | +13,149 |
| portal | 17,842 | 597 | +17,245 |
| Documentation | 51 | 0 | +51 |
| **Total** | **31,117** | **672** | **+30,445** |

</details>

---

## 2026-06-26

README standardization across all 20 JVDs, plus the new AI Data Center
Frontend Fabric for Inference JVD organized and onboarded.

### New content

- **AI Inference Frontend Fabric** — new JVD in
  [`data_center/aidc/aiml_inference_frontend/`](data_center/aidc/aiml_inference_frontend/).
  Validated configurations for a leaf-spine frontend fabric supporting
  AI inference workloads with AMD Instinct MI300X GPUs, Apstra-managed
  QFX5130-32CD leafs and QFX5220-32CD spines (additional validated
  platforms: QFX5140-24CD8O, QFX5230-64CD, QFX5240-64OD). Includes
  topology diagram extracted from the JVD document.

### Improvements

- **README standardization** — all 20 JVD READMEs updated to a
  consistent format: one-line summary blockquotes, highlights sections,
  validated hardware tables with direct config file links, and
  corrected JVD documentation URLs. 14 of 20 JVDs now meet all
  required README criteria.

### What this means for you

- If you're building an AI inference frontend network, the new JVD
  provides validated leaf-spine configs with Apstra automation ready
  to adapt to your GPU cluster topology.
- Every JVD README now links directly to each device config file
  and its Juniper docs page — easier to navigate whether you're
  browsing on GitHub or cloning the repo.

---

## 2026-06-01

New 70-snip library for the 5G xHaul Low-Latency Queueing JVD, plus two
Enterprise WAN snip libraries audited and enriched — EWAN Advanced
Core & Edge and EWAN Finance. The repository now also carries an
explicit Apache-2.0 license.

### New content

- **Low-Latency Queueing snip library** — 70 new configuration
  snippets (39 EVO, 31 Junos) in
  [`service_provider/low_latency_queueing/configuration/snips/`](service_provider/low_latency_queueing/configuration/snips/).
  Covers 5G fronthaul, midhaul, and backhaul QoS across
  ACX7509/ACX7100/ACX7024 (EVO), PTX10001-36MR (EVO), and
  MX480/MX204/MX304 (Junos). Includes 8-class CoS model aligned to
  O-RAN multi-priority requirements, EVPN-ELAN/VPWS/FXC services,
  BGP-VPLS, L3VPN-IRB, per-hop behavior classifiers (DSCP, EXP,
  802.1p), and SR-ISIS/MPLS transport.

- **EWAN Advanced Core & Edge snip library audit** — headers enriched
  across all 48 snips in
  [`enterprise_wan/ewan_adv_core_edge/configuration/snips/`](enterprise_wan/ewan_adv_core_edge/configuration/snips/).
  Pair-with cross-references corrected, Seen-on device lists validated
  against source configs (MX304, MX204, ACX7100-48L running Junos),
  and service-mapping metadata injected for EVPN-VPWS, L3VPN, and
  SR-MPLS transport services.

- **EWAN Finance snip library audit** — headers enriched across all
  38 snips in
  [`enterprise_wan/ewan_finance/configuration/snips/`](enterprise_wan/ewan_finance/configuration/snips/).
  Topology-derived use-case map added covering MPLS RSVP-TE transport,
  multicast (P2MP LSPs), L3VPN, EVPN Virtual Switch, and Virtual
  Router services across MX304 and ACX7100-48L devices running
  Junos EVO.

- **Apache-2.0 license** — the repository now includes an explicit
  [`LICENSE`](LICENSE) file (Apache License, Version 2.0), clarifying
  reuse terms for all configurations and snippets.

- **Portal snip data** regenerated — the
  [Snip Library browser](https://juniper.github.io/jvd/portal/#snips)
  reflects the new LLQ library and updated header metadata for both
  EWAN libraries (515 snips across 9 JVDs).

### What this means for you

- If you're deploying 5G xHaul with low-latency QoS, start from the
  LLQ snips — they provide a validated 8-class CoS model with
  per-hop classifiers ready to adapt to your DSCP/EXP marking scheme.
- Pull the latest `main` to get corrected cross-references in both
  EWAN snip libraries — `Pair with:` and `Seen on:` sections now
  accurately reflect validated device pairings.
- If you're building an MPLS/RSVP-TE or multicast design, start from
  the EWAN Finance snips — they cover P2MP LSPs and MVPN patterns
  not found in other JVDs.
- Reuse of any content is now governed by the Apache-2.0 license at
  the repo root.

---

### By the numbers

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Modified | Lines added | Lines removed |
| --- | ---: | ---: | ---: | ---: |
| `service_provider/low_latency_queueing` | 72 | 0 | 3,376 | 0 |
| `enterprise_wan/ewan_adv_core_edge` | 0 | 34 | 107 | 9 |
| `enterprise_wan/ewan_finance` | 0 | 20 | 80 | 15 |
| `portal/` | 0 | 2 | 5,542 | 635 |
| `LICENSE` | 1 | 0 | 190 | 0 |
| **TOTAL** | **73** | **56** | **9,295** | **659** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| Service Provider (LLQ) | 3,376 | 0 | +3,376 |
| Enterprise WAN | 187 | 24 | +163 |
| Portal | 5,542 | 635 | +4,907 |
| License | 190 | 0 | +190 |
| **Total** | **9,295** | **659** | **+8,636** |

</details>

---

## 2026-05-30

Quality sweep across three snip libraries — SRv6, Broadband Edge
(BBE), and 3-Stage Data Center (Apstra). Every library now carries
audited headers, corrected cross-references, and topology-derived
service-mapping metadata.

### New content

- **SRv6 snip library audit** — headers standardized across all 36
  snips, taxonomy corrected (new `bootstrap` category for chassis /
  system / gRPC stanzas), 7 new snips added (forwarding-options,
  class-of-service, SRv6 locator summarization), one spurious EVO
  snip removed, and a `vrf-target` variable mismatch fixed.

- **BBE snip library audit** — service-mapping headers injected into
  all 3 service snips with topology-derived instance counts and
  device distribution, cross-OS pair-with references cleaned up,
  and pair-with reciprocity completed across 30+ snips.

- **3-Stage DC (Apstra) snip library audit** — service-mapping
  headers added to all 3 service snips (4 instances across
  blue/green/red VRFs + evpn-1 MAC-VRF), cross-OS pair-with
  violations removed, 23 missing reciprocal pair-with links
  added across 15 snips, and missing EVO variables corrected.

- **Portal snip data** regenerated — the
  [Snip Library browser](https://juniper.github.io/jvd/portal/#snips)
  now reflects the corrected headers and service-mapping metadata
  for all three audited libraries (442 snips across 8 JVDs).

### What this means for you

- Every snip's `Pair with:` section is now reciprocal — if snip A
  says "pair with B", snip B says "pair with A". This makes it
  safe to navigate the dependency graph in either direction.
- Service snips now include a `JVD service mapping` block that
  shows exactly how many instances of the service exist in the
  reference design, which devices host them, and what VRF /
  MAC-VRF names are used. This gives you a quick inventory
  before you start templating.
- Cross-OS pair-with references (Junos ↔ EVO) that violated
  platform compatibility rules have been removed, so the
  portal's "Related snips" panel no longer suggests impossible
  pairings.

### By the numbers

| Area | Files changed |
| --- | --- |
| SRv6 snips | 43 files (7 new, 36 refreshed, 1 removed) |
| BBE snips | 32 files (headers + pair-with fixes) |
| 3-Stage DC snips | 17 files (headers + pair-with fixes) |
| Portal snip data | 442 snips indexed across 8 JVDs |

---

## 2026-05-29

The Metro Ethernet Business Services (MEBS) snip library gets a
refresh: eight new service templates fill out the L2VPN / L3VPN
catalog, the generic `l3vpn-vrf` snip is split into two
protocol-specific templates so that VRFs are now categorized
by their PE-CE protocol, and the BYOAI assistant's
"what can I generate" menu has been rewritten to match the
library's actual coverage.

### New content

- **New MEBS service templates** under
  [`service_provider/metro_ethernet_business_services/configuration/snips/`](service_provider/metro_ethernet_business_services/configuration/snips/):
  - **EVPN-FXC** (Flexible Cross-Connect) for both
    Junos
    and
    EVO
    — bundle multiple UNIs under one `evpn-vpws` instance with
    an FXC collector group.
  - **EVPN E-Tree** for
    Junos
    — MEF E-Tree (root / leaf) on a Junos mac-vrf with
    `etree-ac-role` on each UNI.
  - **Slim L3VPN IRB-anchor VRF** for
    Junos
    and
    EVO
    — a Type-5 anchor VRF that pairs with an EVPN-ELAN MAC-VRF
    for L2+L3 IRB services (host /32s ride RT-2, no
    `ip-prefix-routes` block).
  - **L2Circuit floating pseudowires** for
    Junos
    and EVO
    — static-label PW landing on a `ps<N>` pseudowire-subscriber
    anchor.
  - **L2Circuit local-switching** for
    EVO
    — port-to-port hairpin on one PE via
    `end-interface`.
  - **EVO BGP-VPLS** at
    `evo/services/bgp-vpls.conf`
    — completes the BGP-VPLS cross-OS pair (the Junos template
    already shipped).
  - **Junos EVPN-ELAN virtual-switch IRB** at
    `junos/services/evpn-elan-virtual-switch-irb.conf`
    — the legacy `virtual-switch` shape with IRB, alongside the
    existing mac-vrf variant.

- **L3VPN split by PE-CE protocol** — the generic `l3vpn-vrf`
  template is replaced by two protocol-specific templates,
  shipped for both Junos and EVO:
  - `l3vpn-bgp.conf`
    — L3VPN VRF with PE-CE eBGP (`as-override`,
    BGP routing-options).
  - `l3vpn-ospf.conf`
    — L3VPN VRF with PE-CE OSPF (area 0,
    `interface-type p2p`).

- **Two new MEBS interface templates**:
  - `junos/interfaces/pseudowire-subscriber.conf`
    — the `ps<N>` anchor used by floating-pw services.
  - [`junos/interfaces/ethernet-bridge.conf`](service_provider/metro_ethernet_business_services/configuration/snips/junos/interfaces/ethernet-bridge.conf)
    — `encapsulation ethernet-bridge` UNI shape.

- **BYOAI menu refreshed** — the
  [MEBS BYOAI](service_provider/metro_ethernet_business_services/configuration/snips/byoai/)
  assistant's
  [`MENU.md`](service_provider/metro_ethernet_business_services/configuration/snips/byoai/MENU.md)
  and system-prompt greeting are reorganized into four
  groups — **L2VPN / E-Line**, **L2VPN / E-LAN + E-Tree**,
  **L2 + L3 IRB**, and **L3VPN** — listing exactly the
  services the new template set can build (17 generation
  flows in total). The downloadable snip bundle
  (`jvd-mebs-snips.md`) and assistant prompt
  (`jvd-mebs-byoai-prompt.txt`) have been regenerated to match.

- **Pair-with cross-references updated** across roughly fifteen
  existing MEBS snips so the same-device dependency graph stays
  consistent with the new and renamed service templates
  (e.g. `apply-group` GR-EDGE-INTF parents for FXC and BGP-VPLS;
  ethernet-bridge UNI for EVPN E-Tree; the bgp / ospf split
  picked up by every snip that previously referenced
  `l3vpn-vrf`).

- **JVD Portal Snip Library** rebuilt to surface the refreshed
  MEBS catalog —
  [Snip Library browser](https://juniper.github.io/jvd/portal/#snips)
  now lists 446 snips across the eight published JVDs, with
  the new MEBS templates browsable by JVD, technology, and
  MEF use case.

### What this means for you

- If you're building a Metro Ethernet service against MEBS,
  the services tree
  is now a one-snip-per-shape catalog: pick `evpn-vpws` /
  `evpn-fxc` / `evpn-etree` / `l3vpn-bgp` / `l3vpn-ospf` /
  `l2circuit-floating-pw` etc. directly, instead of forking
  a generic VRF or VPWS template and rewriting it.
- Every new template carries the same five-section header
  (`Topic`, `Seen on`, `Highlights`, `Pair with`,
  `JVD service mapping`, `Variables`), so the deployment
  workflow is unchanged — `Pair with` still tells you which
  `interfaces/`, `apply-groups/`, `firewall/`, `cos/`, and
  `policy/` snips must coexist on the same device.
- The MEBS BYOAI assistant now offers exactly the generation
  flows the library can actually produce — no more asking
  the assistant for a service shape only to find the
  underlying template doesn't exist.

### By the numbers

| Area | Files changed |
| --- | --- |
| MEBS service snips (Junos + EVO) | +15 new, ~10 refreshed, 2 removed |
| MEBS interface snips (Junos) | +2 new |
| MEBS apply-group / cos / firewall / policy / transport snips | ~25 Pair-with header touch-ups |
| BYOAI bundle (MENU + system prompt + snip bundle + manifest) | 5 files refreshed |
| Portal snip data | 446 snips indexed across 8 JVDs |

---

## 2026-05-28

The Metro-as-a-Service (MaaS) JVD gains its first reusable
configuration-snippet library — 112 templates covering the full
MEF service portfolio (E-Line, E-LAN, E-Tree, E-Access) across
both Junos (MX, ACX5448, ACX710) and Junos EVO (ACX7024,
ACX7100, ACX7509) platforms, organized into a parallel
`junos/` and `evo/` tree by category. A small set of source
configurations under [`metro_as_a_service/configuration/conf/`](service_provider/metro_as_a_service/configuration/conf/)
was also refreshed for accuracy.

### New content

- **MaaS Configuration Snip Library** — 112 reusable templates for the
  [`metro_as_a_service`](service_provider/metro_as_a_service/) JVD,
  organized under
  [`configuration/snips/`](service_provider/metro_as_a_service/configuration/snips/)
  with dual Junos and EVO trees across 6 categories:
  `services/` (EVPN E-LAN incl. port-based / vlan-bundle / type-5,
  EVPN E-Tree, EVPN VPWS incl. LSW and port-based, EVPN FXC
  vlan-aware / vlan-unaware, BGP-VPLS, L2VPN Kompella,
  static l2circuit incl. floating-pw / hot-standby, bridge-domain),
  `interfaces/` (vlan-bridge incl. ESI / QinQ / E-Tree leaf/root,
  vlan-ccc with vlan-map ESI, ethernet-bridge, ethernet-ccc,
  IRB L3, pseudowire subscriber, physical-mtu),
  `firewall/` (color-aware and color-blind filters for families
  ccc, bridge, and ethernet-switching, with L2CP and per-CoS
  variants),
  `cos/` (forwarding-classes, ieee-802.1p / MPLS-EXP classifiers,
  rewrite-rules, schedulers and scheduler-map, CoS-binding
  templates for both ieee-802.1p and MPLS encaps),
  `policy/` (L3VPN RT, VPN RT export), and
  `apply-groups/` (MEF forwarding-profile).
  Every template carries the standard five-section header
  (`Topic`, `Seen on`, `Highlights`, `Pair with`, `JVD service
  mapping`, `Variables`) and a
  [`_variables.md`](service_provider/metro_as_a_service/configuration/snips/_variables.md)
  glossary defines all 49 `$VARIABLE` placeholders. A
  [`README.md`](service_provider/metro_as_a_service/configuration/snips/README.md)
  documents the OS / category layout, deployment workflow, and
  the same-device `Pair with` dependency model.

- **Source configuration updates** — ten files under
  [`configuration/conf/`](service_provider/metro_as_a_service/configuration/conf/)
  were updated for accuracy: a CoS code-point value was
  corrected on `FC-HIGH` in eight service captures, a `family
  ccc` wrapper was restored on one firewall filter, a missing
  CoS `scheduler-map` binding was added to one VPWS edge
  config, and a missing closing brace on one class-of-service
  block was repaired.

- **JVD Portal snip browser** — the new MaaS library is wired
  into the [Snip Library browser](https://juniper.github.io/jvd/portal/#snips)
  on the JVD Portal. Browse by JVD, technology, or use case
  (Service Provider / Metro / Business Services / MEF); each
  snip page renders the body with syntax highlighting and
  resolves `Pair with` links to other MaaS snips.

### What this means for you

- If you're deploying Metro Ethernet services on Juniper MX or
  ACX platforms, start from the new
  [MaaS snip library](service_provider/metro_as_a_service/configuration/snips/).
  Each `services/` template lists exactly which `interfaces/`,
  `firewall/`, and `cos/` snips must coexist on the same device,
  so you can assemble a working configuration without
  cross-referencing the full source captures.
- Junos and EVO templates live in sibling paths under
  `junos/` and `evo/`, making it easy to compare the two OSes
  for the same service shape (e.g. EVPN-FXC, l2circuit, EVPN
  E-LAN) and pick the right one for your platform.
- The library covers six MEF service families end-to-end —
  E-Line (EPL, EVPL), E-LAN (EP-LAN, EVP-LAN), E-Tree
  (EP-Tree, EVP-Tree), and E-Access — including less-common
  patterns like EVPN E-LAN Type-5, EVPN E-Tree, L2VPN
  Kompella, and pseudowire-headend-termination via
  `l2circuit-floating-pw`.

---

### By the numbers

<details>
<summary>Per-area changes</summary>

| Area / JVD | Added | Modified |
| --- | ---: | ---: |
| `service_provider/metro_as_a_service/configuration/snips` | 114 | 0 |
| `service_provider/metro_as_a_service/configuration/conf` | 0 | 10 |
| `portal` (snip browser wiring) | 0 | 4 |
| **TOTAL** | **114** | **14** |

</details>

<details>
<summary>Net lines added</summary>

| Area | Lines added |
| --- | ---: |
| Junos templates (`junos/`) | 3,132 |
| EVO templates (`evo/`) | 3,417 |
| Documentation (`_variables.md` + `README.md`) | 282 |
| **Total** | **6,831** |

</details>

<details>
<summary>MaaS snip-library content breakdown</summary>

| Content | Files | Lines |
| --- | ---: | ---: |
| Junos templates (6 categories) | 50 | 3,132 |
| EVO templates (6 categories) | 62 | 3,417 |
| Variables glossary (`_variables.md`) | 1 | 59 |
| Snip-library `README.md` | 1 | 223 |
| **Total** | **114** | **6,831** |

</details>

<details>
<summary>MaaS snips by OS and category</summary>

| Category | Junos | EVO |
| --- | ---: | ---: |
| `services` | 12 | 20 |
| `interfaces` | 16 | 25 |
| `firewall` | 10 | 6 |
| `cos` | 9 | 7 |
| `policy` | 2 | 3 |
| `apply-groups` | 1 | 1 |
| **Total** | **50** | **62** |

</details>

---

## 2026-05-21

Three JVDs gain full config-snippet libraries this week: the 3-Stage
EVPN/VXLAN Data Center design (53 templates) covering Apstra-generated
eBGP CLOS underlay/overlay, ERB multi-tenancy, ESI LAG, and MAC-VRF;
the Enterprise WAN Finance & Stock Exchange design (38 templates)
covering NG-MVPN, EVPN active/standby, and TWAMP monitoring; and the
Advanced Core & Edge design (50 templates) covering Segment Routing,
LDP/SR coexistence, EVPN VPWS/ELAN/VRF services, CFM SLA monitoring,
and DDoS flowspec.

### New content

- **Enterprise WAN Finance template library** — 38 reusable templates
  for the [`ewan_finance`](enterprise_wan/ewan_finance/) JVD,
  organized under
  [`configuration/snips/`](enterprise_wan/ewan_finance/configuration/snips/)
  with dual Junos and EVO trees across 9 categories:
  `bootstrap/` (chassis, aggregated-devices, tunnel-services),
  `interfaces/` (ESI LAG, IRB gateway, flexible-vlan, loopback,
  VLAN bridge-domain),
  `transport/` (iBGP inet-mvpn mesh, MPLS P2MP LSP, OSPF-TE
  node-protection, RSVP signaling),
  `policy/` (protocol redistribution, route-filter MED),
  `cos/` (4-class EXP with strict-high LLQ for stock-exchange traffic),
  `firewall/` (multicast forwarding-cache filter with CoS marking),
  `oam/` (LLDP, TWAMP server, TWAMP client),
  `services/` (NG-MVPN SPT-only with hot-root-standby, EVPN
  virtual-switch ESI, L3VPN VRF, virtual-router with PIM),
  and `multicast/` (forwarding-options resolve/mismatch rate tuning).
  Each template carries the standard five-section header and a
  [`_variables.md`](enterprise_wan/ewan_finance/configuration/snips/_variables.md)
  glossary defines all ~80 parameters. A
  [`README.md`](enterprise_wan/ewan_finance/configuration/snips/README.md)
  documents the MX/ACX/PTX platform split, sibling pairs, and key
  design patterns.

- **Enterprise WAN Advanced Core & Edge template library** — 50 reusable
  templates for the
  [`ewan_adv_core_edge`](enterprise_wan/ewan_adv_core_edge/) JVD,
  organized under
  [`configuration/snips/`](enterprise_wan/ewan_adv_core_edge/configuration/snips/)
  with dual Junos and EVO trees across 9 categories:
  `bootstrap/` (chassis network-services enhanced-ip),
  `interfaces/` (LAG flexible-services, CCC VPWS mux, IRB gateway,
  physical-uplink MPLS, loopback),
  `transport/` (iBGP EVPN, OSPF SR+LFA, MPLS LSP, RSVP-TE,
  LDP/SR coexistence, SR Mapping Server, forwarding-options hash),
  `policy/` (per-packet load-balance),
  `cos/` (DSCP/EXP/802.1p classifiers, forwarding-class map,
  EXP rewrite rules),
  `firewall/` (IPv4 stateless filter),
  `oam/` (CFM maintenance-domain, CFM SLA iterator),
  `services/` (EVPN VPWS simple + FXC, EVPN ELAN simple + bridged,
  EVPN VRF IP-prefix, MAC-VRF ELAN),
  and `ddos-mitigation/` (BGP flowspec routes).
  A [`_variables.md`](enterprise_wan/ewan_adv_core_edge/configuration/snips/_variables.md)
  glossary and
  [`README.md`](enterprise_wan/ewan_adv_core_edge/configuration/snips/README.md)
  document the platform split and sibling pairs.

- **3-Stage EVPN/VXLAN Data Center template library** — 53 reusable
  templates for the
  [`3stage_dc`](data_center/adc/3stage_dc/) JVD,
  organized under
  [`configuration/snips/`](data_center/adc/3stage_dc/configuration/snips/)
  with dual Junos and EVO trees across 6 categories:
  `bootstrap/` (chassis port-speed, Apstra gRPC certificate),
  `interfaces/` (fabric uplinks, loopback, IRB anycast gateway,
  ESI LAG, trunk access ports, VLAN-VXLAN domain, external VLAN),
  `transport/` (eBGP underlay, eBGP EVPN overlay, ECMP/CCN,
  EVPN-VXLAN shared-tunnels),
  `policy/` (AOS export, loop-prevention filters, community
  definitions, route-filter-lists, external import/export),
  `services/` (VRF with EVPN ip-prefix-routes + DHCP relay,
  MAC-VRF vlan-aware),
  and `oam/` (LLDP, sFlow, RSTP, L2-learning telemetry, RA).
  All configs are Juniper Apstra-generated. A
  [`_variables.md`](data_center/adc/3stage_dc/configuration/snips/_variables.md)
  glossary and
  [`README.md`](data_center/adc/3stage_dc/configuration/snips/README.md)
  document the QFX5120/QFX5220/QFX5130 platform split, OS differences,
  and deployment ordering.

- **New snip categories: `multicast/` and `ddos-mitigation/`** —
  `multicast/` covers forwarding-options tuning (resolve-rate,
  mismatch-rate); `ddos-mitigation/` covers BGP flowspec route
  injection for volumetric attack mitigation.

### What this means for you

- If you're deploying NG-MVPN for finance or stock-exchange multicast
  on MX/PTX/ACX platforms, start from the new
  [ewan_finance template library](enterprise_wan/ewan_finance/configuration/snips/).
  The 13 Junos↔EVO sibling pairs let you reference whichever OS you're
  running without cross-tree lookups.
- For advanced MPLS/SR WAN designs with EVPN services (VPWS, ELAN,
  VRF), the [ewan_adv_core_edge template library](enterprise_wan/ewan_adv_core_edge/configuration/snips/)
  gives you 24 Junos↔EVO sibling pairs plus CFM SLA monitoring and
  DDoS flowspec patterns.
- The MVPN instance template
  (`junos/services/mvpn-instance.conf`) captures the full hot-root-standby
  SPT-only pattern — a complex config that's easy to get wrong from scratch.
- For EVPN/VXLAN data center fabrics managed by Apstra, the
  [3stage_dc template library](data_center/adc/3stage_dc/configuration/snips/)
  documents all generated patterns across 5 QFX platforms — useful as
  quick-reference or for understanding what Apstra produces.
- Browse the new templates at the
  [JVD Portal Snip Library](https://juniper.github.io/jvd/portal/#snips),
  filtered by Data Center or Enterprise WAN.

---

### By the numbers

<details>
<summary>Per-area changes</summary>

| Area / JVD | Added | Modified | READMEs |
| --- | ---: | ---: | ---: |
| `data_center/adc/3stage_dc` | 55 | 0 | 1 |
| `enterprise_wan/ewan_finance` | 40 | 0 | 1 |
| `enterprise_wan/ewan_adv_core_edge` | 50 | 0 | 1 |
| `portal/src/data` | 0 | 1 | 0 |
| **TOTAL** | **145** | **1** | **3** |

</details>

<details>
<summary>Net lines added by area</summary>

| Area | Lines added | Net |
| --- | ---: | ---: |
| Junos templates (`junos/`) | 3,637 | +3,637 |
| EVO templates (`evo/`) | 2,859 | +2,859 |
| Documentation (`_variables.md` + `README.md`) | 675 | +675 |
| **Total** | **7,171** | **+7,171** |

</details>

<details>
<summary>ewan_finance content breakdown</summary>

| Content | Files | Lines |
| --- | ---: | ---: |
| Junos templates (9 categories) | 22 | ~1,147 |
| EVO templates (7 categories) | 16 | ~765 |
| Variables glossary (`_variables.md`) | 1 | ~180 |
| Snip-library `README.md` | 1 | ~167 |
| **Total** | **40** | **2,259** |

</details>

<details>
<summary>ewan_adv_core_edge content breakdown</summary>

| Content | Files | Lines |
| --- | ---: | ---: |
| Junos templates (9 categories) | 25 | ~1,204 |
| EVO templates (9 categories) | 24 | ~1,063 |
| Variables glossary (`_variables.md`) | 1 | ~160 |
| Snip-library `README.md` | 1 | ~160 |
| **Total** | **50** | **2,427** |

</details>

<details>
<summary>3stage_dc content breakdown</summary>

| Content | Files | Lines |
| --- | ---: | ---: |
| Junos templates (6 categories) | 29 | ~1,286 |
| EVO templates (6 categories) | 24 | ~1,031 |
| Variables glossary (`_variables.md`) | 1 | ~100 |
| Snip-library `README.md` | 1 | ~68 |
| **Total** | **55** | **2,485** |

</details>

---

## 2026-05-15

A new AI/ML Data Center JVD lands its first reusable configuration
template library — 23 Junos EVO templates covering the QFX5240 leaf
and PTX10008 spine roles for an EVPN-VXLAN multitenancy fabric. The
repository also gains automated checks on every pull request, and the
JVD Portal now picks up new template libraries automatically as soon
as they merge.

### New content

- **AI/ML Multitenancy Backend template library** — 23 reusable Junos
  EVO templates for the
  [`aiml_multitenancy_backend`](data_center/aidc/aiml_multitenancy_backend/)
  JVD, organized under
  [`configuration/snips/evo/`](data_center/aidc/aiml_multitenancy_backend/configuration/snips/)
  by function: `bootstrap/` (chassis buffer monitoring, gRPC
  certificates, NETCONF), `cos/` (RDMA RoCEv2 lossless queueing),
  `interfaces/` (400G fabric breakouts, IRB tenant gateways, leaf and
  spine loopbacks, GPU-server links), `oam/` (L2 telemetry, LLDP,
  RSTP), `policy/` (CLOS loop prevention, PFE load-balance, tenant
  community export, route redistribution), `services/` (EVPN VRF IP
  prefix routes), and `transport/` (eBGP underlay and EVPN overlay,
  ECMP DLB flowlet, FRR, router advertisement). Each template carries
  a five-section header (Topic / Variant / Seen on / Highlights /
  Pair-with / Variables) and the JVD's
  [`_variables.md`](data_center/aidc/aiml_multitenancy_backend/configuration/snips/_variables.md)
  glossary defines every parameter that appears across the set. A
  per-library
  [`README.md`](data_center/aidc/aiml_multitenancy_backend/configuration/snips/README.md)
  walks through the categories, the QFX5240 / PTX10008 device split,
  and how the templates fit into the broader fabric design.

### Repository improvements

- **Pull-request template** — A new
  [`.github/pull_request_template.md`](.github/pull_request_template.md)
  standardizes contributions with What's New / Why / Details /
  Testing sections, and a release-notes config keeps changelog drafts
  consistent.
- **Automated checks on every pull request** — Two new GitHub Actions
  workflows now gate merges into `main`. A
  [portal build check](.github/workflows/portal-build.yml)
  catches TypeScript, Vite, and import breakage before it can land
  and silently break the live portal deploy. A
  [markdown link checker](.github/workflows/link-check.yml) (lychee
  in offline mode) flags dangling relative links — easy to introduce
  when JVD folders or template libraries get reshuffled. The
  [portal deploy workflow](.github/workflows/portal-deploy.yml) was
  also widened so that any change under a JVD's
  `configuration/snips/` directory now triggers both the portal's
  template-bundle freshness check on PR and the live redeploy on
  merge to `main` — so new template libraries appear on the portal
  the same day they merge.

### What this means for you

- If you're building an AI/ML EVPN-VXLAN fabric on QFX5240 leaves and
  PTX10008 spines, start from the new
  [aiml_multitenancy_backend template library](data_center/aidc/aiml_multitenancy_backend/configuration/snips/).
  Each `evo/<category>/*.conf` is parameterized with `$VARIABLES`;
  the per-library `README.md` and `_variables.md` together give you a
  ready-to-fill template set.
- Browse the new templates online at the
  [JVD Portal Snip Library](https://juniper.github.io/jvd/portal/#snips),
  filtered to the AI/ML Multitenancy Backend JVD.
- Contributors: pull requests now run an automated portal build and
  link check. Use the new PR template, and the checks will tell you
  before merge whether your change breaks anything.

---

### By the numbers

<details>
<summary>Per-area changes</summary>

| Area / JVD | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| `data_center/aidc/aiml_multitenancy_backend` | 25 | 0 | 0 | 0 | 1 |
| `service_provider/metro_ethernet_business_services` | 0 | 0 | 0 | 1 | 1 |
| `portal/` (template bundle regen) | 0 | 0 | 0 | 1 | 0 |
| `.github/` (PR template + workflows) | 4 | 0 | 0 | 1 | 0 |
| **TOTAL** | **29** | **0** | **0** | **3** | **2** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| `data_center/` | 1,535 | 0 | +1,535 |
| `service_provider/` | 2 | 2 | 0 |
| `portal/` | 1,448 | 25 | +1,423 |
| `.github/` | 146 | 1 | +145 |
| **Total** | **3,131** | **28** | **+3,103** |

</details>

<details>
<summary>aiml_multitenancy_backend content breakdown</summary>

| Content | Files | Lines added |
| --- | ---: | ---: |
| EVO templates (`configuration/snips/evo/`) | 23 | ~1,300 |
| Variables glossary (`_variables.md`) | 1 | ~45 |
| Snip-library `README.md` | 1 | ~190 |
| **Total** | **25** | **1,535** |

</details>

---

## 2026-05-12

The JVD Portal — a public web catalog for browsing every Juniper
Validated Design in this repository — is live at
<https://juniper.github.io/jvd/portal/>. Same-day updates extended the
portal with a browsable Snip Library and a Bring-Your-Own-AI launcher
that pre-loads any of the published snip libraries into Claude or
ChatGPT.

### New content

- **JVD Portal** — A new public website at
  <https://juniper.github.io/jvd/portal/> that catalogs all the
  Juniper Validated Designs in this repository. Browse and filter by
  area (Data Center, Enterprise WAN, Optical, Security, Service
  Provider, Automation), platform family, and Junos vs Junos EVO. Each
  card links straight back to the JVD's folder on GitHub for the full
  README, reference diagrams, and per-device configurations. The
  portal is a static site sourced from
  [`portal/`](portal/) and republished automatically whenever that
  directory changes on `main`.
- **Catalog generator with Juniper API integration** — The portal's
  catalog is now produced by
  `portal/scripts/generate-catalog.sh`,
  which pulls each JVD's authoritative validated-platforms list
  directly from Juniper's documentation API
  (`getAllPlatformNReleaseDetails4JvdId`) where a JVD ID is mapped in
  `portal/scripts/jvd-id-map.json`,
  and falls back to scanning the JVD's README and per-device configs
  otherwise. Responses are cached locally in
  `portal/scripts/jvd-platforms-cache.json`
  so portal builds stay fully offline. Run with `--refresh` to pull
  the latest API data and `--check` to verify the catalog is up to
  date. Currently 19 of 20 JVDs are sourced from the API.
- **Snip Library browser** — A new top-level portal section
  (<https://juniper.github.io/jvd/portal/#snips>) that catalogs every
  reusable configuration snip from every JVD's snip library — 158
  snips across the Broadband Edge, Metro Ethernet Business Services,
  and SRv6 Core/Edge JVDs at launch, both Junos and Junos EVO. Browse
  by **JVD**, by **Technology** (Transport, Service Overlay,
  Subscriber & BNG, QoS, Firewall, Apply-groups, OAM, Chassis,
  Interfaces, Policy & Routing), or by **Use Case** (BNG, Metro,
  Subscriber Mgmt, Business Services, MEF, SRv6, Core/Edge, …). Each
  snip detail view shows source provenance, the devices it was seen
  on, highlights, the variable glossary, cross-linked "Pair with"
  references to related snips, and the full Junos config with syntax
  highlighting and a copy-to-clipboard button (which auto-prepends a
  `Source:` comment so the snip's origin travels with it). Catalog
  cards for snip-equipped JVDs gain a "Snips" badge that deep-links
  into the browser pre-filtered to that JVD. The library auto-grows:
  any new JVD that drops conformant snips under
  `configuration/snips/{junos,evo}/` is picked up on the next portal
  build.
- **Bring Your Own AI (BYOAI) — Config Generator** — A new section
  (<https://juniper.github.io/jvd/portal/#byoai>) that launches Claude
  or ChatGPT with the JVD's published BYOAI prompt pre-loaded as task
  instructions. Pick a BYOAI-equipped JVD from the dropdown, click
  the Claude or ChatGPT tile, and the assistant opens with a
  conversation-driven workflow that walks you through a templated
  config build against that JVD's validated snip library. Today's
  picker covers Metro Ethernet Business Services; the section grows
  automatically as more JVDs ship a `configuration/snips/byoai/`
  bundle. (Gemini is currently omitted because its web app does not
  accept pre-filled prompts via URL — the same BYOAI prompt works on
  Gemini if pasted manually.)

### What this means for you

- Visit <https://juniper.github.io/jvd/portal/> to browse the full JVD
  catalog in one place.
- Use the area / platform / OS filters to narrow down to designs
  relevant to your network. Platform and OS chips reflect the same
  validated platform lists published in each JVD's official Juniper
  documentation, so what you filter on is what was actually tested.
- Bookmark either the portal card or the linked GitHub folder — both
  stay in sync with this repository.
- Use the **Snip Library** at
  <https://juniper.github.io/jvd/portal/#snips> when you need a
  validated building block — a BGP overlay configuration, an EVPN-VPWS
  service definition, a CoS scheduler-map — without reading an entire
  JVD top-to-bottom. Search across topic / variable / body, switch
  browse modes (JVD / Technology / Use Case), and the "View on
  GitHub" link gets you to the source-of-truth file in one click.
- Use **BYOAI** at <https://juniper.github.io/jvd/portal/#byoai> to
  start a config-generation conversation with Claude or ChatGPT
  pre-loaded with a JVD's snip library and behavioral rules — pick
  the JVD, click your AI of choice, and walk through the build.
- If a JVD looks miscategorized or missing, open an issue or PR
  against [`portal/src/data/jvds.json`](portal/src/data/jvds.json).

<details>
<summary>By the numbers</summary>

| Area | Files added / changed |
| --- | ---: |
| `portal/` (web app, configs, assets) | 67 |
| `portal/scripts/` (catalog + snip generators, BYOAI map, API cache) | 7 |
| `portal/src/components/` (Snip Library + BYOAI sections) | 2 new |
| `portal/src/data/snips.json` (158-snip generated bundle) | 1 new |
| `.github/workflows/` (deploy pipeline + snip-library CI guard) | 1 |
| **Approximate total** | **~78** |

| Snip Library at launch | |
| --- | ---: |
| Reusable snips indexed | 158 |
| JVDs with snip libraries | 3 |
| Junos snips | 85 |
| Junos EVO snips | 73 |
| Technology families | 10 |
| Use-case tags | 8 |

</details>

---

## 2026-05-11

A new Service Provider JVD landed end-to-end this week, along with a
companion templated snip library.

### New content

- **SRv6 Core Edge JVD** — A new Service Provider JVD under
  [`service_provider/srv6_core_edge/`](service_provider/srv6_core_edge/)
  validating an SRv6 µSID core with Flex-Algo (FA-0 IGP / FA-128 delay /
  FA-129 TE), L3VPN-over-SRv6, EVPN-VPWS-over-SRv6, dual-CR route
  reflectors, inter-AS Option C between Border Routers, and end-to-end
  TI-LFA. Hardware mix: MX480 (edge / MSE), MX10004 + MX2010 (core RRs),
  MX304 + PTX10002-36QDD (border), MX240 (CPE). Includes the standard
  README + reference architecture diagrams + 13 sanitized per-device
  hierarchical configs under
  [`configuration/conf/`](service_provider/srv6_core_edge/configuration/conf/).
- **SRv6 Core Edge snip library** — A templated snip library for the
  new JVD at
  [`service_provider/srv6_core_edge/configuration/snips/`](service_provider/srv6_core_edge/configuration/snips/)
  covering 6 categories (apply-groups, transport, services, interfaces,
  policy, oam) — 19 snips with paired Junos and Junos Evolved coverage,
  plus a [`README.md`](service_provider/srv6_core_edge/configuration/snips/README.md)
  category index and a
  [`_variables.md`](service_provider/srv6_core_edge/configuration/snips/_variables.md)
  glossary listing every `$VARIABLE` placeholder with example values.
  Notable patterns include the wildcard `<GR-*>` apply-groups
  (`gr-isis-ipv6`, `gr-srv6`, `gr-bgp`, `gr-l3vpn`, `gr-core-intf-ipv6`),
  per-Flex-Algo IS-IS + SRv6 locator instantiation, multi-AFI BGP
  overlay (RR + RR-client + ASBR shapes), and inter-AS Option C with
  locator summarization.

### What this means for you

- Pull the latest `main` to pick up the new SRv6 Core Edge JVD and its
  snip library.
- If you're building a customer design with SRv6 µSID + Flex-Algo +
  L3VPN-SRv6 / EVPN-VPWS-SRv6, start from
  [`configuration/snips/`](service_provider/srv6_core_edge/configuration/snips/)
  rather than copying full per-device configs.
- All committed device configs are sanitized — encrypted credentials,
  SSH keys, AAA secrets, and lab-only management routes have been
  removed. Substitute your own values before deploying.

---

### By the numbers

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| service_provider/srv6_core_edge | 64 | 0 | 0 | 0 | 1 |
| **TOTAL** | **64** | **0** | **0** | **0** | **1** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| service_provider | 1,176,770 | 0 | +1,176,770 |
| **Total** | **1,176,770** | **0** | **+1,176,770** |

</details>

<details>
<summary>SRv6 Core Edge content breakdown</summary>

| Area | Files | Lines added |
| --- | ---: | ---: |
| Sanitized device configs (`configuration/conf/`) | 13 | 1,173,097 |
| Snip library (`configuration/snips/`) | 48 | 3,511 |
| README + reference architecture diagrams | 3 | 162 |
| **Total** | **64** | **1,176,770** |

</details>

---

## 2026-05-01

A large round of repository-wide improvements landed this week, focused on
making JVDs easier to navigate, easier to consume per-device, and easier to
adapt into customer designs.

### New content

- **MEBS snip library** — A templated snip library for
  [`service_provider/metro_ethernet_business_services`](service_provider/metro_ethernet_business_services/configuration/snips/)
  covering 8 categories (interfaces, policy, services, firewall, cos,
  transport, oam, apply-groups), with paired Junos and Junos Evolved
  coverage. Each snip uses `$VARIABLE` placeholders so it can be dropped
  into a customer config with minimal editing.
- **Broadband Edge snip library** — A new templated snip library for
  [`service_provider/broadband_edge`](service_provider/broadband_edge/),
  same `$VARIABLE` convention, with cross-OS Junos / Junos Evolved pairing.
- **BYOAI ("Bring Your Own AI") guide for MEBS** *(experimental / work
  in progress)* — A manifest-based, snip-grounded workflow for
  generating MEBS configurations with the AI assistant of your choice
  (ChatGPT, Claude, Gemini), with one-click launch buttons. See the
  MEBS snip library `byoai/` folder. Behavior varies by AI provider and
  model version; feedback welcome.

### Standardized layout across all JVDs

Every JVD now follows a single, predictable folder structure:

```
<jvd>/
  README.md          # hardware table, diagram, per-config link table
  configuration/
    conf/            # hierarchical Junos configs
    set/             # display-set configs
    apstra/          # Apstra blueprints / JSON (where applicable)
  images/            # reference architecture diagrams (local copies)
```

Per-device config filenames now encode **role + device type** so they
match the reference architecture diagrams directly — for example
`dc1_spine1_qfx5220-32cd.conf` or `borderleaf1_qfx5130-32cd.conf`.

### READMEs rewritten

JVD READMEs across Data Center, Enterprise WAN, Service Provider,
Security, Optical, and Automation areas were rewritten against a common
template:

- Link back to the JVD landing page on juniper.net
- Reference architecture diagram (stored locally — no remote attachments)
- Hardware table (product / role / hostnames / software version)
- Per-config link table that resolves on disk

### Areas reorganized

- **Data Center / ADC** — `aidc`, `3stage_dc`, `3stage_dc_connected_security`,
  `collapsed_dc_fabric`, `collapsed_dc_fabric_with_access`,
  `5stage_evpn_vxlan`, `evpn_vxlan_sflow_apstra`, `evpn_vxlan_dci`
- **Enterprise WAN** — `ewan_adv_core_edge`, `ewan_finance`
- **Service Provider** — `metro_as_a_service`,
  `metro_ethernet_business_services`, `broadband_edge`
- **Security** — `scale_out_firewall_nat`, `scale_out_ipsec`
- **Optical** — `dci_over_ipodwdm`
- **Automation** — config naming standardized

### What this means for you

- Pull the latest `main` to pick up the new layout.
- Existing bookmarks to specific config files will need updating —
  files were renamed (not just moved) to encode role + hardware.
- If you're building a customer design against MEBS or Broadband Edge,
  start from the new snip libraries rather than copying full per-device
  configs.

---

### By the numbers

<details>
<summary>Per-JVD / per-area changes</summary>

| JVD / Area | Added | Renamed | Removed | Modified | READMEs |
| --- | ---: | ---: | ---: | ---: | ---: |
| .github (CI) | 1 | 0 | 0 | 0 | 0 |
| automation | 0 | 30 | 0 | 0 | 5 |
| data_center/adc/3stage_dc | 2 | 15 | 21 | 0 | 1 |
| data_center/adc/3stage_dc_connected_security | 2 | 11 | 1 | 0 | 1 |
| data_center/adc/5stage_evpn_vxlan | 1 | 17 | 2 | 0 | 1 |
| data_center/adc/collapsed_dc_fabric | 1 | 2 | 1 | 0 | 1 |
| data_center/adc/collapsed_dc_fabric_with_access | 1 | 4 | 1 | 0 | 1 |
| data_center/adc/evpn_vxlan_dci | 7 | 44 | 4 | 0 | 1 |
| data_center/adc/evpn_vxlan_sflow_apstra | 2 | 17 | 0 | 0 | 1 |
| data_center/aidc | 0 | 0 | 2 | 1 | 1 |
| data_center/aidc/aiml_multitenancy_backend | 2 | 8 | 2 | 0 | 1 |
| data_center/aidc/images | 1 | 0 | 0 | 0 | 0 |
| enterprise_wan/ewan_adv_core_edge | 0 | 8 | 0 | 0 | 0 |
| enterprise_wan/ewan_finance | 0 | 9 | 0 | 0 | 0 |
| optical/dci_over_ipodwdm | 6 | 0 | 3 | 0 | 0 |
| security/scale_out_firewall_nat | 0 | 6 | 0 | 0 | 0 |
| security/scale_out_ipsec | 0 | 6 | 0 | 0 | 0 |
| service_provider/broadband_edge | 50 | 0 | 0 | 0 | 1 |
| service_provider/metro_as_a_service | 38 | 0 | 19 | 1 | 1 |
| service_provider/metro_ethernet_business_services | 81 | 4 | 0 | 0 | 2 |
| **TOTAL** | **195** | **181** | **56** | **2** | **18** |

</details>

<details>
<summary>Net lines added/removed by area</summary>

| Area | Lines added | Lines removed | Net |
| --- | ---: | ---: | ---: |
| data_center | 306 | 49 | +257 |
| optical | 16,378 | 16,378 | 0 |
| service_provider | 61,253 | 46,492 | +14,761 |
| .github (CI) | 38 | 0 | +38 |
| **Total** | **77,975** | **62,919** | **+15,056** |

</details>

---

_Maintainer: Kevin Brown. Questions, corrections, or requests — please
open an issue on this repository._
