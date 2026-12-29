// Batch 20: IPv4 and IPv6 addressing, client settings, wireless principles and virtualization. Not yet reviewed by the owner.
define('content/batch-20', ['content/kit'], function (k) {
  var x = k.x, D = k.D, N = k.N, L = k.L, C = k.C, T = k.T, B = true;
  return [
    // ----- 1.6 IPv4 addressing and subnetting -----
    ['1.6-2001', 3, 'You must divide 172.20.0.0/16 into subnets of one size. You need at least 100 subnets, and each must hold at least 500 hosts. Which mask meets both requirements?',
      ['255.255.254.0', '255.255.255.0', '255.255.252.0', '255.255.248.0'], 'a',
      ['The mask is 255.255.254.0, or /23.', 'Step 1: hosts. 2^8 - 2 = 254 is too small and 2^9 - 2 = 510 is enough, so at least 9 host bits are needed. The prefix can be /23 at the longest.', 'Step 2: subnets. 2^6 = 64 is too small and 2^7 = 128 is enough, so at least 7 subnet bits are needed. The prefix must be at least /16 + 7 = /23.', 'Step 3: /23 is the only prefix that fits both limits. In the third octet, 7 bits set give 254.'],
      ['A /24 gives 256 subnets but only 254 hosts in each.', 'A /22 gives 1022 hosts but only 64 subnets.', 'A /21 gives 2046 hosts but only 32 subnets.'],
      x(B, 15, 'Meeting the host requirement and stopping before counting the subnets.', 'Hosts set the longest allowed prefix. Subnets set the shortest. Look for a prefix between the two limits.')],

    ['1.6-2002', 3, 'The four subnets below are planned for one router. Which two of them overlap?',
      ['10.1.32.0/19 and 10.1.60.0/22', '10.1.32.0/19 and 10.1.64.0/20', '10.1.64.0/20 and 10.1.80.0/21', '10.1.60.0/22 and 10.1.64.0/20'], 'a',
      ['10.1.32.0/19 and 10.1.60.0/22 overlap.', 'Work out the range of the third octet for each subnet.', T(['Subnet', 'Block size', 'Third octet'], ['10.1.32.0/19', '32', '32 to 63'], ['10.1.60.0/22', '4', '60 to 63'], ['10.1.64.0/20', '16', '64 to 79'], ['10.1.80.0/21', '8', '80 to 87']), 'The range 60 to 63 lies inside 32 to 63. The others follow each other without overlapping.'],
      ['The /19 ends at 10.1.63.255, just before 10.1.64.0.', 'The /20 ends at 10.1.79.255, just before 10.1.80.0.', 'The /22 ends at 10.1.63.255, just before 10.1.64.0.'],
      x(false, 17, 'Comparing the starting numbers only.', 'List start and end for every subnet. Overlap means that one starts before another ends.', { table: [['VLAN', 'Subnet'], ['10', '10.1.32.0/19'], ['20', '10.1.64.0/20'], ['30', '10.1.80.0/21'], ['40', '10.1.60.0/22']] })],

    ['1.6-2003', 2, 'You divide 10.10.0.0/16 into /20 subnets, starting with 10.10.0.0/20. What is the broadcast address of the third subnet?',
      ['10.10.47.255', '10.10.48.255', '10.10.32.255', '10.10.63.255'], 'a',
      ['The broadcast address is 10.10.47.255.', 'Step 1: /20 is 255.255.240.0, so the block size in the third octet is 256 - 240 = 16.', 'Step 2: the subnets start at 0, 16, 32, 48 and so on. The third is 10.10.32.0.', 'Step 3: the next subnet starts at 10.10.48.0. The broadcast is the address just before it, 10.10.47.255.'],
      ['10.10.48.255 is an ordinary address in the fourth subnet.', '10.10.32.255 would be the broadcast of a /24. In this /20 it is a usable host address.', 'This is the broadcast of the fourth subnet, which starts at 10.10.48.0.'],
      x(false, 15, 'Counting the first subnet as number 0 and ending up one block too far.', 'The first subnet is the zero subnet. The broadcast is one address before the next block.')],

    ['1.6-2004', 2, 'IOS rejects the command below with the message "Bad mask /28 for address 192.168.1.32". Why?',
      ['The address is the subnet ID, so it cannot be used on an interface.', 'The mask 255.255.255.240 is not a valid subnet mask.', 'The address is a broadcast address.', 'Router interfaces need a mask of /30 or longer.'], 'a',
      ['192.168.1.32 is the subnet ID of its /28.', 'Step 1: 255.255.255.240 has a block size of 256 - 240 = 16, so subnets start at .0, .16, .32, .48 and so on.', 'Step 2: 192.168.1.32 is the start of a block. The first address of a subnet identifies the subnet and cannot belong to an interface.', 'Step 3: the usable addresses are 192.168.1.33 to 192.168.1.46, and .47 is the broadcast. A valid command is:', C('Router1(config-if)#ip address 192.168.1.33 255.255.255.240')],
      ['240 is 11110000 in binary, with all ones before the zeros, so the mask is valid.', 'The broadcast address of this subnet is 192.168.1.47.', 'Interfaces accept shorter masks. LANs often use /24.'],
      x(B, 14, 'Blaming the mask because the message starts with "Bad mask".', 'Check whether the address is the first or the last one of its block.', { code: ['Router1(config-if)#ip address 192.168.1.32 255.255.255.240', 'Bad mask /28 for address 192.168.1.32'] })],

    ['1.6-2005', 3, 'What is the smallest single subnet that contains both 10.1.13.5 and 10.1.18.9?',
      ['10.1.0.0/19', '10.1.8.0/21', '10.1.0.0/20', '10.1.0.0/18'], 'a',
      ['The smallest subnet is 10.1.0.0/19.', 'Step 1: the first two octets are equal, so look at the third: 13 and 18.', 'Step 2: write both in binary. 13 is 00001101 and 18 is 00010010.', 'Step 3: count equal bits from the left. The first three, 000, are equal, and the fourth differs.', 'Step 4: 16 + 3 = 19 common bits, so the prefix is /19. With the other bits set to 0, the subnet is 10.1.0.0.', 'Check: 10.1.0.0/19 covers third octets 0 to 31, which includes 13 and 18.'],
      ['It covers third octets 8 to 15, so 18 is outside.', 'It covers 0 to 15, so 18 is outside.', 'It contains both addresses, but it is twice as large as needed.'],
      x(false, 0, 'Looking for a block size that fits the difference of 5 and forgetting that a block can start only at a multiple of its size.', 'Common bits from the left give the prefix length. The first difference ends the prefix.')],

    ['1.6-2006', 2, 'A department has 500 hosts and expects to grow by 20 percent. Which is the longest prefix that will still fit all hosts in one subnet?',
      ['/22', '/23', '/21', '/24'], 'a',
      ['The longest prefix is /22.', 'Step 1: 500 x 1.2 = 600 hosts.', 'Step 2: 9 host bits give 2^9 - 2 = 510, which is too small for 600.', 'Step 3: 10 host bits give 2^10 - 2 = 1022, which is enough.', 'Step 4: 32 - 10 = 22.'],
      ['A /23 holds 510 hosts. It fits today but not after the growth.', 'A /21 holds 2046 hosts. It works but is not the longest prefix.', 'A /24 holds 254 hosts, too few even today.'],
      x(false, 15, 'Sizing the subnet for the hosts of today.', 'Add the growth first, then find the host bits.')],

    ['1.6-2007', 2, 'Which two addresses can you assign to hosts that use the mask 255.255.248.0? (Choose two.)',
      ['172.16.11.255', '172.16.12.0', '172.16.15.255', '172.16.16.0'], 'ab',
      ['172.16.11.255 and 172.16.12.0 are valid host addresses.', 'Step 1: 255.255.248.0 is /21, with a block size of 8 in the third octet. The subnets start at 172.16.8.0 and 172.16.16.0.', 'Step 2: in 172.16.8.0/21 only two addresses are reserved: the subnet ID 172.16.8.0 and the broadcast 172.16.15.255.', 'Step 3: 172.16.11.255 and 172.16.12.0 lie between these two, so hosts can use them.', 'An address that ends in 0 or 255 is reserved only when it is the first or last address of its subnet. That is always true for a /24, and this is where the habit comes from.'],
      ['This is the broadcast address of 172.16.8.0/21.', 'This is the subnet ID of 172.16.16.0/21.'],
      x(false, 14, 'Rejecting every address that ends in .0 or .255.', 'Find the block first. Only its first and last address are reserved.')],

    ['1.6-2008', 3, 'You divide 172.16.5.0/24 with variable-length subnet masks. You need subnets for 120, 60 and 28 hosts and for one point-to-point link that uses a /30. You assign the largest first, without gaps, and use the smallest subnet that fits. Which addresses remain free?',
      ['172.16.5.228 to 172.16.5.255', '172.16.5.224 to 172.16.5.255', '172.16.5.232 to 172.16.5.255', 'none'], 'a',
      ['The free range is 172.16.5.228 to 172.16.5.255.', 'Assign from the largest to the smallest.', T(['Need', 'Host bits', 'Subnet', 'Last address'], ['120', '7 (126 hosts)', '172.16.5.0/25', '.127'], ['60', '6 (62 hosts)', '172.16.5.128/26', '.191'], ['28', '5 (30 hosts)', '172.16.5.192/27', '.223'], ['link', '2 (2 hosts)', '172.16.5.224/30', '.227']), 'The next free address is .228. This leaves 28 addresses, enough for example for one /28 at .240 and three /30 subnets.'],
      ['This forgets the /30 for the link, which uses .224 to .227.', 'This counts 8 addresses for the link, which would be a /29.', '128 + 64 + 32 + 4 = 228 of the 256 addresses are used.'],
      x(false, 11, 'Assigning small subnets first, which leaves gaps that larger ones cannot use.', 'Largest first keeps every block on a valid boundary.')],

    ['1.6-2009', 2, 'Your provider assigns the block 203.0.113.64/28 to your site. The provider router and your router each use one address in it. How many addresses are left for your servers?',
      ['12', '14', '13', '16'], 'a',
      ['12 addresses are left.', 'Step 1: /28 leaves 4 host bits, so the block has 2^4 = 16 addresses, .64 to .79.', 'Step 2: subtract the subnet ID .64 and the broadcast .79: 14 usable addresses.', 'Step 3: subtract one address for the provider router and one for your router: 12.'],
      ['14 is the number of usable addresses before the two routers take theirs.', 'This counts only one of the two routers.', '16 is the size of the block, with the two reserved addresses included.'],
      x(false, 14, 'Forgetting that the gateway also uses one of the host addresses.', 'Usable addresses = 2^host bits - 2. Then subtract the addresses of the routers.')],

    ['1.6-2010', 3, 'Router1 uses 10.1.1.5/30 and Router2 uses 10.1.1.9/30 on the two ends of one link. Both interfaces are up/up, but the routers cannot ping each other. Which change fixes it?',
      ['Change Router2 to 10.1.1.6/30.', 'Change Router2 to 10.1.1.10/30.', 'Change Router1 to 10.1.1.7/30.', 'Change Router2 to 10.1.1.8/30.'], 'a',
      ['Change Router2 to 10.1.1.6/30.', 'Step 1: a /30 has blocks of 4 addresses: .0, .4, .8 and so on.', 'Step 2: 10.1.1.5 is in 10.1.1.4/30, with the usable addresses .5 and .6. 10.1.1.9 is in 10.1.1.8/30, with .9 and .10.', 'Step 3: both ends of a link must be in the same subnet. Router1 has .5, so Router2 needs .6.', 'The interfaces are up/up because Layer 1 and Layer 2 work. A wrong subnet does not change the interface status.'],
      ['10.1.1.10 is in the same wrong subnet as .9.', '10.1.1.7 is the broadcast address of 10.1.1.4/30, so IOS rejects it.', '10.1.1.8 is the subnet ID of 10.1.1.8/30, so IOS rejects it.'],
      x(B, 14, 'Assuming that neighboring numbers are in the same subnet.', 'In a /30 only the two middle addresses of a block of four can talk to each other.', { rel: ['1.4'] })],

    ['1.6-2011', 3, 'In 192.168.10.0/24, the subnets 192.168.10.0/27, 192.168.10.32/27 and 192.168.10.64/27 are in use. You need two more subnets for 10 hosts each and want to keep the largest possible block free. Which two do you use?',
      ['192.168.10.96/28 and 192.168.10.112/28', '192.168.10.128/28 and 192.168.10.144/28', '192.168.10.96/27 and 192.168.10.128/27', '192.168.10.96/29 and 192.168.10.104/29'], 'a',
      ['Use 192.168.10.96/28 and 192.168.10.112/28.', 'Step 1: 10 hosts need 4 host bits, because 2^4 - 2 = 14 and 2^3 - 2 = 6. The prefix is /28.', 'Step 2: the used subnets end at .95. A /28 has blocks of 16, and 96 is a multiple of 16, so the next two blocks are .96 to .111 and .112 to .127.', 'Step 3: this fills the first half of the /24. The second half, 192.168.10.128/25, stays free as one block.'],
      ['These fit the hosts, but they break up the free upper half. The largest free block would then be a /26.', 'A /27 holds 30 hosts, which is more than needed, and the second one uses part of the upper half.', 'A /29 holds only 6 hosts.'],
      x(false, 11, 'Checking only that the subnets are free, not what they leave behind.', 'Fill gaps next to used space first, so that large blocks stay whole.')],

    ['1.6-2012', 2, 'A subnet has the subnet ID 10.20.40.0 and the broadcast address 10.20.47.255. Which mask does it use?',
      ['255.255.248.0', '255.255.240.0', '255.255.252.0', '255.255.247.0'], 'a',
      ['The mask is 255.255.248.0.', 'Step 1: the third octet runs from 40 to 47, so the block size is 47 - 40 + 1 = 8.', 'Step 2: the mask value is 256 - 8 = 248 in the third octet.', 'Step 3: the fourth octet runs from 0 to 255, so its mask value is 0. The mask is 255.255.248.0, or /21.', 'Check: 40 is a multiple of 8, so the block starts in a valid place.'],
      ['A block size of 16 would start at 32 and end at 47.', 'A block size of 4 would end at 43.', '247 is 11110111 in binary. A mask cannot have a 0 before a 1.'],
      x(false, 14, 'Subtracting the last value from 255 and writing the result into the mask.', 'Block size = last - first + 1. Mask octet = 256 - block size.')],

    // ----- 1.7 Private addressing -----
    ['1.7-2001', 2, 'Two companies that both use 10.0.0.0/16 for their LANs merge and connect their networks with a private WAN link. What is the main problem?',
      ['The same addresses exist on both sides, so routers cannot tell the two networks apart.', 'Private addresses cannot be routed over any WAN link.', 'The provider must register the private addresses first.', 'Hosts with private addresses need a public address to use a WAN link.'], 'a',
      ['The address ranges overlap.', 'Step 1: RFC 1918 lets any organization use 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 without coordination. This saves public addresses.', 'Step 2: the price is that they are unique only inside one organization.', 'Step 3: after the merger, a router has two places for 10.0.0.0/16. It keeps its connected or best route and never reaches the other site.', 'The clean solution is to renumber one side. NAT in both directions between the sites is a temporary way around it.'],
      ['Private addresses are not routed on the public Internet. Inside a private WAN they work like any others.', 'No registration exists for private ranges.', 'A public address is needed only for the Internet, and there NAT supplies it.'],
      x(false, 11, 'Reading "not routable on the Internet" as "not routable at all".', 'Private addresses are free to reuse, so connecting two private networks can create overlaps.', { rel: ['4.1'] })],

    // ----- 1.8 IPv6 configuration -----
    ['1.8-2001', 3, 'Router1 has the configuration below. Hosts on the LAN are set to configure their IPv6 address automatically, but they get only a link-local address. What is missing?',
      ['the global command `ipv6 unicast-routing`', 'the interface command `ipv6 enable`', 'an address with a /128 prefix length', 'a DHCPv6 pool, because automatic addressing always needs one'], 'a',
      ['The command `ipv6 unicast-routing` is missing.', 'Step 1: with stateless address autoconfiguration (SLAAC), a host learns the /64 prefix from a Router Advertisement and builds the interface ID itself.', 'Step 2: a Cisco router sends Router Advertisements and forwards IPv6 packets only when IPv6 routing is enabled.', 'Step 3: without it, Router1 behaves like an IPv6 host. Its own address works, but the LAN hosts hear no advertisement.', C('Router1(config)#ipv6 unicast-routing')],
      ['An IPv6 address on the interface already enables IPv6 there. `ipv6 enable` is for an interface that needs only a link-local address.', 'SLAAC needs a /64 prefix on the LAN. That part is correct.', 'SLAAC works without a DHCPv6 server. A server is needed only for managed addresses or for extra settings.'],
      x(B, 27, 'Checking the interface only and forgetting the global command.', 'IPv6 on a router needs two things: an address on each interface and `ipv6 unicast-routing`.', { rel: ['1.10'], code: ['interface GigabitEthernet0/0', ' ipv6 address 2001:DB8:10:1::1/64', ' no shutdown'] })],

    ['1.8-2002', 3, 'A site receives the prefix 2001:DB8:AB:CD00::/56. Which subnet can it use for a LAN?',
      ['2001:DB8:AB:CD7F::/64', '2001:DB8:AB:CE00::/64', '2001:DB8:AB:C000::/64', '2001:DB8:AC:CD01::/64'], 'a',
      ['The site can use 2001:DB8:AB:CD7F::/64.', 'Step 1: each quartet has 16 bits. A /56 fixes three quartets (48 bits) and 8 more bits, which are the first two hex digits of the fourth quartet.', 'Step 2: the fixed part is 2001:DB8:AB:CD. The last two digits of the fourth quartet are free, from 00 to FF.', 'Step 3: CD7F begins with CD, so this /64 is inside the prefix.', 'The site has 2^(64 - 56) = 256 subnets of size /64.'],
      ['CE00 begins with CE, which is outside the fixed CD.', 'C000 begins with C0. A /52 would leave this digit free, but a /56 does not.', 'The third quartet is AC instead of AB, so this belongs to another site.'],
      x(false, 26, 'Counting the prefix in hex digits as if each stood for 8 bits.', 'One hex digit is 4 bits. A /56 fixes 14 digits, and the last two digits of quartet four count the subnets.')],

    ['1.8-2003', 3, 'An interface has the address 2001:DB8:1234:ABCD::1/52. What is its prefix?',
      ['2001:DB8:1234:A000::/52', '2001:DB8:1234:AB00::/52', '2001:DB8:1234::/52', '2001:DB8:1234:ABCD::/52'], 'a',
      ['The prefix is 2001:DB8:1234:A000::/52.', 'Step 1: divide the length by 4 to get hex digits: 52 / 4 = 13 digits stay.', 'Step 2: write the first four quartets in full: 2001 0DB8 1234 ABCD. The first 13 digits are 2001 0DB8 1234 A.', 'Step 3: set all later digits to 0. The fourth quartet becomes A000, and the rest becomes ::.', 'Step 4: remove leading zeros, but keep the zeros at the end of A000. They are part of the value.'],
      ['AB00 keeps two digits of the fourth quartet, which is right for /56.', 'This drops the whole fourth quartet, which is right for /48.', 'This keeps the whole fourth quartet, which is right for /64.'],
      x(false, 25, 'Shortening A000 to A, which would mean 000A.', 'Prefix length / 4 = number of hex digits to keep. Trailing zeros in a quartet must stay.')],

    ['1.8-2004', 2, 'You want GigabitEthernet0/0 of Router1 to use the link-local address FE80::1 instead of the one it creates itself. Which command do you enter on the interface?',
      ['`ipv6 address FE80::1 link-local`', '`ipv6 address FE80::1/64`', '`ipv6 link-local FE80::1`', '`ipv6 address FE80::1/64 eui-64`'], 'a',
      ['Enter `ipv6 address FE80::1 link-local`.', 'Step 1: by default, IOS builds the link-local address from FE80 and an EUI-64 interface ID, which is long and hard to recognize.', 'Step 2: the keyword `link-local` replaces it. No prefix length is given.', 'Step 3: an interface has only one link-local address, so the new one overrides the old one.', 'The same address, FE80::1, can be used on every interface of the router, because it has meaning only on its own link. `show ipv6 interface brief` shows the result.'],
      ['IOS expects the keyword `link-local` for an address that starts with FE80.', 'This command does not exist. Every IPv6 address is set with `ipv6 address`.', 'The `eui-64` option builds the interface ID from the MAC address, so you could not choose ::1.'],
      x(false, 27, 'Entering a link-local address with a prefix length like a global address.', 'Link-local: `ipv6 address`, the address without a length, then `link-local`.')],

    ['1.8-2005', 3, 'Router1 and Router2 are connected by one Ethernet link and have the configuration below. Which ping from Router1 to Router2 works?',
      ['the ping to FE80::2 through GigabitEthernet0/0', 'the ping to 2001:DB8:0:21::2', 'both pings, because the link is up', 'neither ping, because the prefixes differ'], 'a',
      ['Only the ping to the link-local address works.', 'Step 1: compare the global prefixes. Router1 is in 2001:DB8:0:12::/64 and Router2 is in 2001:DB8:0:21::/64. The digits 12 and 21 are swapped, so these are different subnets.', 'Step 2: Router1 has no route to 2001:DB8:0:21::/64, so the ping to the global address fails.', 'Step 3: link-local addresses all belong to FE80::/10 and are always on the link. FE80::1 and FE80::2 can reach each other. IOS asks for the outgoing interface, because the address alone does not name the link.', 'So Layer 2 is fine, and the fault is in the global address of one router.'],
      ['The address is in a subnet that Router1 neither has nor can route to.', 'The global prefixes do not match.', 'The link and IPv6 itself work, and the link-local addresses prove it.'],
      x(false, 29, 'Overlooking swapped digits in one quartet.', 'Link-local ping works and global ping fails: compare the global prefixes.', { code: ['! Router1', 'interface GigabitEthernet0/0', ' ipv6 address FE80::1 link-local', ' ipv6 address 2001:DB8:0:12::1/64', '!', '! Router2', 'interface GigabitEthernet0/0', ' ipv6 address FE80::2 link-local', ' ipv6 address 2001:DB8:0:21::2/64'] })],

    ['1.8-2006', 2, 'Before an interface uses a new IPv6 address, it checks that no other device on the link has it. How does it check?',
      ['It sends a Neighbor Solicitation for its own new address and waits for an answer.', 'It sends an ARP request for the new address as a broadcast.', 'It asks the default router with a Router Solicitation.', 'It sends an echo request to all nodes on the link.'], 'a',
      ['The interface performs Duplicate Address Detection (DAD) with a Neighbor Solicitation.', 'Step 1: it sends a Neighbor Solicitation (NS) for the address that it wants to use, to the solicited-node multicast address.', 'Step 2: if another device owns the address, that device answers with a Neighbor Advertisement (NA). The interface then does not use the address.', 'Step 3: if nobody answers, the address is unique and can be used.', 'This is done for link-local and global addresses, no matter how they were assigned.'],
      ['IPv6 has no ARP and no broadcast. Neighbor Discovery takes over the task.', 'A Router Solicitation asks for the prefix and the default router. Routers do not keep a list of addresses in use.', 'DAD asks for one specific address and does not test all nodes.'],
      x(false, 28, 'Mixing up the four Neighbor Discovery messages.', 'NS and NA are about addresses. RS and RA are about routers and prefixes.', { rel: ['1.9'] })],

    // ----- 1.9 IPv6 address types -----
    ['1.9-2001', 2, 'A company needs IPv6 addresses for a lab that must be routed between its own sites but never on the Internet. Which address fits?',
      ['FD12:3456:789A:1::10', 'FE80::10', '2001:DB8:789A:1::10', 'FF05::10'], 'a',
      ['FD12:3456:789A:1::10 fits. It is a unique local address.', 'Step 1: unique local addresses come from FC00::/7. In practice they start with FD, followed by a 40-bit random global ID.', 'Step 2: routers inside the company can forward them, so they work between sites.', 'Step 3: Internet providers do not route them, so they play a role similar to private IPv4 addresses.', 'The random part makes it very unlikely that two companies use the same prefix, which avoids the overlap that private IPv4 addresses can have.'],
      ['A link-local address is not routed at all. It works on one link only.', 'This has the form of a global unicast address. The range 2001:DB8::/32 is reserved for documentation, and real global addresses are routed on the Internet.', 'FF starts a multicast address, which cannot be the address of a host.'],
      x(B, 26, 'Choosing link-local because it is "local".', 'FE80: one link. FD: one organization. 2000::/3: the Internet.', { rel: ['1.7'] })],

    ['1.9-2002', 3, 'An interface with the MAC address 5C45.27A1.0B3F uses modified EUI-64. What is its interface ID?',
      ['5E45:27FF:FEA1:B3F', '5C45:27FF:FEA1:B3F', '5E45:27A1:FFFE:B3F', '5D45:27FF:FEA1:B3F'], 'a',
      ['The interface ID is 5E45:27FF:FEA1:B3F.', 'Step 1: split the MAC address into two halves: 5C4527 and A10B3F.', 'Step 2: put FFFE in the middle: 5C45:27FF:FEA1:0B3F.', 'Step 3: invert the seventh bit of the first byte. 5C is 0101 1100. The seventh bit is 0 and becomes 1, which gives 0101 1110, or 5E.', 'Step 4: drop the leading zero of 0B3F: 5E45:27FF:FEA1:B3F.'],
      ['The seventh bit was not inverted.', 'FFFE was placed after the fourth byte. It belongs exactly in the middle, after the third.', 'This inverts the eighth bit (5C to 5D) instead of the seventh.'],
      x(false, 27, 'Forgetting to invert the seventh bit, or inverting the last bit of the byte.', 'Split, insert FFFE, invert bit 7. In the second hex digit, bit 7 has the value 2: C becomes E, 0 becomes 2.')],

    ['1.9-2003', 2, 'You see the output below for a router interface. Why does the list contain FF02::2?',
      ['IPv6 routing is enabled on the router.', 'The interface has two IPv6 unicast addresses.', 'The interface runs OSPFv3.', 'Every IPv6 device joins this group.'], 'a',
      ['The interface joined FF02::2 because the device acts as an IPv6 router.', T(['Group', 'Members'], ['FF02::1', 'all IPv6 nodes on the link'], ['FF02::2', 'all IPv6 routers on the link'], ['FF02::1:FF00:1', 'nodes with an address that ends in 00:0001']), 'Hosts send their Router Solicitation to FF02::2. A router joins the group after `ipv6 unicast-routing` is entered. Without that command the line is missing, which makes this output a quick check.'],
      ['The number in the group is not a count. Unicast addresses lead to solicited-node groups that start with FF02::1:FF.', 'OSPFv3 uses FF02::5 and FF02::6, and neither is listed.', 'Every device joins FF02::1. Only routers join FF02::2.'],
      x(B, 27, 'Mixing up FF02::1 and FF02::2.', 'FF02::1 is everyone and FF02::2 is routers. The second one shows that IPv6 routing is on.', { rel: ['1.8'], code: ['Router1#show ipv6 interface GigabitEthernet0/0', 'GigabitEthernet0/0 is up, line protocol is up', '  IPv6 is enabled, link-local address is FE80::1', '  Global unicast address(es):', '    2001:DB8:1:1::1, subnet is 2001:DB8:1:1::/64', '  Joined group address(es):', '    FF02::1', '    FF02::2', '    FF02::1:FF00:1'] })],

    ['1.9-2004', 3, 'A company places DNS servers with the same IPv6 address in three cities, and routers in each city advertise a route to that address. A client in the second city sends a DNS query. What happens, and what is this called?',
      ['The nearest server in terms of routing receives it. This is anycast.', 'All three servers receive it. This is multicast.', 'The first server that was configured receives it. This is unicast.', 'The servers reject it, because the address is a duplicate.'], 'a',
      ['The nearest server receives the query. This is anycast.', 'Step 1: several devices share one address, and each location advertises a route to it.', 'Step 2: each router chooses its best route as usual, so the packet goes to the closest instance.', 'Step 3: if that server fails and its route is withdrawn, routers use the next best route, so clients reach another city without any change.', 'Anycast addresses have no prefix of their own. They look like unicast addresses, and the difference is only in how they are used.'],
      ['Multicast uses addresses that start with FF, and every member receives a copy.', 'The order of configuration plays no role. Routing decides.', 'Duplicate detection works on one link. These servers are on different links.'],
      x(false, 0, 'Looking for a special anycast prefix.', 'One address in several places plus normal routing gives anycast: one packet, the nearest receiver.')],

    // ----- 1.10 Client settings -----
    ['1.10-2001', 2, 'You see the output below on a Mac. Which statement is true?',
      ['The mask is /23, and the subnet broadcast address is 10.30.7.255.', 'The mask is /24, and the subnet broadcast address is 10.30.6.255.', 'The Mac has no IPv4 address, only a MAC address.', 'The default gateway is 10.30.7.255.'], 'a',
      ['The mask is /23, and the broadcast address is 10.30.7.255.', 'Step 1: macOS shows the mask in hexadecimal: 0xfffffe00.', 'Step 2: convert each pair: ff is 255, ff is 255, fe is 254 and 00 is 0. The mask is 255.255.254.0, or /23.', 'Step 3: a /23 steps by 2 in the third octet. 10.30.6.0/23 ends at 10.30.7.255, and the output shows the same broadcast address.', 'This command does not show the default gateway. On macOS, `netstat -rn` lists the routing table with the default route.'],
      ['A /24 would be shown as 0xffffff00.', 'The line that starts with inet has the IPv4 address. The line that starts with ether has the MAC address.', 'This is the broadcast address. The gateway does not appear in this output.'],
      x(false, 19, 'Overlooking the hexadecimal mask and assuming /24.', 'fe in hex is 254. macOS shows the mask in hex, Windows in decimal and Linux as a prefix length.', { rel: ['1.6'], data: ['en0: flags=8863<UP,BROADCAST,SMART,RUNNING,SIMPLEX,MULTICAST> mtu 1500', '        ether 3c:22:fb:10:20:30', '        inet 10.30.6.41 netmask 0xfffffe00 broadcast 10.30.7.255', '        status: active'] })],

    ['1.10-2002', 3, 'A Linux host can reach hosts in its own subnet but nothing else. The router of the subnet is 192.168.50.1. You see the output below. What is wrong?',
      ['The default route points to 192.168.50.11 instead of the router.', 'The mask is wrong, because /24 does not include the router.', 'The interface is down.', 'The host has no route to its own subnet.'], 'a',
      ['The default route has the wrong next hop.', 'Step 1: the first command shows 192.168.50.23/24 and the state UP. The address and the interface are fine.', 'Step 2: the second command shows the routing table of the host. The line "192.168.50.0/24 dev eth0" is the local subnet, and this is why local traffic works.', 'Step 3: the line "default via 192.168.50.11" names the default gateway. The router is 192.168.50.1, so packets to other networks go to the wrong device.', 'Correct the gateway in the network settings of the host, or on the DHCP server if the value came from there.'],
      ['192.168.50.0/24 includes .1 to .254, so the router is in the subnet.', 'The output shows UP twice, and local hosts can be reached.', 'The second line of the routing table is exactly this route.'],
      x(false, 19, 'Checking only the address and mask, because `ip address` does not show the gateway.', 'Local works and remote fails: look at the default gateway, on Linux with `ip route`.', { data: ['$ ip address show dev eth0', '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP', '    inet 192.168.50.23/24 brd 192.168.50.255 scope global eth0', '', '$ ip route', 'default via 192.168.50.11 dev eth0', '192.168.50.0/24 dev eth0 proto kernel scope link src 192.168.50.23'] })],

    // ----- 1.11 Wireless principles -----
    ['1.11-2001', 3, 'Three access points in one hall cover overlapping areas in the 2.4-GHz band with 20-MHz channels. They use the channels 1, 4 and 11. Users near the first two report slow service. What should you change?',
      ['Move the second access point to channel 6.', 'Move the third access point to channel 8.', 'Set all three access points to channel 1.', 'Raise the transmit power of the first two access points.'], 'a',
      ['Move the second access point to channel 6.', 'Step 1: channels in the 2.4-GHz band are 5 MHz apart, but a transmission is about 20 MHz wide. Channels need a distance of 5 numbers to stay clear of each other.', 'Step 2: channels 1 and 4 are 3 numbers apart, so they overlap and disturb each other. This matches the users who complain.', 'Step 3: with 1, 6 and 11, each pair is 5 numbers apart. These are the three channels that do not overlap.'],
      ['The conflict between channels 1 and 4 would remain, and channel 8 is only 4 numbers away from channel 4, so a second overlap would be added.', 'On the same channel the access points would share the airtime, so all three areas would become slower.', 'More power enlarges the overlap and makes the interference worse.'],
      x(B, 0, 'Assuming that different channel numbers are enough to avoid interference.', 'In 2.4 GHz use only 1, 6 and 11, and never the same one in neighboring cells.')],

    ['1.11-2002', 2, 'An office has four access points that all offer the SSID Staff. A user walks through the office and stays connected. What tells the laptop which access point it is using?',
      ['the BSSID, which is different for each access point', 'the SSID, which each access point changes slightly', 'the IP address of the access point in each frame', 'the channel, because the SSID exists only once per channel'], 'a',
      ['The BSSID identifies the access point.', 'Step 1: the SSID is the readable name of the wireless network. All four access points use the same one, so together they form an extended service set (ESS).', 'Step 2: each access point radio has its own basic service set identifier (BSSID), which has the form of a MAC address.', 'Step 3: when the signal gets weak, the laptop looks for another BSSID with the same SSID and reassociates. This is roaming.'],
      ['If the SSID changed, the laptop would see another network and would not roam to it by itself.', 'Wireless frames are addressed with MAC addresses. The laptop does not need the IP address of the access point.', 'Several access points can use the same channel in different areas, so the channel does not identify one.'],
      x(false, 0, 'Using SSID and BSSID as two words for the same thing.', 'SSID: the network name, shared. BSSID: one access point radio, unique.')],

    ['1.11-2003', 3, 'A guest WLAN uses open authentication without encryption. A guest opens an HTTPS site and then a plain HTTP site. What can another person nearby read from the captured wireless frames?',
      ['the content of the HTTP session, but not the content of the HTTPS session', 'nothing, because each client has its own channel', 'the content of both sessions', 'nothing, because the SSID protects the traffic of its members'], 'a',
      ['The HTTP content can be read, and the HTTPS content cannot.', 'Step 1: radio waves reach every device in range. Without wireless encryption, anyone can capture the frames in clear form.', 'Step 2: HTTP has no protection of its own, so its content is readable.', 'Step 3: HTTPS encrypts the data between browser and server with TLS. The frames can be captured, but the content stays hidden.', 'With WPA2 or WPA3, the frames between the client and the access point are encrypted as well. This ends at the access point, so HTTPS is still useful on the rest of the path.'],
      ['Clients of one access point share the same channel.', 'The HTTPS content is encrypted by TLS, independent of the WLAN.', 'An SSID is only a name that is sent openly. It protects nothing.'],
      x(false, 0, 'Assuming that an open WLAN exposes everything, or that a hidden or special SSID protects it.', 'Wireless encryption protects the radio link. TLS protects the data from end to end.', { rel: ['5.9'] })],

    // ----- 1.12 Virtualization -----
    ['1.12-2001', 3, 'VM1 is in VLAN 10 and VM2 is in VLAN 20. Both run on the same physical server. The server connects to a switch by a trunk, and a router routes between the VLANs. How does a packet from VM1 to VM2 travel?',
      ['out of the server to the router and back to the same server', 'directly inside the server, because both VMs share the hardware', 'through the hypervisor, which routes between VLANs by default', 'it cannot travel, because VMs on one server must share a VLAN'], 'a',
      ['The packet leaves the server, is routed, and comes back.', 'Step 1: the hypervisor runs a virtual switch that connects the VMs. It works like a Layer 2 switch and keeps VLANs apart.', 'Step 2: VM2 is in another subnet, so VM1 sends the packet to its default gateway, the router.', 'Step 3: the virtual switch sends the frame over the trunk with the tag for VLAN 10. The router routes the packet and returns it with the tag for VLAN 20.', 'If both VMs were in VLAN 10, the virtual switch would deliver the frame inside the server.'],
      ['This is true only for two VMs in the same VLAN.', 'A basic virtual switch does not route. Routing needs a router, a Layer 3 switch or a virtual router.', 'The trunk to the server carries several VLANs, so VMs in different VLANs can share a server.'],
      x(false, 0, 'Thinking that sharing a physical server removes the borders between VLANs.', 'A virtual switch follows the same VLAN rules as a physical one.', { rel: ['2.1', '1.13'] })],

    ['1.12-2002', 3, 'A provider connects two customers to one router. Both customers use 192.168.1.0/24. What lets the router keep the two networks apart?',
      ['a separate VRF for each customer', 'a separate VLAN name for each customer', 'a second default route', 'a container for each customer'], 'a',
      ['A separate VRF for each customer keeps them apart.', 'Step 1: in one routing table, a prefix can exist only once as a connected network, so IOS would reject the second interface because it overlaps.', 'Step 2: Virtual Routing and Forwarding (VRF) creates several routing tables on one router. Each interface belongs to one of them.', 'Step 3: each customer gets a VRF. 192.168.1.0/24 then exists once in each table, and a packet is looked up only in the table of the interface where it arrived.', 'View one table with `show ip route vrf` followed by its name.'],
      ['A VLAN separates Layer 2 traffic. The two interfaces would still be in the same routing table and overlap.', 'A default route is used for unknown destinations. It does not solve overlapping connected subnets.', 'A container isolates applications on a server. It does not divide the routing table of a router.'],
      x(false, 0, 'Expecting VLANs alone to allow the same subnet twice on one router.', 'VLANs divide Layer 2. VRFs divide Layer 3.', { rel: ['3.1'] })]
  ];
});
