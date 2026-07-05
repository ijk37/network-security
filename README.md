<div align="center">

<a href="https://ijk37.com/network-security/"><img src="assets/banner.svg" alt="Network Security" width="100%"></a>

<p>
  <a href="https://ijk37.com/network-security/"><img src="https://img.shields.io/badge/%F0%9F%87%A7%F0%9F%87%A9_View_the_Live_Site-IJK37.COM-F42A41?style=for-the-badge&labelColor=006A4E" alt="View the live site — ijk37.com"></a>
</p>

<p>
  <a href="01-notes/README.md"><img src="https://img.shields.io/badge/Notes-10_modules-14707A?style=for-the-badge&labelColor=0C4D54" alt="Course Notes"></a>
  <a href="02-exercises/README.md"><img src="https://img.shields.io/badge/Exercises-30%2B_problems-14707A?style=for-the-badge&labelColor=0C4D54" alt="Exercises"></a>
  <a href="https://ijk37.com/network-security/03-quiz/"><img src="https://img.shields.io/badge/Quiz_Hub-Open-D99A3D?style=for-the-badge&labelColor=B8781F" alt="Quiz Hub"></a>
  <a href="04-projects/README.md"><img src="https://img.shields.io/badge/Projects-8_labs-14707A?style=for-the-badge&labelColor=0C4D54" alt="Projects"></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Modules-10-14707A?style=flat-square&labelColor=0C4D54" alt="Modules">
  <img src="https://img.shields.io/badge/Lessons-65%2B-14707A?style=flat-square&labelColor=0C4D54" alt="Lessons">
  <img src="https://img.shields.io/badge/Projects-8-D99A3D?style=flat-square&labelColor=B8781F" alt="Projects count">
</p>

<p><em>A comprehensive, beginner-friendly network security course: addressing and TCP/IP internals, sniffing and spoofing, TCP/IP attacks, firewalls, DNS security, cryptography, VPNs, TLS, and machine-learning-based intrusion detection.</em></p>

</div>

---

## Course Dashboard

| Section | Purpose | Start Here |
| --- | --- | --- |
| **01 Notes** | Beginner-friendly, in-depth lessons organized by module | [Browse notes](01-notes/README.md) |
| **02 Exercises** | Worked practice problems with full step-by-step solutions | [Open exercises](02-exercises/README.md) |
| **03 Quiz** | Interactive multiple-choice review quizzes, per module + mixed | [Launch quiz hub](https://ijk37.com/network-security/03-quiz/) |
| **04 Projects** | Hands-on attack/defense labs and a capstone design project | [View projects](04-projects/README.md) |
| **05 Resources** | Local-only background material (not published) | [About](05-resources/README.md) |

## Learning Path

```text
Read notes -> Practice exercises -> Take quiz -> Build project -> Review weak areas
```

1. Start with the module notes in [`01-notes`](01-notes/README.md).
2. Complete the matching exercises in [`02-exercises`](02-exercises/README.md).
3. Test recall in the [Quiz Hub](https://ijk37.com/network-security/03-quiz/).
4. Apply the topic in a hands-on lab in [`04-projects`](04-projects/README.md).

## Module Map

| Module | Topic | Primary Reading |
| --- | --- | --- |
| 01 | Foundations of Network Security | [What Is Network Security?](01-notes/01-01-what-is-network-security.md) |
| 02 | TCP/IP Protocols & Packet Analysis | [TCP Fundamentals](01-notes/02-01-tcp-fundamentals-and-handshake.md) |
| 03 | Sniffing, Spoofing & MITM | [Packet Sniffing Basics](01-notes/03-01-packet-sniffing-basics.md) |
| 04 | TCP/IP Attacks | [TCP SYN Flooding](01-notes/04-01-tcp-syn-flooding.md) |
| 05 | Firewalls & Access Control | [Firewall Concepts & History](01-notes/05-01-firewall-concepts-and-history.md) |
| 06 | DNS & DNS Security | [DNS Infrastructure](01-notes/06-01-dns-infrastructure.md) |
| 07 | Cryptography Fundamentals | [Why Cryptography Matters](01-notes/07-01-why-cryptography-matters.md) |
| 08 | VPN & Secure Tunneling | [VPN Concepts & Types](01-notes/08-01-vpn-concepts-and-types.md) |
| 09 | TLS/SSL & Secure Communication | [TLS History & Versions](01-notes/09-01-tls-history-and-versions.md) |
| 10 | Intrusion Detection & ML for Security | [IDS/IPS Concepts](01-notes/10-01-ids-ips-concepts.md) |

## Quiz Hub

| Feature | Details |
| --- | --- |
| Chapter coverage | 10 module quizzes |
| Question pool | ~50-75 questions per module, 25 drawn per attempt |
| Attempt style | Randomized questions and shuffled options |
| Mixed review | 5 cumulative mixed quizzes (50/50/75/100/100 questions) |
| Access | [Open the Quiz Hub](https://ijk37.com/network-security/03-quiz/) |

## Projects

| Project | Focus |
| --- | --- |
| [Packet Sniffing & ARP Spoofing Lab](04-projects/01-sniffing-arp-spoofing-lab/README.md) | Capturing traffic, ARP cache poisoning |
| [TCP/IP Attack Lab](04-projects/02-tcp-ip-attack-lab/README.md) | SYN flooding, session hijacking |
| [Firewall Configuration Lab](04-projects/03-firewall-configuration-lab/README.md) | iptables rules, segmentation |
| [DNS Cache-Poisoning Attack Lab](04-projects/04-dns-cache-poisoning-lab/README.md) | Spoofed DNS responses |
| [VPN Tunnel Setup Project](04-projects/05-vpn-tunnel-setup/README.md) | IPsec/OpenVPN tunneling |
| [TLS/HTTPS Certificate Deployment](04-projects/06-tls-https-deployment/README.md) | Certificates, HTTPS hardening |
| [ML-Based Intrusion Detection System](04-projects/07-ml-based-intrusion-detection/README.md) | SVM classifier on NSL-KDD |
| [Capstone: Secure Network Design](04-projects/08-capstone-secure-network-design/README.md) | Firewall + VPN + IDS + DNS hardening |

## Prerequisites

| Tool | Used For |
| --- | --- |
| A Linux VM (or WSL) | iptables, Scapy/tcpdump, OpenVPN labs |
| Wireshark | Traffic capture and packet analysis |
| Python 3 + scikit-learn | The machine-learning IDS project |
| Markdown reader or GitHub | Reading notes and exercises |

## Repository Notes

- Numbering follows the 10-module course order; Module 06 (DNS) and Module 07 (Cryptography) are the deepest, since DNS security and crypto fundamentals underpin most later topics (VPN, TLS).
- `05-resources` intentionally does not publish the original class slides/homework — see [its README](05-resources/README.md) for why and what to read instead.
- The repository is designed for repeated study: read, practice, test, build, then revisit weak topics.

---

<div align="center">

<strong>Study the notes. Drill the exercises. Prove it in the labs.</strong>

</div>
