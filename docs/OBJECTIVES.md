# Official exam objectives (v1.1) — the source of truth

**Use the official Cisco document, not this file, when they disagree.** Everything in the project (question tags, session
filters, analytics, coverage reports) is built on these objective numbers.

- Official document: *CCNA Exam v1.1 (200-301) exam description and topics*, a Cisco PDF.
  https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf
- Cisco's exam page: https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html
- Checked against the PDF on 2026-12-27. It says: 120-minute exam, and the topics are "general guidelines for the content likely to
  be included on the exam. However, other related topics may also appear on any specific delivery of the exam", and the list "may
  change at any time without notice". Re-check before each large batch of questions.
- Do not use the v2.0 PDF (`200-301_CCNA_v2.0_Exam_Topics_PDF.pdf`). Different structure. Out of scope.

Below, the numbered objectives (the sub-letters such as 1.1.a are in the PDF and are used as tags where useful). 53 objectives in
six domains.

## 1.0 Network Fundamentals (20%)
- 1.1 Explain the role and function of network components (routers, L2/L3 switches, next-gen firewalls and IPS, access points, controllers, endpoints, servers, PoE)
- 1.2 Describe characteristics of network topology architectures (two-tier, three-tier, spine-leaf, WAN, SOHO, on-premise and cloud)
- 1.3 Compare physical interface and cabling types (single-mode fiber, multimode fiber, copper; shared media and point-to-point)
- 1.4 Identify interface and cable issues (collisions, errors, mismatch duplex and/or speed)
- 1.5 Compare TCP to UDP
- 1.6 Configure and verify IPv4 addressing and subnetting
- 1.7 Describe private IPv4 addressing
- 1.8 Configure and verify IPv6 addressing and prefix
- 1.9 Describe IPv6 address types (unicast: global, unique local, link local; anycast; multicast; modified EUI-64)
- 1.10 Verify IP parameters for client OS (Windows, Mac OS, Linux)
- 1.11 Describe wireless principles (nonoverlapping Wi-Fi channels, SSID, RF, encryption)
- 1.12 Explain virtualization fundamentals (server virtualization, containers, VRFs)
- 1.13 Describe switching concepts (MAC learning and aging, frame switching, frame flooding, MAC address table)

## 2.0 Network Access (20%)
- 2.1 Configure and verify VLANs (normal range) spanning multiple switches (access ports data and voice, default VLAN, inter-VLAN connectivity)
- 2.2 Configure and verify interswitch connectivity (trunk ports, 802.1Q, native VLAN)
- 2.3 Configure and verify Layer 2 discovery protocols (CDP and LLDP)
- 2.4 Configure and verify (Layer 2/Layer 3) EtherChannel (LACP)
- 2.5 Interpret basic operations of Rapid PVST+ Spanning Tree Protocol (root port and bridge, port states and roles, PortFast, root guard, loop guard, BPDU filter, BPDU guard)
- 2.6 Describe Cisco wireless architectures and AP modes
- 2.7 Describe physical infrastructure connections of WLAN components (AP, WLC, access/trunk ports, LAG)
- 2.8 Describe network device management access (Telnet, SSH, HTTP, HTTPS, console, TACACS+/RADIUS, cloud managed)
- 2.9 Interpret the wireless LAN GUI configuration for client connectivity (WLAN creation, security settings, QoS profiles, advanced settings)

## 3.0 IP Connectivity (25%)
- 3.1 Interpret the components of a routing table (protocol code, prefix, network mask, next hop, administrative distance, metric, gateway of last resort)
- 3.2 Determine how a router makes a forwarding decision by default (longest prefix match, administrative distance, routing protocol metric)
- 3.3 Configure and verify IPv4 and IPv6 static routing (default, network, host, floating static)
- 3.4 Configure and verify single area OSPFv2 (neighbor adjacencies, point-to-point, broadcast DR/BDR selection, router ID)
- 3.5 Describe the purpose, functions and concepts of first hop redundancy protocols

## 4.0 IP Services (10%)
- 4.1 Configure and verify inside source NAT using static and pools
- 4.2 Configure and verify NTP operating in client and server mode
- 4.3 Explain the role of DHCP and DNS within the network
- 4.4 Explain the function of SNMP in network operations
- 4.5 Describe the use of syslog features, including facilities and severity levels
- 4.6 Configure and verify DHCP client and relay
- 4.7 Explain the forwarding per-hop behavior (PHB) for QoS (classification, marking, queuing, congestion, policing, shaping)
- 4.8 Configure network devices for remote access using SSH
- 4.9 Describe the capabilities and functions of TFTP/FTP in the network

## 5.0 Security Fundamentals (15%)
- 5.1 Define key security concepts (threats, vulnerabilities, exploits, mitigation techniques)
- 5.2 Describe security program elements (user awareness, training, physical access control)
- 5.3 Configure and verify device access control using local passwords
- 5.4 Describe security password policy elements (management, complexity, password alternatives: multifactor, certificates, biometrics)
- 5.5 Describe IPsec remote access and site-to-site VPNs
- 5.6 Configure and verify access control lists
- 5.7 Configure and verify Layer 2 security features (DHCP snooping, dynamic ARP inspection, port security)
- 5.8 Compare authentication, authorization and accounting concepts
- 5.9 Describe wireless security protocols (WPA, WPA2, WPA3)
- 5.10 Configure and verify WLAN within the GUI using WPA2 PSK

## 6.0 Automation and Programmability (10%)
- 6.1 Explain how automation impacts network management
- 6.2 Compare traditional networks with controller-based networking
- 6.3 Describe controller-based, software-defined architecture (overlay, underlay, fabric; control plane and data plane separation; northbound and southbound APIs)
- 6.4 Explain AI (generative and predictive) and machine learning in network operations
- 6.5 Describe characteristics of REST-based APIs (authentication types, CRUD, HTTP verbs, data encoding)
- 6.6 Recognize the capabilities of configuration management mechanisms such as Ansible and Terraform
- 6.7 Recognize components of JSON-encoded data

## How the objectives are used
- `objective` on a question is one of the numbers above. The validator rejects any other value.
- Many objectives say "configure and verify". This app has no simulator, so those become questions about what a configuration does,
  what a `show` output means, or which command achieves a result (allowed by the project rules).
- If Cisco changes the list, update this file first, then re-tag questions.
