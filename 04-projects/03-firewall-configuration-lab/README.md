# &#128737; Project 03 — Firewall Configuration Lab

<!-- course-header -->
<div align="center" markdown>

![Network Security](../../assets/banner.svg)

[![View the live site — ijk37.com](https://img.shields.io/badge/%F0%9F%87%A7%F0%9F%87%A9_View_the_Live_Site-IJK37.COM-F42A41?style=for-the-badge&labelColor=006A4E)](https://ijk37.com/network-security/)

<img src="https://img.shields.io/badge/Project_03-Firewall_Configuration_Lab-14707A?style=for-the-badge&labelColor=0C4D54" alt="Project 03: Firewall Configuration Lab">

[![Home](https://img.shields.io/badge/⌂_Home-234240?style=flat-square)](../../index.md) [![All Projects](https://img.shields.io/badge/All_Projects-234240?style=flat-square)](../README.md) [![Notes](https://img.shields.io/badge/Notes-234240?style=flat-square)](../../01-notes/README.md) [![Quiz](https://img.shields.io/badge/▶_Quiz-D99A3D?style=flat-square&labelColor=B8781F)](../../03-quiz/)

</div>
<!-- /course-header -->

**Type:** Defense lab (Linux VM)
**Modules:** 05 (Firewalls & Access Control)
**Difficulty:** ⭐⭐⭐

---

## &#127919; Objective

Build a realistic `iptables` security policy on a Linux gateway from a **default-deny** baseline: allow only the traffic a small office actually needs, forward external requests to an internal web server, and rate-limit a common brute-force vector.

---

## &#128736; Setup

A single Linux VM acting as the gateway, with (conceptually or physically) three zones:

| Zone | Represents | Interface (example) |
|------|------------|----------------------|
| **LAN** | Internal office network, includes a management subnet | `eth0` |
| **DMZ** | An internal web server reachable from outside | `eth1` (or a second VM if you have one available) |
| **WAN** | The internet-facing interface | `eth2` |

If you only have one spare VM, you can simulate the DMZ web server on the gateway itself (e.g. `python3 -m http.server 80`) and test from a second "outside" VM or your host machine.

---

## &#129513; Tasks

### &#128313; Part A — Default-Deny Baseline

1. Set default-deny policies:
   ```bash
   sudo iptables -P INPUT DROP
   sudo iptables -P FORWARD DROP
   sudo iptables -P OUTPUT ACCEPT
   ```
2. Allow loopback and established/related return traffic first (order matters):
   ```bash
   sudo iptables -A INPUT -i lo -j ACCEPT
   sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
   sudo iptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
   ```
3. Allow **SSH only from the management subnet**:
   ```bash
   sudo iptables -A INPUT -p tcp -s <mgmt_subnet>/24 --dport 22 -j ACCEPT
   ```
4. Allow **HTTP/HTTPS to the DMZ web server** through the FORWARD chain:
   ```bash
   sudo iptables -A FORWARD -p tcp -d <dmz_web_ip> --dport 80 -j ACCEPT
   sudo iptables -A FORWARD -p tcp -d <dmz_web_ip> --dport 443 -j ACCEPT
   ```

### &#128313; Part B — NAT and Rate Limiting

1. Add a **DNAT** rule so external traffic hitting the gateway's WAN IP on port 80 is forwarded to the internal web server:
   ```bash
   sudo iptables -t nat -A PREROUTING -i eth2 -p tcp --dport 80 -j DNAT --to-destination <dmz_web_ip>:80
   ```
2. Add a matching FORWARD rule to allow the translated traffic, and a masquerade rule for return traffic if needed.
3. Add a basic **SSH rate-limit** to mitigate brute-force attempts:
   ```bash
   sudo iptables -A INPUT -p tcp --dport 22 -m conntrack --ctstate NEW -m recent --set
   sudo iptables -A INPUT -p tcp --dport 22 -m conntrack --ctstate NEW -m recent --update --seconds 60 --hitcount 4 -j DROP
   ```

### &#128313; Part C — Verify

1. Review the full ruleset: `sudo iptables -L -v -n` and `sudo iptables -t nat -L -v -n`.
2. From the management subnet, confirm `ssh` succeeds; from outside it, confirm `ssh` is blocked.
3. From an outside VM, `curl http://<gateway_wan_ip>/` and confirm it reaches the DMZ web server.
4. Run `nmap` from an outside VM against the gateway and confirm only the intended ports respond.
5. Trigger the SSH rate limit with repeated rapid connection attempts and confirm the 5th+ attempt within the window is dropped.

---

## &#9989; Verification Checklist

- [ ] INPUT and FORWARD default policies are DROP; only explicitly allowed traffic passes.
- [ ] SSH succeeds from the management subnet and is blocked from everywhere else.
- [ ] External HTTP/HTTPS requests reach the DMZ web server via DNAT.
- [ ] `nmap` from outside shows only the intended ports open.
- [ ] Repeated rapid SSH attempts get rate-limited/dropped.

---

## &#128230; Deliverables

- Final ruleset from `iptables-save`.
- A short explanation of each rule (what it matches, why it's ordered where it is).
- `nmap` output from before and after applying the policy.

---

## &#128640; Stretch Goals

- Convert the entire ruleset to **`nftables`** syntax and verify equivalent behavior.
- Add logging for dropped packets (`-j LOG --log-prefix "DROPPED: "`) and review `journalctl`/`dmesg` for blocked attempts.
- Add an explicit anti-spoofing rule dropping packets on the WAN interface that claim a source address from the LAN/DMZ ranges.

See also notes: [[05-05-iptables-fundamentals]], [[05-06-writing-iptables-rules]], [[05-07-acls-dmz-and-segmentation]], [[05-08-firewall-limitations-and-evasion]]
