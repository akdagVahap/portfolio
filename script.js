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
  const progressBar = document.getElementById("scroll-progress-bar");
  const heroRunway = document.querySelector('[data-runway="hero"]');
  const heroLine1 = document.getElementById("hero-line-1");
  const heroLine2 = document.getElementById("hero-line-2");
  const heroBottom = document.getElementById("hero-bottom");
  const canvas = document.getElementById("sky-canvas");
  const ctx = canvas.getContext("2d");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
      "hero.kicker": "SOFTWARE ENGINEERING · AI, DATABASES & SECURITY",
      "hero.subtitle":
        "Engineering machine learning pipelines up to 95% accuracy, 25-table SQL Server architectures, and security-tested applications.",
      "hero.ctaProjects": "Explore Work",
      "hero.ctaCv": "Resume PDF",
      "hero.scroll": "SCROLL TO EXPLORE ↓",
      "exp.heading": "Experience & <em>Education</em>",
      "exp.desc": "Hands-on AI model training internship grounded in software engineering fundamentals.",
      "exp.internTag": "INTERNSHIP",
      "exp.role": "Software Engineering Intern — AI Model Training",
      "exp.loc": "Istanbul YTU Teknopark, Türkiye (Remote)",
      "exp.date": "JUL 2025 — AUG 2025",
      "exp.b1":
        "Collected, curated, and preprocessed <strong>thousands of image samples</strong> for the SmartBeauty application, building structured datasets to maximize training reliability and pipeline efficiency.",
      "exp.b2":
        "Trained and fine-tuned <strong>2 deep learning architectures (VGG16, ResNet50)</strong> via transfer learning, achieving <strong>87% classification accuracy</strong> across validation benchmarks.",
      "exp.b3":
        "Evaluated model predictions and authored technical documentation translating error analyses into actionable recommendations for production deployment.",
      "edu.tag": "EDUCATION",
      "edu.degree": "Bachelor of Software Engineering",
      "proj.heading": "Selected <em>Projects</em>",
      "proj.desc": "Six engineered systems spanning full-stack precision agriculture, seismic ML, CNN ensembles, relational databases, and security testing.",
      "filter.all": "All (6)",
      "filter.ai": "AI & ML",
      "filter.backend": "Database & Backend",
      "filter.security": "QA & Security",
      "p1.title": "Precision AgriTech Field Operations & Crop Health Platform (Building)",
      "p1.b1": "Building a full-stack precision agriculture platform unifying a <strong>PyTorch/ONNX FastAPI</strong> leaf-disease vision service (<strong>33 classes</strong> + Gemini LLM advisory), an <strong>ASP.NET Core</strong> backend, and a <strong>PostgreSQL/PostGIS</strong> spatial database for parcel polygons (<code>ST_Contains</code>) and <strong>React/Leaflet</strong> GIS mapping.",
      "p1.b2": "Implemented an <strong>Open-Meteo</strong> weather ingestion pipeline, a dynamic <strong>FAO-56</strong> evapotranspiration (K<sub>c</sub>/water-deficit) irrigation scheduler, and simulated <strong>MQTT</strong> soil-moisture & valve-actuation telemetry.",
      "p2.title": "Discovering Active Fault Zones and Classifying Aftershocks in Türkiye",
      "p2.b1": "Cleaned and preprocessed <strong>60,000+ raw seismic records to 40,000+ validated samples</strong> across clustering (active fault zones), classification (mainshock vs. aftershock), and regression (aftershock count prediction).",
      "p2.b2": "Trained and benchmarked multiple classification models, achieving a peak <strong>95% classification accuracy</strong> in separating mainshocks from aftershocks.",
      "p2.b3": "Evaluated <strong>StandardScaler</strong>, <strong>4 feature-filtering strategies</strong>, and <strong>PCA</strong> across models—empirically identifying that PCA degraded accuracy on most models and retaining full scaled features for optimal performance.",
      "p3.title": "CNN Ensemble Diversity Study on Fashion-MNIST (Team Project)",
      "p3.b1": "Built the <strong>PyTorch (CUDA)</strong> training pipeline on Google Colab and trained <strong>6 lightweight CNNs (421K params)</strong> on <strong>70,000 Fashion-MNIST images</strong> to compare seed diversity vs. bootstrap bagging via softmax probability averaging.",
      "p3.b2": "Achieved <strong>93.10% test accuracy (+1.13 pp over best member)</strong> with the seed ensemble vs. <strong>92.11%</strong> for bootstrap, empirically showing that diversity improves accuracy only when member accuracy is preserved (~3× inference cost).",
      "p4.title": "Airline Reservation and Management System",
      "p4.b1": "Architected and implemented a <strong>25-table relational database</strong> in Microsoft SQL Server (SSMS) modeling flights, reservations, passengers, crews, and airline operations.",
      "p4.b2": "Authored complex multi-table SQL queries for booking workflows and operational reporting, paired with backend connectivity code integrating the schema into application services.",
      "p5.title": "Reliabuy (Real Estate Web Application)",
      "p5.b1": "Executed manual and automated security assessments using <strong>OWASP ZAP</strong> against vulnerabilities such as data leakage and broken access control, verifying that the platform <strong>passed all security checks</strong>.",
      "p5.b2": "Performed concurrent load testing simulating <strong>hundreds of simultaneous users</strong> to validate server responsiveness, API security, and platform scalability under peak traffic.",
      "p6.title": "Accountant System",
      "p6.b1": "Developed a desktop accounting application backed by a multi-table MySQL database supporting income/expense tracking and role-based user management.",
      "p6.b2": "Implemented secure customer and accountant authentication and registration workflows using a Java Swing GUI.",
      "skills.heading": "Technical <em>Skills</em>",
      "skills.desc": "Programming languages, deep learning, relational & spatial databases, UI/UX prototyping, and IoT/security tooling.",
      "sk.lang": "Programming Languages",
      "sk.ai": "AI & Machine Learning",
      "sk.db": "Databases & Backend",
      "sk.se": "Frontend, UI/UX & Core",
      "sk.cloud": "Cloud, IoT & Security",
      "certs.heading": "Earned <em>Certifications</em>",
      "certs.desc": "Workshops, cloud bootcamps, and specialized AI engineering programs.",
      "contact.heading": "Let's build something <em>real.</em>",
      "contact.desc": "Open to software engineering internships, AI model development, and backend collaborations.",
      "contact.email": "Send Email",
      "motion.pause": "PAUSE SKY",
      "motion.play": "PLAY SKY",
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
      "hero.kicker": "YAZILIM MÜHENDİSLİĞİ · YAPAY ZEKA, VERİTABANI & GÜVENLİK",
      "hero.subtitle":
        "%95 doğruluğa ulaşan makine öğrenmesi modelleri, 25 tablolu SQL Server mimarileri ve güvenlik testinden geçmiş uygulamalar geliştiriyorum.",
      "hero.ctaProjects": "Projeleri Keşfet",
      "hero.ctaCv": "CV (PDF)",
      "hero.scroll": "KEŞFETMEK İÇİN KAYDIR ↓",
      "exp.heading": "Deneyim & <em>Eğitim</em>",
      "exp.desc": "Yazılım mühendisliği temeli üzerine kurulu uygulamalı yapay zeka model eğitimi stajı.",
      "exp.internTag": "STAJ",
      "exp.role": "Yazılım Mühendisliği Stajyeri — Yapay Zeka Model Eğitimi",
      "exp.loc": "İstanbul YTÜ Teknopark, Türkiye (Uzaktan)",
      "exp.date": "TEM 2025 — AĞU 2025",
      "exp.b1":
        "SmartBeauty uygulaması için <strong>binlerce görüntü örneğini</strong> toplayıp düzenleyerek ve ön işlemden geçirerek eğitim güvenilirliğini ve hat verimliliğini en üst düzeye çıkaran veri setleri oluşturdum.",
      "exp.b2":
        "Transfer öğrenme ile <strong>2 derin öğrenme mimarisini (VGG16, ResNet50)</strong> eğitip ince ayar yaptım ve doğrulama testlerinde <strong>%87 sınıflandırma doğruluğuna</strong> ulaştım.",
      "exp.b3":
        "Model tahminlerini değerlendirdim ve hata analizlerini canlı ortam için uygulanabilir önerilere dönüştüren teknik dokümantasyonlar hazırladım.",
      "edu.tag": "EĞİTİM",
      "edu.degree": "Yazılım Mühendisliği Lisans",
      "proj.heading": "Seçili <em>Projeler</em>",
      "proj.desc": "Akıllı tarım platformu, deprem ML, CNN topluluk araştırması, ilişkisel veritabanları ve güvenlik testleri alanında 6 proje.",
      "filter.all": "Tümü (6)",
      "filter.ai": "Yapay Zeka & ML",
      "filter.backend": "Veritabanı & Backend",
      "filter.security": "QA & Güvenlik",
      "p1.title": "Precision AgriTech Tarla Operasyonları ve Bitki Sağlığı Platformu (Building)",
      "p1.b1": "<strong>PyTorch/ONNX FastAPI</strong> yaprak hastalığı teşhis servisini (<strong>33 sınıf</strong> + Gemini LLM danışmanı), <strong>ASP.NET Core</strong> backend'ini, parsel poligonları (<code>ST_Contains</code>) için <strong>PostgreSQL/PostGIS</strong> mekansal veritabanını ve <strong>React/Leaflet</strong> CBS haritasını birleştiren uçtan uca akıllı tarım platformu geliştiriyorum.",
      "p1.b2": "<strong>Open-Meteo</strong> hava durumu veri hattı, dinamik <strong>FAO-56</strong> evapotranspirasyon (K<sub>c</sub>/su açığı) sulama planlayıcısı ve <strong>MQTT</strong> üzerinden simüle edilmiş toprak nemi ile vana kontrol telemetrisini uyguladım.",
      "p2.title": "Türkiye'de Aktif Fay Hatlarının Tespiti ve Artçı Deprem Sınıflandırması",
      "p2.b1": "Kümeleme (aktif fay hatları), sınıflandırma (ana şok / artçı) ve regresyon (artçı sayısı tahmini) görevleri için <strong>60.000+ ham sismik kaydı 40.000+ doğrulanmış örneğe</strong> temizleyip ön işlemden geçirdim.",
      "p2.b2": "Çoklu sınıflandırma modellerini eğitip kıyaslayarak ana şokları artçılardan ayırmada <strong>%95 en yüksek doğruluk oranına</strong> ulaştım.",
      "p2.b3": "Modeller üzerinde <strong>StandardScaler</strong>, <strong>4 özellik filtreleme stratejisi</strong> ve <strong>PCA</strong> değerlendirmesi yaparak PCA'nın çoğu modelde doğruluğu düşürdüğünü deneysel olarak belirledim ve optimum performans için tam ölçeklenmiş özellikleri korudum.",
      "p3.title": "Fashion-MNIST Üzerinde CNN Topluluk Çeşitliliği Çalışması (Grup Projesi)",
      "p3.b1": "Google Colab üzerinde <strong>PyTorch (CUDA)</strong> eğitim hattını kurarak <strong>70.000 Fashion-MNIST görüntüsü</strong> üzerinde <strong>6 hafif CNN (421K parametre)</strong> eğittim; seed çeşitliliği ile bootstrap bagging yaklaşımlarını softmax olasılık ortalamasıyla karşılaştırdık.",
      "p3.b2": "Seed topluluğu ile <strong>%93.10 test doğruluğuna (en iyi tekil modelin +1.13 puan üzerinde)</strong>, bootstrap ile <strong>%92.11</strong> doğruluğa ulaşılarak çeşitliliğin ancak bireysel model doğruluğu korunduğunda kazanç sağladığı (~3× çıkarım maliyetiyle) deneysel olarak gösterildi.",
      "p4.title": "Havayolu Rezervasyon ve Yönetim Sistemi",
      "p4.b1": "Uçuşlar, rezervasyonlar, yolcular, mürettebat ve havayolu operasyonlarını modelleyen <strong>25 tablolu ilişkisel veritabanını</strong> Microsoft SQL Server (SSMS) üzerinde tasarlayıp uyguladım.",
      "p4.b2": "Rezervasyon akışları ve operasyonel raporlama için karmaşık çok tablolu SQL sorguları yazarak şemayı uygulama servislerine bağlayan backend bağlantı kodlarıyla entegre ettim.",
      "p5.title": "Reliabuy (Emlak Web Uygulaması)",
      "p5.b1": "Veri sızıntısı ve erişim kontrolü zafiyetlerine karşı <strong>OWASP ZAP</strong> ile manuel ve otomatik güvenlik testleri yürüterek platformun <strong>tüm güvenlik kontrollerinden geçtiğini</strong> doğruladım.",
      "p5.b2": "Yoğun trafik altında sunucu yanıt süresini, API güvenliğini ve ölçeklenebilirliği doğrulamak için <strong>yüzlerce eşzamanlı kullanıcıyı</strong> simüle eden yük testleri gerçekleştirdim.",
      "p6.title": "Muhasebe Sistemi (Accountant System)",
      "p6.b1": "Gelir/gider takibi ve rol tabanlı kullanıcı yönetimini destekleyen çok tablolu MySQL veritabanına bağlı masaüstü muhasebe uygulaması geliştirdim.",
      "p6.b2": "Java Swing arayüzü kullanarak güvenli müşteri ve muhasebeci kimlik doğrulama ile kayıt akışlarını oluşturdum.",
      "skills.heading": "Teknik <em>Yetenekler</em>",
      "skills.desc": "Programlama dilleri, derin öğrenme, ilişkisel ve mekansal veritabanları, UI/UX prototipleme ve IoT/güvenlik araçları.",
      "sk.lang": "Programlama Dilleri",
      "sk.ai": "Yapay Zeka & Makine Öğrenmesi",
      "sk.db": "Veritabanları & Backend",
      "sk.se": "Frontend, UI/UX & Temel",
      "sk.cloud": "Bulut, IoT & Güvenlik",
      "certs.heading": "Kazanılan <em>Sertifikalar</em>",
      "certs.desc": "Atölyeler, bulut kampları ve uzmanlık yapay zeka programları.",
      "contact.heading": "Birlikte gerçek bir şey <em>inşa edelim.</em>",
      "contact.desc": "Yazılım mühendisliği stajları, yapay zeka model geliştirme ve backend iş birlikleri için ulaşabilirsiniz.",
      "contact.email": "E-posta Gönder",
      "motion.pause": "GÖKYÜZÜNÜ DURDUR",
      "motion.play": "GÖKYÜZÜNÜ OYNAT",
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
      if (dict[key] !== undefined) el.innerHTML = dict[key];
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
     2. Theme Toggle (Night Sky #212121 <-> Baby Blue Day White)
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
  const projectCards = document.querySelectorAll("#projects-grid .u-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const match = filter === "all" || categories.includes(filter);
        card.hidden = !match;
      });
      cacheLayout();
    });
  });

  /* =========================================================
     4. Scroll-Driven Fallback (only if native view() unsupported)
     ========================================================= */
  const supportsScrollTimeline =
    window.CSS &&
    CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

  if (!supportsScrollTimeline && !prefersReducedMotion.matches && "IntersectionObserver" in window) {
    const cards = document.querySelectorAll(".scroll-card");
    cards.forEach((c) => c.classList.add("js-reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    cards.forEach((c) => io.observe(c));
  }

  /* =========================================================
     5. GTA 6-Style Lerped Scroll Choreography + Sky Engine
     ========================================================= */
  let width = 0;
  let height = 0;
  let dpr = 1;
  let maxScroll = 1;
  let heroRunwaySpan = 1;
  let targetScroll = window.scrollY;
  let lerpedScroll = window.scrollY;

  let stars = [];
  let clouds = [];
  let shootingStar = null;
  let nextShootTime = 0;
  let animId = null;
  let isPaused = prefersReducedMotion.matches;

  const starColors = ["#ffffff", "#e0f2fe", "#bae6fd", "#fef9c3", "#dbeafe"];

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function cacheLayout() {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (heroRunway) {
      heroRunwaySpan = Math.max(1, heroRunway.offsetHeight - window.innerHeight);
    }
  }

  function createSkyElements() {
    const area = width * height;
    const starCount = Math.min(240, Math.max(100, Math.floor(area / 5800)));
    stars = [];

    for (let i = 0; i < starCount; i++) {
      const isSparkle = i < Math.floor(starCount * 0.12);
      const depth = 0.2 + Math.random() * 0.85;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: isSparkle ? 1.55 + Math.random() * 1.1 : 0.55 + Math.random() * 1.35,
        baseAlpha: isSparkle ? 0.7 + Math.random() * 0.28 : 0.25 + Math.random() * 0.65,
        speed: 0.0007 + Math.random() * 0.0014,
        phase: Math.random() * Math.PI * 2,
        color: starColors[i % starColors.length],
        sparkle: isSparkle,
        depth,
      });
    }

    const cloudCount = Math.max(5, Math.min(9, Math.floor(width / 185)));
    clouds = [];
    for (let i = 0; i < cloudCount; i++) {
      clouds.push({
        x: Math.random() * (width + 320) - 160,
        y: 44 + Math.random() * (height * 0.72),
        scale: 0.72 + Math.random() * 0.85,
        speed: 0.07 + Math.random() * 0.14,
        alpha: 0.36 + Math.random() * 0.28,
        depth: 0.15 + Math.random() * 0.3,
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
    cacheLayout();
    drawStaticFrameIfPaused();
  }

  function updateScrollChoreography() {
    // Top scroll progress bar
    const docProgress = clamp(lerpedScroll / maxScroll, 0, 1);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${docProgress})`;
    }

    // GTA 6-style Pinned Hero Scrub (desktop + no reduced motion)
    if (
      !prefersReducedMotion.matches &&
      window.innerWidth > 780 &&
      heroRunway &&
      heroLine1 &&
      heroLine2 &&
      heroBottom
    ) {
      const p = clamp(lerpedScroll / heroRunwaySpan, 0, 1);
      const scale = 1 + p * 0.16;
      const splitX = p * 72;
      const fade = clamp(1 - p * 1.15, 0, 1);

      heroLine1.style.transform = `translate3d(${-splitX}px, ${-p * 26}px, 0) scale(${scale})`;
      heroLine2.style.transform = `translate3d(${splitX}px, ${p * 18}px, 0) scale(${scale})`;
      heroLine1.style.opacity = String(clamp(1 - p * 0.85, 0.12, 1));
      heroLine2.style.opacity = String(clamp(1 - p * 0.85, 0.12, 1));

      heroBottom.style.transform = `translate3d(0, ${-p * 42}px, 0)`;
      heroBottom.style.opacity = String(fade);
    } else if (heroLine1 && heroLine2 && heroBottom) {
      heroLine1.style.transform = "";
      heroLine2.style.transform = "";
      heroLine1.style.opacity = "";
      heroLine2.style.opacity = "";
      heroBottom.style.transform = "";
      heroBottom.style.opacity = "";
    }
  }

  function drawSparkleStar(x, y, size, alpha, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;

    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 4.6);
    grad.addColorStop(0, color);
    grad.addColorStop(0.35, "rgba(186, 230, 253, 0.36)");
    grad.addColorStop(1, "rgba(186, 230, 253, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, size * 4.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    const arm = size * 3.2;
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
    const scrollOffset = prefersReducedMotion.matches ? 0 : lerpedScroll;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.52 + 0.48 * Math.sin(time * s.speed + s.phase);
      const alpha = Math.min(1, s.baseAlpha * twinkle);
      const py = ((s.y - scrollOffset * 0.14 * s.depth) % height + height) % height;

      if (s.sparkle) {
        drawSparkleStar(s.x, py, s.r, alpha, s.color);
      } else {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;

    if (!isPaused) {
      if (!shootingStar && time > nextShootTime) {
        shootingStar = {
          x: width * (0.28 + Math.random() * 0.62),
          y: height * (0.06 + Math.random() * 0.28),
          vx: -6.8 - Math.random() * 3,
          vy: 2.3 + Math.random() * 1.4,
          life: 0,
          maxLife: 48,
        };
        nextShootTime = time + 5200 + Math.random() * 5400;
      }

      if (shootingStar) {
        const st = shootingStar;
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        const progress = st.life / st.maxLife;
        const opacity = Math.sin(progress * Math.PI) * 0.88;
        const tailX = st.x - st.vx * 11;
        const tailY = st.y - st.vy * 11;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        grad.addColorStop(1, "rgba(125, 211, 252, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (st.life >= st.maxLife) shootingStar = null;
      }
    }
  }

  function drawCloud(c, py) {
    ctx.save();
    ctx.translate(c.x, py);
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
    const scrollOffset = prefersReducedMotion.matches ? 0 : lerpedScroll;

    const sunX = width * 0.88;
    const sunY = height * 0.12;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 180);
    sunGrad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
    sunGrad.addColorStop(0.35, "rgba(255, 252, 235, 0.36)");
    sunGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 180, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      if (!isPaused) {
        c.x += c.speed;
        if (c.x - 130 > width) {
          c.x = -180;
          c.y = 44 + Math.random() * (height * 0.72);
        }
      }
      const py = ((c.y - scrollOffset * 0.08 * c.depth) % (height + 120) + (height + 120)) % (height + 120) - 60;
      drawCloud(c, py);
    }
  }

  function tick(time) {
    // Silky lerped scroll (GTA 6 scrub feel)
    lerpedScroll += (targetScroll - lerpedScroll) * 0.11;
    if (Math.abs(targetScroll - lerpedScroll) < 0.25) {
      lerpedScroll = targetScroll;
    }

    updateScrollChoreography();

    if (currentTheme === "dark") {
      drawNightSky(time);
    } else {
      drawDaySky();
    }

    if (!isPaused) {
      animId = window.requestAnimationFrame(tick);
    }
  }

  function drawStaticFrameIfPaused() {
    if (isPaused) {
      lerpedScroll = targetScroll;
      updateScrollChoreography();
      if (currentTheme === "dark") {
        drawNightSky(performance.now());
      } else {
        drawDaySky();
      }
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
      animId = window.requestAnimationFrame(tick);
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      targetScroll = window.scrollY;
      if (isPaused) drawStaticFrameIfPaused();
    },
    { passive: true }
  );

  window.addEventListener("resize", resizeCanvas);

  // Initialize
  applyLanguage(currentLang);
  applyTheme(currentTheme, false);
  resizeCanvas();

  if (isPaused) {
    drawStaticFrameIfPaused();
  } else {
    nextShootTime = performance.now() + 2800;
    animId = window.requestAnimationFrame(tick);
  }
})();
