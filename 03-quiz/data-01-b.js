// ============================================================================
//  Module 01 — Foundations of Network Security (expansion pool)
//  Adds ~15 more questions to QUESTIONS["01"] defined in data.js
// ============================================================================

QUESTIONS["01"].push(
  {
    q: "Which OSI layer is responsible for physical transmission of raw bits over a medium such as copper, fiber, or radio waves?",
    options: ["Data Link", "Physical", "Network", "Transport"],
    answer: 1,
    explain: "The Physical layer (Layer 1) deals with the actual transmission of raw bits as electrical, optical, or radio signals over the physical medium.",
  },
  {
    q: "Which OSI layer adds MAC addresses and performs error detection using a frame check sequence (FCS)?",
    options: ["Physical", "Data Link", "Network", "Session"],
    answer: 1,
    explain: "The Data Link layer (Layer 2) frames data with source/destination MAC addresses and typically appends a trailer with a CRC-based FCS for error detection.",
  },
  {
    q: "What is the PDU name used at the OSI Network layer?",
    options: ["Frame", "Packet", "Segment", "Bit"],
    answer: 1,
    explain: "At Layer 3, data units are called packets, which contain IP addressing information used for routing across networks.",
  },
  {
    q: "In the TCP/IP 4-layer model, which layer is responsible for host-to-host logical addressing and routing, corresponding to OSI Layer 3?",
    options: ["Network Access layer", "Internet layer", "Transport layer", "Application layer"],
    answer: 1,
    explain: "The Internet layer in the TCP/IP model maps to OSI's Network layer, handling IP addressing and routing decisions.",
  },
  {
    q: "Which TCP/IP model layer corresponds to the combination of OSI's Physical and Data Link layers?",
    options: ["Internet layer", "Transport layer", "Network Access (Link) layer", "Application layer"],
    answer: 2,
    explain: "The Network Access (or Link) layer in the 4-layer TCP/IP model covers both physical transmission and MAC-level framing, matching OSI Layers 1 and 2 combined.",
  },
  {
    q: "Given the IP address 172.20.5.10 with mask 255.255.0.0, what is the network portion?",
    options: ["172.0.0.0", "172.20.0.0", "172.20.5.0", "172.20.5.10"],
    answer: 1,
    explain: "A /16 mask (255.255.0.0) keeps the first two octets as the network ID, so the network address is 172.20.0.0.",
  },
  {
    q: "A company needs at least 100 usable host addresses on a subnet. Which CIDR prefix is the smallest block that satisfies this requirement?",
    options: ["/24", "/25", "/26", "/27"],
    answer: 1,
    explain: "/25 provides 2^7 - 2 = 126 usable addresses, which is the smallest standard block that can fit at least 100 hosts (a /26 only offers 62, which is too few).",
  },
  {
    q: "Which of the following is a valid IPv6 loopback address?",
    options: ["127.0.0.1", "::1", "0.0.0.0", "fe80::1"],
    answer: 1,
    explain: "In IPv6, the loopback address is ::1 (all zeros except the final bit), equivalent in purpose to 127.0.0.1 in IPv4.",
  },
  {
    q: "Which statement correctly compares IPv4 and IPv6 header design?",
    options: [
      "IPv6 headers are identical in every field to IPv4 headers",
      "IPv6 simplifies the base header and moves optional features into extension headers",
      "IPv6 removes the need for any addressing fields",
      "IPv4 has more total address bits than IPv6",
    ],
    answer: 1,
    explain: "IPv6 was designed with a streamlined, fixed-size base header for faster processing, pushing optional functionality (like fragmentation) into separate extension headers.",
  },
  {
    q: "Which of these is an example of a 'global unicast' IPv6 address's purpose?",
    options: [
      "Communicating only within a single local segment, never routed",
      "Reaching a single specific interface, routable across the public internet",
      "Delivering identical traffic to every host on a subnet simultaneously",
      "Serving purely as a diagnostic loopback address",
    ],
    answer: 1,
    explain: "Global unicast addresses are the IPv6 equivalent of public IPv4 addresses — globally unique and routable across the internet to a single interface.",
  },
  {
    q: "What primary security risk is associated with connecting an unmanaged hub to a corporate network?",
    options: [
      "It automatically blocks unauthorized devices",
      "Any device plugged into it can passively capture all traffic traversing that hub",
      "It encrypts all traffic between connected hosts",
      "It performs stateful packet inspection",
    ],
    answer: 1,
    explain: "Because a hub repeats every frame to all ports (one shared collision domain), an attacker with physical access can eavesdrop on all traffic without needing to compromise a switch.",
  },
  {
    q: "Why is ARP spoofing possible on switched networks even though switches isolate traffic to specific ports?",
    options: [
      "Switches broadcast every frame to all ports regardless of MAC address",
      "ARP operates below the switch's forwarding logic and hosts trust unauthenticated ARP replies",
      "Switches cannot forward IP traffic at all",
      "ARP is encrypted so switches cannot inspect it",
    ],
    answer: 1,
    explain: "ARP has no built-in authentication, so a switch will happily forward a forged ARP reply to a legitimate host, which then updates its ARP cache with the attacker's MAC address.",
  },
  {
    q: "Which threat actor category best describes a security professional hired to legally test defenses using attacker techniques?",
    options: ["Hacktivist", "Ethical hacker / penetration tester", "Script kiddie", "Nation-state actor"],
    answer: 1,
    explain: "Ethical hackers (penetration testers) are authorized to use the same tools and techniques as malicious actors, but do so legally to find and report vulnerabilities.",
  },
  {
    q: "What does 'defense in depth' refer to as a security principle?",
    options: [
      "Relying on a single very strong firewall as the only control",
      "Layering multiple independent security controls so that if one fails, others still provide protection",
      "Deep packet inspection performed only at the network core",
      "Encrypting data only once it reaches the database layer",
    ],
    answer: 1,
    explain: "Defense in depth uses multiple overlapping layers of controls (physical, network, host, application, etc.) so a single point of failure does not fully compromise the system.",
  },
  {
    q: "Which best describes the difference between authentication and authorization?",
    options: [
      "They are two names for the same process",
      "Authentication verifies identity; authorization determines what an authenticated identity is allowed to do",
      "Authorization verifies identity; authentication determines permissions",
      "Both refer exclusively to encrypting network traffic",
    ],
    answer: 1,
    explain: "Authentication confirms who a user or system is (e.g., via password or certificate), while authorization determines what actions or resources that verified identity is permitted to access.",
  },
);
