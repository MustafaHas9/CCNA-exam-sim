# Explanation batch 01

Seven existing questions rewritten to [EXPLANATIONS.md](EXPLANATIONS.md). They are a trial batch for the owner to read and judge, and
they are not yet in the bank. The questions, options and answers are unchanged from the bank. Facts were checked as listed in
[EXPLANATION-FACT-CHECK.md](EXPLANATION-FACT-CHECK.md).

---

## 1. Question 1.6-0303 (objective 1.6)

**What is the subnet ID of the subnet that contains 172.16.35.123/20?**

a) 172.16.32.0  b) 172.16.32.1  c) 172.16.47.254  d) 172.16.47.255

**Correct**

### Explanation

The subnet ID is 172.16.32.0. It is the lowest address in the subnet that holds 172.16.35.123, and it is found by keeping the
network bits of the address and setting every host bit to 0.

A subnet is a block of consecutive addresses that share the same network bits. The subnet mask says how many bits those are. A /20
mask means that the first 20 bits of the address identify the subnet and the last 12 bits identify the host, which is
255.255.240.0 in dotted decimal. The subnet ID is the address with all 12 host bits set to 0, and the broadcast address is the
same address with all 12 host bits set to 1. The addresses in between, apart from those two, are the ones that can be assigned
to hosts.

The boundary between network bits and host bits falls inside the third octet here, because 20 is not a multiple of 8. The first
two octets, 172 and 16, are entirely network bits and are copied unchanged. The third octet has its first 4 bits in the network part
and its last 4 bits in the host part. The whole fourth octet is host bits, so it becomes 0. That is why the value 123 in the
fourth octet plays no part in the answer.

The third octet is where the work is, and it is easiest to see in binary. The mask keeps the first four bits of the octet and
clears the rest:

| Step | Third octet |
|---|---|
| The address, 35 in binary | 0010 0011 |
| The mask, 240 in binary | 1111 0000 |
| Keep the bits under the 1s, clear the rest | **0010** 0000 |
| Back to decimal | 32 |

Copying the first two octets, using 32 for the third and 0 for the fourth gives 172.16.32.0. A quicker way to get the same
answer is to work out the block size, which is 256 minus the mask octet: 256 - 240 = 16. Subnets in the third octet therefore
start at 0, 16, 32, 48 and so on. The value 35 lies between 32 and 48, so the subnet starts at 32 and the next one starts at 48.
The block size method is what to use when time is short, and the binary method is the one to fall back on when the numbers are
awkward.

The subnet runs from 172.16.32.0 up to the address just below 172.16.48.0, which is 172.16.47.255. With 12 host bits it holds
4,096 addresses, and 4,094 of them can be given to hosts.

| Item | Address | How it is found |
|---|---|---|
| Subnet ID | 172.16.32.0 | start of the block |
| First usable host | 172.16.32.1 | subnet ID plus 1 |
| Last usable host | 172.16.47.254 | broadcast minus 1 |
| Broadcast | 172.16.47.255 | one below the next subnet |

### Incorrect answers

172.16.32.1 is the first usable host address in this subnet. It is one above the subnet ID, and it is the address a router
interface often takes, but the subnet ID itself has all host bits at 0 and cannot be assigned to a host.

172.16.47.254 is the last usable host address. It is the address just below the broadcast address, so it belongs in the same subnet
but has all host bits at 1 except the last.

172.16.47.255 is the broadcast address of the subnet, with every host bit set to 1. Packets sent to it are delivered to all hosts in
the subnet, so it is the opposite end of the range from the subnet ID.

### Commands

```
Router1#show ip route connected
C        172.16.32.0/20 is directly connected, GigabitEthernet0/0
L        172.16.35.123/32 is directly connected, GigabitEthernet0/0
```

A router lists the subnet ID, with its prefix length, as the connected route for the interface. The separate /32 entry marked L is
the interface's own address.

### Key takeaway

Find the block size by subtracting the mask octet from 256, and the subnet ID is the multiple of the block size at or below the
address. The usual mistake is to answer with the original third octet, as if the mask were /24.

---

## 2. Question 2.2-0204 (objective 2.2)

**The native VLAN is 1 on one end of a trunk and 99 on the other. What is the result?**

a) Untagged frames move from one VLAN into the other.
b) The trunk carries no VLANs at all.
c) All frames are sent twice.
d) Both switches change to native VLAN 99.

**Correct**

### Explanation

Untagged frames move from one VLAN into the other. Each switch treats any untagged frame on the trunk as belonging to its own
native VLAN, so a frame that one switch sends in VLAN 1 arrives at the other switch and is placed in VLAN 99.

A trunk is a link that carries the traffic of several VLANs between switches. To tell the frames apart, the 802.1Q standard adds a
small header, the tag, that holds the VLAN ID. A switch tags each frame as it sends it on the trunk, and the switch at the other end
reads the tag and puts the frame in the right VLAN. There is one exception. 802.1Q defines a single VLAN on each trunk, the
**native VLAN**, whose frames are sent without a tag. The native VLAN is VLAN 1 unless it is changed with the `switchport trunk
native vlan` command. It exists mainly for devices that do not understand trunking, and it gives untagged frames a VLAN to belong
to.

The design depends on both ends agreeing which VLAN is native, because an untagged frame carries no VLAN ID. The receiving switch
has nothing to read, so it assumes the frame belongs to its own native VLAN. When the two ends disagree, the assumption is wrong.
SwitchA, with native VLAN 1, sends a VLAN 1 frame untagged. SwitchB, with native VLAN 99, receives a frame with no tag and places it in
VLAN 99. The same happens in the other direction, from VLAN 99 to VLAN 1. The two VLANs are joined together across the trunk, which
breaks the separation that VLANs exist to provide and can cause connectivity problems.

Frames in every other VLAN still carry a tag, so they arrive in the right VLAN and keep working. Only the traffic in the native VLANs
is affected. The switches usually notice the problem. Cisco Discovery Protocol reports a native VLAN mismatch in a log message, and
per-VLAN spanning tree can detect that the neighbour is using a different VLAN on the port and block it.

The fix is to set the same native VLAN on both ends of the trunk, and many networks also change the native VLAN from the default
of 1 to an unused VLAN, as a security measure.

### Incorrect answers

The statement that the trunk carries no VLANs at all is wrong because tagged frames are unaffected. A mismatch changes what happens to
untagged frames only, and every VLAN other than the native one continues to work across the trunk.

The statement that all frames are sent twice confuses a mismatch with a loop or a duplication fault. A mismatch does not copy frames.
It changes which VLAN a single untagged frame is placed in when it arrives.

The statement that both switches change to native VLAN 99 is wrong because a switch never changes its own configuration to match a
neighbour. Each switch keeps the native VLAN that was configured on it, and that is the cause of the problem.

### Commands

```
SwitchA(config)#interface GigabitEthernet0/1
SwitchA(config-if)#switchport trunk native vlan 99
SwitchA(config-if)#end
SwitchA#show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Gi0/1       on           802.1q         trunking      99
```

The Native vlan column shows the value for the local end, and it must be the same on both switches.

### Key takeaway

A native VLAN mismatch leaks untagged traffic from one VLAN into another, while tagged VLANs keep working. Expecting the whole trunk to
fail is the usual mistake.

---

## 3. Question 2.5-0101 (objective 2.5)

**Four switches run Rapid PVST+ and have the values shown below for VLAN 1. Which switch becomes the root bridge?**

| Switch | Priority | MAC address |
|---|---|---|
| SwitchA | 32769 | 0000.1111.1111 |
| SwitchB | 24577 | 0000.3333.3333 |
| SwitchC | 24577 | 0000.2222.2222 |
| SwitchD | 28673 | 0000.0000.1111 |

a) SwitchA  b) SwitchB  c) SwitchC  d) SwitchD

**Correct**

### Explanation

SwitchC becomes the root bridge. It has the lowest bridge ID in VLAN 1, and the bridge ID is compared by priority first and by MAC
address only when the priorities are equal.

Spanning Tree Protocol exists to keep a switched network with redundant links free of loops, and it does so by building a tree.
Every tree needs a starting point, and in STP that point is the **root bridge**. Each switch works out the best path to the root,
the ports on those paths forward traffic, and ports on redundant paths are blocked. Because every other decision is measured
from the root, the choice of root decides which links carry the traffic, so it is the first thing STP does.

The election is simple. When a switch starts, it assumes that it is the root and announces itself in a bridge protocol data unit
(BPDU). Each BPDU carries the sender's bridge ID. When a switch hears a BPDU with a lower bridge ID than the best one it knows, it
accepts that switch as the root and passes the information on. After a few exchanges every switch agrees, and the switch with the
lowest bridge ID is the root. A lower number is better at every step.

The bridge ID is built from three parts: a 4-bit priority, a 12-bit system ID extension, and the switch's 48-bit MAC address. The
priority and the extension together make up the number that is usually called the priority. Only the first 4 bits can be set, so
the configured priority must be a multiple of 4096: 0, 4096, 8192 and so on up to 61440. The default is 32768. Because Rapid PVST+
runs a separate spanning tree for each VLAN, the system ID extension carries the VLAN ID, and the switch adds it to the
configured priority. That is why the priority in VLAN 1 is shown as 32769 for a switch left at the default, and why 24577
comes from a configured value of 24576 plus the VLAN ID of 1. Rapid PVST+ changes how quickly the tree reacts to a change, but it
elects the root in the same way as classic STP.

Applying that to the table, the ranking is decided by the priority first:

| Switch | Priority | MAC address | Rank |
|---|---|---|---|
| SwitchC | 24577 | 0000.2222.2222 | 1, root |
| SwitchB | 24577 | 0000.3333.3333 | 2 |
| SwitchD | 28673 | 0000.0000.1111 | 3 |
| SwitchA | 32769 | 0000.1111.1111 | 4 |

SwitchB and SwitchC tie on the lowest priority, 24577, so the MAC address decides between them. The MAC address 0000.2222.2222 is lower than
0000.3333.3333, so SwitchC wins.

### Incorrect answers

SwitchA has the highest priority value of the four, 32769, which is the default for VLAN 1. A higher number is less preferred, so it
ranks last.

SwitchB ties with SwitchC on priority, so it is a strong candidate, but its MAC address, 0000.3333.3333, is higher than that of
SwitchC. The tie-break goes to the lower MAC address.

SwitchD has the lowest MAC address in the table, but the MAC address is looked at only when the priorities are equal. Its priority
of 28673 is higher than 24577, so it never reaches the tie-break.

### Commands

```
SwitchC(config)#spanning-tree vlan 1 priority 24576
SwitchC(config)#end
SwitchC#show spanning-tree vlan 1
```

The priority is configured as a multiple of 4096, and the switch adds the VLAN ID. The command `spanning-tree vlan 1 root primary`
lowers the priority by itself, far enough to make the switch the root. In the `show spanning-tree` output, the Root ID and Bridge ID
lines are the same when the switch is the root.

### Key takeaway

Compare the priority first, and use the MAC address only to break a tie. Going straight to the lowest MAC address is the usual
mistake.

---

## 4. Question 3.2-0101 (objective 3.2)

**Router1 learns a route to 203.0.113.0/24 from OSPF with a metric of 20, from EIGRP with a metric of 30720 and from RIP with a metric of 2. All three use their default administrative distance. Which route does Router1 place in its routing table?**

a) the RIP route, because it has the lowest metric
b) the OSPF route, because OSPF is a link-state protocol
c) the EIGRP route, because it has the lowest administrative distance
d) all three routes, to balance the load

**Correct**

### Explanation

Router1 installs the EIGRP route. The three routes are to the same prefix with the same prefix length, so the router chooses between
them by **administrative distance (AD)**, and the lowest AD wins.

A router builds its routing table from several sources. It learns connected networks from its own interfaces, static routes from the
configuration, and routes from any routing protocols that are running. Two of these sources can offer a route to the very same
destination. When that happens, the router cannot compare the routes by metric, because each protocol measures distance in its own way. RIP
counts hops, OSPF adds up interface costs that are based on bandwidth, and EIGRP calculates a value from bandwidth and delay. A
metric of 2 in RIP and a metric of 30720 in EIGRP cannot be compared, so they never are.

Administrative distance settles the matter. It is a number from 0 to 255 that says how far the router trusts the source of a route. The
lower the number, the more the route is trusted. Cisco assigns a default to each source:

| Source | Default AD |
|---|---|
| Connected | 0 |
| Static | 1 |
| eBGP | 20 |
| EIGRP, internal | 90 |
| OSPF | 110 |
| RIP | 120 |
| EIGRP, external | 170 |

The order of decisions is worth remembering. First, the router looks for the route with the longest matching prefix for the
destination. Second, if routes of the same prefix length come from different sources, it uses the lowest AD. Third, if they come from
the same routing protocol, it uses the lowest metric. Here the prefix and length are identical, so the decision is made at the
second step. EIGRP has an AD of 90, OSPF has 110 and RIP has 120, so the EIGRP route goes into the table. The other two routes are
not installed, though the routing protocols still hold them. If the EIGRP route is withdrawn, the router installs the OSPF route,
because 110 beats 120.

The same rule lets an administrator create a floating static route, which is a static route with an AD set higher than that of the
routing protocol, such as 130. It stays out of the table while the protocol's route exists, and it is used only if that route
disappears.

### Incorrect answers

The RIP route has the lowest metric, 2, but that number is a hop count and is not comparable with an OSPF cost or an EIGRP
value. RIP also has the highest AD of the three, 120, so it loses the comparison that matters.

The OSPF route is not chosen because of the type of protocol. Link-state and distance-vector design plays no part in the decision.
OSPF has an AD of 110, which is higher than the 90 used by internal EIGRP, so OSPF ranks second.

Balancing the load over all three routes does not happen. Load balancing uses several routes to the same destination with equal
metrics, and they must come from one routing protocol. Routes from different sources are ranked by AD and only the best is
installed.

### Commands

```
Router1#show ip route 203.0.113.0
Routing entry for 203.0.113.0/24
  Known via "eigrp 100", distance 90, metric 30720, type internal
  Redistributing via eigrp 100
  Last update from 10.1.1.2 on GigabitEthernet0/1, 00:05:12 ago
```

In the ordinary `show ip route` output, the two numbers in square brackets are the AD first and then the metric, as in `[90/30720]`.

### Key takeaway

For the same prefix from different sources, the lowest administrative distance wins, and metrics are compared only within one
routing protocol. Comparing metrics from different protocols is the usual mistake.

---

## 5. Question 3.4-0203 (objective 3.4)

**In which neighbor state will two DROTHER routers on the same Ethernet segment normally remain?**

a) Init  b) 2-Way  c) Exchange  d) Full

**Correct**

### Explanation

Two DROTHER routers normally remain in the 2-Way state with each other. They recognise each other as neighbors, and they go no
further, because they do not need to exchange their databases directly.

OSPF routers share the contents of their link-state databases so that every router in an area knows the same map. Before they do
that, two routers on the same link must become neighbors, and later some of them become fully adjacent. On a point-to-point link
this is straightforward, but an Ethernet segment can hold many routers, and a problem appears. If every router formed a full
adjacency with every other, five routers would need ten adjacencies, and ten routers would need 45. The number grows as n times
(n - 1) divided by 2, and each adjacency means more messages and more work.

OSPF avoids this on a broadcast network by electing a **designated router (DR)** and a **backup designated router (BDR)**. The
other routers are called **DROTHERs**. Each DROTHER forms a full adjacency only with the DR and the BDR. It sends its updates to
the DR and the BDR on the multicast address 224.0.0.6, and the DR passes them on to everyone on 224.0.0.5. The DROTHERs still see
each other's Hello messages, so they are neighbors, but they learn each other's routes through the DR.

The election uses the OSPF priority on each interface, which is 1 by default, and the highest priority wins. If priorities tie, the
highest router ID wins. A priority of 0 means the router can never be the DR or BDR. The election does not repeat when a better router
joins later, so the first routers up usually keep the roles.

An OSPF neighbor goes through a series of states on the way to Full: Down, Init, 2-Way, ExStart, Exchange, Loading and Full. Init
means that a Hello has been received but it does not yet list the local router ID. 2-Way means that each router sees its own ID in the
other's Hello, and it is the point at which the DR and BDR election takes place. Routers that need an adjacency continue through
ExStart, Exchange and Loading to Full. Two DROTHERs do not need one, so they stop at 2-Way and stay there. A DROTHER has a state of
Full with the DR and the BDR and 2-Way with the other DROTHERs.

| State | What it means |
|---|---|
| Down | no Hello has been received from the neighbor |
| Init | a Hello was received that does not list the local router ID |
| 2-Way | each router sees its own router ID in the other's Hello |
| ExStart | the routers decide which one leads the database exchange |
| Exchange | database description (DBD) packets list the LSAs each router has |
| Loading | missing LSAs are requested and sent |
| Full | the databases are synchronized |

### Incorrect answers

Init is a brief stage in which a router has heard a Hello that does not yet list its own router ID. A neighbor that stays in Init
suggests that communication works in one direction only, which is a fault and not normal behaviour.

Exchange is a temporary stage in which two routers swap summaries of their databases, and it applies only to routers that are forming
an adjacency. Two DROTHERs do not form one, so they do not reach it with each other.

Full is the state that a DROTHER reaches with the DR and the BDR, because those are the routers it exchanges databases with. With
another DROTHER it does not get that far.

### Commands

```
Router5#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
2.2.2.2           1   FULL/DR         00:00:33    10.1.1.2        GigabitEthernet0/0
3.3.3.3           1   FULL/BDR        00:00:38    10.1.1.3        GigabitEthernet0/0
4.4.4.4           1   2WAY/DROTHER    00:00:35    10.1.1.4        GigabitEthernet0/0
```

The last line is what two DROTHERs look like to each other. 2WAY/DROTHER is normal and does not point to a problem.

### Key takeaway

DROTHER to DROTHER stops at 2-Way, while DROTHER to DR or BDR reaches Full. Treating 2-Way as a fault is the usual mistake.

---

## 6. Question 4.1-0505 (objective 4.1)

**A router uses dynamic NAT with a pool of five addresses and no `overload` keyword. A sixth inside host tries to reach the outside. What happens?**

a) Its packets are not translated and are dropped.
b) It shares the first address in the pool.
c) It is sent with its private address.
d) The oldest translation is removed immediately.

**Correct**

### Explanation

The router cannot translate the packets of the sixth host, so it drops them. Without `overload`, dynamic NAT gives one pool address to
one inside host at a time, and with five addresses in use there is none left for a sixth.

Network Address Translation (NAT) exists because private IPv4 addresses, such as 192.168.1.10, cannot be routed across the Internet. A
router at the edge of the network rewrites the source address of outgoing packets to a public address, and rewrites the destination
address of the returning packets back to the private one. The private address is the *inside local* address, and the public address that
replaces it is the *inside global* address. The router keeps each mapping in a translation table for as long as the conversation needs it.

There are three common forms. Static NAT is a permanent one-to-one mapping between an inside address and a public address, used when
a server must always be reachable at the same public address. Dynamic NAT maps inside hosts to public addresses taken from a pool as
they need them, and the mapping is one to one for as long as the translation exists. Port Address Translation (PAT), which is enabled
with the `overload` keyword, lets many inside hosts share one public address, or a few, by keeping track of them by port number.

Dynamic NAT is configured in three parts. An access list names the inside hosts that may be translated, a pool defines the public
addresses, and the `ip nat inside source` command joins the two. Each host that matches the list takes one address from the pool.
The translation is removed after it has been idle for its timeout, which is 24 hours by default, or when an administrator clears it. Until then,
the address stays in use. In the question the pool has five addresses and no `overload`, so five inside hosts can be translated at
once. A sixth host finds the pool empty, the router cannot create a translation, and it drops the packets. The host can try again
later, and succeeds once an existing translation has timed out or been cleared.

Adding `overload` changes the behaviour completely, because the pool addresses are then shared by port number and the pool is very
unlikely to run out.

### Incorrect answers

Sharing the first pool address is what `overload` makes possible, and the question says that it is not used. Without it, an address in
use is reserved for its one host.

Sending the packet with its private address is something that the router does not do. A packet that matches the NAT rule but cannot
be translated is discarded, and a private source address would be useless on the Internet anyway, because it cannot be routed back.

Removing the oldest translation to make room is not how dynamic NAT behaves. Active translations stay until they time out or are
cleared, and a new host has to wait.

### Commands

```
Router1(config)#access-list 1 permit 192.168.1.0 0.0.0.255
Router1(config)#ip nat pool PUBLIC 203.0.113.20 203.0.113.24 netmask 255.255.255.0
Router1(config)#ip nat inside source list 1 pool PUBLIC
Router1#show ip nat statistics
Total active translations: 5 (0 static, 5 dynamic; 5 extended)
Hits: 120  Misses: 7
Dynamic mappings:
-- Inside Source
[Id: 1] access-list 1 pool PUBLIC refcount 5
 pool PUBLIC: netmask 255.255.255.0
        start 203.0.113.20 end 203.0.113.24
        type generic, total addresses 5, allocated 5 (100%), misses 7
```

The `allocated 5 (100%)` line and the growing count of misses are the signs that the pool is full. `clear ip nat translation *` removes the
dynamic entries.

### Key takeaway

Dynamic NAT is one to one, and only `overload` lets hosts share an address. Assuming that the router starts sharing addresses when
the pool is empty is the usual mistake.

---

## 7. Question 5.7-0404 (objective 5.7)

**An interface is err-disabled because of a port security violation. After removing the offending device, how can you restore it?**

a) issue `shutdown` and then `no shutdown`
b) issue `write memory`
c) issue `clear mac address-table`
d) change the interface description

**Correct**

### Explanation

Issue `shutdown` and then `no shutdown` on the interface. An err-disabled port stays down after its cause has been removed, and
cycling it this way takes it out of that state.

Port security is a switch feature that limits which devices may use an access port. An administrator sets the maximum number of
MAC addresses the port will accept, one by default, and can list the allowed addresses by hand or let the switch learn them and keep them
as *sticky* addresses. A violation occurs when a frame arrives from an address that is not allowed, or when more addresses appear than the limit
permits. What the switch does next depends on the violation mode:

| Mode | What it does |
|---|---|
| protect | drops the offending frames silently, with no log message and no count |
| restrict | drops the offending frames, logs a message and counts the violations |
| shutdown | puts the interface into the err-disabled state; this is the default |

In the err-disabled state the switch has turned the port off itself, as a protection. The port is down, no traffic passes, and the
state does not clear on its own when the offending device is unplugged, because the switch has no way to know that the problem has
been solved. The administrator has to remove the cause and then reset the port. Issuing `shutdown` and then `no shutdown` does that.
Entering only `no shutdown` does nothing useful, because the port is already administratively up and it is the err-disabled state that
has to be cleared.

It is important to remove the cause first. If the offending device is still connected, the next frame from it causes another violation and
the port goes down again.

A port can also be recovered automatically. The command `errdisable recovery cause psecure-violation` tells the switch to re-enable
ports that failed for this reason, after a timer that is 300 seconds by default and can be changed with `errdisable recovery
interval`. Automatic recovery is off by default, so a port stays down until someone acts.

### Incorrect answers

Saving the configuration with `write memory` copies the running configuration to the startup configuration. It has no effect on
the state of a port.

Clearing the MAC address table removes learned dynamic entries from the switch's forwarding table, but the err-disabled state is a
separate condition of the port and it remains. Secure addresses kept by port security are not removed by this command either.

Changing the interface description only changes a label for people to read, so it has no effect on whether the port is up.

### Commands

```
Switch(config)#interface FastEthernet0/1
Switch(config-if)#shutdown
Switch(config-if)#no shutdown
Switch(config-if)#end
Switch#show interfaces status
Port      Name               Status       Vlan       Duplex  Speed Type
Fa0/1                        connected    10         a-full  a-100 10/100BaseTX
Switch#show port-security interface FastEthernet0/1
Port Security              : Enabled
Port Status                : Secure-up
Violation Mode             : Shutdown
Maximum MAC Addresses      : 1
Security Violation Count   : 1
```

Before the reset, `show interfaces status` lists the port as `err-disabled`, and `show port-security interface` shows a port status of
`Secure-shutdown`.

### Key takeaway

Remove the cause, and then issue `shutdown` followed by `no shutdown`. Entering only `no shutdown` is the usual mistake.
