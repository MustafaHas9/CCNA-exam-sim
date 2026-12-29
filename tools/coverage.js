// Writes docs/COVERAGE.md (the coverage matrix and what is left to write) and dist/tracking.csv (one line per question).
const fs = require('fs');
const path = require('path');
const need = require('./load');
const all = need('content/all-questions');
const bp = need('content/blueprint');
const root = path.join(__dirname, '..');
// Target per objective. Each domain adds up to 120, 120, 150, 60, 90, 60.
const TARGET = {
  '1.1': 10, '1.2': 9, '1.3': 8, '1.4': 11, '1.5': 10, '1.6': 26, '1.7': 3, '1.8': 9, '1.9': 10, '1.10': 6, '1.11': 6, '1.12': 5, '1.13': 7,
  '2.1': 17, '2.2': 17, '2.3': 8, '2.4': 17, '2.5': 26, '2.6': 8, '2.7': 7, '2.8': 7, '2.9': 13,
  '3.1': 22, '3.2': 30, '3.3': 34, '3.4': 48, '3.5': 16,
  '4.1': 13, '4.2': 6, '4.3': 6, '4.4': 5, '4.5': 6, '4.6': 7, '4.7': 8, '4.8': 5, '4.9': 4,
  '5.1': 7, '5.2': 4, '5.3': 10, '5.4': 6, '5.5': 6, '5.6': 23, '5.7': 17, '5.8': 6, '5.9': 6, '5.10': 5,
  '6.1': 6, '6.2': 8, '6.3': 10, '6.4': 7, '6.5': 12, '6.6': 8, '6.7': 9
};
const LEVEL = { 1: 120, 2: 270, 3: 210 }, BENCH = { 1: 24, 2: 24, 3: 30, 4: 12, 5: 18, 6: 12 };
// Sub-objectives, found by words in the stem, the correct answer and the exhibit text. A question can count for several.
const SUB = {
  '1.1': [['routers', /router/i], ['L2 and L3 switches', /switch/i], ['next-gen firewalls and IPS', /firewall|IPS|intrusion/i], ['access points', /access point|\bAP\b/i], ['controllers', /controller/i], ['endpoints', /endpoint|\bPC\d?\b|phone/i], ['servers', /server/i], ['PoE', /PoE|power/i]],
  '1.2': [['two-tier', /two-tier|collapsed/i], ['three-tier', /three-tier|core switches/i], ['spine-leaf', /spine/i], ['WAN', /WAN|MPLS/], ['SOHO', /SOHO|home office/i], ['on-premises and cloud', /premises|cloud/i]],
  '1.3': [['fiber', /fiber/i], ['copper', /UTP|copper|twisted|crossover/i], ['shared media and point-to-point', /shared|point-to-point|hub/i]],
  '1.4': [['collisions', /collision/i], ['errors', /CRC|runt|giant|error/i], ['duplex mismatch', /duplex/i], ['speed mismatch', /speed/i]],
  '1.9': [['global unicast', /global unicast/i], ['unique local', /unique local|FD\w\w:/i], ['link local', /link-local|FE80/i], ['anycast', /anycast/i], ['multicast', /multicast|FF02/i], ['modified EUI-64', /EUI-64/i]],
  '1.10': [['Windows', /Windows|ipconfig/i], ['macOS', /mac ?OS|\bMac\b/i], ['Linux', /Linux/i]],
  '1.11': [['nonoverlapping channels', /channel/i], ['SSID', /SSID/], ['RF', /GHz|interference|signal/i], ['encryption', /encrypt/i]],
  '1.12': [['server virtualization', /virtual machine|hypervisor/i], ['containers', /container/i], ['VRFs', /VRF/]],
  '1.13': [['MAC learning and aging', /learn|aging|how long|moves/i], ['frame switching', /send|sends|forward/i], ['frame flooding', /flood/i], ['MAC address table', /MAC address table|entries/i]],
  '2.1': [['access ports, data', /access/i], ['access ports, voice', /voice|phone/i], ['default VLAN', /default VLAN|VLAN 1\b/i], ['inter-VLAN connectivity', /SVI|router-on-a-stick|dot1q|route|Layer 3/i]],
  '2.2': [['trunk ports', /trunk/i], ['802.1Q', /802\.1Q|tagged/i], ['native VLAN', /native/i]],
  '2.3': [['CDP', /CDP/i], ['LLDP', /LLDP/i]],
  '2.4': [['LACP', /LACP|active|passive/i], ['Layer 2', /trunk|switchport|Layer 2/i], ['Layer 3', /Layer 3|no switchport/i]],
  '2.5': [['root bridge and root port', /root (bridge|port)/i], ['port states and roles', /state|role|designated|alternate|discarding/i], ['PortFast', /PortFast/i], ['root guard', /root guard/i], ['loop guard', /loop guard/i], ['BPDU filter', /BPDU filter/i], ['BPDU guard', /BPDU guard/i]],
  '2.6': [['architectures', /autonomous|controller|cloud|split-MAC|CAPWAP|FlexConnect/i], ['AP modes', /mode/i]],
  '2.7': [['AP connection', /AP\b/], ['WLC connection', /controller|WLC/i], ['LAG', /LAG|aggregation/i]],
  '2.8': [['Telnet', /Telnet/i], ['SSH', /SSH/], ['HTTP and HTTPS', /HTTP/], ['console', /console/i], ['TACACS+ and RADIUS', /TACACS|RADIUS/], ['cloud managed', /cloud/i]],
  '2.9': [['WLAN creation', /SSID|interface|WLAN/i], ['security settings', /security|PSK|WPA/i], ['QoS profiles', /QoS|Platinum/i], ['advanced settings', /advanced|session timeout|peer-to-peer|FlexConnect|override|band select/i]],
  '3.1': [['protocol code', /code|\bO IA|D EX|\bL\b|S\*/], ['prefix and mask', /prefix|mask|\/\d\d/i], ['next hop', /next.hop|via/i], ['administrative distance', /administrative distance|\[\d+\//i], ['metric', /metric|cost|\[\d+\//i], ['gateway of last resort', /last resort|0\.0\.0\.0/i]],
  '3.2': [['longest prefix match', /prefix|packet|destin/i], ['administrative distance', /administrative distance|installed|sources/i], ['metric', /metric|cost/i]],
  '3.3': [['default route', /default route|0\.0\.0\.0 0\.0\.0\.0|::\/0/i], ['network route', /255\.255\.255\.0|\/64|\/24|255\.255\.0\.0/], ['host route', /host route|255\.255\.255\.255|\/128/i], ['floating static', /floating|backup|only if/i], ['IPv6', /ipv6/i]],
  '3.4': [['neighbor adjacencies', /neighbor|adjacen/i], ['point-to-point', /point-to-point/i], ['DR and BDR', /\bB?DR\b|DROTHER/], ['router ID', /router ID|router-id/i]],
  '4.1': [['static', /static/i], ['pools', /pool/i], ['PAT', /overload/i]], '4.2': [['client', /ntp server|synchroni/i], ['server', /ntp master|source|stratum/i]],
  '4.3': [['DHCP', /DHCP/], ['DNS', /DNS/]], '4.5': [['facilities', /facility|%\w+-\d/i], ['severity levels', /sever|level/i]], '4.6': [['client', /ip address dhcp|client/i], ['relay', /helper|relay/i]],
  '4.7': [['classification', /classif/i], ['marking', /mark|DSCP|CoS/i], ['queuing', /queu/i], ['congestion', /congest|WRED|tail drop|drops some TCP packets/i], ['policing', /polic|drops traffic above/i], ['shaping', /shap/i]],
  '4.9': [['TFTP', /TFTP/], ['FTP', /\bFTP\b/]],
  '5.1': [['threats', /threat|attack|malware/i], ['vulnerabilities', /vulnerab/i], ['exploits', /exploit/i], ['mitigation', /mitigat/i]],
  '5.2': [['awareness', /aware/i], ['training', /training/i], ['physical access', /physical|badge|door/i]],
  '5.4': [['management and complexity', /policy|complex|length/i], ['multifactor', /factor/i], ['certificates', /certificate/i], ['biometrics', /biometric|fingerprint/i]],
  '5.5': [['remote access', /remote access/i], ['site-to-site', /site-to-site|two offices/i]],
  '5.7': [['DHCP snooping', /DHCP snooping/i], ['dynamic ARP inspection', /ARP/], ['port security', /port.security/i]], '5.9': [['WPA', /\bWPA\b|TKIP/], ['WPA2', /WPA2/], ['WPA3', /WPA3/]],
  '6.3': [['overlay', /overlay|VXLAN/i], ['underlay', /underlay/i], ['fabric', /fabric/i], ['control and data plane', /plane/i], ['northbound', /northbound|application/i], ['southbound', /southbound|NETCONF/i]],
  '6.4': [['generative AI', /generative/i], ['predictive AI', /predictive|forecast/i], ['machine learning', /machine learning|trained|model/i]],
  '6.5': [['authentication types', /token|auth|401/i], ['CRUD', /CRUD|create|delete/i], ['HTTP verbs', /GET|POST|PUT|PATCH|DELETE/], ['data encoding', /JSON|XML|encod|path/]],
  '6.6': [['Ansible', /Ansible/], ['Terraform', /Terraform/]]
};
const text = (q) => [q.stem, q.code, q.data, q.table && q.table.join(' '), q.exhibit && q.exhibit.label, q.options.filter((o) => q.answer.includes(o.id)).map((o) => o.text).join(' ')].filter(Boolean).join('\n');
const keep = all.filter((q) => !q.retired), n = (l, f) => l.filter(f).length;
const lv = (l) => [1, 2, 3].map((d) => n(l, (q) => q.difficulty === d));
const out = ['# Coverage matrix', '', 'Written by `node tools/coverage.js`. Do not edit by hand.', '',
  `The bank holds ${keep.length} questions. Another ${all.length - keep.length} are retired in \`src/content/questions/audit.js\`: they are no longer asked and`,
  'stay in the files only so that results of earlier sessions can be shown. The counts below leave them out.', '',
  '## Domains', '', '| Domain | Target | Done | To write | Retired | Benchmark | Easy | Moderate | Hard |', '|---|---|---|---|---|---|---|---|---|'];
let sum = 0;
for (const d of bp.domains) {
  const l = keep.filter((q) => q.domain === d.n), t = Object.keys(TARGET).filter((o) => Number(o.split('.')[0]) === d.n).reduce((a, o) => a + TARGET[o], 0);
  sum += t;
  out.push(`| ${d.n} ${d.name} | ${t} | ${l.length} | ${t - l.length} | ${n(all, (q) => q.retired && q.domain === d.n)} | ${n(l, (q) => q.bench)} of ${BENCH[d.n]} | ${lv(l).join(' | ')} |`);
}
const L = lv(keep);
out.push(`| **Total** | ${sum} | ${keep.length} | ${sum - keep.length} | ${all.length - keep.length} | ${n(keep, (q) => q.bench)} of 120 | ${L.join(' | ')} |`,
  `| **Difficulty target** | | | | | | ${LEVEL[1]} | ${LEVEL[2]} | ${LEVEL[3]} |`, `| **Still to write** | | | ${sum - keep.length} | | | ${LEVEL[1] - L[0]} | ${LEVEL[2] - L[1]} | ${LEVEL[3] - L[2]} |`,
  '', '## Objectives', '', '| Objective | Target | Done | To write | Easy | Moderate | Hard |', '|---|---|---|---|---|---|---|');
for (const o of bp.objectives) {
  const l = keep.filter((q) => q.objective === o.id);
  out.push(`| ${o.id} ${o.title} | ${TARGET[o.id]} | ${l.length} | ${Math.max(0, TARGET[o.id] - l.length)} | ${lv(l).join(' | ')} |`);
}
out.push('', '## Sub-objectives', '', 'Counted by the words in each question, so treat small differences as approximate. A zero is a real gap. Objectives without', 'sub-topics in the blueprint are not listed.', '', '| Objective | Questions that touch each sub-topic |', '|---|---|');
for (const o of Object.keys(SUB)) {
  const l = keep.filter((q) => q.objective === o);
  out.push(`| ${o} | ${SUB[o].map(([name, re]) => { const c = n(l, (q) => re.test(text(q))); return c ? `${name} ${c}` : `**${name} 0**`; }).join(', ')} |`);
}
fs.writeFileSync(path.join(root, 'docs', 'COVERAGE.md'), out.join('\n') + '\n');
const csv = (v) => '"' + String(v).replace(/"/g, '""') + '"';
const type = (q) => [q.type === 'multi' ? 'multiple answer' : 'single answer', q.exhibit && 'topology', q.code && 'CLI', q.data && 'data', q.table && 'table'].filter(Boolean).join('; ');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'tracking.csv'), ['id,objective,related,difficulty,type,reference,status,pool']
  .concat(all.map((q) => [q.id, q.objective, q.related.join(' '), ['', 'easy', 'moderate', 'hard'][q.retired ? 0 : q.difficulty], type(q), q.ref || '', q.retired ? 'retired' : q.audited ? 'audited' : 'not audited', q.bench ? 'benchmark' : 'study'].map(csv).join(','))).join('\n') + '\n');
console.log('docs/COVERAGE.md, dist/tracking.csv');
