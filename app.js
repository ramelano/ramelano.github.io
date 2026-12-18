(function () {
  "use strict";

  var STRINGS = {
    tr: {
      "meta.title": "ramelano — Linux, ağ ve güvenlik",
      "meta.desc": "ramelano portföyü: Linux sistem yönetimi, ağ, siber güvenlik, web geliştirme ve herkese açık projeler.",
      "skip": "İçeriğe geç",
      "nav.label": "Sayfa bölümleri",
      "nav.skills": "Yetenekler",
      "nav.projects": "Projeler",
      "nav.certs": "Sertifikalar",
      "nav.contact": "İletişim",
      "lang.group": "Dil",
      "theme.toLight": "Açık temaya geç",
      "theme.toDark": "Koyu temaya geç",
      "hero.kicker": "Herkese açık portföy",
      "hero.role": "Sistem, ağ ve güvenlik odaklı geliştirici",
      "hero.lede": "Linux sistemleri, ağ servisleri ve savunma odaklı sıkılaştırma üzerine çalışıyorum. Küçük, anlaşılır araçlar ve web uygulamaları yazıyorum.",
      "hero.github": "GitHub profili",
      "hero.projects": "Projelere bak",
      "panel.label": "Profil özeti",
      "panel.linux": "linux",
      "panel.net": "ağ",
      "panel.sec": "güvenlik",
      "panel.soft": "yazılım",
      "panel.design": "tasarım",
      "skills.title": "Yetenekler",
      "skills.lede": "Kategori seçin. Araçlar, komut satırındaki adlarıyla duruyor.",
      "filters.label": "Yetenek kategorileri",
      "filters.all": "Tümü",
      "filters.linux": "Linux & Sistem",
      "filters.net": "Ağ & Sunucu",
      "filters.sec": "Siber Güvenlik",
      "filters.soft": "Yazılım & Web",
      "filters.design": "Tasarım",
      "filter.status.all": "Tüm yetenek kategorileri gösteriliyor",
      "filter.status.linux": "Linux ve sistem kategorisi gösteriliyor",
      "filter.status.net": "Ağ ve sunucu kategorisi gösteriliyor",
      "filter.status.sec": "Siber güvenlik kategorisi gösteriliyor",
      "filter.status.soft": "Yazılım ve web kategorisi gösteriliyor",
      "filter.status.design": "Tasarım kategorisi gösteriliyor",
      "cat.linux": "Linux ve sistem yönetimi",
      "cat.linux.lede": "Dağıtımlar, kabuk, kullanıcılar, depolama, servisler, paketler ve loglar.",
      "cat.net": "Ağ, sunucu ve uzaktan erişim",
      "cat.net.lede": "Protokoller, tanı, güvenlik duvarı, VPN, SSH, web sunucuları, izleme ve yedekleme.",
      "cat.sec": "Siber güvenlik",
      "cat.sec.lede": "Savunma ve sıkılaştırma ile keşif, trafik analizi ve sızma testi araçlarının adları.",
      "cat.soft": "Yazılım, web ve otomasyon",
      "cat.soft.lede": "Projelerde kullanılan diller, çerçeveler, veri katmanı ve teslimat araçları.",
      "cat.design": "Tasarım ve multimedya",
      "cat.design.lede": "Arayüz, grafik ve hareket işleri için görsel araçlar.",
      "g.dist": "Dağıtımlar",
      "g.bash": "Bash betikleme",
      "g.text": "Metin işleme",
      "g.users": "Kullanıcı ve sudoers",
      "g.fs": "Dosya sistemleri ve depolama",
      "g.proc": "Servis ve süreç",
      "g.pkg": "Paket yönetimi",
      "g.logs": "Log analizi",
      "g.term": "Terminal ve editörler",
      "g.proto": "Protokoller ve segmentasyon",
      "g.diag": "Ağ tanı",
      "g.fw": "Güvenlik duvarları",
      "g.vpn": "VPN",
      "g.remote": "Uzaktan erişim",
      "g.web": "Web sunucuları",
      "g.mon": "İzleme ve yedekleme",
      "g.def": "Savunma ve sıkılaştırma",
      "g.tools": "Keşif, trafik analizi ve sızma testi",
      "g.stack": "Yazılım yığını",
      "g.media": "Tasarım araçları",
      "chip.loops": "döngüler",
      "chip.functions": "fonksiyonlar",
      "chip.redir": "yönlendirme",
      "chip.routing": "temel yönlendirme",
      "chip.ports": "port yönetimi",
      "chip.seg": "ağ segmentasyonu",
      "chip.iso": "kullanıcı izolasyonu",
      "chip.fwpol": "güvenlik duvarı politikaları",
      "chip.ps": "Adobe Photoshop (İleri)",
      "chip.ai": "Adobe Illustrator (Orta)",
      "chip.ae": "Adobe After Effects (Orta)",
      "projects.title": "Projeler",
      "projects.lede": "Herkese açık depolar ve yayınlanmış canlı demolar.",
      "p1.desc": "Debian/Linux üzerinde Nmap tabanlı modüler zafiyet tarama platformu.",
      "p2.desc": "Admin ve üye panelli, Supabase senkronizasyonlu iş takip ve teklif web uygulaması.",
      "p3.desc": "Görsel dosyalar için EXIF metadata çıkarımı ve inceleme aracı.",
      "p4.desc": "Fotoğrafları ikili (binary) portre sanatına dönüştüren tarayıcı aracı.",
      "p5.desc": "Takipçi snapshot karşılaştırma ve değişim analizi aracı.",
      "action.source": "Kaynak",
      "action.live": "Canlı demo",
      "action.newtab": " (yeni sekmede açılır)",
      "focus.title": "Sertifikalar ve odak alanları",
      "focus.lede": "Teknik sertifikalar, diller ve çalışmanın toplandığı alanlar.",
      "cert.title": "Sertifikalar",
      "lang.title": "Diller",
      "lang.tr": "Türkçe (Ana dil)",
      "lang.en": "İngilizce (B1 → B2)",
      "focus.linux.title": "Linux sistem yönetimi",
      "focus.linux.text": "Dağıtımlar, kabuk betikleri, servisler, depolama ve paketler.",
      "focus.net.title": "Ağ ve sunucu",
      "focus.net.text": "TCP/IP, güvenlik duvarı, VPN, web sunucuları ve SSH.",
      "focus.sec.title": "Savunma ve sıkılaştırma",
      "focus.sec.text": "Erişim sınırları, servis sıkılaştırma ve güvenlik izleme.",
      "focus.web.title": "Web ve otomasyon",
      "focus.web.text": "Python, TypeScript, React ve teslimat araçları.",
      "contact.title": "İletişim",
      "contact.lede": "Projeler ve kod GitHub üzerinde.",
      "footer.license": "MIT lisansı"
    },
    en: {
      "meta.title": "ramelano — Linux, networks, and security",
      "meta.desc": "Portfolio of ramelano: Linux systems, networking, cybersecurity, web development, and public projects.",
      "skip": "Skip to content",
      "nav.label": "Page sections",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.certs": "Certificates",
      "nav.contact": "Contact",
      "lang.group": "Language",
      "theme.toLight": "Switch to light theme",
      "theme.toDark": "Switch to dark theme",
      "hero.kicker": "Public portfolio",
      "hero.role": "Developer focused on systems, networks, and security",
      "hero.lede": "I work on Linux systems, network services, and defensive hardening, and I build small, clear tools and web applications.",
      "hero.github": "GitHub profile",
      "hero.projects": "View projects",
      "panel.label": "Profile summary",
      "panel.linux": "linux",
      "panel.net": "network",
      "panel.sec": "security",
      "panel.soft": "software",
      "panel.design": "design",
      "skills.title": "Skills",
      "skills.lede": "Choose a category. Tools are listed by the names they use on the command line.",
      "filters.label": "Skill categories",
      "filters.all": "All",
      "filters.linux": "Linux & Systems",
      "filters.net": "Network & Servers",
      "filters.sec": "Cybersecurity",
      "filters.soft": "Software & Web",
      "filters.design": "Design",
      "filter.status.all": "Showing every skill category",
      "filter.status.linux": "Showing the Linux and systems category",
      "filter.status.net": "Showing the network and servers category",
      "filter.status.sec": "Showing the cybersecurity category",
      "filter.status.soft": "Showing the software and web category",
      "filter.status.design": "Showing the design category",
      "cat.linux": "Linux and system administration",
      "cat.linux.lede": "Distributions, the shell, users, storage, services, packages, and logs.",
      "cat.net": "Network, servers, and remote access",
      "cat.net.lede": "Protocols, diagnostics, firewalls, VPN, SSH, web servers, monitoring, and backups.",
      "cat.sec": "Cybersecurity",
      "cat.sec.lede": "Defense and hardening, plus the names of discovery, traffic-analysis, and security-testing tools.",
      "cat.soft": "Software, web, and automation",
      "cat.soft.lede": "Languages, frameworks, data, and delivery tools used in the public projects.",
      "cat.design": "Design and multimedia",
      "cat.design.lede": "Visual tools for interface, graphic, and motion work.",
      "g.dist": "Distributions",
      "g.bash": "Bash scripting",
      "g.text": "Text processing",
      "g.users": "Users and sudoers",
      "g.fs": "Filesystems and storage",
      "g.proc": "Services and processes",
      "g.pkg": "Package management",
      "g.logs": "Log analysis",
      "g.term": "Terminal and editors",
      "g.proto": "Protocols and segmentation",
      "g.diag": "Network diagnostics",
      "g.fw": "Firewalls",
      "g.vpn": "VPN",
      "g.remote": "Remote access",
      "g.web": "Web servers",
      "g.mon": "Monitoring and backups",
      "g.def": "Defense and hardening",
      "g.tools": "Discovery, traffic analysis, and security testing",
      "g.stack": "Software stack",
      "g.media": "Design tools",
      "chip.loops": "loops",
      "chip.functions": "functions",
      "chip.redir": "redirection",
      "chip.routing": "basic routing",
      "chip.ports": "port management",
      "chip.seg": "network segmentation",
      "chip.iso": "user isolation",
      "chip.fwpol": "firewall policy",
      "chip.ps": "Adobe Photoshop (Advanced)",
      "chip.ai": "Adobe Illustrator (Intermediate)",
      "chip.ae": "Adobe After Effects (Intermediate)",
      "projects.title": "Projects",
      "projects.lede": "Public repositories, with a live demo where one is published.",
      "p1.desc": "Modular Nmap-based vulnerability scanning platform for Debian and Linux.",
      "p2.desc": "Job tracking and quoting web app with admin and member panels, synced with Supabase.",
      "p3.desc": "EXIF metadata extraction and image-file review tool.",
      "p4.desc": "Browser tool that turns photographs into binary portrait art.",
      "p5.desc": "Follower snapshot comparison and change-analysis tool.",
      "action.source": "Source",
      "action.live": "Live demo",
      "action.newtab": " (opens in a new tab)",
      "focus.title": "Certificates and focus areas",
      "focus.lede": "Technical certificates, languages, and the areas this work gathers around.",
      "cert.title": "Certificates",
      "lang.title": "Languages",
      "lang.tr": "Turkish (Native)",
      "lang.en": "English (B1 → B2)",
      "focus.linux.title": "Linux system administration",
      "focus.linux.text": "Distributions, shell scripts, services, storage, and packages.",
      "focus.net.title": "Network and servers",
      "focus.net.text": "TCP/IP, firewalls, VPN, web servers, and SSH.",
      "focus.sec.title": "Defense and hardening",
      "focus.sec.text": "Access limits, service hardening, and security monitoring.",
      "focus.web.title": "Web and automation",
      "focus.web.text": "Python, TypeScript, React, and delivery tools.",
      "contact.title": "Contact",
      "contact.lede": "Projects and code live on GitHub.",
      "footer.license": "MIT license"
    }
  };

  var lang = "tr";
  var theme = "dark";
  var filter = "all";

  try {
    var storedLang = localStorage.getItem("ramelano-lang");
    var storedTheme = localStorage.getItem("ramelano-theme");
    if (storedLang === "en" || storedLang === "tr") lang = storedLang;
    if (storedTheme === "light" || storedTheme === "dark") theme = storedTheme;
  } catch (error) {
    lang = "tr";
    theme = "dark";
  }

  function persist(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      return;
    }
  }

  function translate(key) {
    var table = STRINGS[lang] || STRINGS.tr;
    if (!Object.prototype.hasOwnProperty.call(table, key)) {
      console.error("Missing translation: " + lang + " " + key);
      if (Object.prototype.hasOwnProperty.call(STRINGS.tr, key)) return STRINGS.tr[key];
      return key;
    }
    return table[key];
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = translate(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", translate(el.getAttribute("data-i18n-aria")));
    });
    document.title = translate("meta.title");
    ["meta-desc", "og-desc", "twitter-desc"].forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.setAttribute("content", translate("meta.desc"));
    });
    var ogTitle = document.getElementById("og-title");
    if (ogTitle) ogTitle.setAttribute("content", translate("meta.title"));
    var ogLocale = document.getElementById("og-locale");
    if (ogLocale) ogLocale.setAttribute("content", lang === "en" ? "en_US" : "tr_TR");
  }

  function favicon(bg, fg) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='" + bg + "'/><path fill='" + fg + "' d='M10 8h8.4c3.3 0 5.5 1.9 5.5 4.7 0 2.1-1.2 3.7-3.1 4.4L24.2 24h-3.9l-3.2-6.2H13.6V24H10V8zm3.6 3.1v3.4h4c1.3 0 2.1-.6 2.1-1.7s-.8-1.7-2.1-1.7h-4z'/></svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function updateThemeControls() {
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      btn.setAttribute("aria-label", translate(theme === "light" ? "theme.toDark" : "theme.toLight"));
    }
    var color = document.querySelector('meta[name="theme-color"]');
    if (color) color.setAttribute("content", theme === "light" ? "#f3f0ea" : "#0b0d10");
    var scheme = document.querySelector('meta[name="color-scheme"]');
    if (scheme) scheme.setAttribute("content", theme);
    var icon = document.getElementById("favicon");
    if (icon) {
      icon.setAttribute("href", theme === "light" ? favicon("#f3f0ea", "#7a4520") : favicon("#0b0d10", "#e2a85a"));
    }
  }

  function applyTheme(next) {
    theme = next;
    persist("ramelano-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeControls();
  }

  function setFilter(next) {
    filter = next;
    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-filter") === filter ? "true" : "false");
    });
    document.querySelectorAll("[data-skill-cat]").forEach(function (section) {
      var show = filter === "all" || section.getAttribute("data-skill-cat") === filter;
      section.hidden = !show;
    });
    var status = document.getElementById("filter-status");
    if (status) status.textContent = translate("filter.status." + filter);
  }

  function applyLang(next) {
    lang = next;
    persist("ramelano-lang", lang);
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    applyI18n();
    setFilter(filter);
    updateThemeControls();
  }

  document.getElementById("theme-toggle").addEventListener("click", function () {
    applyTheme(theme === "light" ? "dark" : "light");
  });

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  var filters = document.getElementById("filters");
  filters.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-filter]");
    if (!btn) return;
    setFilter(btn.getAttribute("data-filter"));
  });

  filters.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    var buttons = Array.prototype.slice.call(filters.querySelectorAll("[data-filter]"));
    var index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    var direction = event.key === "ArrowRight" ? 1 : -1;
    buttons[(index + direction + buttons.length) % buttons.length].focus();
  });

  var header = document.querySelector(".site-header");
  function syncHeader() {
    if (!header) return;
    document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  syncHeader();
  window.addEventListener("resize", syncHeader);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeader);

  if ("IntersectionObserver" in window) {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
    var ratios = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          ratios[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });
        var bestId = "";
        var bestRatio = 0;
        Object.keys(ratios).forEach(function (id) {
          if (ratios[id] > bestRatio) {
            bestRatio = ratios[id];
            bestId = id;
          }
        });
        navLinks.forEach(function (link) {
          if (bestId && link.getAttribute("href") === "#" + bestId) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }
    );
    navLinks.forEach(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      if (section) observer.observe(section);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
