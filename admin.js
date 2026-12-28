document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "halalteknova_articles";
  const PASS_KEY = "halalteknova_admin_pass";
  const SESSION_KEY = "halalteknova_admin_auth";
  const GH_CONFIG_KEY = "halalteknova_gh_config";
  const DEFAULT_PASS = "halalteknova2026";

  const fallbackArticles = [
    {
      id: "halal-sjph",
      title: "Wajib Halal Produk Kosmetik & Pangan: Checklist Dokumen SJPH",
      category: "BPJPH Halal",
      readTime: "5 Menit Baca",
      excerpt: "Pelajari persyaratan terbaru Sistem Jaminan Produk Halal agar proses audit LPH berjalan mulus tanpa penundaan.",
      body: "<p>Memasuki fase penahapan wajib halal di Indonesia, pelaku usaha perlu menyiapkan Sistem Jaminan Produk Halal (SJPH) sebelum mendaftar di SiHalal.</p><ul><li><strong>Komitmen &amp; Kebijakan Halal:</strong> Ditandatangani pimpinan perusahaan dan disosialisasikan ke tim internal.</li><li><strong>Matriks Bahan &amp; Dokumen Pendukung:</strong> Sertifikat halal bahan baku, CoA, atau alur proses bebas kontaminasi silang.</li><li><strong>Audit Internal &amp; Kaji Ulang Manajemen:</strong> Bukti evaluasi berkala sebelum audit resmi LPH dilakukan.</li></ul>",
      coverImage: "",
      date: "2026-12-01",
      status: "published"
    },
    {
      id: "idak-cdakb",
      title: "4 Hal yang Sering Menghambat Pengajuan IDAK & CDAKB di Indonesia",
      category: "Kemenkes RI",
      readTime: "4 Menit Baca",
      excerpt: "Ketahui kesalahan umum pada dokumen gudang, penanggung jawab teknis, dan SOP distribusi yang kerap membuat pengajuan tertunda.",
      body: "<p>Banyak perusahaan distributor alat kesehatan mengalami revisi berulang karena hal administratif berikut:</p><ul><li><strong>Kualifikasi PJT (Penanggung Jawab Teknis):</strong> Pendidikan dan STR/SIP tidak sesuai kelompok alkes yang didistribusikan.</li><li><strong>Denah &amp; Alur Gudang:</strong> Tidak ada pemisahan jelas antara area karantina, barang layak jual, dan retur.</li><li><strong>Kalibrasi &amp; Monitoring Suhu:</strong> Alat ukur suhu gudang belum memiliki sertifikat kalibrasi yang masih berlaku.</li><li><strong>SOP CDAKB Tidak Konsisten:</strong> Prosedur tertulis tidak selaras dengan kondisi operasional di lapangan.</li></ul>",
      coverImage: "",
      date: "2026-12-10",
      status: "published"
    },
    {
      id: "smkpo-pangan",
      title: "Sertifikat SMKPO untuk Importir Pangan: Titik Rawan Penolakan",
      category: "BPOM RI",
      readTime: "4 Menit Baca",
      excerpt: "Panduan praktis mempersiapkan sarana gudang dan dokumen keamanan pangan sebelum inspeksi BPOM dilakukan.",
      body: "<p>Sertifikat Sistem Manajemen Keamanan Pangan Olahan (SMKPO) menjadi syarat penting bagi importir pangan olahan di Indonesia.</p><ul><li><strong>Sanitasi &amp; Pengendalian Hama:</strong> Dokumentasi pest control dan kebersihan gudang harus tercatat rutin.</li><li><strong>Sistem Ketertelusuran (Traceability):</strong> Kemampuan melacak batch barang masuk dan keluar (FEFO/FIFO).</li><li><strong>Penanganan Produk Rusak/Recall:</strong> SOP penarikan produk harus siap diuji saat inspeksi.</li></ul>",
      coverImage: "",
      date: "2026-12-18",
      status: "published"
    }
  ];

  // Elements
  const loginScreen = document.getElementById("loginScreen");
  const adminApp = document.getElementById("adminApp");
  const loginForm = document.getElementById("loginForm");
  const adminPassword = document.getElementById("adminPassword");
  const togglePassBtn = document.getElementById("togglePassBtn");
  const loginFeedback = document.getElementById("loginFeedback");
  const logoutBtn = document.getElementById("logoutBtn");

  const statTotal = document.getElementById("statTotal");
  const statPublished = document.getElementById("statPublished");
  const statDraft = document.getElementById("statDraft");

  const articleForm = document.getElementById("articleForm");
  const editingId = document.getElementById("editingId");
  const editorModeBadge = document.getElementById("editorModeBadge");
  const editorHeading = document.getElementById("editorHeading");
  const cancelEditBtn = document.getElementById("cancelEditBtn");

  const artTitle = document.getElementById("artTitle");
  const artCategory = document.getElementById("artCategory");
  const artReadTime = document.getElementById("artReadTime");
  const artDate = document.getElementById("artDate");
  const artCoverFile = document.getElementById("artCoverFile");
  const artCoverUrl = document.getElementById("artCoverUrl");
  const removeCoverBtn = document.getElementById("removeCoverBtn");
  const coverPreviewBox = document.getElementById("coverPreviewBox");
  const coverPreviewImg = document.getElementById("coverPreviewImg");
  const artExcerpt = document.getElementById("artExcerpt");

  const rteToolbar = document.getElementById("rteToolbar");
  const rteLinkBtn = document.getElementById("rteLinkBtn");
  const toggleHtmlBtn = document.getElementById("toggleHtmlBtn");
  const artBodyEditor = document.getElementById("artBodyEditor");
  const artBodyHtml = document.getElementById("artBodyHtml");

  const saveDraftBtn = document.getElementById("saveDraftBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");
  const editorFeedback = document.getElementById("editorFeedback");

  const liveCardPreview = document.getElementById("liveCardPreview");
  const previewModalBtn = document.getElementById("previewModalBtn");
  const previewModal = document.getElementById("previewModal");
  const previewModalClose = document.getElementById("previewModalClose");
  const prevModalTag = document.getElementById("prevModalTag");
  const prevModalTitle = document.getElementById("prevModalTitle");
  const prevModalBody = document.getElementById("prevModalBody");

  const searchInput = document.getElementById("searchInput");
  const filterStatus = document.getElementById("filterStatus");
  const articleList = document.getElementById("articleList");

  const openSyncBtn = document.getElementById("openSyncBtn");
  const syncModal = document.getElementById("syncModal");
  const syncModalClose = document.getElementById("syncModalClose");
  const downloadJsonBtn = document.getElementById("downloadJsonBtn");
  const importJsonInput = document.getElementById("importJsonInput");
  const resetDefaultBtn = document.getElementById("resetDefaultBtn");
  const publishGithubBtn = document.getElementById("publishGithubBtn");
  const gotoGhSettingsBtn = document.getElementById("gotoGhSettingsBtn");
  const syncFeedback = document.getElementById("syncFeedback");

  const openSettingsBtn = document.getElementById("openSettingsBtn");
  const settingsModal = document.getElementById("settingsModal");
  const settingsModalClose = document.getElementById("settingsModalClose");
  const settingsForm = document.getElementById("settingsForm");
  const newPasswordInput = document.getElementById("newPasswordInput");
  const ghRepoInput = document.getElementById("ghRepoInput");
  const ghBranchInput = document.getElementById("ghBranchInput");
  const ghTokenInput = document.getElementById("ghTokenInput");
  const settingsFeedback = document.getElementById("settingsFeedback");

  let articles = [];
  let isHtmlMode = false;
  let readTimeManual = false;
  let currentCoverData = "";

  const escapeHtml = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const slugify = (text) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 60) || "artikel-" + Date.now();

  const todayStr = () => new Date().toISOString().slice(0, 10);

  const showFeedback = (el, msg, type = "success") => {
    if (!el) return;
    el.textContent = msg;
    el.className = `form-feedback ${type}`;
  };

  // Auth
  const getAdminPass = () => localStorage.getItem(PASS_KEY) || DEFAULT_PASS;

  const unlockAdmin = () => {
    loginScreen.classList.add("hidden");
    adminApp.classList.remove("hidden");
    initData();
  };

  togglePassBtn?.addEventListener("click", () => {
    const isPass = adminPassword.type === "password";
    adminPassword.type = isPass ? "text" : "password";
    togglePassBtn.textContent = isPass ? "Sembunyi" : "Lihat";
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (adminPassword.value === getAdminPass()) {
      sessionStorage.setItem(SESSION_KEY, "1");
      loginFeedback.textContent = "";
      unlockAdmin();
    } else {
      showFeedback(loginFeedback, "Kata sandi salah. Silakan coba lagi.", "error");
    }
  });

  logoutBtn?.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    adminApp.classList.add("hidden");
    loginScreen.classList.remove("hidden");
    adminPassword.value = "";
  });

  // Data Loading & Saving
  const syncToLocalApi = async () => {
    try {
      await fetch("../api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(articles)
      });
    } catch (_) {
      // Static host without /api/articles: localStorage remains active
    }
  };

  const saveArticlesLocal = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    updateStats();
    renderList();
    syncToLocalApi();
  };

  const initData = async () => {
    artDate.value = todayStr();

    try {
      const apiRes = await fetch("../api/articles", { cache: "no-store" });
      if (apiRes.ok) {
        const apiData = await apiRes.json();
        if (Array.isArray(apiData)) {
          articles = apiData;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
          updateStats();
          renderList();
          updateLivePreview();
          return;
        }
      }
    } catch (_) {}

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          articles = parsed;
          updateStats();
          renderList();
          updateLivePreview();
          return;
        }
      }
    } catch (_) {}

    try {
      const res = await fetch("../data/articles.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          articles = data;
          saveArticlesLocal();
          updateLivePreview();
          return;
        }
      }
    } catch (_) {}

    articles = JSON.parse(JSON.stringify(fallbackArticles));
    saveArticlesLocal();
    updateLivePreview();
  };

  const updateStats = () => {
    statTotal.textContent = articles.length;
    statPublished.textContent = articles.filter((a) => a.status !== "draft").length;
    statDraft.textContent = articles.filter((a) => a.status === "draft").length;
  };

  // Rich Text Editor
  const getBodyHtml = () => (isHtmlMode ? artBodyHtml.value : artBodyEditor.innerHTML).trim();

  const setBodyHtml = (html) => {
    artBodyEditor.innerHTML = html || "";
    artBodyHtml.value = html || "";
  };

  rteToolbar?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cmd]");
    if (!btn || isHtmlMode) return;
    e.preventDefault();
    const cmd = btn.getAttribute("data-cmd");
    const val = btn.getAttribute("data-val") || null;
    artBodyEditor.focus();
    document.execCommand(cmd, false, val);
    autoEstimateReadTime();
    updateLivePreview();
  });

  rteLinkBtn?.addEventListener("click", () => {
    if (isHtmlMode) return;
    const url = prompt("Masukkan URL tautan (contoh: https://halalteknova.id):");
    if (url) {
      artBodyEditor.focus();
      document.execCommand("createLink", false, url);
    }
  });

  toggleHtmlBtn?.addEventListener("click", () => {
    isHtmlMode = !isHtmlMode;
    if (isHtmlMode) {
      artBodyHtml.value = artBodyEditor.innerHTML;
      artBodyEditor.classList.add("hidden");
      artBodyHtml.classList.remove("hidden");
      toggleHtmlBtn.textContent = "Mode Visual";
    } else {
      artBodyEditor.innerHTML = artBodyHtml.value;
      artBodyHtml.classList.add("hidden");
      artBodyEditor.classList.remove("hidden");
      toggleHtmlBtn.textContent = "</> Mode HTML";
    }
  });

  const autoEstimateReadTime = () => {
    if (readTimeManual) return;
    const text = (isHtmlMode ? artBodyHtml.value.replace(/<[^>]+>/g, " ") : artBodyEditor.innerText) || "";
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(words / 180));
    artReadTime.value = `${mins} Menit Baca`;
  };

  artReadTime?.addEventListener("input", () => {
    readTimeManual = true;
    updateLivePreview();
  });

  // Cover Image Handling (with canvas compression)
  const setCoverPreview = (src) => {
    currentCoverData = src || "";
    if (currentCoverData) {
      coverPreviewImg.src = currentCoverData;
      coverPreviewBox.classList.remove("hidden");
      removeCoverBtn.classList.remove("hidden");
    } else {
      coverPreviewImg.src = "";
      coverPreviewBox.classList.add("hidden");
      removeCoverBtn.classList.add("hidden");
    }
    updateLivePreview();
  };

  artCoverFile?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.8);
        artCoverUrl.value = "";
        setCoverPreview(compressed);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  artCoverUrl?.addEventListener("input", () => {
    setCoverPreview(artCoverUrl.value.trim());
  });

  removeCoverBtn?.addEventListener("click", () => {
    artCoverFile.value = "";
    artCoverUrl.value = "";
    setCoverPreview("");
  });

  // Live Preview
  const updateLivePreview = () => {
    const title = artTitle.value.trim() || "Judul Artikel Anda Akan Tampil di Sini";
    const category = artCategory.value || "BPJPH Halal";
    const readTime = artReadTime.value.trim() || "4 Menit Baca";
    const excerpt = artExcerpt.value.trim() || "Ringkasan singkat artikel regulasi Halalteknova akan muncul di sini.";

    liveCardPreview.innerHTML = `
      <article class="article-card">
        ${currentCoverData ? `<div class="article-cover"><img src="${escapeHtml(currentCoverData)}" alt="${escapeHtml(title)}" /></div>` : ""}
        <div class="article-meta">
          <span class="article-cat">${escapeHtml(category)}</span>
          <span>${escapeHtml(readTime)}</span>
        </div>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(excerpt)}</p>
        <button type="button" class="article-read-btn">Baca Ringkasan &rarr;</button>
      </article>
    `;
  };

  [artTitle, artCategory, artExcerpt].forEach((el) => el?.addEventListener("input", updateLivePreview));
  artBodyEditor?.addEventListener("input", () => {
    autoEstimateReadTime();
    updateLivePreview();
  });
  artBodyHtml?.addEventListener("input", () => {
    autoEstimateReadTime();
    updateLivePreview();
  });

  // Preview Modal
  const openPreviewModal = () => {
    prevModalTag.textContent = `Artikel • ${artCategory.value || "Regulasi"}`;
    prevModalTitle.textContent = artTitle.value.trim() || "Judul Artikel";
    const cover = currentCoverData ? `<img src="${escapeHtml(currentCoverData)}" class="modal-cover" alt="Sampul" />` : "";
    prevModalBody.innerHTML = cover + (getBodyHtml() || "<p><em>Belum ada konten artikel.</em></p>");
    previewModal.classList.add("open");
    previewModal.setAttribute("aria-hidden", "false");
  };

  previewModalBtn?.addEventListener("click", openPreviewModal);
  previewModalClose?.addEventListener("click", () => {
    previewModal.classList.remove("open");
    previewModal.setAttribute("aria-hidden", "true");
  });

  // Save / Edit / Reset Form
  const resetEditorForm = (clearFeedback = true) => {
    articleForm.reset();
    editingId.value = "";
    editorModeBadge.textContent = "Artikel Baru";
    editorHeading.textContent = "Upload Artikel Baru";
    cancelEditBtn.classList.add("hidden");
    artDate.value = todayStr();
    artReadTime.value = "4 Menit Baca";
    readTimeManual = false;
    setBodyHtml("");
    setCoverPreview("");
    if (clearFeedback) editorFeedback.textContent = "";
    updateLivePreview();
  };

  const saveArticle = (status) => {
    const title = artTitle.value.trim();
    const category = artCategory.value;
    const readTime = artReadTime.value.trim() || "4 Menit Baca";
    const date = artDate.value || todayStr();
    const excerpt = artExcerpt.value.trim();
    const body = getBodyHtml();
    const bodyPlainText = body.replace(/<[^>]+>/g, "").trim();

    if (!title || !excerpt || !bodyPlainText) {
      showFeedback(editorFeedback, "Mohon lengkapi Judul, Ringkasan, dan Konten Lengkap Artikel.", "error");
      return;
    }

    const existingId = editingId.value;
    if (existingId) {
      const idx = articles.findIndex((a) => a.id === existingId);
      if (idx !== -1) {
        articles[idx] = {
          ...articles[idx],
          title,
          category,
          readTime,
          date,
          excerpt,
          body,
          coverImage: currentCoverData,
          status
        };
      }
      showFeedback(editorFeedback, `Artikel "${title}" berhasil diperbarui (${status === "published" ? "Tayang" : "Draft"}).`, "success");
    } else {
      let newId = slugify(title);
      if (articles.some((a) => a.id === newId)) {
        newId = `${newId}-${Date.now().toString().slice(-4)}`;
      }
      articles.unshift({
        id: newId,
        title,
        category,
        readTime,
        date,
        excerpt,
        body,
        coverImage: currentCoverData,
        status
      });
      showFeedback(editorFeedback, `Artikel "${title}" berhasil ditambahkan dan tersimpan!`, "success");
    }

    saveArticlesLocal();
    resetEditorForm(false);
  };

  articleForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    saveArticle("published");
  });

  saveDraftBtn?.addEventListener("click", () => saveArticle("draft"));
  resetFormBtn?.addEventListener("click", () => resetEditorForm(true));
  cancelEditBtn?.addEventListener("click", () => resetEditorForm(true));

  // Render Article List
  const renderList = () => {
    const q = (searchInput.value || "").toLowerCase();
    const st = filterStatus.value;

    const filtered = articles.filter((a) => {
      const matchText = a.title.toLowerCase().includes(q) || (a.category || "").toLowerCase().includes(q);
      const matchStatus = st === "all" || (a.status || "published") === st;
      return matchText && matchStatus;
    });

    if (!filtered.length) {
      articleList.innerHTML = '<p style="color:var(--muted);font-size:13.5px;text-align:center;padding:16px 0;">Tidak ada artikel yang sesuai.</p>';
      return;
    }

    articleList.innerHTML = filtered
      .map(
        (a) => `
      <div class="admin-article-item" data-id="${escapeHtml(a.id)}">
        <div class="admin-article-top">
          <span class="article-cat">${escapeHtml(a.category)}</span>
          <span class="status-pill ${a.status === "draft" ? "draft" : "published"}">
            ${a.status === "draft" ? "Draft" : "Tayang"}
          </span>
        </div>
        <h4>${escapeHtml(a.title)}</h4>
        <div class="admin-article-date">${escapeHtml(a.date || "")} &bull; ${escapeHtml(a.readTime || "")}</div>
        <div class="admin-item-actions">
          <button type="button" class="btn-xs" data-action="edit">Edit</button>
          <button type="button" class="btn-xs" data-action="toggle">${a.status === "draft" ? "Tayangkan" : "Jadikan Draft"}</button>
          <button type="button" class="btn-xs danger" data-action="delete">Hapus</button>
        </div>
      </div>`
      )
      .join("");
  };

  articleList?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const item = btn.closest(".admin-article-item");
    const id = item?.getAttribute("data-id");
    const idx = articles.findIndex((a) => a.id === id);
    if (idx === -1) return;

    const action = btn.getAttribute("data-action");
    if (action === "edit") {
      const a = articles[idx];
      editingId.value = a.id;
      editorModeBadge.textContent = "Mode Edit";
      editorHeading.textContent = "Edit Artikel";
      cancelEditBtn.classList.remove("hidden");
      artTitle.value = a.title;
      artCategory.value = a.category || "BPJPH Halal";
      artReadTime.value = a.readTime || "4 Menit Baca";
      readTimeManual = true;
      artDate.value = a.date || todayStr();
      artExcerpt.value = a.excerpt || "";
      setBodyHtml(a.body || "");
      artCoverUrl.value = a.coverImage && !a.coverImage.startsWith("data:") ? a.coverImage : "";
      setCoverPreview(a.coverImage || "");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "toggle") {
      articles[idx].status = articles[idx].status === "draft" ? "published" : "draft";
      saveArticlesLocal();
    } else if (action === "delete") {
      if (confirm(`Hapus artikel "${articles[idx].title}"?`)) {
        articles.splice(idx, 1);
        saveArticlesLocal();
        if (editingId.value === id) resetEditorForm();
      }
    }
  });

  searchInput?.addEventListener("input", renderList);
  filterStatus?.addEventListener("change", renderList);

  // Modals: Sync & Settings
  const toggleModal = (el, open) => {
    el.classList.toggle("open", open);
    el.setAttribute("aria-hidden", String(!open));
  };

  openSyncBtn?.addEventListener("click", () => {
    syncFeedback.textContent = "";
    toggleModal(syncModal, true);
  });
  syncModalClose?.addEventListener("click", () => toggleModal(syncModal, false));

  openSettingsBtn?.addEventListener("click", () => {
    const cfg = JSON.parse(localStorage.getItem(GH_CONFIG_KEY) || "{}");
    ghRepoInput.value = cfg.repo || "";
    ghBranchInput.value = cfg.branch || "main";
    ghTokenInput.value = cfg.token || "";
    settingsFeedback.textContent = "";
    toggleModal(settingsModal, true);
  });
  settingsModalClose?.addEventListener("click", () => toggleModal(settingsModal, false));

  gotoGhSettingsBtn?.addEventListener("click", () => {
    toggleModal(syncModal, false);
    openSettingsBtn.click();
  });

  [previewModal, syncModal, settingsModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) toggleModal(m, false);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [previewModal, syncModal, settingsModal].forEach((m) => {
        if (m) toggleModal(m, false);
      });
    }
  });

  // Download / Import / Reset JSON
  downloadJsonBtn?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(articles, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "articles.json";
    a.click();
    URL.revokeObjectURL(url);
    showFeedback(syncFeedback, "File articles.json berhasil diunduh. Simpan ke folder data/articles.json.", "success");
  });

  importJsonInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed)) throw new Error("Format JSON harus berupa array.");
        articles = parsed;
        saveArticlesLocal();
        showFeedback(syncFeedback, `Berhasil mengimpor ${articles.length} artikel.`, "success");
      } catch (err) {
        showFeedback(syncFeedback, "File JSON tidak valid: " + err.message, "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  resetDefaultBtn?.addEventListener("click", () => {
    if (confirm("Kembalikan daftar artikel ke 3 artikel default awal?")) {
      articles = JSON.parse(JSON.stringify(fallbackArticles));
      saveArticlesLocal();
      showFeedback(syncFeedback, "Artikel berhasil direset ke default.", "success");
    }
  });

  // Settings Save
  settingsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newPass = newPasswordInput.value.trim();
    if (newPass) {
      localStorage.setItem(PASS_KEY, newPass);
      newPasswordInput.value = "";
    }
    const cfg = {
      repo: ghRepoInput.value.trim(),
      branch: ghBranchInput.value.trim() || "main",
      token: ghTokenInput.value.trim()
    };
    localStorage.setItem(GH_CONFIG_KEY, JSON.stringify(cfg));
    showFeedback(settingsFeedback, "Pengaturan berhasil disimpan.", "success");
  });

  // Direct Publish to GitHub API (triggers Vercel auto-deploy)
  publishGithubBtn?.addEventListener("click", async () => {
    const cfg = JSON.parse(localStorage.getItem(GH_CONFIG_KEY) || "{}");
    if (!cfg.repo || !cfg.token) {
      showFeedback(syncFeedback, "Mohon isi GitHub Repo dan Token di menu Pengaturan terlebih dahulu.", "error");
      return;
    }

    const path = "data/articles.json";
    const apiUrl = `https://api.github.com/repos/${cfg.repo}/contents/${path}`;
    const branch = cfg.branch || "main";

    showFeedback(syncFeedback, "Mengunggah data/articles.json ke GitHub...", "success");

    try {
      let sha = null;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
        headers: { Authorization: `Bearer ${cfg.token}`, Accept: "application/vnd.github+json" }
      });
      if (getRes.ok) {
        const existing = await getRes.json();
        sha = existing.sha;
      }

      const contentStr = JSON.stringify(articles, null, 2);
      const base64Content = btoa(unescape(encodeURIComponent(contentStr)));

      const putRes = await fetch(apiUrl, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: `chore: update articles via Halalteknova Admin (${todayStr()})`,
          content: base64Content,
          branch,
          ...(sha ? { sha } : {})
        })
      });

      if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        throw new Error(errData.message || `HTTP ${putRes.status}`);
      }

      showFeedback(syncFeedback, "Berhasil! data/articles.json telah di-commit ke GitHub. Vercel akan deploy otomatis.", "success");
    } catch (err) {
      showFeedback(syncFeedback, "Gagal publish ke GitHub: " + err.message, "error");
    }
  });

  if (sessionStorage.getItem(SESSION_KEY) === "1") {
    unlockAdmin();
  }
});
