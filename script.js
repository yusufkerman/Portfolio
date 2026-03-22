const translations = {
  tr: {
    nav: {
      home: "Ana Sayfa",
      about: "Hakkımda",
      projects: "Projeler",
      cv: "CV",
      contact: "İletişim"
    },
    hero: {
      eyebrow: "Oyun Geliştirici",
      title: "Oyun Geliştirici & Yazılım Mühendisi",
      subtitle:
        "Temiz yazılım mimarisi ve ölçeklenebilir sistemlere odak ile yüksek kaliteli oyun deneyimleri geliştiriyorum.",
      ctaPrimary: "Projeleri Gör",
      ctaSecondary: "İletişime Geç"
    },
    about: {
      title: "Hakkımda",
      p1: "Merhaba ben Yusuf, 15 yaşımdan beri oyun geliştirmekle uğraşıyorum. Bu süreçte yalnız başıma geliştirdiğim hobi projelerinden bir ekiple kısa sürede geliştirdiğimiz jam oyunlarına kadar daha sonrasında freelance olarak yaptığım işlerle bu alanda iyi bir seviyede deneyim ve yetenek kazandım. Şu anda Fırat Üniversitesinde Yazılım Mühendisliği bölümünü okumaktayım ve 3.sınıf öğrencisiyim. Okuduğum bölümle birlikte bir oyun için yazılım geliştirirken yazılımın kalitesi ve sürdürülebilrliliği açısından nelerin gerektiğini öğrendim ve kendimi geliştirmeye devam ediyorum. Son dönemde ise OpenGL gibi düşük seviye grafik API'leri üzerinden kendi grafik ve fizik motorumu geliştirme tarafında çalışıyor, bu alanda teknik derinliğimi artırmaya odaklanıyorum.",
      skillsTitle: "Temel Yetenekler"
    },
    projects: {
      title: "Projeler",
      subtitle: "Kategori bazlı düzenlenmiş ödüllü ve yayımlanmış çalışmalar."
    },
    cv: {
      title: "CV",
      subtitle: "Aşağıda CV dosyamı doğrudan görüntüleyebilir veya indirebilirsiniz.",
      download: "CV İndir",
      open: "CV'yi Aç",
      close: "CV'yi Kapat"
    },
    contact: {
      title: "İletişim",
      subtitle: "Aşağıdaki kanallardan bana ulaşabilirsiniz."
    },
    footer: {
      copy: "© 2026 Yusuf Kerman'ın Portfolyosu"
    },
    card: {
      awarded: "Ödüllü",
      categoryAwarded: "Ödüllü Game Jam",
      categorySteam: "Steam'de Yayınlandı",
      categoryOther: "Diğer Proje",
      linkDemo: "Detay",
      linkCode: "Kaynak"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      cv: "CV",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Game Developer",
      title: "Game Developer & Software Engineer",
      subtitle:
        "Crafting high-quality gameplay experiences with a focus on clean software architecture and scalable systems.",
      ctaPrimary: "View Projects",
      ctaSecondary: "Contact Me"
    },
    about: {
      title: "About",
      p1: "Hello, I'm Yusuf. I've been developing games since I was 15 years old. Through this journey, I've gained solid experience and skills—from hobby projects developed solo, to award-winning game jam titles with teams, and freelance work. I am currently a 3rd-year Software Engineering student at Firat University, where I've learned the importance of code quality and sustainability while developing game software. Recently, I have been focusing on building my own graphics and physics engine systems through low-level graphics APIs such as OpenGL to deepen my technical expertise.",
      skillsTitle: "Core Skills"
    },
    projects: {
      title: "Projects",
      subtitle: "Awarded and published work, organized by category."
    },
    cv: {
      title: "CV",
      subtitle: "You can preview my CV below and download it directly.",
      download: "Download CV",
      open: "Open CV",
      close: "Close CV"
    },
    contact: {
      title: "Contact",
      subtitle: "You can reach me through the channels below."
    },
    footer: {
      copy: "© 2026 Yusuf Kerman Portfolio"
    },
    card: {
      awarded: "Awarded",
      categoryAwarded: "Awarded Game Jam",
      categorySteam: "Published on Steam",
      categoryOther: "Other Project",
      linkDemo: "Details",
      linkCode: "Source"
    }
  }
};

const projects = [
  {
    id: 1,
    category: "awarded",
    achievement: true,
    title: {
      tr: "Croco Die Alot",
      en: "Croco Die Alot"
    },
    description: {
      tr: "Atom Game Jam #2 için 72 saatte geliştirilen, hack temalı zorlu bir speedrun platform oyunu.",
      en: "A challenging hack-themed speedrun platformer built in 72 hours for Atom Game Jam #2."
    },
    fullDescription: {
      tr: "Croco-Die-a-Lot, teması \"Hack To Win The Game\" olan Atom Game Jam #2 için geliştirildi. Hikayede, büyük ödülü kazanmak için zorlu bir oyunu hacker yetenekleriyle en hızlı şekilde bitirmeye çalışan bir karakteri oynuyoruz.",
      en: "Croco-Die-a-Lot was created for Atom Game Jam #2 with the theme \"Hack To Win The Game\". You play a character who uses hacking skills to finish a notoriously difficult game as fast as possible to claim the grand reward."
    },
    tech: ["Unity", "Gameplay", "Level Design"],
    image: "https://img.itch.zone/aW1nLzEyMzQ1Njc4OS5wbmc=/315x250%23c/RZQ%2BGn.png",
    externalLink: "https://cgrgunay.itch.io/croco-die-a-lot",
    externalLabel: {
      tr: "Itch.io'da Oyna",
      en: "Play on Itch.io"
    },
    date: {
      tr: "2024",
      en: "2024"
    }
  },
  {
    id: 2,
    category: "awarded",
    achievement: true,
    title: {
      tr: "Croward",
      en: "Croward"
    },
    description: {
      tr: "Boğaziçi Game Jam için 48 saatte geliştirilen, hikâye odaklı bir macera oyunu.",
      en: "A story-driven adventure game developed in 48 hours for Boğaziçi Game Jam."
    },
    fullDescription: {
      tr: "Croward, yardımsever bir karganın kira ödeme sürecindeki 3 gününü anlatan hikâye odaklı bir oyundur. Oyuncu, günlük hayat, diyaloglar ve beklenmedik olaylar arasında seçimler yaparak atmosferik bir anlatım deneyimi yaşar.",
      en: "Croward is a narrative adventure about three intense days in the life of a helpful crow trying to pay rent. The player experiences an atmospheric story through daily interactions, dialogues, and unexpected events."
    },
    tech: ["Unity", "Strategy", "UI"],
    image: "https://img.itch.zone/aW1nLzEyMzQ1Njc4OS5wbmc=/315x250%23c/RZQ%2BGn.png",
    externalLink: "https://denixsucks.itch.io/croward",
    externalLabel: {
      tr: "Itch.io'da Oyna",
      en: "Play on Itch.io"
    },
    date: {
      tr: "2024",
      en: "2024"
    }
  },
  {
    id: 3,
    category: "awarded",
    achievement: true,
    title: {
      tr: "Radio BB",
      en: "Radio BB"
    },
    description: {
      tr: "Mağara Jam 3 için 72 saatte geliştirilen top-down shooter ve tower defense karışımı bir aksiyon oyunu.",
      en: "A top-down shooter and tower-defense hybrid built in 72 hours for Mağara Jam 3."
    },
    fullDescription: {
      tr: "Radio BB'de, kaçak baz istasyonundan yayın yapan emekli freestylecı Dr. BB'yi kontrol ediyoruz. Konumu ifşa olunca hurdacı çetesine karşı ses sistemlerini savunarak hayatta kalmaya çalıştığı tempolu bir savunma aksiyonu sunuyor.",
      en: "In Radio BB, you control retired freestyler Dr. BB, who broadcasts from an illegal base station. After his location is exposed, the game delivers fast-paced defensive action against a junkyard gang attacking his sound systems."
    },
    tech: ["Unity", "Audio", "Gameplay"],
    image: "https://img.itch.zone/aW1nLzEyMzQ1Njc4OS5wbmc=/315x250%23c/RZQ%2BGn.png",
    externalLink: "https://denixsucks.itch.io/radio-bb",
    externalLabel: {
      tr: "Itch.io'da Oyna",
      en: "Play on Itch.io"
    },
    date: {
      tr: "2024",
      en: "2024"
    }
  },
  {
    id: 4,
    category: "other",
    achievement: false,
    title: {
      tr: "De-Superpozisyon",
      en: "De-Superpozisyon"
    },
    description: {
      tr: "Mağara Jam IEF için 48 saatte geliştirilen, Schrödinger temasından ilham alan puzzle platform oyunu.",
      en: "A puzzle platformer built in 48 hours for Mağara Jam IEF, inspired by the Schrödinger concept."
    },
    fullDescription: {
      tr: "Desüperpozisyon'da, Dr. Schrödinger'in kutusundaki ölümcül düzenden kaçmaya çalışan kedinin hikâyesini oynuyoruz. Oyun, bulmaca çözme ve platform mekaniklerini birleştiren kısa ama yoğun bir jam deneyimi sunuyor.",
      en: "In Desüperpozisyon, you play through a cat's escape from Dr. Schrödinger's deadly box mechanism. The game combines puzzle solving and platforming into a compact but intense jam experience."
    },
    tech: ["Puzzle", "Experimental", "Physics"],
    image: "https://img.itch.zone/aW1nLzEyMzQ1Njc4OS5wbmc=/315x250%23c/RZQ%2BGn.png",
    externalLink: "https://denixsucks.itch.io/desuperpozisyon",
    externalLabel: {
      tr: "Itch.io'da Gör",
      en: "View on Itch.io"
    },
    date: {
      tr: "2024-2026",
      en: "2024-2026"
    }
  },
  {
    id: 5,
    category: "steam",
    achievement: false,
    title: {
      tr: "Somniora: Chapter 1",
      en: "Somniora: Chapter 1"
    },
    description: {
      tr: "Bilinçaltı ve rüya temalı bir korku-bulmaca oyunu; Steam sayfası yayında.",
      en: "A subconscious dream-themed horror puzzle game with an active Steam store page."
    },
    fullDescription: {
      tr: "Somniora: Chapter 1, oyuncuyu garip rüyalarla çevrili bir bilinçaltı yolculuğuna taşıyan korku-bulmaca odaklı bir deneyimdir. Ana karakter Amara, travmalar ve çevresel bulmacalar arasında ilerleyerek hikâyeyi açar. Bu projede yazılım geliştirme tarafında aktif olarak görev aldım.",
      en: "Somniora: Chapter 1 is a horror-puzzle experience that takes players into a subconscious world of strange dreams. The main character, Amara, progresses through environmental puzzles and trauma-driven narrative beats. I actively contributed on the software development side of this project."
    },
    tech: ["Steam", "Software Development", "Optimization"],
    image: "https://cdn.akamai.steamstatic.com/steam/apps/3235130/hero_capsule.jpg?t=1730000000",
    externalLink: "https://store.steampowered.com/app/3235130/Somniora_Chapter_1/?l=turkish",
    externalLabel: {
      tr: "Steam'de Gör",
      en: "View on Steam"
    },
    date: {
      tr: "Planlanan Çıkış: Duyurulacak",
      en: "Planned Release: To Be Announced"
    }
  }
];

let currentLang = "tr";
let isCVOpen = false;

function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function applyTranslations(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translated = getByPath(translations[lang], key);
    if (translated) el.textContent = translated;
  });

  updateCVToggleText(lang);
  renderProjects(lang);
}

function updateCVToggleText(lang) {
  const btn = document.getElementById("cvToggleBtn");
  if (!btn) return;
  btn.textContent = isCVOpen ? translations[lang].cv.close : translations[lang].cv.open;
}

function mapCategory(cat, lang) {
  if (cat === "awarded") return translations[lang].card.categoryAwarded;
  if (cat === "steam") return translations[lang].card.categorySteam;
  return translations[lang].card.categoryOther;
}

function renderProjects(lang) {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const badgeHTML = project.achievement
      ? `<span class="badge">${translations[lang].card.awarded}</span>`
      : "";

    card.innerHTML = `
      <div class="project-top">
        <span class="project-category">${mapCategory(project.category, lang)}</span>
        ${badgeHTML}
      </div>
      <h3>${project.title[lang]}</h3>
      <p>${project.description[lang]}</p>
      <ul class="tech-list">
        ${project.tech.map((t) => `<li>${t}</li>`).join("")}
      </ul>
      <div class="project-links">
        <button class="project-detail-btn" data-id="${project.id}" aria-label="${translations[lang].card.linkDemo}">${translations[lang].card.linkDemo}</button>
        <a href="${project.externalLink}" target="_blank" rel="noreferrer" aria-label="${project.externalLabel[lang]}">${project.externalLabel[lang]}</a>
      </div>
    `;

    grid.appendChild(card);
  });

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectId = parseInt(btn.getAttribute("data-id"));
      openProjectModal(projectId, lang);
    });
  });
}

function openProjectModal(projectId, lang) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");

  modalBody.innerHTML = `
    <div class="modal-header">
      <img src="${project.image}" alt="${project.title[lang]}" class="modal-image" />
    </div>
    <div class="modal-body">
      <h2>${project.title[lang]}</h2>
      <p class="modal-date">${project.date[lang]}</p>
      <p class="modal-description">${project.fullDescription[lang]}</p>
      <div class="modal-tech">
        <ul class="chip-list">
          ${project.tech.map((t) => `<li>${t}</li>`).join("")}
        </ul>
      </div>
      <a href="${project.externalLink}" target="_blank" rel="noreferrer" class="btn btn-primary modal-cta">${project.externalLabel[lang]}</a>
    </div>
  `;

  modal.setAttribute("aria-hidden", "false");
  modal.classList.add("open");
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  modal.setAttribute("aria-hidden", "true");
  modal.classList.remove("open");
}

function setupLanguageToggles() {
  const toggles = [
    document.getElementById("langToggle"),
    document.getElementById("langToggleMobile")
  ].filter(Boolean);

  toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = currentLang === "tr" ? "en" : "tr";
      applyTranslations(currentLang);
    });
  });
}

function setupMobileDropdown() {
  const button = document.getElementById("mobileMenuToggle");
  const dropdown = document.getElementById("mobileDropdown");
  if (!button || !dropdown) return;

  button.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
    dropdown.setAttribute("aria-hidden", String(!isOpen));
  });

  dropdown.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      dropdown.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      dropdown.setAttribute("aria-hidden", "true");
    });
  });
}

function setupProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  const overlay = document.querySelector(".modal-overlay");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeProjectModal);
  }

  if (overlay) {
    overlay.addEventListener("click", closeProjectModal);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });
}

function setupCVToggle() {
  const btn = document.getElementById("cvToggleBtn");
  const viewer = document.getElementById("cvViewerWrap");
  if (!btn || !viewer) return;

  btn.addEventListener("click", () => {
    isCVOpen = !isCVOpen;
    viewer.classList.toggle("collapsed", !isCVOpen);
    viewer.setAttribute("aria-hidden", String(!isCVOpen));
    updateCVToggleText(currentLang);
  });
}

function init() {
  applyTranslations(currentLang);
  setupLanguageToggles();
  setupMobileDropdown();
  setupProjectModal();
  setupCVToggle();
}

init();
