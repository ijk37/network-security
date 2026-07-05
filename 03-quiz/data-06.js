// Module 06 — DNS & DNS Security (base pool; see data-06-b.js for more)
QUESTIONS["06"] = [
  {
    q: "What does DNS primarily translate?",
    options: ["MAC addresses to IP addresses", "Domain names to IP addresses", "Port numbers to services", "IP addresses to physical locations"],
    answer: 1,
    explain: "DNS (Domain Name System) resolves human-friendly domain names into the IP addresses machines use to route traffic.",
  },
  {
    q: "How many logical DNS root server clusters (labeled a through m) exist?",
    options: ["7", "10", "13", "20"],
    answer: 2,
    explain: "There are 13 logical root server names (a.root-servers.net through m.root-servers.net), each backed by many physically distributed instances via anycast.",
  },
  {
    q: "What is a DNS zone?",
    options: [
      "A geographic region served by one ISP",
      "A portion of the DNS namespace whose records are managed by a specific DNS server/administrator",
      "A type of firewall rule",
      "A wireless coverage area",
    ],
    answer: 1,
    explain: "A zone is an administrative unit of the DNS hierarchy — a domain becomes a distinct zone when it's delegated to be managed separately.",
  },
  {
    q: "What distinguishes a subdomain from a DNS zone?",
    options: [
      "They are exactly the same thing in every case",
      "A subdomain is a logical subdivision of a domain name; it only becomes a separate zone once delegated to its own management",
      "Zones can never contain subdomains",
      "Subdomains require a different root server",
    ],
    answer: 1,
    explain: "Every zone is technically a domain, but not every subdomain is its own zone — it only becomes one when administratively delegated separately.",
  },
  {
    q: "Which of these is a sponsored TLD, restricted to a specific type of organization?",
    options: [".com", ".net", ".edu", ".info"],
    answer: 2,
    explain: ".edu is a sponsored TLD restricted to accredited post-secondary educational institutions, unlike unrestricted generic TLDs like .com/.net.",
  },
  {
    q: "What is the well-known public DNS resolver address 8.8.8.8 operated by?",
    options: ["Cloudflare", "Google", "OpenDNS", "ICANN"],
    answer: 1,
    explain: "8.8.8.8 is Google's public DNS resolver; Cloudflare's is 1.1.1.1 and OpenDNS's is 208.67.222.222.",
  },
  {
    q: "In the DNS query process, what is the correct general order of servers a resolver contacts for an uncached domain?",
    options: [
      "Authoritative -> TLD -> Root",
      "Root -> TLD -> Authoritative",
      "TLD -> Root -> Authoritative",
      "Authoritative -> Root -> TLD",
    ],
    answer: 1,
    explain: "The recursive resolver starts at a root server, which refers it to the correct TLD server, which refers it to the authoritative server holding the final answer.",
  },
  {
    q: "Which DNS record type is used to specify a domain's mail servers?",
    options: ["A", "MX", "NS", "CNAME"],
    answer: 1,
    explain: "MX (Mail Exchange) records specify which servers handle email for a domain.",
  },
  {
    q: "Which DNS record type creates an alias pointing one hostname to another hostname?",
    options: ["A", "CNAME", "PTR", "SOA"],
    answer: 1,
    explain: "A CNAME (Canonical Name) record aliases one name to another, which is then further resolved.",
  },
  {
    q: "What does an NS record specify?",
    options: [
      "The IP address of a web server",
      "The authoritative name servers responsible for a zone",
      "A domain's mail server",
      "A reverse DNS lookup",
    ],
    answer: 1,
    explain: "NS (Name Server) records identify which servers are authoritative for a given zone.",
  },
  {
    q: "What is 'local DNS cache poisoning' in its simplest form?",
    options: [
      "Physically damaging a DNS server",
      "Inserting a false record into a resolver's cache so future queries for that name return the attacker's chosen IP",
      "Deleting all DNS records from a server",
      "A method to speed up legitimate DNS lookups",
    ],
    answer: 1,
    explain: "Cache poisoning tricks a resolver into storing and later serving a forged answer instead of the legitimate one, redirecting users without their knowledge.",
  },
  {
    q: "What made the Kaminsky attack (2008) a significant, widely-publicized vulnerability?",
    options: [
      "It only worked against a single obscure DNS server",
      "It demonstrated a practical, fast way to poison caches at scale by rapidly guessing transaction IDs across many simultaneous queries for random subdomains",
      "It was purely theoretical and never worked in practice",
      "It required physical access to the target server",
    ],
    answer: 1,
    explain: "Kaminsky showed that querying many random subdomains in parallel while flooding guessed transaction-ID responses made successful cache poisoning far more practical than previously assumed.",
  },
  {
    q: "Why does the Kaminsky attack use random, nonexistent subdomains (like random123.example.com) rather than repeatedly querying the same name?",
    options: [
      "It doesn't matter which name is used",
      "Because a cached (already-poisoned or already-resolved) name can't be re-attacked until its TTL expires, but a fresh random subdomain forces a brand-new query every time, giving repeated attack opportunities",
      "Random subdomains are required by the DNS protocol",
      "It only works with numeric subdomains",
    ],
    answer: 1,
    explain: "Using unique random subdomains each time avoids the caching that would otherwise prevent repeated race attempts against the same query.",
  },
  {
    q: "In a DNS rebinding attack, what is the significance of the domain initially resolving to the attacker's own server?",
    options: [
      "It has no real purpose",
      "It lets the attacker serve malicious JavaScript from that domain, which the browser will trust as 'same origin' even after the domain later resolves to a different (internal) IP",
      "It's required by ICANN registration rules",
      "It permanently blocks DNSSEC",
    ],
    answer: 1,
    explain: "The attacker needs the victim's browser to load and trust content from their domain first, so that a later IP-only change ('rebinding') doesn't trigger a same-origin violation from the browser's perspective.",
  },
  {
    q: "What real-world case study illustrates a large-scale DDoS attack specifically targeting a country-code top-level domain's DNS infrastructure?",
    options: [
      "The 2016 Dyn/Mirai attack",
      "The August 25, 2013 attack on China's .cn domain, causing hours of disruption",
      "The launch of DNSSEC",
      "The creation of the .com TLD",
    ],
    answer: 1,
    explain: "The 2013 attack against China's .cn top-level domain infrastructure caused several hours of widespread DNS resolution disruption for .cn domains.",
  },
  {
    q: "Which of these best describes why UDP (used by most DNS queries) makes DNS more susceptible to spoofing than a connection-oriented protocol would be?",
    options: [
      "UDP always encrypts its payload",
      "UDP has no handshake or built-in sender verification, so a forged response with the right transaction ID/port can be accepted without any prior connection setup to verify against",
      "UDP cannot carry DNS traffic at all",
      "UDP requires a password for every query",
    ],
    answer: 1,
    explain: "Without a handshake establishing verified state (as TCP would provide), a UDP-based DNS exchange has fewer built-in barriers against a well-timed forged response.",
  },
];
