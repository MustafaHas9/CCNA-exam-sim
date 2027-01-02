# Explanation samples

Three existing questions rewritten to the rules in [EXPLANATIONS.md](EXPLANATIONS.md), version of 2027-01-02: plain labels, long
connected paragraphs, answer and definition together at the start. They are samples for the owner to judge, not yet in the bank.
Each is shown as the app would show it, and none has been fact-checked against the textbook or Cisco documentation yet.

---

## Sample 1: question 2.5-0209 (objective 2.5)

**Which feature protects against a loop when a nondesignated port stops receiving BPDUs because of a unidirectional link?**

a) loop guard  b) root guard  c) BPDU filter  d) PortFast

**Correct**

### Explanation

**Loop guard** is the Spanning Tree Protocol (STP) feature that stops a blocked port from moving to forwarding just because BPDUs have
stopped arriving. It exists for one specific fault, a unidirectional link, where traffic still passes in one direction but not the
other, and it keeps the switch from building a loop that STP would otherwise allow.

To see why that matters, start with why STP exists. An Ethernet frame carries no hop count or time to live, so a frame that enters a
loop in a switched network keeps circling, and every broadcast multiplies each time around until the links and the switch CPUs are
saturated. STP prevents this by electing one root bridge and then blocking every redundant link that is not on the best path to it.
The ports it leaves blocked are held in reserve, ready to take over if an active link fails.

Switches decide which state a port belongs in by exchanging **bridge protocol data units (BPDUs)**. On each segment the designated
port sends a BPDU every two seconds by default. A blocked port sends nothing and simply listens. As long as BPDUs keep arriving, the
blocked port knows that the switch at the other end is alive and still has the better path, so it stays blocked. If the BPDUs stop
for the max age timer, 20 seconds by default, the switch decides that the neighbour has failed and starts moving the port towards
forwarding, through the listening and learning states, which each last the forward delay of 15 seconds. Rapid PVST+ reaches the
same decision much sooner, after three missed hello intervals, which is about six seconds.

That decision is right only when the neighbour really has failed. On a fibre link, a broken strand or a faulty transceiver can leave
traffic flowing in one direction only. The neighbour keeps sending BPDUs, but they never arrive. The blocked port hears nothing,
concludes that the path is dead and moves to forwarding, while the designated port at the other end is still forwarding as well.
Frames now have a path around the loop, and STP, working exactly as designed, has built it.

Loop guard changes that decision. On a port that is not a designated port, meaning a root port or an alternate port, loop guard
refuses to let the port move towards forwarding when BPDUs stop. It places the port in the **loop-inconsistent** state, which blocks
traffic and is logged, and the port goes back to normal by itself as soon as BPDUs arrive again. Because PVST+ runs a separate STP
instance for each VLAN, loop guard on a trunk puts only the affected VLANs into the loop-inconsistent state. It can be enabled on a
single interface, or on every point-to-point link with one global command.

Several STP protection features have the word *guard* in the name and all deal with BPDUs, but each watches for a different event. Loop guard
responds to BPDUs that *stop* arriving. Root guard and BPDU guard respond to BPDUs that *arrive* when they should not.

| Feature | Where it is used | What it reacts to | What it does |
|---|---|---|---|
| Loop guard | Root and alternate ports | BPDUs stop arriving | Holds the port in loop-inconsistent until BPDUs return |
| Root guard | Ports facing switches that must not become the root | A superior BPDU arrives | Holds the port in root-inconsistent until the superior BPDUs stop |
| BPDU guard | Edge ports with PortFast | Any BPDU arrives | Puts the port in the err-disabled state |
| BPDU filter | Edge ports | Nothing | Stops the port sending or processing BPDUs |
| UDLD | Fibre or copper links | Traffic flows one way only | Detects the one-way link and err-disables the port; aggressive mode also acts when messages from a known neighbour stop |

The stem gives two facts: the port is not a designated port, and it has stopped receiving BPDUs because of a unidirectional link.
Missing BPDUs on a port that is not designated is the exact condition loop guard watches for, so loop guard is the feature that
protects against this loop.

### Incorrect answers

Root guard reacts to the opposite event. It is enabled on ports that face switches which must never become the root bridge, and it
acts when a superior BPDU arrives, one that advertises a better bridge ID than the current root. The port is held in the
root-inconsistent state until the superior BPDUs stop. It does nothing when BPDUs go missing, so it gives no protection against a
unidirectional link.

BPDU filter stops a port from sending or processing BPDUs. It is meant for edge ports known to connect only to hosts. On a link
between two switches it would leave each side unable to hear the other, each would treat the segment as having no neighbour and
move to forwarding, and a loop would become more likely, not less.

PortFast moves an access port straight to forwarding without waiting through the listening and learning states, and it is meant for
ports that connect to hosts, which cannot create loops. It protects nothing. On a link between switches it would take away the time
a port needs to discover a loop, which is the opposite of what this question asks for.

### Commands

```
Switch(config)#interface GigabitEthernet0/1
Switch(config-if)#spanning-tree guard loop
Switch(config-if)#end
Switch#show spanning-tree inconsistentports

Name                 Interface              Inconsistency
-------------------- ---------------------- ------------------
VLAN0001             GigabitEthernet0/1     Loop Inconsistent

Number of inconsistent ports (segments) in the system : 1
```

The global form is `spanning-tree loopguard default`. Unidirectional Link Detection (UDLD) is the related feature that finds the
one-way link itself, and the two are often enabled together.

### Key takeaway

Missing BPDUs on a blocked port call for loop guard. BPDUs that arrive when they should not call for root guard or BPDU guard. The
shared word "guard" is what leads people to pick the wrong one.

---

## Sample 2: question 4.6-0101 (objective 4.6)

**Hosts on the 10.1.1.0/24 network connect to GigabitEthernet0/0 on Router1. The DHCP server at 10.2.2.10 is reached through GigabitEthernet0/1. The hosts cannot obtain addresses. Which configuration should you add to Router1?**

a) `ip helper-address 10.2.2.10` on GigabitEthernet0/0
b) `ip helper-address 10.2.2.10` on GigabitEthernet0/1
c) `ip address dhcp` on GigabitEthernet0/0
d) `ip helper-address 10.1.1.1` on GigabitEthernet0/0

**Correct**

### Explanation

Configuring `ip helper-address 10.2.2.10` on GigabitEthernet0/0 turns Router1 into a **DHCP relay agent** for the 10.1.1.0/24 network. It
receives the hosts' DHCP broadcasts on that interface and passes them on to the server at 10.2.2.10 as unicast packets. The rest of
this explanation covers why a relay is needed and how it works.

Dynamic Host Configuration Protocol (DHCP) gives hosts their network settings automatically: an IP address and mask, a default
gateway, DNS servers and a lease time. Without it, every host would need those values typed in by hand, and any change would mean
visiting every machine. A DHCP server holds a pool of addresses for each subnet it serves and lends one to a host for a period of
time. The host asks to renew the lease when about half of it has passed.

A host that has just connected has no address and does not know where a server is, so it has to find one without help. It does this
in four steps, often remembered as **DORA**. The host broadcasts a Discover, from source address 0.0.0.0 to 255.255.255.255, using UDP
port 68 for the client and port 67 for the server. A server answers with an Offer of an address. The host broadcasts a Request for
the address it chose, which also tells any other servers that their offers were not taken. The server finishes with an
Acknowledgement, and the lease begins.

That works on a single subnet, because every device there hears a broadcast. A router, however, does not forward broadcasts. If the
server is on a different subnet, as it is here, the Discover stops at the router's interface and the server never sees it. There are
three ways around this. One is to put a DHCP server in every subnet, which is costly and hard to manage. Another is to make the
router itself the DHCP server for its subnets, which suits small networks and uses `ip dhcp pool`. The third is a relay agent, which
lets one central server serve many subnets. The relay is what this question needs, because the server is already in place.

A relay does two jobs. It converts the client's broadcast into a unicast addressed to the server, so the request can cross the
router. It also records which subnet the request came from. The relay writes the address of the interface that received the
request into a field called the **gateway IP address (giaddr)**. The server reads giaddr to choose the matching pool, so the host gets
an address in the right subnet, and it sends its reply back to that address. The relay then delivers the reply to the host.

The command therefore has two parts to get right, and the stem gives both. The hosts are on 10.1.1.0/24, which connects to
GigabitEthernet0/0, so their broadcasts arrive on that interface and the command belongs there. The server is at 10.2.2.10, so that
is the address the command points to. Router1 will put the address of GigabitEthernet0/0 in giaddr, and the server will offer an
address from its 10.1.1.0/24 pool.

### Incorrect answers

The same command on GigabitEthernet0/1 is on the wrong side. That interface faces the server, and the hosts' broadcasts never arrive
there, so the router has nothing to relay. A helper address works only on the interface that *receives* the client broadcasts.

`ip address dhcp` turns a router interface into a DHCP client, so that the router asks for its own address. It does not relay
requests for other hosts. It is the right command for an interface such as the uplink of a small office router that receives its
address from a provider.

`ip helper-address 10.1.1.1` points the relay at an address on the clients' own subnet. The helper address must be the address of the
DHCP server, or a directed broadcast that reaches it. With an address on the client side, the requests would be sent back to
where they started.

### Commands

```
Router1(config)#interface GigabitEthernet0/0
Router1(config-if)#ip helper-address 10.2.2.10
Router1(config-if)#end
Router1#show ip interface GigabitEthernet0/0
GigabitEthernet0/0 is up, line protocol is up
  Internet address is 10.1.1.1/24
  Broadcast address is 255.255.255.255
  Helper address is 10.2.2.10
```

The `Helper address` line confirms the configuration. The server also needs a route back to 10.1.1.0/24, because the relay sends
the request with a source address in that network and the server's reply must be able to return.

### Key takeaway

The helper address goes on the interface where the client broadcast arrives, and it points at the server. Putting it on the
interface that faces the server is the usual mistake.

---

## Sample 3: question 6.6-0603 (objective 6.6)

**Which description best fits the approach Terraform uses?**

a) declarative: you describe the desired end state
b) procedural: you list each command in order only
c) manual: you log in to each device
d) agent-based: an agent must run on every device

**Correct**

### Explanation

Terraform is **declarative**. The person writing the configuration describes the end state that should exist, for example a set of
networks, virtual machines and firewall rules, and Terraform works out which steps are needed to reach it. The author does not
write the steps.

Terraform is one of several configuration management tools, and they all exist for the same reason. Configuring devices and cloud
resources by logging in and typing commands is slow and easy to get wrong, and it leaves no record of what was done. A
configuration management tool moves the configuration into text files that a program applies to many systems at once. The files can
be kept in version control, reviewed like code, and applied again to produce the same result. This practice is often called
**infrastructure as code**. It also makes a change reversible, because an earlier version of the files can be applied.

Tools differ in how the files are written. A **procedural**, or imperative, file lists the steps to run, in order: create this, then
set that. A declarative file describes the result and leaves the steps to the tool. The difference shows when a tool runs a second
time. A procedural script may try to create something that already exists and fail, or create a duplicate. A declarative tool
compares what it has been told should exist with what exists, and changes only the difference, so running it again when nothing has
changed does nothing.

Terraform does this with a **state file** that records the resources it manages. A Terraform configuration, written in HashiCorp
Configuration Language (HCL), lists the resources that should exist. When the tool runs a plan, it compares that list with the state
file and with the real resources, and it reports what would be added, changed or removed. Applying the plan then carries out only
those changes. Terraform reaches the platform through providers, which are plugins that call the API of a cloud or a service, so
nothing needs to be installed on the managed systems.

Tools also differ in how they reach the devices. Ansible is agentless and pushes changes over SSH or an API, with playbooks written
in YAML. Puppet and Chef place an agent on each managed system, and the agent pulls its configuration from a central server.

| Tool | Written in | Agent on the device | How it reaches the device |
|---|---|---|---|
| Ansible | YAML playbooks | No | Pushes over SSH or an API |
| Puppet | Puppet language | Yes | Agent pulls from a server |
| Chef | Ruby-based recipes | Yes | Agent pulls from a server |
| Terraform | HCL | No | Provider plugins call an API |

The question asks for Terraform's approach, so the useful facts are how its files are written and what the tool does with them.
The files list what should exist, and the tool compares them with the state and changes the difference. That is a declarative
approach.

### Incorrect answers

A procedural approach lists each step in order, in the way a shell script does. Terraform works out the order itself from how the
resources depend on one another, so the author describes the result and not the sequence.

A manual approach means logging in to each device and typing commands. Terraform exists to replace that, and running it needs no
administrator to visit any device.

An agent-based approach needs software installed on each managed system, as Puppet and Chef do. Terraform needs no agent, because
the provider plugins call the API of the platform.

### Commands

```
terraform init
terraform plan
terraform apply
```

`terraform init` downloads the providers, `terraform plan` previews the changes without making them, and `terraform apply` makes
them. Running `terraform plan` again straight after an apply reports no changes, which shows the declarative behaviour.

### Key takeaway

Terraform is declarative and agentless, and it keeps a state file. Reading its files as a list of steps to run in order is the
usual mistake.

---

## Sample 4: question 1.9-2002 (objective 1.9), showing emphasis in a worked calculation

**An interface with the MAC address 5C45.27A1.0B3F uses modified EUI-64. What is its interface ID?**

a) 5E45:27FF:FEA1:B3F
b) 5C45:27FF:FEA1:B3F
c) 5E45:27A1:FFFE:B3F
d) 5D45:27FF:FEA1:B3F

**Correct**

### Explanation

The interface ID is 5E45:27FF:FEA1:B3F. It is built from the MAC address by a fixed method called **modified EUI-64**, which lets an
interface create the second half of its own IPv6 address without anyone configuring it.

An IPv6 address is 128 bits long and is usually split into two halves. The first 64 bits are the prefix, which identifies the
network, and the last 64 bits are the interface ID, which identifies the interface on that network. A router advertises the prefix,
or an administrator configures it. The interface ID can be typed in, generated at random, or derived from the interface's MAC
address. Deriving it has the advantage that the ID is predictable and needs no configuration. On a Cisco router, the `eui-64`
keyword on the `ipv6 address` command asks for that.

There is one difficulty. A MAC address has only 48 bits, and the interface ID needs 64. Modified EUI-64 closes the gap by inserting
the fixed 16 bits FFFE in the exact middle of the MAC address, between the third and fourth bytes. It also inverts one bit in the
first byte, the seventh bit, which is called the universal/local bit. In a MAC address a 0 in that position means the address was
assigned by the manufacturer (it is burned in), and a 1 means it was set locally. In an IPv6 interface ID the meaning is turned around, so that a 1 marks a universally unique
address. The inversion is why a burned-in MAC address whose first byte ends in the bits 00 produces an interface ID whose first
byte ends in 10. An address that was set locally has a 1 there, and the inversion turns it into a 0.

Working through the address in the question, each row bolds what its step changes:

| Step | Value |
|---|---|
| Write the MAC address as six bytes | 5C:45:27:A1:0B:3F |
| Split it in the middle, after the third byte | 5C:45:27 &#124; A1:0B:3F |
| Insert FF:FE in the gap | 5C:45:27:**FF:FE**:A1:0B:3F |
| Write the first byte in binary and invert the seventh bit | **5C** = 0101 11**0**0, which becomes 0101 11**1**0 = **5E** |
| Put the new first byte back | **5E**:45:27:FF:FE:A1:0B:3F |
| Group the bytes in fours | 5E45:27FF:FEA1:0B3F |

Leading zeros can be dropped from each group, so 0B3F is written B3F, which gives 5E45:27FF:FEA1:B3F. If the interface had the prefix
2001:DB8:5:7::/64, its full address would be 2001:DB8:5:7:5E45:27FF:FEA1:B3F.

### Incorrect answers

5C45:27FF:FEA1:B3F has the FFFE in the right place but leaves the first byte as 5C. The seventh bit was never inverted, so the
universal/local bit still has its MAC meaning and the result is not a modified EUI-64 interface ID.

5D45:27FF:FEA1:B3F inverts a bit, but the wrong one. Changing 5C to 5D flips the eighth, the last, bit of the byte. The universal/local
bit is the seventh, and flipping it is what turns 5C into 5E.

5E45:27A1:FFFE:B3F inverts the right bit and then puts FFFE after the fourth byte. The filler belongs exactly in the middle of
the address, after the third byte, so that the first 24 bits and the last 24 bits of the MAC address stay on either side of it.

### Commands

```
Router1(config)#interface GigabitEthernet0/0
Router1(config-if)#ipv6 address 2001:DB8:5:7::/64 eui-64
Router1(config-if)#end
Router1#show ipv6 interface GigabitEthernet0/0
GigabitEthernet0/0 is up, line protocol is up
  IPv6 is enabled, link-local address is FE80::5E45:27FF:FEA1:B3F
  Global unicast address(es):
    2001:DB8:5:7:5E45:27FF:FEA1:B3F, subnet is 2001:DB8:5:7::/64 [EUI]
```

The `[EUI]` tag shows that the interface ID was derived from the MAC address. The link-local address uses the same interface ID
behind the FE80 prefix.

### Key takeaway

Split the MAC address after the third byte, insert FFFE, and invert the seventh bit of the first byte. Inverting the last bit of the
byte, or forgetting to invert at all, is the usual mistake.
