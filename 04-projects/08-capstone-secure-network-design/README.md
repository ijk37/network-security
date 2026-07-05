# 🏆 Project 08 — Capstone: Secure Network Design

<!-- course-header -->
<div align="center" markdown>

![Network Security](../../assets/banner.svg)

[![View the live site — ijk37.com](https://img.shields.io/badge/%F0%9F%87%A7%F0%9F%87%A9_View_the_Live_Site-IJK37.COM-F42A41?style=for-the-badge&labelColor=006A4E)](https://ijk37.com/network-security/)

<img src="https://img.shields.io/badge/Project_08-Capstone_Secure_Network_Design-14707A?style=for-the-badge&labelColor=0C4D54" alt="Project 08: Capstone — Secure Network Design">

[![Home](https://img.shields.io/badge/⌂_Home-234240?style=flat-square)](../../index.md) [![All Projects](https://img.shields.io/badge/All_Projects-234240?style=flat-square)](../README.md) [![Notes](https://img.shields.io/badge/Notes-234240?style=flat-square)](../../01-notes/README.md) [![Quiz](https://img.shields.io/badge/▶_Quiz-D99A3D?style=flat-square&labelColor=B8781F)](../../03-quiz/)

</div>
<!-- /course-header -->

**Type:** Design capstone
**Modules:** 05 (Firewalls), 06 (DNS), 08 (VPN), 10 (Intrusion Detection & ML)
**Difficulty:** ⭐⭐⭐⭐⭐

---

## 🎯 Objective

Design — on paper/diagram, not necessarily fully implemented — a secure small-business network that pulls together everything from the course: segmentation, firewall policy, DNS hardening, remote-access VPN, and a monitoring/detection layer.

---

## 🛠️ Scenario

A small business has:

- An internal LAN with employee workstations and a file server.
- A public-facing web server that customers need to reach.
- Remote employees who need secure access to internal resources.
- A requirement to detect intrusions, not just block known-bad traffic.

---

## 🧩 Tasks

### 🔹 Part A — Topology & Addressing

Design the network topology and subnetting (see [01-05: IPv4 Subnetting & CIDR](../../01-notes/01-05-ipv4-subnetting-and-cidr.md)), placing the public web server in a DMZ, separate from the internal LAN.

### 🔹 Part B — Firewall Policy

Define the firewall policy table — which zone pairs can talk, on which ports — at every network boundary (Internet↔DMZ, DMZ↔Internal, Internet↔Internal, Internal↔Internet). Reference the reasoning pattern from [05-07: ACLs, DMZ & Segmentation](../../01-notes/05-07-acls-dmz-and-segmentation.md) and [02-exercises/05-04-exercise.md](../../02-exercises/05-04-exercise.md).

### 🔹 Part C — DNS Architecture

Decide the DNS architecture and hardening measures (see [06-01: DNS Infrastructure](../../01-notes/06-01-dns-infrastructure.md) and the DNS attack lessons, e.g. [06-05: DNS Cache Poisoning](../../01-notes/06-05-dns-cache-poisoning.md)) to reduce cache-poisoning and DoS exposure — e.g., internal vs. external resolvers, DNSSEC, rate limiting.

### 🔹 Part D — Remote Access VPN

Add a remote-access VPN for employees. Decide the tunnel type and authentication approach, referencing [08-01: VPN Concepts & Types](../../01-notes/08-01-vpn-concepts-and-types.md) and [08-04: Building a VPN Tunnel](../../01-notes/08-04-building-a-vpn-tunnel.md).

### 🔹 Part E — Detection Layer

Place a NIDS sensor (see [10-02: NIDS vs. HIDS](../../01-notes/10-02-nids-vs-hids.md)) at a chosen network chokepoint and justify the placement. Decide whether signature-based, anomaly-based, or both detection approaches fit this network (see [10-01: IDS/IPS Concepts](../../01-notes/10-01-ids-ips-concepts.md)).

### 🔹 Part F — Threat Model

Pick **3 attacks** from earlier modules — e.g., ARP spoofing ([03-04: ARP Spoofing Attacks](../../01-notes/03-04-arp-spoofing-attacks.md)), SYN flooding ([04-01: TCP SYN Flooding](../../01-notes/04-01-tcp-syn-flooding.md)), DNS cache poisoning ([06-05: DNS Cache Poisoning](../../01-notes/06-05-dns-cache-poisoning.md)) — and explain specifically how your design mitigates or detects each one.

---

## ✅ Verification Checklist

This is a design capstone — "verification" means design completeness, not running a command:

- [ ] Topology diagram (described in text/table) with at least three distinct zones and their subnets.
- [ ] A complete firewall policy table covering every zone pair.
- [ ] DNS architecture decision with at least one specific hardening measure justified.
- [ ] VPN tunnel type and authentication approach chosen and justified.
- [ ] NIDS placement chosen and justified, with a detection-approach decision (signature/anomaly/both).
- [ ] Threat model covering 3 specific attacks and how the design addresses each.

---

## 📦 Deliverables

- A network diagram (can be a described/tabular layout rather than a drawn image).
- The firewall policy table.
- The written threat-model analysis (3 attacks, how each is mitigated/detected).

---

## 🚀 Stretch Goals

- Cost-estimate the design using real or example hardware/software pricing.
- Write a short incident-response runbook for one of your three chosen attacks: what would the on-call analyst actually do, step by step, if the NIDS fired an alert for it?
- Extend the threat model to a 4th attack from Module 09 (TLS) or Module 07 (Cryptography), such as a downgrade attack or a mis-issued certificate.

See also notes: [[01-05-ipv4-subnetting-and-cidr]], [[05-07-acls-dmz-and-segmentation]], [[06-01-dns-infrastructure]], [[08-01-vpn-concepts-and-types]], [[10-01-ids-ips-concepts]], [[10-02-nids-vs-hids]]
