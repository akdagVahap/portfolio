(() => {
  "use strict";

  const STORAGE_THEME = "portfolio-theme";
  const STORAGE_LANG = "portfolio-lang";

  const root = document.documentElement;
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const langLabel = document.getElementById("lang-label");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const motionToggle = document.getElementById("motion-toggle");
  const canvas = document.getElementById("sky-canvas");
  const ctx = canvas.getContext("2d");

  /* =========================================================
     1. Translations (EN / TR)
     ========================================================= */
  const i18n = {
    en: {
      skip: "Skip to content",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.certifications": "Certifications",
      "nav.contact": "Contact",
      "theme.day": "Day",
      "theme.night": "Night",
      "hero.badge": "Software Engineering Student • Istanbul, Türkiye",
      "hero.subtitle":
        "Building intelligent machine learning models, scalable relational databases, and secure networked applications.",
      "hero.ctaProjects": "View Projects",
      "hero.ctaCv": "View CV (PDF)",
      "stats.projects": "Featured Projects",
      "stats.focus": "ML Models & SQL Systems",
      "stats.certs": "Certifications",
      "exp.heading": "Experience & Education",
      "exp.desc": "Hands-on AI engineering internship and software engineering foundation.",
      "exp.internTag": "Internship",
      "exp.role": "Software Engineering Intern — AI Model Training",
      "exp.loc": "Istanbul YTU Teknopark, Türkiye (Remote)",
      "exp.date": "Jul 2025 – Aug 2025",
      "exp.b1":
        "Collected, curated, and preprocessed <strong>thousands of image samples</strong> for the SmartBeauty application to maximize training reliability and pipeline efficiency.",
      "exp.b2":
        "Trained and fine-tuned <strong>2 deep learning architectures (VGG16, ResNet50)</strong> via transfer learning, achieving <strong>87% classification accuracy</strong> across validation benchmarks.",
      "exp.b3":
        "Evaluated model predictions and authored technical documentation translating error analyses into actionable production recommendations.",
      "edu.tag": "Education",
      "edu.degree": "Bachelor of Software Engineering",
      "edu.summary":
        "Focused on software architecture, artificial intelligence, relational database systems, and secure distributed computing.",
      "proj.heading": "Projects",
      "proj.desc": "Selected work across machine learning, relational databases, and networked systems.",
      "filter.all": "All",
      "filter.ai": "AI & ML",
      "filter.backend": "Database & Backend",
      "filter.systems": "Systems & Security",
      "p1.title": "Discovering Active Fault Zones & Classifying Aftershocks in Türkiye",
      "p1.desc": "Multi-model seismic machine learning pipeline spanning clustering, classification, and regression.",
      "p1.b1": "Cleaned and preprocessed <strong>60,000+ raw seismic records</strong> down to <strong>40,000+ validated samples</strong> for fault zone clustering, mainshock/aftershock classification, and aftershock count regression.",
      "p1.b2": "Trained and benchmarked multiple classification models, achieving a peak <strong>95% classification accuracy</strong>.",
      "p1.b3": "Tested <strong>StandardScaler</strong>, 4 feature-filtering strategies, and <strong>PCA</strong>—identifying that PCA degraded accuracy across most models and optimizing pipelines accordingly.",
      "p2.title": "Airline Reservation & Management System",
      "p2.desc": "End-to-end relational database architecture designed in Microsoft SQL Server (SSMS) with backend connectivity.",
      "p2.b1": "Architected a <strong>25-table relational database</strong> in MS SQL Server (SSMS) modeling flights, passengers, bookings, crews, and airline operations.",
      "p2.b2": "Authored complex multi-table SQL queries for booking workflows and operational reporting, paired with backend connectivity code.",
      "p3.title": "Accountant System",
      "p3.desc": "Desktop financial management application backed by a multi-table MySQL database.",
      "p3.b1": "Developed income/expense tracking and role-based user management integrated with a multi-table <strong>MySQL</strong> database.",
      "p3.b2": "Implemented secure customer and accountant authentication and registration workflows using a Java Swing GUI.",
      "p5.title": "Reliabuy (Real Estate Web Application)",
      "p5.desc": "Manual and automated security auditing, penetration testing, and high-concurrency load testing.",
      "p5.b1": "Executed manual and automated security tests with <strong>OWASP ZAP</strong> against data leakage and broken access control—<strong>passing all security checks</strong>.",
      "p5.b2": "Simulated <strong>hundreds of simultaneous users</strong> during load testing to validate server responsiveness, API security, and platform scalability.",
      "skills.heading": "Skills",
      "skills.desc": "Core languages, AI frameworks, database systems, and engineering tools.",
      "sk.lang": "Programming Languages",
      "sk.ai": "AI & Machine Learning",
      "sk.db": "Databases & Backend",
      "sk.se": "Software Engineering & UI",
      "sk.cloud": "Cloud, Networking & Security",
      "certs.heading": "Certifications",
      "certs.desc": "Workshops, bootcamps, and specialized training programs.",
      "contact.heading": "Let's Connect",
      "contact.desc": "Open to software engineering internships, AI projects, and collaborations.",
      "contact.email": "Send Email",
      "motion.pause": "Pause Sky",
      "motion.play": "Play Sky",
    },
    tr: {
      skip: "İçeriğe geç",
      "nav.experience": "Deneyim",
      "nav.projects": "Projeler",
      "nav.skills": "Yetenekler",
      "nav.certifications": "Sertifikalar",
      "nav.contact": "İletişim",
      "theme.day": "Gündüz",
      "theme.night": "Gece",
      "hero.badge": "Yazılım Mühendisliği Öğrencisi • İstanbul, Türkiye",
      "hero.subtitle":
        "Makine öğrenmesi modelleri, ölçeklenebilir ilişkisel veritabanları ve güvenli ağ tabanlı uygulamalar geliştiriyorum.",
      "hero.ctaProjects": "Projeleri İncele",
      "hero.ctaCv": "CV'yi Görüntüle (PDF)",
      "stats.projects": "Öne Çıkan Proje",
      "stats.focus": "Yapay Zeka & SQL Sistemleri",
      "stats.certs": "Sertifika",
      "exp.heading": "Deneyim & Eğitim",
      "exp.desc": "Yapay zeka mühendisliği stajı ve yazılım mühendisliği akademik temeli.",
      "exp.internTag": "Staj",
      "exp.role": "Yazılım Mühendisliği Stajyeri — Yapay Zeka Model Eğitimi",
      "exp.loc": "İstanbul YTÜ Teknopark, Türkiye (Uzaktan)",
      "exp.date": "Tem 2025 – Ağu 2025",
      "exp.b1":
        "SmartBeauty uygulaması için <strong>binlerce görüntü verisi</strong> toplayıp ön işleyerek eğitim güvenilirliğini ve veri hattı verimliliğini artırdım.",
      "exp.b2":
        "Transfer öğrenme ile <strong>2 farklı derin öğrenme modelini (VGG16, ResNet50)</strong> eğittim ve <strong>%87 doğruluk oranına</strong> ulaştım.",
      "exp.b3":
        "Model çıktılarını değerlendirip hata analizlerini canlı ortam önerilerine dönüştüren teknik dokümantasyonlar hazırladım.",
      "edu.tag": "Eğitim",
      "edu.degree": "Yazılım Mühendisliği Lisans",
      "edu.summary":
        "Yazılım mimarisi, yapay zeka, ilişkisel veritabanı sistemleri ve güvenli ağ programlama odaklı eğitim.",
      "proj.heading": "Projeler",
      "proj.desc": "Makine öğrenmesi, ilişkisel veritabanı ve sistem güvenliği alanlarında seçili çalışmalar.",
      "filter.all": "Tümü",
      "filter.ai": "Yapay Zeka & ML",
      "filter.backend": "Veritabanı & Backend",
      "filter.systems": "Sistem & Güvenlik",
      "p1.title": "Türkiye'de Aktif Fay Hatlarının Tespiti ve Artçı Deprem Sınıflandırması",
      "p1.desc": "Kümeleme, sınıflandırma ve regresyon modellerini kapsayan çoklu makine öğrenmesi projesi.",
      "p1.b1": "<strong>60.000+ ham deprem verisinden</strong> veri temizleme ile <strong>40.000+ doğrulanmış kayıt</strong> elde edilerek aktif fay tespiti, ana şok/artçı ayrımı ve artçı sayısı tahmini yapıldı.",
      "p1.b2": "Çeşitli sınıflandırma modelleri eğitilip kıyaslanarak en yüksek <strong>%95 doğruluk skoruna</strong> ulaşıldı.",
      "p1.b3": "<strong>StandardScaler</strong>, 4 özellik filtreleme yöntemi ve <strong>PCA</strong> test edilerek PCA'nın çoğu modelde başarımı düşürdüğü deneysel olarak tespit edildi.",
      "p2.title": "Havayolu Rezervasyon ve Yönetim Sistemi",
      "p2.desc": "Microsoft SQL Server (SSMS) üzerinde tasarlanmış kapsamlı ilişkisel veritabanı ve backend entegrasyonu.",
      "p2.b1": "Uçuşlar, yolcular, rezervasyonlar, mürettebat ve operasyonları kapsayan <strong>25 ilişkili tablo</strong> tasarlandı.",
      "p2.b2": "Rezervasyon akışları ve operasyonel raporlama için karmaşık SQL sorguları ile backend bağlantı kodları geliştirildi.",
      "p3.title": "Muhasebe Sistemi (Accountant System)",
      "p3.desc": "Çok tablolu MySQL veritabanına bağlı masaüstü muhasebe yönetim uygulaması.",
      "p3.b1": "Çok tablolu <strong>MySQL</strong> veritabanı ile gelir/gider takibi ve rol tabanlı kullanıcı yönetimi geliştirildi.",
      "p3.b2": "Java Swing arayüzü üzerinde güvenli müşteri ve muhasebeci kimlik doğrulama ve kayıt süreçleri oluşturuldu.",
      "p5.title": "Reliabuy (Emlak Web Uygulaması)",
      "p5.desc": "Web uygulaması için manuel ve otomatik güvenlik testleri ile eşzamanlı yük testi çalışmaları.",
      "p5.b1": "<strong>OWASP ZAP</strong> ve manuel araçlarla veri sızıntısı ve erişim kontrolü testleri yapıldı; <strong>tüm güvenlik kontrolleri başarıyla geçildi</strong>.",
      "p5.b2": "<strong>Yüzlerce eşzamanlı kullanıcı</strong> ile yük testleri gerçekleştirilerek sunucu yanıt süresi, API güvenliği ve ölçeklenebilirlik doğrulandı.",
      "skills.heading": "Yetenekler",
      "skills.desc": "Programlama dilleri, yapay zeka teknolojileri, veritabanı sistemleri ve mühendislik araçları.",
      "sk.lang": "Programlama Dilleri",
      "sk.ai": "Yapay Zeka & Makine Öğrenmesi",
      "sk.db": "Veritabanları & Backend",
      "sk.se": "Yazılım Mühendisliği & Arayüz",
      "sk.cloud": "Bulut, Ağ & Güvenlik",
      "certs.heading": "Sertifikalar",
      "certs.desc": "Atölyeler, kamplar ve uzmanlık eğitim programları.",
      "contact.heading": "İletişime Geç",
      "contact.desc": "Yazılım mühendisliği stajları, yapay zeka projeleri ve iş birlikleri için ulaşabilirsiniz.",
      "contact.email": "E-posta Gönder",
      "motion.pause": "Gökyüzünü Durdur",
      "motion.play": "Gökyüzünü Oynat",
    },
  };

  let currentLang = "en";
  try {
    const savedLang = localStorage.getItem(STORAGE_LANG);
    if (savedLang === "tr" || savedLang === "en") currentLang = savedLang;
  } catch {}

  function applyLanguage(lang) {
    currentLang = lang;
    root.lang = lang;
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });
    langLabel.textContent = lang === "en" ? "TR" : "EN";
    updateMotionButtonLabel();
    try {
      localStorage.setItem(STORAGE_LANG, lang);
    } catch {}
  }

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "tr" : "en");
  });

  /* =========================================================
     2. Theme Toggle (Night Sky <-> Baby Blue Day)
     ========================================================= */
  let currentTheme = root.dataset.theme === "light" ? "light" : "dark";

  function applyTheme(theme, persist = true) {
    currentTheme = theme === "light" ? "light" : "dark";
    root.dataset.theme = currentTheme;
    if (metaColorScheme) metaColorScheme.content = currentTheme;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_THEME, currentTheme);
      } catch {}
    }
    drawStaticFrameIfPaused();
  }

  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark", true);
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_THEME && (e.newValue === "light" || e.newValue === "dark")) {
      applyTheme(e.newValue, false);
    }
  });

  /* =========================================================
     3. Mobile Menu & Project Filters
     ========================================================= */
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  /* =========================================================
     4. Subtle Scroll Reveal
     ========================================================= */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const revealTargets = document.querySelectorAll(".card, .project-card, .skill-card, .cert-card, .stat-card");

  if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  /* =========================================================
     5. Interactive Sky Canvas (Starry Night & Baby Blue Clouds)
     ========================================================= */
  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let clouds = [];
  let shootingStar = null;
  let nextShootTime = 0;
  let animId = null;
  let isPaused = prefersReducedMotion.matches;

  const starColors = ["#ffffff", "#e0f2fe", "#bfdbfe", "#fef9c3", "#dbeafe"];

  function createSkyElements() {
    const area = width * height;
    const starCount = Math.min(230, Math.max(95, Math.floor(area / 6200)));
    stars = [];

    for (let i = 0; i < starCount; i++) {
      const isSparkle = i < Math.floor(starCount * 0.11);
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: isSparkle ? 1.5 + Math.random() * 1.1 : 0.55 + Math.random() * 1.35,
        baseAlpha: isSparkle ? 0.65 + Math.random() * 0.3 : 0.25 + Math.random() * 0.65,
        speed: 0.0007 + Math.random() * 0.0014,
        phase: Math.random() * Math.PI * 2,
        color: starColors[i % starColors.length],
        sparkle: isSparkle,
      });
    }

    const cloudCount = Math.max(5, Math.min(9, Math.floor(width / 190)));
    clouds = [];
    for (let i = 0; i < cloudCount; i++) {
      clouds.push({
        x: Math.random() * (width + 320) - 160,
        y: 40 + Math.random() * (height * 0.72),
        scale: 0.7 + Math.random() * 0.85,
        speed: 0.08 + Math.random() * 0.16,
        alpha: 0.34 + Math.random() * 0.26,
      });
    }
  }

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createSkyElements();
    drawStaticFrameIfPaused();
  }

  function drawSparkleStar(x, y, size, alpha, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;

    // Soft halo
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 4.5);
    grad.addColorStop(0, color);
    grad.addColorStop(0.35, "rgba(186, 230, 253, 0.35)");
    grad.addColorStop(1, "rgba(186, 230, 253, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, size * 4.5, 0, Math.PI * 2);
    ctx.fill();

    // 4-point diamond flare
    ctx.fillStyle = color;
    const arm = size * 3.1;
    const waist = size * 0.42;
    ctx.beginPath();
    ctx.moveTo(0, -arm);
    ctx.quadraticCurveTo(waist, -waist, arm, 0);
    ctx.quadraticCurveTo(waist, waist, 0, arm);
    ctx.quadraticCurveTo(-waist, waist, -arm, 0);
    ctx.quadraticCurveTo(-waist, -waist, 0, -arm);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawNightSky(time) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.55 + 0.45 * Math.sin(time * s.speed + s.phase);
      const alpha = Math.min(1, s.baseAlpha * twinkle);

      if (s.sparkle) {
        drawSparkleStar(s.x, s.y, s.r, alpha, s.color);
      } else {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;

    // Occasional gentle shooting star (only while animating)
    if (!isPaused) {
      if (!shootingStar && time > nextShootTime) {
        shootingStar = {
          x: width * (0.25 + Math.random() * 0.65),
          y: height * (0.05 + Math.random() * 0.28),
          vx: -6.5 - Math.random() * 3,
          vy: 2.2 + Math.random() * 1.5,
          life: 0,
          maxLife: 48,
        };
        nextShootTime = time + 5500 + Math.random() * 5500;
      }

      if (shootingStar) {
        const st = shootingStar;
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        const progress = st.life / st.maxLife;
        const opacity = Math.sin(progress * Math.PI) * 0.85;
        const tailX = st.x - st.vx * 11;
        const tailY = st.y - st.vy * 11;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        grad.addColorStop(1, "rgba(147, 197, 253, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (st.life >= st.maxLife) {
          shootingStar = null;
        }
      }
    }
  }

  function drawCloud(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.fillStyle = `rgba(255, 255, 255, ${c.alpha})`;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.arc(34, -10, 42, 0, Math.PI * 2);
    ctx.arc(76, -4, 34, 0, Math.PI * 2);
    ctx.arc(104, 8, 24, 0, Math.PI * 2);
    ctx.arc(-28, 8, 24, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawDaySky() {
    ctx.clearRect(0, 0, width, height);

    // Subtle soft sun halo in upper-right corner
    const sunX = width * 0.88;
    const sunY = height * 0.12;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 170);
    sunGrad.addColorStop(0, "rgba(255, 255, 255, 0.82)");
    sunGrad.addColorStop(0.35, "rgba(255, 252, 235, 0.35)");
    sunGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 170, 0, Math.PI * 2);
    ctx.fill();

    // Soft white clouds drifting over baby blue sky
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      if (!isPaused) {
        c.x += c.speed;
        if (c.x - 120 > width) {
          c.x = -180;
          c.y = 40 + Math.random() * (height * 0.72);
        }
      }
      drawCloud(c);
    }
  }

  function renderFrame(time) {
    if (currentTheme === "dark") {
      drawNightSky(time);
    } else {
      drawDaySky();
    }
    if (!isPaused) {
      animId = window.requestAnimationFrame(renderFrame);
    }
  }

  function drawStaticFrameIfPaused() {
    if (isPaused) {
      renderFrame(performance.now());
    }
  }

  function updateMotionButtonLabel() {
    const span = motionToggle.querySelector("span");
    const key = isPaused ? "motion.play" : "motion.pause";
    span.dataset.i18n = key;
    span.textContent = i18n[currentLang][key];
  }

  motionToggle.addEventListener("click", () => {
    isPaused = !isPaused;
    updateMotionButtonLabel();
    if (isPaused) {
      if (animId) cancelAnimationFrame(animId);
      animId = null;
      drawStaticFrameIfPaused();
    } else {
      nextShootTime = performance.now() + 2500;
      animId = window.requestAnimationFrame(renderFrame);
    }
  });

  window.addEventListener("resize", resizeCanvas);

  // Initialize
  applyLanguage(currentLang);
  applyTheme(currentTheme, false);
  resizeCanvas();

  if (isPaused) {
    drawStaticFrameIfPaused();
  } else {
    nextShootTime = performance.now() + 3000;
    animId = window.requestAnimationFrame(renderFrame);
  }
})();
