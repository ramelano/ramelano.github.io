import type { Domain, Skill } from "./types";

const same = (domain: Domain, group: string, name: string): Skill => ({
  domain,
  group,
  tr: name,
  en: name,
});

const pair = (domain: Domain, group: string, tr: string, en: string): Skill => ({
  domain,
  group,
  tr,
  en,
});

export const domains: Domain[] = ["linux", "network", "security", "software", "design"];

export const groupsByDomain = {
  linux: ["dist", "bash", "text", "users", "fs", "proc", "pkg", "logs", "term"],
  network: ["proto", "diag", "fw", "vpn", "remote", "web", "mon"],
  security: ["def", "tools"],
  software: ["stack"],
  design: ["media"],
} as const satisfies Record<Domain, readonly (keyof typeof import("./copy").groupKey)[]>;

export const skills: Skill[] = [
  ...["Debian", "Ubuntu", "Parrot OS", "Kali", "Arch", "Manjaro", "Fedora", "CentOS"].map((name) =>
    same("linux", "dist", name),
  ),
  same("linux", "bash", "if/else"),
  pair("linux", "bash", "döngüler", "loops"),
  pair("linux", "bash", "fonksiyonlar", "functions"),
  same("linux", "bash", "cron"),
  same("linux", "bash", "pipe"),
  pair("linux", "bash", "yönlendirme", "redirection"),
  ...["sed", "awk", "grep", "cut", "xargs"].map((name) => same("linux", "text", name)),
  ...["adduser", "usermod", "groupadd", "passwd", "chage", "sudoers"].map((name) =>
    same("linux", "users", name),
  ),
  ...["ext4", "XFS", "LVM", "fstab", "mount", "umount", "fdisk", "parted", "lsblk", "df", "du"].map(
    (name) => same("linux", "fs", name),
  ),
  ...["systemd", "systemctl", "journalctl", "ps", "top", "htop", "kill", "nice", "renice"].map((name) =>
    same("linux", "proc", name),
  ),
  ...["apt", "dpkg", "pacman", "yay", "dnf", "rpm", "snap"].map((name) => same("linux", "pkg", name)),
  ...["syslog", "dmesg", "auth.log", "kern.log", "logrotate"].map((name) => same("linux", "logs", name)),
  ...["Vim", "Nano", "Zsh", "tmux", "screen", "GNOME Terminal"].map((name) => same("linux", "term", name)),

  ...["TCP/IP", "DNS", "DHCP", "NAT"].map((name) => same("network", "proto", name)),
  pair("network", "proto", "temel yönlendirme", "basic routing"),
  pair("network", "proto", "port yönetimi", "port management"),
  pair("network", "proto", "ağ segmentasyonu", "network segmentation"),
  pair("network", "proto", "kullanıcı izolasyonu", "user isolation"),
  ...["ip", "ss", "netstat", "ifconfig", "traceroute", "ping"].map((name) => same("network", "diag", name)),
  ...["iptables", "UFW", "firewalld"].map((name) => same("network", "fw", name)),
  pair("network", "fw", "güvenlik duvarı politikaları", "firewall policy"),
  ...["OpenVPN", "WireGuard"].map((name) => same("network", "vpn", name)),
  ...["OpenSSH", "ssh-keygen", "ssh-copy-id", "scp", "rsync", "FTP", "SFTP"].map((name) =>
    same("network", "remote", name),
  ),
  ...["Apache", "Nginx", "virtual host", "SSL/TLS"].map((name) => same("network", "web", name)),
  ...["glances", "vnstat", "iotop", "free", "vmstat", "uptime", "tar", "cron"].map((name) =>
    same("network", "mon", name),
  ),

  ...["fail2ban", "AppArmor", "SELinux", "ClamAV", "chkrootkit"].map((name) =>
    same("security", "def", name),
  ),
  ...[
    "Nmap",
    "Wireshark",
    "Kismet",
    "Maltego",
    "Metasploit",
    "SQLMap",
    "Hydra",
    "John the Ripper",
    "Ettercap",
  ].map((name) => same("security", "tools", name)),

  ...[
    "Python",
    "TypeScript",
    "React",
    "Vite",
    "Flask",
    "SQLite",
    "Supabase",
    "PostgreSQL",
    "Vitest",
    "Playwright",
    "PDF.js",
    "HTML5",
    "CSS3",
    "JavaScript (Front-End)",
    "HTML5 Canvas",
    "Git",
    "GitHub Actions",
    "Docker",
  ].map((name) => same("software", "stack", name)),

  pair("design", "media", "Adobe Photoshop (İleri)", "Adobe Photoshop (Advanced)"),
  pair("design", "media", "Adobe Illustrator (Orta)", "Adobe Illustrator (Intermediate)"),
  pair("design", "media", "Adobe After Effects (Orta)", "Adobe After Effects (Intermediate)"),
];

export function skillLabel(skill: Skill, lang: "tr" | "en") {
  return lang === "tr" ? skill.tr : skill.en;
}

export function skillMatches(skill: Skill, query: string) {
  const q = query.trim();
  if (!q) return true;
  const labels = `${skill.tr} ${skill.en}`;
  return ["tr", "en"].some((locale) => labels.toLocaleLowerCase(locale).includes(q.toLocaleLowerCase(locale)));
}
