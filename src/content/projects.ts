import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "secram-pro",
    index: "01",
    href: "https://github.com/ramelano/secram-pro",
    tags: ["Python", "PySide6", "Bash", "Nmap", "MIT"],
    accent: "from-emerald-500/25 via-emerald-500/5 to-transparent",
    beam: "rgb(52 211 153)",
    span: "md:col-span-4",
  },
  {
    slug: "marh-lab",
    index: "02",
    href: "https://github.com/ramelano/marh-lab",
    live: "https://ramelano.github.io/marh-lab/",
    tags: ["TypeScript", "React", "Vite", "Supabase"],
    accent: "from-violet-500/25 via-violet-500/5 to-transparent",
    beam: "rgb(167 139 250)",
    span: "md:col-span-2",
  },
  {
    slug: "exif-forensics-tool",
    index: "03",
    href: "https://github.com/ramelano/exif-forensics-tool",
    tags: ["Python", "MIT"],
    accent: "from-cyan-500/25 via-cyan-500/5 to-transparent",
    beam: "rgb(34 211 238)",
    span: "md:col-span-2",
  },
  {
    slug: "BinaryPortraitStudio",
    index: "04",
    href: "https://github.com/ramelano/BinaryPortraitStudio",
    live: "https://ramelano.github.io/BinaryPortraitStudio/",
    tags: ["HTML5", "Canvas", "JavaScript", "MIT"],
    accent: "from-pink-500/25 via-pink-500/5 to-transparent",
    beam: "rgb(244 114 182)",
    span: "md:col-span-2",
  },
  {
    slug: "PhantomTrace-v2",
    index: "05",
    href: "https://github.com/ramelano/PhantomTrace-v2",
    tags: ["Python", "Flask", "SQLite", "MIT"],
    accent: "from-amber-500/25 via-amber-500/5 to-transparent",
    beam: "rgb(251 191 36)",
    span: "md:col-span-2",
  },
];

export const projectCopy = {
  tr: {
    "secram-pro": "Debian/Linux üzerinde Nmap tabanlı modüler zafiyet tarama platformu.",
    "marh-lab": "Admin ve üye panelli, Supabase senkronizasyonlu iş takip ve teklif web uygulaması.",
    "exif-forensics-tool": "Görsel dosyalar için EXIF metadata çıkarımı ve inceleme aracı.",
    BinaryPortraitStudio: "Fotoğrafları ikili (binary) portre sanatına dönüştüren tarayıcı aracı.",
    "PhantomTrace-v2": "Takipçi snapshot karşılaştırma ve değişim analizi aracı.",
  },
  en: {
    "secram-pro": "Modular Nmap-based vulnerability scanning platform for Debian and Linux.",
    "marh-lab": "Job tracking and quoting web app with admin and member panels, synced with Supabase.",
    "exif-forensics-tool": "EXIF metadata extraction and image-file review tool.",
    BinaryPortraitStudio: "Browser tool that turns photographs into binary portrait art.",
    "PhantomTrace-v2": "Follower snapshot comparison and change-analysis tool.",
  },
} as const;
