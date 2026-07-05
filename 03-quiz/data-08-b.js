// Module 08 — VPN & Secure Tunneling (expansion pool)
QUESTIONS["08"].push(
  {
    q: "Why can't a site-to-site VPN simply use transport mode instead of tunnel mode when bridging two private networks?",
    options: [
      "Transport mode is actually preferred and works fine for this",
      "Transport mode leaves the original (private, non-routable) IP header exposed, which the public internet cannot route at all",
      "Transport mode requires no encryption",
      "Transport mode only works with UDP",
    ],
    answer: 1,
    explain: "Since transport mode keeps the original IP header visible, and that header contains private, non-internet-routable addresses, the packet simply couldn't be delivered across the public internet.",
  },
  {
    q: "What does 'ESP in tunnel mode' provide together that neither piece provides alone?",
    options: [
      "Only confidentiality, nothing else",
      "Confidentiality and integrity (from ESP) plus the ability to bridge private address spaces over a public network (from tunnel mode)",
      "Faster raw throughput than an unencrypted connection",
      "Automatic DNS resolution",
    ],
    answer: 1,
    explain: "ESP handles the cryptographic protection, while tunnel mode handles the addressing problem of routing private-network traffic across the public internet — together they solve the full site-to-site VPN requirement.",
  },
  {
    q: "Why might an organization choose WireGuard over a more traditional IPsec-based VPN for new deployments?",
    options: [
      "WireGuard doesn't use any cryptography at all",
      "WireGuard is often praised for a smaller, simpler, more auditable codebase and modern default cryptographic choices",
      "WireGuard cannot support remote-access use cases",
      "IPsec is always faster in every scenario",
    ],
    answer: 1,
    explain: "WireGuard's appeal largely comes from its minimal, easier-to-audit implementation and strong, opinionated default cryptography compared to older, more complex VPN stacks.",
  },
  {
    q: "In a remote-access VPN scenario, what is typically authenticated to establish the connection?",
    options: [
      "Nothing is authenticated at all",
      "The remote user/device, commonly via a certificate, pre-shared key, or username/password combined with the VPN protocol's key exchange",
      "Only the destination website being visited",
      "The user's physical location via GPS",
    ],
    answer: 1,
    explain: "Remote-access VPNs need to verify the connecting user/device is legitimate before granting access to the internal network, typically via certificates, keys, or credentials integrated with the VPN protocol.",
  },
  {
    q: "If a company disables split tunneling and forces full tunneling for all remote employees, what is the direct security tradeoff?",
    options: [
      "There is no tradeoff — full tunneling has no downsides",
      "All employee traffic (including general internet browsing) now routes through and is visible to the corporate network, increasing bandwidth/inspection load but removing the split-tunnel bridging risk",
      "Full tunneling makes the VPN completely unencrypted",
      "Full tunneling disables authentication",
    ],
    answer: 1,
    explain: "Full tunneling eliminates the split-tunnel security gap at the cost of routing (and potentially inspecting) all of a remote user's traffic through the corporate network, which has bandwidth and privacy implications.",
  },
);
