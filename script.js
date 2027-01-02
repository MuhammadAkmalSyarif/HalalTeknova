document.addEventListener("DOMContentLoaded", () => {
  // Sticky header shadow
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });

  // Mobile menu toggle
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mainNav = document.getElementById("mainNav");
  hamburgerBtn?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      hamburgerBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Animated Counters
  const counters = document.querySelectorAll(".counter");
  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString("id-ID");
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString("id-ID");
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && counters.length) {
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => obs.observe(c));
  } else {
    counters.forEach(animateCounter);
  }

  // Service & Article Modal Data
  const serviceDetails = {
    halal: {
      tag: "Layanan Unggulan • BPJPH",
      title: "Sertifikasi Halal (BPJPH & LPH)",
      body: `
        <p>Halalteknova mendampingi pelaku usaha lokal maupun luar negeri dalam memperoleh Sertifikat Halal resmi dari BPJPH secara terstruktur.</p>
        <ul>
          <li><strong>Gap Analysis Bahan & Proses:</strong> Pemeriksaan titik kritis kehalalan bahan baku, kemasan, dan fasilitas produksi.</li>
          <li><strong>Penyusunan Manual SJPH:</strong> Pembuatan dokumen Sistem Jaminan Produk Halal sesuai standar terbaru.</li>
          <li><strong>Pendampingan SiHalal & Audit LPH:</strong> Pengajuan akun SiHalal hingga pendampingan audit lapangan/online bersama auditor LPH.</li>
          <li><strong>Cakupan Sektor:</strong> Makanan &amp; minuman, kosmetik, obat/suplemen, serta alat kesehatan.</li>
        </ul>`
    },
    alkes: {
      tag: "Kemenkes RI • Regalkes",
      title: "Alat Kesehatan (IDAK, CDAKB & AKL/AKD)",
      body: `
        <p>Layanan lengkap perizinan distributor dan registrasi nomor izin edar alat kesehatan di Kementerian Kesehatan RI.</p>
        <ul>
          <li><strong>IDAK (Izin Distribusi Alat Kesehatan):</strong> Pengurusan izin distributor melalui OSS RBA &amp; Kemenkes.</li>
          <li><strong>Sertifikasi CDAKB:</strong> Penyusunan SOP mutu, tata letak gudang, dan pendampingan audit Cara Distribusi Alat Kesehatan yang Baik.</li>
          <li><strong>Registrasi AKL &amp; AKD:</strong> Pendaftaran produk alat kesehatan impor (AKL) dan dalam negeri (AKD) kelas A, B, C, dan D.</li>
        </ul>`
    },
    kosmetik: {
      tag: "BPOM RI • Notifkos",
      title: "Kosmetik (Notifikasi BPOM, PSB & PIF)",
      body: `
        <p>Solusi terpadu untuk brand skincare dan kosmetik lokal maupun impor agar cepat lolos notifikasi BPOM.</p>
        <ul>
          <li><strong>PSB (Pemeriksaan Sarana Baru):</strong> Verifikasi kelayakan sarana distribusi atau maklon sebelum pengajuan akun Notifkos.</li>
          <li><strong>Notifikasi Kosmetik (NA):</strong> Pengecekan komposisi bahan aktif, klaim kemasan, dan submit aplikasi hingga nomor NA terbit.</li>
          <li><strong>PIF / DIP &amp; SKI Impor:</strong> Penyusunan Dokumen Informasi Produk serta pengurusan Surat Keterangan Impor.</li>
        </ul>`
    },
    pangan: {
      tag: "BPOM RI • e-Reg RBA",
      title: "Makanan & Minuman (BPOM MD/ML & SMKPO)",
      body: `
        <p>Pendampingan registrasi pangan olahan dan pemenuhan standar keamanan pangan bagi produsen maupun importir.</p>
        <ul>
          <li><strong>Registrasi Pangan Olahan (MD / ML):</strong> Evaluasi komposisi, BTP, informasi nilai gizi (ING), dan desain label sesuai aturan BPOM.</li>
          <li><strong>Sertifikasi SMKPO:</strong> Pemenuhan Sistem Manajemen Keamanan Pangan Olahan untuk importir dan distributor pangan.</li>
          <li><strong>Uji Laboratorium:</strong> Koordinasi pengujian parameter wajib di laboratorium terakreditasi.</li>
        </ul>`
    },
    pkrt: {
      tag: "Kemenkes RI & BPOM RI",
      title: "PKRT & Suplemen Kesehatan",
      body: `
        <p>Pengurusan izin edar produk rumah tangga (PKRT) dan produk kesehatan fungsional dengan akurat.</p>
        <ul>
          <li><strong>Izin Edar PKRT (PKD / PKL):</strong> Untuk produk kebersihan, tisu, deterjen, disinfektan, pewangi ruangan, dan produk perawatan rumah tangga Kelas 1–3.</li>
          <li><strong>Suplemen Kesehatan (SD / SI):</strong> Evaluasi klaim khasiat, bahan aktif herbal/vitamin, dan registrasi resmi di BPOM.</li>
        </ul>`
    },
    perwakilan: {
      tag: "Ekspansi Pasar Indonesia",
      title: "Perwakilan Resmi & Bantuan Proses Impor",
      body: `
        <p>Dirancang khusus untuk produsen luar negeri yang ingin memasarkan produknya di Indonesia tanpa harus mendirikan PT terlebih dahulu.</p>
        <ul>
          <li><strong>Product License Holder:</strong> Penunjukan perwakilan resmi pemegang izin edar sesuai regulasi Indonesia.</li>
          <li><strong>Bantuan Proses Impor:</strong> Pengurusan SKI / SPI, LS (Laporan Surveyor), dan koordinasi kepabeanan.</li>
          <li><strong>Strategi Go-to-Market:</strong> Konsultasi skema distribusi yang patuh hukum dan efisien.</li>
        </ul>`
    }
  };

  const defaultArticles = [
    {
      id: "halal-sjph",
      category: "BPJPH Halal",
      readTime: "5 Menit Baca",
      title: "Wajib Halal Produk Kosmetik & Pangan: Checklist Dokumen SJPH",
      excerpt: "Pelajari persyaratan terbaru Sistem Jaminan Produk Halal agar proses audit LPH berjalan mulus tanpa penundaan.",
      body: `
        <p>Memasuki fase penahapan wajib halal di Indonesia, pelaku usaha perlu menyiapkan Sistem Jaminan Produk Halal (SJPH) sebelum mendaftar di SiHalal.</p>
        <ul>
          <li><strong>Komitmen &amp; Kebijakan Halal:</strong> Ditandatangani pimpinan perusahaan dan disosialisasikan ke tim internal.</li>
          <li><strong>Matriks Bahan &amp; Dokumen Pendukung:</strong> Sertifikat halal bahan baku, CoA, atau alur proses bebas kontaminasi silang.</li>
          <li><strong>Audit Internal &amp; Kaji Ulang Manajemen:</strong> Bukti evaluasi berkala sebelum audit resmi LPH dilakukan.</li>
        </ul>`,
      coverImage: "",
      status: "published"
    },
    {
      id: "idak-cdakb",
      category: "Kemenkes RI",
      readTime: "4 Menit Baca",
      title: "4 Hal yang Sering Menghambat Pengajuan IDAK & CDAKB di Indonesia",
      excerpt: "Ketahui kesalahan umum pada dokumen gudang, penanggung jawab teknis, dan SOP distribusi yang kerap membuat pengajuan tertunda.",
      body: `
        <p>Banyak perusahaan distributor alat kesehatan mengalami revisi berulang karena hal administratif berikut:</p>
        <ul>
          <li><strong>Kualifikasi PJT (Penanggung Jawab Teknis):</strong> Pendidikan dan STR/SIP tidak sesuai kelompok alkes yang didistribusikan.</li>
          <li><strong>Denah &amp; Alur Gudang:</strong> Tidak ada pemisahan jelas antara area karantina, barang layak jual, dan retur.</li>
          <li><strong>Kalibrasi &amp; Monitoring Suhu:</strong> Alat ukur suhu gudang belum memiliki sertifikat kalibrasi yang masih berlaku.</li>
          <li><strong>SOP CDAKB Tidak Konsisten:</strong> Prosedur tertulis tidak selaras dengan kondisi operasional di lapangan.</li>
        </ul>`,
      coverImage: "",
      status: "published"
    },
    {
      id: "smkpo-pangan",
      category: "BPOM RI",
      readTime: "4 Menit Baca",
      title: "Sertifikat SMKPO untuk Importir Pangan: Titik Rawan Penolakan",
      excerpt: "Panduan praktis mempersiapkan sarana gudang dan dokumen keamanan pangan sebelum inspeksi BPOM dilakukan.",
      body: `
        <p>Sertifikat Sistem Manajemen Keamanan Pangan Olahan (SMKPO) menjadi syarat penting bagi importir pangan olahan di Indonesia.</p>
        <ul>
          <li><strong>Sanitasi &amp; Pengendalian Hama:</strong> Dokumentasi pest control dan kebersihan gudang harus tercatat rutin.</li>
          <li><strong>Sistem Ketertelusuran (Traceability):</strong> Kemampuan melacak batch barang masuk dan keluar (FEFO/FIFO).</li>
          <li><strong>Penanganan Produk Rusak/Recall:</strong> SOP penarikan produk harus siap diuji saat inspeksi.</li>
        </ul>`,
      coverImage: "",
      status: "published"
    }
  ];

  const escapeHtml = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const modal = document.getElementById("detailModal");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const modalCta = document.getElementById("modalCta");

  const openModal = (item) => {
    if (!item) return;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    const coverHtml = item.coverImage
      ? `<img src="${escapeHtml(item.coverImage)}" alt="${escapeHtml(item.title)}" class="modal-cover" />`
      : "";
    modalBody.innerHTML = coverHtml + item.body;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll("[data-service-trigger]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.getAttribute("data-service-trigger");
      openModal(serviceDetails[key]);
    });
  });

  const renderArticles = (articles) => {
    const grid = document.getElementById("articlesGrid");
    if (!grid) return;

    const published = (articles || []).filter((a) => a.status !== "draft");
    if (!published.length) {
      grid.innerHTML = '<p style="grid-column:1/-1;color:var(--muted);text-align:center;">Belum ada artikel yang dipublikasikan.</p>';
      return;
    }

    grid.innerHTML = published
      .map(
        (art, idx) => `
        <article class="article-card reveal is-visible" style="transition-delay:${idx * 60}ms">
          ${
            art.coverImage
              ? `<div class="article-cover"><img src="${escapeHtml(art.coverImage)}" alt="${escapeHtml(art.title)}" loading="lazy" /></div>`
              : ""
          }
          <div class="article-meta">
            <span class="article-cat">${escapeHtml(art.category || "Regulasi")}</span>
            <span>${escapeHtml(art.readTime || "4 Menit Baca")}</span>
          </div>
          <h3>${escapeHtml(art.title)}</h3>
          <p>${escapeHtml(art.excerpt || "")}</p>
          <button type="button" class="article-read-btn" data-article-id="${escapeHtml(art.id)}">Baca Ringkasan &rarr;</button>
        </article>`
      )
      .join("");

    grid.querySelectorAll("[data-article-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-article-id");
        const found = published.find((a) => a.id === id);
        if (found) {
          openModal({
            tag: `Artikel • ${found.category || "Regulasi"}`,
            title: found.title,
            body: found.body,
            coverImage: found.coverImage
          });
        }
      });
    });
  };

  const loadArticles = async () => {
    try {
      const apiRes = await fetch("api/articles", { cache: "no-store" });
      if (apiRes.ok) {
        const apiData = await apiRes.json();
        if (Array.isArray(apiData)) {
          localStorage.setItem("halalteknova_articles", JSON.stringify(apiData));
          renderArticles(apiData);
          return;
        }
      }
    } catch (_) {
      // not running local Node API
    }

    try {
      const localRaw = localStorage.getItem("halalteknova_articles");
      if (localRaw) {
        const parsed = JSON.parse(localRaw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          renderArticles(parsed);
          return;
        }
      }
    } catch (_) {
      // ignore localStorage errors
    }

    try {
      const res = await fetch("data/articles.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          renderArticles(data);
          return;
        }
      }
    } catch (_) {
      // fallback to defaultArticles (e.g. file:// protocol)
    }

    renderArticles(defaultArticles);
  };

  loadArticles();

  window.addEventListener("storage", (e) => {
    if (e.key === "halalteknova_articles") {
      loadArticles();
    }
  });

  modalClose?.addEventListener("click", closeModal);
  modalCta?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Consultation Form Validation
  const form = document.getElementById("consultForm");
  const feedback = document.getElementById("formFeedback");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value.trim();

    if (!name || !email || !phone || !service) {
      feedback.textContent = "Mohon lengkapi seluruh kolom wajib bertanda (*).";
      feedback.className = "form-feedback error";
      return;
    }

    feedback.textContent = `Terima kasih, ${name}! Permintaan konsultasi untuk layanan "${service}" telah kami catat. Tim Halalteknova akan menghubungi Anda segera.`;
    feedback.className = "form-feedback success";
    form.reset();
  });

  // Bilingual Toggle (ID / EN) for primary headings & navigation
  const translations = {
    id: {
      topbar_q: "Punya pertanyaan regulasi?",
      nav_home: "Beranda",
      nav_about: "Tentang",
      nav_services: "Layanan",
      nav_process: "Alur Kerja",
      nav_articles: "Artikel",
      nav_faq: "FAQ",
      nav_cta: "Konsultasi Gratis",
      hero_pill: "PT. Halal Teknova Nusantara • Mitra Regulasi Sejak 2016",
      hero_title: 'Ahli Regulasi Anda untuk <span class="text-gradient">Sertifikasi Halal, BPOM, Kemenkes</span> &amp; PKRT',
      hero_desc: "Kami menjadi mitra terpercaya dalam menavigasi regulasi sertifikasi halal (BPJPH), alat kesehatan, kosmetik, pangan, dan PKRT di Indonesia. Berbasis di Jakarta, Halalteknova menyederhanakan proses perizinan Anda agar produk lebih cepat masuk pasar.",
      hero_cta1: "Konsultasi Gratis 15 Menit",
      hero_cta2: "Lihat Layanan Kami",
      stat_years: "Tahun Pengalaman Regulasi",
      stat_clients: "Manufaktur & Distributor",
      stat_products: "Registrasi & Sertifikasi Produk",
      stat_rate: "Tingkat Kelulusan Berkas",
      services_eyebrow: "Selamat Datang di Halalteknova",
      services_title: "Bantuan Lengkap Registrasi & Sertifikasi Produk di Indonesia",
      services_subtitle: "Dengan rekam jejak lebih dari 1.000 registrasi produk dan sertifikasi halal yang berhasil, Halalteknova memastikan kepatuhan penuh terhadap regulasi BPJPH, Kemenkes, dan BPOM sehingga Anda bisa fokus pada pertumbuhan bisnis."
    },
    en: {
      topbar_q: "Have regulatory questions?",
      nav_home: "Home",
      nav_about: "About",
      nav_services: "Services",
      nav_process: "Process",
      nav_articles: "Articles",
      nav_faq: "FAQ",
      nav_cta: "Free Consultation",
      hero_pill: "PT. Halal Teknova Nusantara • Regulatory Partner Since 2016",
      hero_title: 'Your Regulatory Experts for <span class="text-gradient">Halal Certification, BPOM, Kemenkes</span> &amp; PKRT',
      hero_desc: "Your trusted partner in navigating Indonesian Halal (BPJPH), medical device, cosmetic, food, and household health product regulations. Based in Jakarta, Halalteknova simplifies licensing so your products reach the market faster.",
      hero_cta1: "Free 15-Min Consultation",
      hero_cta2: "Explore Our Services",
      stat_years: "Years of Experience",
      stat_clients: "Manufacturers & Distributors",
      stat_products: "Product Registrations & Halal",
      stat_rate: "Approval Readiness Rate",
      services_eyebrow: "Welcome to Halalteknova",
      services_title: "End-to-End Product Registration & Halal Certification in Indonesia",
      services_subtitle: "Backed by over 1,000 successful product registrations and halal certifications, Halalteknova ensures seamless compliance with BPJPH, Kemenkes, and BPOM so you can focus on growth."
    }
  };

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const dict = translations[lang];
      if (!dict) return;
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.innerHTML = dict[key];
      });
    });
  });
});


// =========================================================
// SCROLL REVEAL & INTERACTIVE TESTIMONIAL CAROUSEL
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-apply reveal & staggered cascade to cards & section headers
  const revealSelectors = [
    ".section-header",
    ".section-header-row",
    ".service-card",
    ".authority-card",
    ".why-left",
    ".why-card",
    ".process-step",
    ".article-card",
    ".faq-wrap",
    ".contact-info",
    ".contact-form-card"
  ];

  const revealTargets = document.querySelectorAll(revealSelectors.join(", "));
  revealTargets.forEach((el) => el.classList.add("reveal"));

  // Stagger sibling cards inside grids
  document
    .querySelectorAll(".services-grid, .authority-grid, .why-cards, .process-grid, .articles-grid")
    .forEach((grid) => {
      Array.from(grid.children).forEach((child, idx) => {
        child.style.transitionDelay = `${idx * 80}ms`;
      });
    });

  const allReveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    allReveals.forEach((el) => revealObs.observe(el));
  } else {
    allReveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 2. Testimonial Carousel
  const track = document.getElementById("testimonialTrack");
  const viewport = document.getElementById("testimonialViewport");
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");
  const dotsWrap = document.getElementById("testimonialDots");

  if (track && viewport && dotsWrap) {
    const cards = Array.from(track.children);
    let currentIndex = 0;
    let autoplayTimer = null;

    const getVisibleCount = () => {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    };

    const getMaxIndex = () => Math.max(0, cards.length - getVisibleCount());

    const buildDots = () => {
      dotsWrap.innerHTML = "";
      const maxIdx = getMaxIndex();
      for (let i = 0; i <= maxIdx; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot" + (i === currentIndex ? " active" : "");
        dot.setAttribute("aria-label", `Slide ${i + 1}`);
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
      }
    };

    const updateCarousel = () => {
      const maxIdx = getMaxIndex();
      if (currentIndex > maxIdx) currentIndex = 0;
      if (currentIndex < 0) currentIndex = maxIdx;

      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = 24;
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;

      Array.from(dotsWrap.children).forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });
    };

    const goTo = (index) => {
      const maxIdx = getMaxIndex();
      currentIndex = index > maxIdx ? 0 : index < 0 ? maxIdx : index;
      updateCarousel();
    };

    const startAutoplay = () => {
      stopAutoplay();
      autoplayTimer = setInterval(() => goTo(currentIndex + 1), 4200);
    };

    const stopAutoplay = () => {
      if (autoplayTimer) clearInterval(autoplayTimer);
    };

    prevBtn?.addEventListener("click", () => {
      goTo(currentIndex - 1);
      startAutoplay();
    });

    nextBtn?.addEventListener("click", () => {
      goTo(currentIndex + 1);
      startAutoplay();
    });

    viewport.addEventListener("mouseenter", stopAutoplay);
    viewport.addEventListener("mouseleave", startAutoplay);

    window.addEventListener("resize", () => {
      buildDots();
      updateCarousel();
    });

    buildDots();
    updateCarousel();
    startAutoplay();
  }

  // Hero Background Slideshow (Crossfade + Ken Burns)
  const heroSlides = document.querySelectorAll(".hero-bg-slide");
  const heroDots = document.querySelectorAll(".hero-bg-dot");
  if (heroSlides.length > 1) {
    let heroIndex = 0;
    let heroTimer = null;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setHeroSlide = (nextIndex) => {
      heroIndex = (nextIndex + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === heroIndex);
      });
      heroDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === heroIndex);
      });
    };

    const startHeroSlideshow = () => {
      if (prefersReducedMotion) return;
      clearInterval(heroTimer);
      heroTimer = setInterval(() => {
        setHeroSlide(heroIndex + 1);
      }, 5000);
    };

    heroDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const target = Number(dot.dataset.heroSlide || 0);
        setHeroSlide(target);
        startHeroSlideshow();
      });
    });

    startHeroSlideshow();
  }
});
