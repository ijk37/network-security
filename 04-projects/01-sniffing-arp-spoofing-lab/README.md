# &#128272; Project 01 — Packet Sniffing & ARP Spoofing Lab

<!-- course-header -->
<div align="center" markdown>

![Network Security](../../assets/banner.svg)

[![View the live site — ijk37.com](https://img.shields.io/badge/%F0%9F%87%A7%F0%9F%87%A9_View_the_Live_Site-IJK37.COM-F42A41?style=for-the-badge&labelColor=006A4E)](https://ijk37.com/network-security/)

<img src="https://img.shields.io/badge/Project_01-Sniffing_%26_ARP_Spoofing_Lab-14707A?style=for-the-badge&labelColor=0C4D54" alt="Project 01: Sniffing & ARP Spoofing Lab">

[![Home](https://img.shields.io/badge/⌂_Home-234240?style=flat-square)](../../index.md) [![All Projects](https://img.shields.io/badge/All_Projects-234240?style=flat-square)](../README.md) [![Notes](https://img.shields.io/badge/Notes-234240?style=flat-square)](../../01-notes/README.md) [![Quiz](https://img.shields.io/badge/▶_Quiz-D99A3D?style=flat-square&labelColor=B8781F)](../../03-quiz/)

</div>
<!-- /course-header -->

**Type:** Attack lab (Linux VMs)
**Modules:** 03 (Sniffing, Spoofing & MITM)
**Difficulty:** ⭐⭐

---

## &#127919; Objective

Passively sniff traffic on a shared LAN segment to recover credentials from a plaintext protocol, then actively poison a victim's ARP cache to redirect its traffic through the attacker machine.

---

## &#128736; Setup

Three Linux VMs on the **same virtual network** (VirtualBox/VMware host-only or internal network, or SEED Labs' pre-built Ubuntu VMs cloned three times):

| VM | Role | Notes |
|----|------|-------|
| **Attacker** | Runs Wireshark/tcpdump, `arpspoof`/`ettercap`, and Scapy | Needs promiscuous-mode capture enabled on its NIC |
| **Victim** | A normal client host | Will send traffic to the Gateway; runs a plaintext client (e.g. `telnet` or `ftp`) |
| **Gateway/Router** | Stands in for the default gateway | Can be a third VM with IP forwarding enabled, or your virtual network's built-in router |

Confirm all three VMs can `ping` each other before starting, and note each one's IP and MAC address (`ip a`, `arp -a`).

---

## &#129513; Tasks

### &#128313; Part A — Passive Sniffing

1. On the Attacker VM, start a capture with `tcpdump -i eth0 -w capture.pcap` (or open Wireshark directly on the interface).
2. From the Victim VM, connect to a plaintext service on the Gateway (or a fourth "server" role if available) using **Telnet** or **FTP**, and log in with a test username/password.
3. Stop the capture and open it in Wireshark. Use **Follow → TCP Stream** to locate the session and extract the plaintext username/password.
4. Note which protocol fields exposed the credentials, and why encryption (e.g. SSH/FTPS) would have prevented this.

### &#128313; Part B — ARP Cache Poisoning

1. On the Attacker VM, enable IP forwarding so the Victim's connectivity survives the attack:
   ```bash
   sudo sysctl -w net.ipv4.ip_forward=1
   ```
2. Use `arpspoof` (or `ettercap -T -M arp:remote`) to poison the Victim's ARP cache so it associates the Gateway's IP with the Attacker's MAC:
   ```bash
   sudo arpspoof -i eth0 -t <victim_ip> <gateway_ip>
   ```
3. On the Victim, check `arp -a` before and after — confirm the Gateway's MAC entry now matches the Attacker's MAC.
4. Re-run a capture on the Attacker VM and confirm the Victim's traffic to the Gateway is now visible there (the MITM position).
5. Optionally, spoof in both directions (`arpspoof ... -t <gateway_ip> <victim_ip>`) for a full bidirectional MITM.

---

## &#9989; Verification Checklist

- [ ] Captured a plaintext credential exchange and identified it in Wireshark.
- [ ] Victim's ARP table shows the Gateway IP mapped to the Attacker's MAC after the attack.
- [ ] Victim retains internet/Gateway connectivity throughout (IP forwarding confirmed working).
- [ ] Attacker's capture shows Victim ↔ Gateway traffic flowing through the Attacker.
- [ ] Explained why ARP has no authentication and how that enables this attack.

---

## &#128230; Deliverables

- A short write-up (1–2 pages) describing what was captured and observed, with the recovered credential redacted/blurred in any screenshots.
- The exact `arpspoof`/`ettercap` commands (or custom Scapy script) used, with a brief explanation of each argument.
- Before/after `arp -a` output from the Victim VM.

---

## &#128640; Stretch Goals

- Write a **custom Scapy script** that crafts and sends spoofed ARP replies from scratch, without relying on `arpspoof`.
- Add a **MITM HTTP downgrade** demonstration: intercept a plaintext HTTP login form during the ARP-spoofed MITM position and extract the submitted credentials.
- Detect the attack: run `arpwatch` or a simple Scapy sniffer on the Victim to flag unsolicited/duplicate ARP replies.

See also notes: [[03-01-packet-sniffing-basics]], [[03-04-arp-spoofing-attacks]], [[03-05-mitm-attacks-and-defenses]]
