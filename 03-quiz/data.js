// ============================================================================
//  Network Security Quiz Data
//  data.js        →  TOPICS list + QUIZ_CONFIG + Module 01 question pool
//  data-02..10.js →  Module 02–10 question pools
//  data-NN-b.js   →  expansion pools (denser modules: 05, 06, 07, 10)
//  data-mixed-N.js → 5 cumulative mixed quizzes
// ============================================================================

const TOPICS = [
  { id: "01", title: "Foundations of Network Security" },
  { id: "02", title: "TCP/IP Protocols & Packet Analysis" },
  { id: "03", title: "Sniffing, Spoofing & MITM" },
  { id: "04", title: "TCP/IP Attacks" },
  { id: "05", title: "Firewalls & Access Control" },
  { id: "06", title: "DNS & DNS Security" },
  { id: "07", title: "Cryptography Fundamentals" },
  { id: "08", title: "VPN & Secure Tunneling" },
  { id: "09", title: "TLS/SSL & Secure Communication" },
  { id: "10", title: "Intrusion Detection & ML for Security" },
  { id: "mixed-1", title: "Final Mixed Quiz 1" },
  { id: "mixed-2", title: "Final Mixed Quiz 2" },
  { id: "mixed-3", title: "Final Mixed Quiz 3" },
  { id: "mixed-4", title: "Final Mixed Quiz 4" },
  { id: "mixed-5", title: "Final Mixed Quiz 5" },
];

// ── Quiz sizing ─────────────────────────────────────────────────────────────
// Each attempt draws a RANDOM subset of this many questions from the topic
// pool (re-picked on every retry). If a pool is smaller than the configured
// size, the whole pool is used. Override per attempt with a ?n= URL parameter.
const QUIZ_CONFIG = {
  defaultAttempt: 25,        // random questions per attempt for module quizzes
  attempt: {                 // per-topic overrides (mixed quizzes stay large)
    "mixed-1": 50,
    "mixed-2": 50,
    "mixed-3": 75,
    "mixed-4": 100,
    "mixed-5": 100,
  },
};

// How many questions a given topic shows per attempt (capped at pool size).
function attemptSizeFor(topicId, poolLen) {
  const cfg = (QUIZ_CONFIG.attempt && QUIZ_CONFIG.attempt[topicId]) || QUIZ_CONFIG.defaultAttempt;
  return Math.min(cfg, poolLen);
}

const QUESTIONS = {};

// ── Module 01 — Foundations of Network Security ─────────────────────────────
// Filled in by the quiz-content pass (see tasks). Placeholder keeps the app
// from erroring before that pass runs.
QUESTIONS["01"] = [
  {
    q: "What does the 'C' in the CIA triad stand for?",
    options: ["Confidentiality", "Certification", "Compliance", "Consistency"],
    answer: 0,
    explain: "Confidentiality ensures information is not disclosed to unauthorized individuals or systems. The other two pillars are Integrity and Availability.",
  },
  {
    q: "Which CIA triad property ensures that data has not been altered in an unauthorized way?",
    options: ["Confidentiality", "Availability", "Integrity", "Authentication"],
    answer: 2,
    explain: "Integrity guarantees that data remains accurate and unmodified except by authorized parties. Hashing and checksums are common integrity controls.",
  },
  {
    q: "A denial-of-service attack primarily violates which part of the CIA triad?",
    options: ["Confidentiality", "Availability", "Integrity", "Authorization"],
    answer: 1,
    explain: "DoS attacks flood or crash a system so legitimate users cannot access it, directly undermining Availability rather than confidentiality or integrity.",
  },
  {
    q: "Which of the following best describes a 'script kiddie' as a threat actor?",
    options: [
      "A nation-state actor with advanced persistent access",
      "An insider with legitimate credentials misusing access",
      "An unskilled attacker who uses existing tools/scripts written by others",
      "A security researcher who discloses vulnerabilities responsibly",
    ],
    answer: 2,
    explain: "Script kiddies lack deep technical skill and rely on pre-built exploit tools or scripts created by more advanced attackers, but can still cause real damage.",
  },
  {
    q: "What distinguishes an 'insider threat' from other threat actor categories?",
    options: [
      "They always use zero-day exploits",
      "They have legitimate authorized access to systems they may misuse",
      "They only operate from outside the corporate network",
      "They are always financially unmotivated",
    ],
    answer: 1,
    explain: "Insider threats come from employees, contractors, or partners who already have legitimate access, which makes their actions harder to detect with perimeter defenses.",
  },
  {
    q: "An Advanced Persistent Threat (APT) is best characterized by which trait?",
    options: [
      "A single, short-lived opportunistic attack",
      "Prolonged, stealthy, well-resourced campaigns often tied to nation-states",
      "Random malware distributed via spam email",
      "Attacks limited strictly to physical theft of hardware",
    ],
    answer: 1,
    explain: "APTs involve sustained, targeted intrusions where attackers maintain long-term covert access, typically backed by significant resources such as state sponsorship.",
  },
  {
    q: "How many layers does the OSI reference model define?",
    options: ["4", "5", "7", "9"],
    answer: 2,
    explain: "The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.",
  },
  {
    q: "In the OSI model, which layer is responsible for logical addressing and routing between networks?",
    options: ["Data Link", "Network", "Transport", "Session"],
    answer: 1,
    explain: "The Network layer (Layer 3) handles logical addressing (e.g., IP addresses) and routing packets across interconnected networks.",
  },
  {
    q: "What is the Protocol Data Unit (PDU) called at the OSI Transport layer?",
    options: ["Frame", "Packet", "Segment (or Datagram for UDP)", "Bit"],
    answer: 2,
    explain: "At the Transport layer, TCP data units are called segments and UDP data units are called datagrams. Packets belong to the Network layer and frames to the Data Link layer.",
  },
  {
    q: "What is the PDU called at the OSI Data Link layer?",
    options: ["Segment", "Packet", "Frame", "Message"],
    answer: 2,
    explain: "The Data Link layer PDU is a frame, which adds MAC addressing and error-detection information around the Network layer packet.",
  },
  {
    q: "Which OSI layer is responsible for translating data formats, encryption, and compression (e.g., converting between character encodings)?",
    options: ["Presentation", "Session", "Application", "Transport"],
    answer: 0,
    explain: "The Presentation layer (Layer 6) handles data representation issues such as encryption, compression, and translation between formats so the Application layer receives usable data.",
  },
  {
    q: "Which OSI layer manages sessions, including establishing, maintaining, and terminating connections between applications?",
    options: ["Transport", "Session", "Network", "Application"],
    answer: 1,
    explain: "The Session layer (Layer 5) is responsible for opening, managing, and closing sessions between two communicating hosts.",
  },
  {
    q: "The TCP/IP model (as commonly taught) condenses the OSI model into how many layers?",
    options: ["3", "4", "5", "7"],
    answer: 1,
    explain: "The classic TCP/IP model has 4 layers: Network Access (Link), Internet, Transport, and Application — combining several OSI layers together.",
  },
  {
    q: "In the 4-layer TCP/IP model, which single layer corresponds to the OSI Session, Presentation, and Application layers combined?",
    options: ["Internet layer", "Transport layer", "Application layer", "Network Access layer"],
    answer: 2,
    explain: "The TCP/IP Application layer absorbs the functions of the OSI Session, Presentation, and Application layers into one layer.",
  },
  {
    q: "What is the process called when each layer adds its own header (and sometimes trailer) as data passes down the protocol stack for transmission?",
    options: ["Decapsulation", "Fragmentation", "Encapsulation", "Multiplexing"],
    answer: 2,
    explain: "Encapsulation wraps data with layer-specific headers/trailers as it moves down the stack, e.g., Application data becomes a segment, then a packet, then a frame.",
  },
  {
    q: "What is the reverse process called, where headers are stripped off as data moves up the stack on the receiving host?",
    options: ["Encapsulation", "Decapsulation", "Tunneling", "Serialization"],
    answer: 1,
    explain: "Decapsulation removes each layer's header/trailer in reverse order as the receiving host processes an incoming frame up to the application data.",
  },
  {
    q: "How many bits make up an IPv4 address?",
    options: ["16", "32", "64", "128"],
    answer: 1,
    explain: "IPv4 addresses are 32 bits long, typically written as four 8-bit octets in dotted-decimal notation (e.g., 192.168.1.1).",
  },
  {
    q: "What is the maximum decimal value of a single octet in an IPv4 address?",
    options: ["128", "255", "256", "127"],
    answer: 1,
    explain: "Each octet is 8 bits, giving a range of 0–255 (2^8 = 256 possible values, from 0 to 255).",
  },
  {
    q: "What does CIDR notation '/24' indicate about a subnet mask?",
    options: [
      "24 bits are used for the host portion",
      "24 bits are used for the network portion (mask 255.255.255.0)",
      "The network supports 24 hosts",
      "The subnet uses 24 total addresses",
    ],
    answer: 1,
    explain: "/24 means the first 24 bits are the network portion, equivalent to a subnet mask of 255.255.255.0, leaving 8 bits (254 usable addresses) for hosts.",
  },
  {
    q: "How many usable host addresses are available in a standard /24 subnet?",
    options: ["256", "255", "254", "252"],
    answer: 2,
    explain: "A /24 has 2^8 = 256 total addresses, but the first (network address) and last (broadcast address) are reserved, leaving 254 usable host addresses.",
  },
  {
    q: "You are given the network 192.168.10.0/26. How many usable host addresses does each subnet provide?",
    options: ["30", "62", "126", "14"],
    answer: 1,
    explain: "/26 leaves 6 host bits (2^6 = 64 addresses total). Subtracting the network and broadcast addresses gives 62 usable host addresses.",
  },
  {
    q: "Which subnet mask corresponds to CIDR notation /28?",
    options: ["255.255.255.0", "255.255.255.192", "255.255.255.240", "255.255.255.248"],
    answer: 2,
    explain: "/28 means 28 network bits, leaving 4 host bits. In the last octet, 4 bits set to 1 gives 11110000 = 240, so the mask is 255.255.255.240.",
  },
  {
    q: "What is the network address for the host 10.0.0.50 with a subnet mask of 255.255.255.0?",
    options: ["10.0.0.0", "10.0.0.50", "10.0.0.255", "10.0.1.0"],
    answer: 0,
    explain: "With a /24 mask, the first three octets define the network, so all hosts in 10.0.0.1–10.0.0.254 belong to the 10.0.0.0 network.",
  },
  {
    q: "Which of the following IPv4 ranges is reserved for private (RFC 1918) addressing?",
    options: ["192.0.2.0/24", "172.16.0.0/12", "203.0.113.0/24", "8.8.8.0/24"],
    answer: 1,
    explain: "RFC 1918 reserves 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 for private networks. These addresses are not routable on the public internet.",
  },
  {
    q: "Which IPv4 address is the standard loopback address used to refer to the local host?",
    options: ["0.0.0.0", "255.255.255.255", "127.0.0.1", "169.254.0.1"],
    answer: 2,
    explain: "127.0.0.1 (within the 127.0.0.0/8 block) is the loopback address, allowing a machine to send traffic to itself for testing without touching the physical network.",
  },
  {
    q: "What is the primary reason IPv6 was developed?",
    options: [
      "To replace TCP with a faster transport protocol",
      "To address the exhaustion of IPv4's 32-bit address space",
      "To eliminate the need for subnetting entirely",
      "To remove the need for MAC addresses",
    ],
    answer: 1,
    explain: "IPv4's ~4.3 billion addresses proved insufficient for the growing internet; IPv6 was designed mainly to vastly expand the available address space.",
  },
  {
    q: "How many bits does an IPv6 address use?",
    options: ["32", "64", "128", "256"],
    answer: 2,
    explain: "IPv6 addresses are 128 bits long, typically written as eight groups of four hexadecimal digits separated by colons, providing an enormous address space.",
  },
  {
    q: "Which IPv6 address type is roughly analogous to IPv4 private addresses, used only within a local link?",
    options: ["Global unicast", "Link-local", "Multicast", "Anycast"],
    answer: 1,
    explain: "Link-local addresses (fe80::/10) are automatically configured and used only for communication within a single network segment, not routed beyond it.",
  },
  {
    q: "In IPv6, an 'anycast' address is used for which purpose?",
    options: [
      "Sending a packet to every host on the segment",
      "Sending a packet to a single host chosen from a group, typically the nearest one",
      "Sending a packet only to the loopback interface",
      "Encrypting the packet payload automatically",
    ],
    answer: 1,
    explain: "Anycast delivers a packet to the nearest (topologically closest) member of a group of possible receivers sharing the same address, useful for services like DNS root servers.",
  },
  {
    q: "Which network device operates primarily at Layer 1 (Physical) and simply repeats electrical signals to all connected ports?",
    options: ["Switch", "Hub", "Router", "Firewall"],
    answer: 1,
    explain: "A hub is a dumb Layer 1 device that broadcasts incoming signals out every other port, creating a single shared collision domain and making traffic easy to sniff.",
  },
  {
    q: "Which network device uses MAC addresses to forward frames only to the intended destination port, creating separate collision domains?",
    options: ["Hub", "Switch", "Repeater", "Modem"],
    answer: 1,
    explain: "A switch operates at Layer 2, learning MAC addresses and forwarding frames intelligently to the correct port rather than broadcasting to all ports like a hub.",
  },
  {
    q: "Which device operates at Layer 3 and forwards packets between different networks based on IP addresses?",
    options: ["Switch", "Hub", "Router", "Access point"],
    answer: 2,
    explain: "Routers make forwarding decisions based on IP addressing and routing tables, connecting distinct networks (e.g., a LAN to the internet).",
  },
  {
    q: "Why are hubs considered a security weakness compared to switches?",
    options: [
      "Hubs encrypt traffic by default, hiding it from switches",
      "Hubs broadcast all traffic to every connected device, making passive sniffing trivial",
      "Hubs cannot be physically accessed by attackers",
      "Hubs require authentication for every connection",
    ],
    answer: 1,
    explain: "Because a hub repeats traffic to every port, any device connected to it can passively capture all traffic on the segment, unlike a switch which isolates traffic to the intended port.",
  },
  {
    q: "What is a common security vulnerability of wireless access points (APs)?",
    options: [
      "They physically require a wired connection to every client",
      "Weak encryption/authentication (e.g., outdated WEP) can allow attackers to intercept or join the network without physical access",
      "They cannot be configured with passwords",
      "They only operate at Layer 4",
    ],
    answer: 1,
    explain: "Because wireless signals propagate beyond physical boundaries, weak or outdated encryption protocols on APs let nearby attackers eavesdrop or gain unauthorized network access without a cable.",
  },
  {
    q: "A MAC flooding attack against a switch is dangerous because it can force the switch to do what?",
    options: [
      "Permanently shut down all ports",
      "Revert to hub-like behavior by flooding frames to all ports once its MAC address table is full",
      "Automatically encrypt all traffic",
      "Reboot into a router mode",
    ],
    answer: 1,
    explain: "When a switch's CAM (MAC address) table overflows from a flood of bogus MAC addresses, some switches fail open and broadcast frames to all ports, enabling attackers to sniff traffic they normally couldn't see.",
  },
  {
    q: "Which term describes an attack where the perpetrator is motivated by financial gain, such as deploying ransomware for extortion?",
    options: ["Hacktivist", "Cybercriminal", "Nation-state actor", "Ethical hacker"],
    answer: 1,
    explain: "Cybercriminals are primarily financially motivated, engaging in activities like ransomware, fraud, and data theft for profit, distinct from ideologically driven hacktivists.",
  },
  {
    q: "A 'hacktivist' is best described as a threat actor motivated primarily by what?",
    options: ["Financial profit", "Political or social ideology", "Simple curiosity with no goal", "Employer instructions during authorized testing"],
    answer: 1,
    explain: "Hacktivists use hacking techniques to promote political or social causes, such as defacing websites or leaking data to draw attention to a cause.",
  },
  {
    q: "Which of the following best defines 'attack surface'?",
    options: [
      "The physical footprint of a data center",
      "The sum of all points where an unauthorized user could try to enter or extract data from a system",
      "The number of firewalls deployed in a network",
      "The total bandwidth available on a network link",
    ],
    answer: 1,
    explain: "Attack surface refers to all the exposed entry points (open ports, services, interfaces, user inputs) an attacker could potentially exploit; reducing it is a core security goal.",
  },
  {
    q: "During encapsulation, what is added to Application layer data first as it moves down through TCP/IP layers?",
    options: ["A Data Link frame header", "A Transport layer header (e.g., TCP/UDP)", "A Physical layer bitstream", "A DNS resolution record"],
    answer: 1,
    explain: "Data flows from Application down to Transport first, where a TCP or UDP header is added to form a segment/datagram, before the Network and Data Link layers add their own headers.",
  },
];
