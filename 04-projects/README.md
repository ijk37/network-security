# 🛠️ 04 Projects

<div align="center" markdown>

![Network Security](../assets/banner.svg)

[![View the live site — ijk37.com](https://img.shields.io/badge/%F0%9F%87%A7%F0%9F%87%A9_View_the_Live_Site-IJK37.COM-F42A41?style=for-the-badge&labelColor=006A4E)](https://ijk37.com/network-security/)

<img src="https://img.shields.io/badge/04_%C2%B7_Projects-8_labs-14707A?style=for-the-badge&labelColor=0C4D54" alt="Projects">

[Home](../index.md) &nbsp;|&nbsp; [Notes](../01-notes/README.md) &nbsp;|&nbsp; [Exercises](../02-exercises/README.md) &nbsp;|&nbsp; [Quiz Hub](../03-quiz/)

</div>

Hands-on attack/defense labs and a capstone design project that turn the notes into practiced skill. Most labs use a small Linux VM setup (attacker + victim, or attacker + victim + router) — see each project's Setup section for exact requirements.

| # | Project | Type | Primary module(s) | Difficulty |
|---|---------|------|-------------------|------------|
| 01 | [Packet Sniffing & ARP Spoofing Lab](01-sniffing-arp-spoofing-lab/README.md) | Attack lab | 03 | ⭐⭐ |
| 02 | [TCP/IP Attack Lab](02-tcp-ip-attack-lab/README.md) | Attack lab | 02, 04 | ⭐⭐⭐ |
| 03 | [Firewall Configuration Lab](03-firewall-configuration-lab/README.md) | Defense lab | 05 | ⭐⭐⭐ |
| 04 | [DNS Cache-Poisoning Attack Lab](04-dns-cache-poisoning-lab/README.md) | Attack lab | 06 | ⭐⭐⭐⭐ |
| 05 | [VPN Tunnel Setup Project](05-vpn-tunnel-setup/README.md) | Build/design | 07, 08 | ⭐⭐⭐ |
| 06 | [TLS/HTTPS Certificate Deployment](06-tls-https-deployment/README.md) | Build/design | 07, 09 | ⭐⭐⭐ |
| 07 | [ML-Based Intrusion Detection System](07-ml-based-intrusion-detection/README.md) | Data/ML | 10 | ⭐⭐⭐⭐ |
| 08 | [Capstone: Secure Network Design](08-capstone-secure-network-design/README.md) | Design | 05, 06, 08, 10 | ⭐⭐⭐⭐⭐ |

## 🧭 Module Coverage

| Module | Projects |
|--------|----------|
| 02 TCP/IP Protocols | 02 |
| 03 Sniffing, Spoofing & MITM | 01 |
| 04 TCP/IP Attacks | 02 |
| 05 Firewalls & Access Control | 03, 08 |
| 06 DNS & DNS Security | 04, 08 |
| 07 Cryptography Fundamentals | 05, 06 |
| 08 VPN & Secure Tunneling | 05, 08 |
| 09 TLS/SSL & Secure Communication | 06 |
| 10 Intrusion Detection & ML | 07, 08 |

## 🧰 Tools

- **A Linux VM** (Ubuntu/Kali/SEED Labs VM all work) — projects 01–04 need at least two VMs on the same virtual network (attacker + victim).
- **Wireshark / tcpdump** — capturing and reading traffic for projects 01, 02, 04, 06.
- **iptables** — project 03.
- **OpenVPN or WireGuard** — project 05.
- **OpenSSL** — project 06.
- **Python 3 + pandas + scikit-learn** — project 07.

> Lab VM disk images, `.pcap` captures, and dataset files are **git-ignored** — commit your write-ups, configs, and reports; keep large binary artifacts local.

## 📍 Suggested Order

1. **01 → 02** — foundational attacks (sniffing/spoofing, then TCP/IP attacks) while Modules 02–04 are fresh.
2. **03** — firewalls, right after seeing what they need to defend against.
3. **04** — DNS attacks, after finishing Module 06's notes.
4. **05 → 06** — VPN and TLS, once Module 07 (cryptography) is done.
5. **07** — the ML-based IDS, anytime after Module 10.
6. **08** — the capstone, last — it deliberately combines firewalls, DNS hardening, VPN, and IDS into one design.

[← Back to Root](../index.md)
