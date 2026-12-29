# Coverage matrix

Written by `node tools/coverage.js`. Do not edit by hand.

The bank holds 600 questions. Another 116 are retired in `src/content/questions/audit.js`: they are no longer asked and
stay in the files only so that results of earlier sessions can be shown. The counts below leave them out.

## Domains

| Domain | Target | Done | To write | Retired | Benchmark | Easy | Moderate | Hard |
|---|---|---|---|---|---|---|---|---|
| 1 Network Fundamentals | 120 | 120 | 0 | 29 | 24 of 24 | 29 | 55 | 36 |
| 2 Network Access | 120 | 120 | 0 | 15 | 24 of 24 | 22 | 54 | 44 |
| 3 IP Connectivity | 150 | 150 | 0 | 29 | 30 of 30 | 19 | 70 | 61 |
| 4 IP Services | 60 | 60 | 0 | 17 | 12 of 12 | 15 | 24 | 21 |
| 5 Security Fundamentals | 90 | 90 | 0 | 19 | 18 of 18 | 20 | 43 | 27 |
| 6 Automation and Programmability | 60 | 60 | 0 | 7 | 12 of 12 | 15 | 24 | 21 |
| **Total** | 600 | 600 | 0 | 116 | 120 of 120 | 120 | 270 | 210 |
| **Difficulty target** | | | | | | 120 | 270 | 210 |
| **Still to write** | | | 0 | | | 0 | 0 | 0 |

## Objectives

| Objective | Target | Done | To write | Easy | Moderate | Hard |
|---|---|---|---|---|---|---|
| 1.1 Network components | 10 | 10 | 0 | 3 | 5 | 2 |
| 1.2 Network topology architectures | 9 | 9 | 0 | 1 | 5 | 3 |
| 1.3 Physical interfaces and cabling | 8 | 8 | 0 | 3 | 3 | 2 |
| 1.4 Interface and cable issues | 11 | 11 | 0 | 2 | 5 | 4 |
| 1.5 TCP and UDP | 10 | 10 | 0 | 2 | 3 | 5 |
| 1.6 IPv4 addressing and subnetting | 26 | 26 | 0 | 2 | 15 | 9 |
| 1.7 Private IPv4 addressing | 3 | 3 | 0 | 2 | 1 | 0 |
| 1.8 IPv6 addressing and prefix | 9 | 9 | 0 | 1 | 4 | 4 |
| 1.9 IPv6 address types | 10 | 10 | 0 | 4 | 4 | 2 |
| 1.10 Client OS IP parameters | 6 | 6 | 0 | 2 | 3 | 1 |
| 1.11 Wireless principles | 6 | 6 | 0 | 2 | 2 | 2 |
| 1.12 Virtualization fundamentals | 5 | 5 | 0 | 2 | 1 | 2 |
| 1.13 Switching concepts | 7 | 7 | 0 | 3 | 4 | 0 |
| 2.1 VLANs | 17 | 17 | 0 | 3 | 9 | 5 |
| 2.2 Interswitch connectivity | 17 | 17 | 0 | 2 | 9 | 6 |
| 2.3 CDP and LLDP | 8 | 8 | 0 | 3 | 3 | 2 |
| 2.4 EtherChannel | 17 | 17 | 0 | 2 | 8 | 7 |
| 2.5 Rapid PVST+ | 26 | 26 | 0 | 4 | 11 | 11 |
| 2.6 Wireless architectures and AP modes | 8 | 8 | 0 | 3 | 3 | 2 |
| 2.7 WLAN physical connections | 7 | 7 | 0 | 1 | 3 | 3 |
| 2.8 Device management access | 7 | 7 | 0 | 3 | 2 | 2 |
| 2.9 WLAN GUI configuration | 13 | 13 | 0 | 1 | 6 | 6 |
| 3.1 Routing table components | 22 | 22 | 0 | 6 | 10 | 6 |
| 3.2 Forwarding decisions | 30 | 30 | 0 | 2 | 15 | 13 |
| 3.3 IPv4 and IPv6 static routing | 34 | 34 | 0 | 4 | 13 | 17 |
| 3.4 Single area OSPFv2 | 48 | 48 | 0 | 4 | 25 | 19 |
| 3.5 First hop redundancy | 16 | 16 | 0 | 3 | 7 | 6 |
| 4.1 Inside source NAT | 13 | 13 | 0 | 1 | 6 | 6 |
| 4.2 NTP | 6 | 6 | 0 | 3 | 2 | 1 |
| 4.3 DHCP and DNS roles | 6 | 6 | 0 | 2 | 1 | 3 |
| 4.4 SNMP | 5 | 5 | 0 | 2 | 2 | 1 |
| 4.5 Syslog | 6 | 6 | 0 | 2 | 3 | 1 |
| 4.6 DHCP client and relay | 7 | 7 | 0 | 1 | 2 | 4 |
| 4.7 QoS per-hop behavior | 8 | 8 | 0 | 2 | 4 | 2 |
| 4.8 SSH remote access | 5 | 5 | 0 | 0 | 3 | 2 |
| 4.9 TFTP and FTP | 4 | 4 | 0 | 2 | 1 | 1 |
| 5.1 Security concepts | 7 | 7 | 0 | 3 | 3 | 1 |
| 5.2 Security program elements | 4 | 4 | 0 | 1 | 3 | 0 |
| 5.3 Local password access control | 10 | 10 | 0 | 2 | 4 | 4 |
| 5.4 Password policy | 6 | 6 | 0 | 0 | 5 | 1 |
| 5.5 IPsec VPNs | 6 | 6 | 0 | 2 | 2 | 2 |
| 5.6 Access control lists | 23 | 23 | 0 | 3 | 10 | 10 |
| 5.7 Layer 2 security | 17 | 17 | 0 | 3 | 8 | 6 |
| 5.8 AAA concepts | 6 | 6 | 0 | 1 | 4 | 1 |
| 5.9 Wireless security protocols | 6 | 6 | 0 | 3 | 2 | 1 |
| 5.10 WLAN with WPA2 PSK | 5 | 5 | 0 | 2 | 2 | 1 |
| 6.1 Automation and network management | 6 | 6 | 0 | 1 | 2 | 3 |
| 6.2 Controller-based networking | 8 | 8 | 0 | 2 | 4 | 2 |
| 6.3 Software-defined architecture | 10 | 10 | 0 | 3 | 5 | 2 |
| 6.4 AI and machine learning | 7 | 7 | 0 | 3 | 2 | 2 |
| 6.5 REST APIs | 12 | 12 | 0 | 3 | 5 | 4 |
| 6.6 Ansible and Terraform | 8 | 8 | 0 | 2 | 2 | 4 |
| 6.7 JSON data | 9 | 9 | 0 | 1 | 4 | 4 |

## Sub-objectives

Counted by the words in each question, so treat small differences as approximate. A zero is a real gap. Objectives without
sub-topics in the blueprint are not listed.

| Objective | Questions that touch each sub-topic |
|---|---|
| 1.1 | routers 2, L2 and L3 switches 5, next-gen firewalls and IPS 4, access points 2, controllers 2, endpoints 3, servers 1, PoE 3 |
| 1.2 | two-tier 1, three-tier 1, spine-leaf 2, WAN 3, SOHO 1, on-premises and cloud 1 |
| 1.3 | fiber 3, copper 3, shared media and point-to-point 1 |
| 1.4 | collisions 4, errors 6, duplex mismatch 7, speed mismatch 5 |
| 1.9 | global unicast 2, unique local 1, link local 2, anycast 2, multicast 3, modified EUI-64 2 |
| 1.10 | Windows 2, macOS 2, Linux 2 |
| 1.11 | nonoverlapping channels 3, SSID 1, RF 4, encryption 1 |
| 1.12 | server virtualization 1, containers 1, VRFs 3 |
| 1.13 | MAC learning and aging 2, frame switching 4, frame flooding 1, MAC address table 6 |
| 2.1 | access ports, data 6, access ports, voice 3, default VLAN 1, inter-VLAN connectivity 7 |
| 2.2 | trunk ports 15, 802.1Q 5, native VLAN 8 |
| 2.3 | CDP 5, LLDP 3 |
| 2.4 | LACP 10, Layer 2 6, Layer 3 3 |
| 2.5 | root bridge and root port 13, port states and roles 13, PortFast 3, root guard 2, loop guard 1, BPDU filter 1, BPDU guard 1 |
| 2.6 | architectures 6, AP modes 4 |
| 2.7 | AP connection 2, WLC connection 5, LAG 2 |
| 2.8 | Telnet 1, SSH 2, HTTP and HTTPS 1, console 2, TACACS+ and RADIUS 1, cloud managed 1 |
| 2.9 | WLAN creation 13, security settings 1, QoS profiles 2, advanced settings 4 |
| 3.1 | protocol code 11, prefix and mask 19, next hop 14, administrative distance 15, metric 14, gateway of last resort 4 |
| 3.2 | longest prefix match 22, administrative distance 3, metric 5 |
| 3.3 | default route 7, network route 20, host route 2, floating static 6, IPv6 8 |
| 3.4 | neighbor adjacencies 27, point-to-point 2, DR and BDR 13, router ID 12 |
| 4.1 | static 2, pools 3, PAT 6 |
| 4.2 | client 5, server 4 |
| 4.3 | DHCP 3, DNS 4 |
| 4.5 | facilities 2, severity levels 4 |
| 4.6 | client 5, relay 5 |
| 4.7 | classification 1, marking 2, queuing 5, congestion 1, policing 1, shaping 2 |
| 4.9 | TFTP 2, FTP 2 |
| 5.1 | threats 5, vulnerabilities 2, exploits 1, mitigation 1 |
| 5.2 | awareness 2, training 2, physical access 2 |
| 5.4 | management and complexity 1, multifactor 4, certificates 2, biometrics 2 |
| 5.5 | remote access 1, site-to-site 1 |
| 5.7 | DHCP snooping 5, dynamic ARP inspection 3, port security 9 |
| 5.9 | WPA 1, WPA2 4, WPA3 3 |
| 6.3 | overlay 4, underlay 4, fabric 4, control and data plane 2, northbound 3, southbound 2 |
| 6.4 | generative AI 3, predictive AI 2, machine learning 2 |
| 6.5 | authentication types 4, CRUD 4, HTTP verbs 6, data encoding 3 |
| 6.6 | Ansible 5, Terraform 4 |
