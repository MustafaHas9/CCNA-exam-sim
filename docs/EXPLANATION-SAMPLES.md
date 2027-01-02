# Explanation samples

Three existing questions rewritten to the rules in [EXPLANATIONS.md](EXPLANATIONS.md). They are samples for the owner to judge, not
yet in the bank. Each one is shown as the app would show it. Each is checked against the rules, including the word counts.

---

## Sample 1: question 2.5-0209 (objective 2.5)

**Which feature protects against a loop when a nondesignated port stops receiving BPDUs because of a unidirectional link?**

a) loop guard  b) root guard  c) BPDU filter  d) PortFast

### What this is

Spanning Tree Protocol (STP) exists because a switched network with redundant links would otherwise loop. An Ethernet frame has no
hop count, so a frame that enters a loop circles until the network is saturated. STP prevents this by electing one root bridge and
then blocking every link that is not needed to reach it. The blocked ports are the alternate paths, held in reserve.

Switches find out about each other's state through bridge protocol data units (BPDUs). The designated port on each segment sends a
BPDU every two seconds, and a blocked port does not send anything. It listens. As long as BPDUs keep arriving, the blocked port
knows the path through the neighbour is still alive and keeps blocking. If no BPDU arrives for the max age timer, 20 seconds by
default, the switch concludes that the neighbour has failed and starts moving the port towards forwarding.

That conclusion is only correct when the neighbour really has failed. A unidirectional link breaks it. On a fibre pair, one strand
can fail or a transceiver can fault so that traffic passes in one direction only. The neighbour still sends BPDUs, but they never
arrive. The blocked port hears nothing, decides the path is dead and starts forwarding, while the neighbour is alive and forwarding
too. Now there is a loop that STP itself created.

Cisco provides several features that guard STP, and each one watches for a different fault:

| Feature | Where it is used | What it reacts to | What it does |
|---|---|---|---|
| Loop guard | Root and alternate ports | BPDUs stop arriving | Holds the port in loop-inconsistent (blocking) until BPDUs return |
| Root guard | Ports facing switches that must not become the root | A superior BPDU arrives | Holds the port in root-inconsistent until the superior BPDUs stop |
| BPDU guard | Edge ports with PortFast | Any BPDU arrives | Puts the port in err-disabled state |
| BPDU filter | Edge ports | Nothing | Stops the port sending or processing BPDUs |
| UDLD | Fibre or copper links | Traffic flows one way only | Detects the fault and, in aggressive mode, err-disables the port |

### Your question

The stem gives two facts: the port is nondesignated, and it has stopped receiving BPDUs because of a unidirectional link. That is
the exact fault loop guard exists for. With loop guard enabled, a port that stops receiving BPDUs does not move to forwarding. It
goes into the loop-inconsistent state, which blocks traffic, and it returns to normal by itself when BPDUs arrive again.

### Why the other choices are wrong

Root guard reacts to the opposite problem. It acts when a BPDU arrives that advertises a better root than the current one, and it
stops a switch that should not become the root from taking over. It does nothing when BPDUs are missing.

BPDU filter stops a port sending or processing BPDUs. Used on a link between switches, it leaves each side unable to hear the other,
so both can forward and a loop becomes more likely, not less.

PortFast moves an access port straight to forwarding for hosts that cannot create loops. It has nothing to do with protecting an
inter-switch link, and it is the kind of port loop guard is not meant for.

### Configure and verify

```
Switch(config)#interface GigabitEthernet0/1
Switch(config-if)#spanning-tree guard loop
Switch#show spanning-tree inconsistentports
```

Loop guard can also be turned on for every point-to-point port with `spanning-tree loopguard default`. UDLD is the related feature
that finds the one-way link itself, and it is often enabled alongside loop guard.

### Remember

Missing BPDUs call for loop guard. Unwanted BPDUs call for root guard or BPDU guard. Choosing root guard because the name
contains "guard" is the usual mistake.

---

## Sample 2: question 4.6-0101 (objective 4.6)

**Hosts on the 10.1.1.0/24 network connect to GigabitEthernet0/0 on Router1. The DHCP server at 10.2.2.10 is reached through GigabitEthernet0/1. The hosts cannot obtain addresses. Which configuration should you add to Router1?**

a) `ip helper-address 10.2.2.10` on GigabitEthernet0/0
b) `ip helper-address 10.2.2.10` on GigabitEthernet0/1
c) `ip address dhcp` on GigabitEthernet0/0
d) `ip helper-address 10.1.1.1` on GigabitEthernet0/0

### What this is

Dynamic Host Configuration Protocol (DHCP) gives hosts their network settings automatically: an IP address and mask, a default
gateway, DNS servers and a lease time. Without it, every host would need those values typed in by hand. A DHCP server holds a pool
of addresses for each subnet it serves and lends one to each host for a period of time.

A host with no address has to find a server without knowing where one is. It does this in four steps, often remembered as DORA:
Discover, Offer, Request and Acknowledgement. The Discover is sent as a broadcast from source address 0.0.0.0 to
255.255.255.255, using UDP port 67 for the server and port 68 for the client. The Offer, Request and Acknowledgement complete the
lease.

A broadcast stays inside its own subnet, because a router does not forward broadcasts. When the server is on a different subnet,
as here, the Discover never reaches it. There are two ways to deal with that. One is to put a DHCP server in every subnet, which
is costly. The other is a DHCP relay agent, which is a router configured to receive the broadcast and pass it on to the server as a
unicast. On Cisco routers the relay agent is enabled with the `ip helper-address` command.

A relay also solves a second problem. The server has to know which subnet the client is on to choose a pool. The relay writes the
address of the interface that received the request into a field called the gateway IP address (giaddr). The server reads giaddr,
picks the pool that matches it, and sends its reply to that address. The relay then delivers the reply to the client.

### Your question

The hosts are on 10.1.1.0/24, which is on GigabitEthernet0/0, so that is where their broadcasts arrive. The server at 10.2.2.10
is the unicast destination. The command belongs on the interface where the client broadcasts come in, and it points at the server.
That gives `ip helper-address 10.2.2.10` on GigabitEthernet0/0. The relay will put the Gi0/0 address in giaddr, so the server
knows to offer an address from the 10.1.1.0/24 pool.

### Why the other choices are wrong

The same command on GigabitEthernet0/1 is on the wrong side. That interface faces the server, and the hosts' broadcasts never
arrive there, so nothing would be relayed.

`ip address dhcp` turns a router interface into a DHCP client, so that the router asks for its own address. It does not relay
requests for hosts, and it would be correct only on an interface such as a home router's uplink.

`ip helper-address 10.1.1.1` points the relay at an address on the clients' own subnet. The helper address has to be the DHCP
server, or a broadcast address that reaches it. An address on the client side would send the requests back to where they started.

### Configure and verify

```
Router1(config)#interface GigabitEthernet0/0
Router1(config-if)#ip helper-address 10.2.2.10
Router1#show ip interface GigabitEthernet0/0
```

The `show ip interface` output includes the line `Helper address is 10.2.2.10`. The server also needs a route back to
10.1.1.0/24, or its replies have nowhere to go.

### Remember

The helper address goes where the client broadcast arrives and points at the server. Placing it on the interface toward the server
is the usual mistake.

---

## Sample 3: question 6.6-0603 (objective 6.6)

**Which description best fits the approach Terraform uses?**

a) declarative: you describe the desired end state
b) procedural: you list each command in order only
c) manual: you log in to each device
d) agent-based: an agent must run on every device

### What this is

Configuration management tools replace logging in to each device and typing commands. The configuration is written in a text
file, and the tool applies it to many devices or cloud resources. This is often called infrastructure as code. The file can be
stored in version control, reviewed, and run again, so a build is repeatable and a change can be undone by applying an older
version.

Tools differ in how the file is written. A procedural (imperative) file lists the steps to run, in order: create this, then set
that. A declarative file describes the result that should exist and leaves the steps to the tool. The difference shows when a tool
runs a second time. A procedural script may try to create something that already exists. A declarative tool compares what it is
told should exist with what does exist and changes only the difference.

Tools also differ in how they reach the devices. Ansible is agentless: it connects over SSH or an API and pushes changes, and its
playbooks are written in YAML. Puppet and Chef use an agent installed on each managed system, which pulls its configuration from a
central server. Terraform is agentless and talks to providers, which are plugins that call the API of a cloud or platform. It
writes its files in HashiCorp Configuration Language (HCL) and keeps a state file that records what it has created.

| Tool | Written in | Agent on the device | How it reaches the device |
|---|---|---|---|
| Ansible | YAML playbooks | No | Pushes over SSH or an API |
| Puppet | Puppet language | Yes | Agent pulls from a server |
| Chef | Ruby-based recipes | Yes | Agent pulls from a server |
| Terraform | HCL | No | Provider plugins call an API |

### Your question

The question asks for Terraform's approach, so the part of the table that matters is how the files are written and what the tool
does with them. A Terraform configuration lists the resources that should exist. `terraform plan` compares that list with the
state file and the real resources and shows what would be added, changed or removed. `terraform apply` then carries out only those
changes. The author describes the end state and never writes the steps. That is a declarative approach.

### Why the other choices are wrong

A procedural approach lists each step in order, as a shell script does. Terraform works out the order for itself from how the
resources depend on one another.

Manual work means logging in to each device. Terraform exists to avoid it, and it never needs an administrator to do so.

An agent-based approach requires software running on each managed device, as Puppet and Chef do. Terraform needs no agent,
because the provider plugins use the API of the platform.

### Configure and verify

```
terraform init
terraform plan
terraform apply
```

`init` downloads the providers, `plan` previews the changes, and `apply` makes them. Running `plan` again right after `apply` shows
no changes.

### Remember

Terraform: declarative, agentless, driven by a state file. Reading the file as a list of steps to run in order is the usual
mistake.
