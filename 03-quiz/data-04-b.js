// Module 04 — TCP/IP Attacks (expansion pool)
QUESTIONS["04"].push(
  {
    q: "What happens to legitimate connection attempts once a server's SYN backlog queue is completely full during a SYN flood?",
    options: [
      "They are automatically prioritized over the flood",
      "They are typically dropped or timed out, since the queue has no room for new half-open connections",
      "They bypass the queue entirely",
      "The server automatically restarts to clear the queue",
    ],
    answer: 1,
    explain: "Once the backlog queue is saturated with bogus half-open connections, legitimate new connection attempts have nowhere to go and are dropped or time out.",
  },
  {
    q: "Which of the following would make a target LESS vulnerable to a classic SYN flood?",
    options: [
      "A very small, fixed-size backlog queue",
      "SYN cookies enabled, avoiding the need to hold per-connection state for unconfirmed handshakes",
      "Predictable ISN generation",
      "No rate limiting on incoming SYN packets",
    ],
    answer: 1,
    explain: "SYN cookies remove the need to allocate backlog space for unverified connections, directly neutralizing the resource-exhaustion mechanism a SYN flood relies on.",
  },
  {
    q: "In an on-path (not blind) session hijacking scenario, what advantage does the attacker have over a blind attacker?",
    options: [
      "No advantage — both are equally difficult",
      "The on-path attacker can directly observe the real sequence/acknowledgment numbers rather than needing to guess or predict them",
      "On-path attackers cannot inject any packets at all",
      "On-path attacks only work against UDP",
    ],
    answer: 1,
    explain: "Being on-path means the attacker sees the actual traffic, so they know the exact sequence and ack numbers needed to craft a valid injected packet, rather than having to predict them.",
  },
  {
    q: "Why might an attacker prefer RST injection over trying to inject actual data into a hijacked session?",
    options: [
      "RST injection is technically impossible",
      "RST injection (simply killing the connection) requires matching fewer conditions precisely than injecting valid, meaningful data that the application will accept and process correctly",
      "RST injection always requires more computational power",
      "RST packets cannot be spoofed",
    ],
    answer: 1,
    explain: "Terminating a connection via RST only requires a plausible sequence number within the acceptance window; successfully injecting meaningful data additionally requires it to make sense to the receiving application.",
  },
  {
    q: "What is one reason encrypting a TCP-based application's traffic (e.g., via TLS) helps specifically against RST injection attempts, even though RST injection operates at the TCP layer below TLS?",
    options: [
      "TLS prevents any TCP packet from being sent",
      "While TLS doesn't stop a forged RST from tearing down the underlying TCP connection, it does prevent an attacker from injecting readable/meaningful forged application data into the session",
      "TLS makes sequence numbers unnecessary",
      "TLS blocks all connection resets automatically",
    ],
    answer: 1,
    explain: "TLS operates above TCP, so a successful RST can still disrupt the connection, but TLS specifically prevents the attacker from meaningfully injecting or reading application-layer data even if they can interfere at the TCP layer.",
  },
  {
    q: "Which scenario best describes a 'blind' SYN flood in terms of source addressing?",
    options: [
      "The attacker uses their own real, unspoofed IP address for every packet",
      "The attacker spoofs random or unreachable source IP addresses so SYN-ACK responses go nowhere useful and no RST comes back to clean up the half-open state",
      "The attacker only uses IPv6 addresses",
      "The attacker must be physically connected to the target's network",
    ],
    answer: 1,
    explain: "Spoofing random source addresses in a SYN flood both hides the attacker and ensures no legitimate host responds with a RST that would otherwise clear the bogus half-open entries.",
  },
  {
    q: "Why does modern ISN randomization make it significantly harder for an OFF-PATH (blind) attacker to hijack a TCP session, compared to decades-old, more predictable ISN generation schemes?",
    options: [
      "Randomization has no real effect on this type of attack",
      "A blind attacker has no way to observe the real sequence numbers directly, so they depend entirely on being able to predict them — strong randomization removes that predictability",
      "Randomization only affects UDP-based attacks",
      "ISN randomization was designed purely for performance, not security",
    ],
    answer: 1,
    explain: "Since a blind attacker can't see the actual traffic, their only path to guessing correct sequence numbers is exploiting predictability in ISN generation — proper randomization closes that avenue.",
  },
  {
    q: "In a network hardened against these Module 04 attacks (SYN cookies, randomized ISNs, TLS), which layer of protection addresses confidentiality/integrity even if a lower-layer forgery attempt succeeds?",
    options: ["SYN cookies", "Randomized ISNs", "TLS/encryption at a higher layer", "None of these address confidentiality"],
    answer: 2,
    explain: "SYN cookies and randomized ISNs harden the TCP layer itself, but TLS is what protects the actual data's confidentiality and integrity even if some lower-layer manipulation is attempted.",
  },
);
