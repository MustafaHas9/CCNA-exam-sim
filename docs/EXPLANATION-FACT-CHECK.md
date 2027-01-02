# Explanation fact-check (2027-01-02)

What was checked for the four samples in [EXPLANATION-SAMPLES.md](EXPLANATION-SAMPLES.md) and the seven explanations in
[EXPLANATION-BATCH-01.md](EXPLANATION-BATCH-01.md), and against what. "Textbook" is Odom, CCNA 200-301 Official Cert Guide, Volume 1,
searched in the owner's copy (page numbers are not recorded here because the text was searched, not paged). Volume 2 topics are not in
that copy, so they rest on Cisco documentation or RFCs. Some web pages were read by a helper that reported short quotes and
summaries; anything that rests on a summary and not a quote is marked.

Status words: **confirmed** (found in the named source), **known, not re-checked** (standard behaviour that I did not find stated in a
source this time), **illustrative** (sample output written to match the normal format, not copied from a device).

## Samples

| Claim | Source | Status |
|---|---|---|
| Loop guard acts on root and alternate ports, moves to loop-inconsistent instead of forwarding, and recovers when BPDUs return | Cisco, "Spanning Tree Protocol Enhancements using Loop Guard and BPDU Skew Detection" (doc 10596-84) | confirmed |
| On a trunk, loop guard blocks only the VLANs that lost BPDUs | same document | confirmed |
| `spanning-tree loopguard default` and `spanning-tree guard loop` | same document | confirmed |
| Loop guard can be enabled on all point-to-point links | same document | confirmed |
| STP hello 2 s, max age 20 s (10 times hello), forward delay 15 s, 30 s blocking to forwarding | textbook | confirmed |
| RSTP uses three times the hello timer (6 s) for max age | textbook | confirmed |
| Root guard: root-inconsistent on a superior BPDU, recovers when they stop | Cisco documents and community notes | confirmed |
| BPDU guard err-disables a PortFast port on any BPDU | Cisco community note | confirmed |
| UDLD err-disables a port on a detected one-way link; aggressive mode also acts when messages from a known neighbour stop | Cisco community and documentation summaries | confirmed (corrected from the first draft, which said only aggressive mode err-disables) |
| `show spanning-tree inconsistentports` format with Name, Interface, Inconsistency and the count line | Cisco and community examples | confirmed |
| DHCP Discover is a broadcast from 0.0.0.0 to 255.255.255.255, client port 68, server port 67 | RFC 2131 | confirmed (partly from a summary) |
| Request is broadcast, telling other servers their offers were declined | RFC 2131 | confirmed (from a summary) |
| Renewal starts at half the lease | RFC 2131 (T1 = 0.5 of the lease) | confirmed (from a summary) |
| The relay writes the address of the receiving interface into giaddr | Cisco IOS DHCP relay agent guide | confirmed |
| The server uses giaddr to choose the pool and replies to it | RFC 2131 | known, not re-checked |
| The helper address can be a server or a directed broadcast | Cisco documentation | known, not re-checked |
| `Helper address is <ip>` line in `show ip interface` | Cisco IOS output | known, not re-checked |
| Modified EUI-64: split the MAC, insert FFFE in the middle, invert the seventh bit | textbook | confirmed |
| The u bit is 1 for universal scope and 0 for local in the interface ID | RFC 4291 section 2.5.1 | confirmed |
| In a MAC address the bit is 0 for a manufacturer-assigned address | IEEE convention, RFC 4291 appendix | known, not re-checked |
| `[EUI]` tag on a global address in `show ipv6 interface` | textbook | confirmed |
| Terraform is declarative, keeps a state file, `plan` previews, `apply` carries out, `init` downloads providers, providers call APIs | HashiCorp documentation | confirmed |
| Terraform configuration is written in HCL, and Terraform needs no agent on the managed system | HashiCorp documentation did not state either in the pages read | known, not re-checked |
| Ansible is agentless, uses SSH, and playbooks are YAML | Ansible documentation | confirmed |
| Puppet and Chef use an agent that pulls from a server; Chef recipes use Ruby; Puppet has its own language | Puppet and Chef overviews | confirmed |

## Batch 01

| Explanation | Claim | Source | Status |
|---|---|---|---|
| 1.6-0303 | /20 mask, block size 16, subnet ID 172.16.32.0, broadcast 172.16.47.255, 4,094 hosts | arithmetic | confirmed by calculation |
| 1.6-0303 | `show ip route connected` lists the subnet as C and the interface address as L /32 | Cisco IOS output | known, not re-checked; illustrative |
| 2.2-0204 | 802.1Q leaves the native VLAN untagged, default VLAN 1, and a mismatch moves frames from one VLAN to the other | textbook, "Mismatched Native VLAN on a Trunk" | confirmed |
| 2.2-0204 | CDP logs a native VLAN mismatch; per-VLAN spanning tree can block the port | Cisco note on PVID inconsistency | known, not re-checked |
| 2.2-0204 | `show interfaces trunk` has a Native vlan column | Cisco IOS output | known; illustrative |
| 2.5-0101 | Bridge ID is a 4-bit priority, 12-bit system ID extension and MAC; priorities in multiples of 4096; default 32768 | textbook | confirmed |
| 2.5-0101 | `spanning-tree vlan 1 root primary` lowers the priority enough to become root | Cisco documentation | known, not re-checked |
| 3.2-0101 | Default ADs: connected 0, static 1, eBGP 20, EIGRP internal 90, OSPF 110, RIP 120, EIGRP external 170 | textbook table | confirmed |
| 3.2-0101 | A floating static route uses a higher AD, such as 130 | textbook | confirmed |
| 3.2-0101 | Longest prefix first, then AD, then metric | textbook and standard behaviour | known, not re-checked |
| 3.4-0203 | DROthers stay in 2-Way with each other and Full only with the DR and BDR | textbook | confirmed |
| 3.4-0203 | DROthers send to 224.0.0.6 | textbook | confirmed |
| 3.4-0203 | Adjacency count n(n-1)/2; election by priority then router ID; not preemptive; priority 0 is ineligible | standard OSPF behaviour | known, not re-checked |
| 3.4-0203 | `show ip ospf neighbor` output format | Cisco IOS output | known; illustrative |
| 4.1-0505 | Dynamic NAT is one to one; an exhausted pool causes dropped packets | Cisco troubleshooting guide | confirmed |
| 4.1-0505 | Default translation timeout is 24 hours (86400 s) and `clear ip nat translation *` clears | Cisco community article | confirmed |
| 4.1-0505 | Inside local and inside global terms; three forms of NAT | standard NAT terms | known, not re-checked |
| 4.1-0505 | `show ip nat statistics` sample output | Cisco IOS output | illustrative |
| 5.7-0404 | Shutdown violation mode err-disables the port; the port stays down until reset | Cisco port security guide | confirmed |
| 5.7-0404 | `errdisable recovery cause psecure-violation` and a 300 s default interval; automatic recovery off by default | Cisco errdisable recovery document | confirmed |
| 5.7-0404 | Violation modes protect, restrict and shutdown, with their behaviour | Cisco port security guide | known, not re-checked |
| 5.7-0404 | `show port-security interface` sample output | Cisco IOS output | illustrative |

## Left out because it could not be confirmed

- Whether a router that cannot translate a packet sends an ICMP host unreachable message. No source found it, so the NAT explanation says
  only that the packets are dropped.
- The full list of UDP services that `ip helper-address` forwards by default. Sources disagree and it varies by release, so the DHCP
  explanation does not list them.

## What still needs a person

Every "known, not re-checked" row above should be confirmed by the owner's spot-check or against Cisco documentation before these
explanations go into the bank. Sample output blocks are written to match the usual IOS format and should be compared with a real device or
a Cisco page.

## Second edition check (2027-01-02, later the same day)

The owner supplied the second edition of both volumes (Volume 1 2024, Volume 2 2025, one PDF of 1,924 pages, citing the v1.1
blueprint). The first-edition Volume 1 used above is now superseded. These rows were upgraded from "known, not re-checked" to
**confirmed in the textbook**:

| Claim | Where |
|---|---|
| `show ip interface` prints a `Helper address is <ip>` line, and `Helper address is not set` when none is configured | Volume 2, DHCP chapter |
| Terraform is written in HCL, and the comparison of Ansible and Terraform (YAML against HCL, SSH or NETCONF against APIs) | Volume 2, automation chapter |
| Ansible is agentless, uses YAML, and reaches devices over SSH or NETCONF | Volume 2, automation chapter |
| `errdisable recovery interval` and the automatic recovery command for port security | Volume 2, port security chapter |
| Port security has shutdown, protect and restrict violation modes | Volume 2, port security chapter |
| A native VLAN mismatch between trunk ports affects EtherChannel bundling | Volume 1, EtherChannel chapter |

Still **not** found in the textbook text searched: UDLD, and the wording "loop-inconsistent" and "root-inconsistent" (both books have Root
Guard and Loop Guard sections, and the state names were not located with a plain text search), the NAT translation timeout, and
the `giaddr` field. These stay on Cisco documentation and the RFCs. A full re-check of every "known, not re-checked" row against
the second edition is still to do before the batch goes into the bank.
