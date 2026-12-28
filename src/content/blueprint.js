// Domains, weights and objective titles for 200-301 v1.1. Source: docs/OBJECTIVES.md.
define('content/blueprint', [], function () {
  var domains = [
    [1, 'Network Fundamentals', 20], [2, 'Network Access', 20], [3, 'IP Connectivity', 25],
    [4, 'IP Services', 10], [5, 'Security Fundamentals', 15], [6, 'Automation and Programmability', 10]
  ].map(function (d) { return { n: d[0], name: d[1], weight: d[2] }; });
  var titles = [
    ['Network components', 'Network topology architectures', 'Physical interfaces and cabling', 'Interface and cable issues', 'TCP and UDP',
      'IPv4 addressing and subnetting', 'Private IPv4 addressing', 'IPv6 addressing and prefix', 'IPv6 address types', 'Client OS IP parameters',
      'Wireless principles', 'Virtualization fundamentals', 'Switching concepts'],
    ['VLANs', 'Interswitch connectivity', 'CDP and LLDP', 'EtherChannel', 'Rapid PVST+', 'Wireless architectures and AP modes',
      'WLAN physical connections', 'Device management access', 'WLAN GUI configuration'],
    ['Routing table components', 'Forwarding decisions', 'IPv4 and IPv6 static routing', 'Single area OSPFv2', 'First hop redundancy'],
    ['Inside source NAT', 'NTP', 'DHCP and DNS roles', 'SNMP', 'Syslog', 'DHCP client and relay', 'QoS per-hop behavior', 'SSH remote access', 'TFTP and FTP'],
    ['Security concepts', 'Security program elements', 'Local password access control', 'Password policy', 'IPsec VPNs', 'Access control lists',
      'Layer 2 security', 'AAA concepts', 'Wireless security protocols', 'WLAN with WPA2 PSK'],
    ['Automation and network management', 'Controller-based networking', 'Software-defined architecture', 'AI and machine learning',
      'REST APIs', 'Ansible and Terraform', 'JSON data']
  ];
  var objectives = [];
  titles.forEach(function (list, i) {
    list.forEach(function (t, j) { objectives.push({ id: (i + 1) + '.' + (j + 1), domain: i + 1, title: t }); });
  });
  return { domains: domains, objectives: objectives };
});
