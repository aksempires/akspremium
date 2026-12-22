// ============================================================================
// AKS EMPIRE — Separate Admin Command Center Script (admin.js)
// Direct Image Compressor • Full Venture CRUD • Leads CRM • Firebase + Local
// ============================================================================

(function () {
  let state = null;
  let leads = [];
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $("toastBanner");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Built-in Canvas Image Compressor (keeps uploads fast & lightweight for Firestore/localStorage)
  function compressImage(file, maxWidth = 900, quality = 0.78, preservePng = false) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read file."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image file."));
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const mime = preservePng && file.type === "image/png" ? "image/png" : "image/jpeg";
          resolve(canvas.toDataURL(mime, quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function setPreview(elId, dataUrl, fallbackText) {
    const box = $(elId);
    box.innerHTML = dataUrl
      ? `<img src="${escapeHtml(dataUrl)}" alt="Preview" />`
      : fallbackText;
  }

  // --------------------------------------------------------------------------
  // Populate Admin Inputs from State
  // --------------------------------------------------------------------------
  function populateBrandForm() {
    const s = state.site;
    const ai = state.aiConfig;

    document.documentElement.setAttribute("data-theme", s.theme || "obsidian-gold");
    setPreview("logoPreviewBox", s.logoDataUrl, "Default SVG");
    setPreview("heroBgPreviewBox", s.heroBgDataUrl, "None");
    setPreview("aboutImgPreviewBox", s.aboutImageDataUrl, "None");

    $("logoStyleSelect").value = s.logoStyle || "medallion";
    $("logoSizeRange").value = s.logoSize || 156;
    $("logoSizeVal").textContent = `${s.logoSize || 156}px`;

    $("editBrandName").value = s.brandName || "";
    $("editTheme").value = s.theme || "obsidian-gold";
    $("editTagline").value = s.tagline || "";
    $("editHeroBadge").value = s.heroBadge || "";
    $("editAnnouncement").value = s.announcement || "";
    $("editHeroTitle").value = s.heroTitle || "";
    $("editHeroSubtitle").value = s.heroSubtitle || "";
    $("editAboutTitle").value = s.aboutTitle || "";
    $("editAboutText").value = s.aboutText || "";
    $("editFounderName").value = s.founderName || "";
    $("editFounderRole").value = s.founderRole || "";
    $("editWhatsappNumber").value = s.whatsappNumber || "";
    $("editDisplayPhone").value = s.displayPhone || "";
    $("editSecondaryPhone").value = s.secondaryPhone || "";
    $("editEmail").value = s.email || "";
    $("editAddress").value = s.address || "";

    $("editAiName").value = ai.assistantName || "AKS Assistant";
    $("editAiModel").value = ai.geminiModel || "gemini-2.5-flash";
    $("editAiWelcome").value = ai.welcomeMessage || "";
    $("editAiProxy").value = ai.proxyUrl || "";
    $("editAiKey").value = ai.geminiApiKey || "";
  }

  function collectBrandForm() {
    const s = state.site;
    s.logoStyle = $("logoStyleSelect").value;
    s.logoSize = Number($("logoSizeRange").value) || 156;
    s.brandName = $("editBrandName").value.trim() || "AKS EMPIRE";
    s.theme = $("editTheme").value;
    s.tagline = $("editTagline").value.trim();
    s.heroBadge = $("editHeroBadge").value.trim();
    s.announcement = $("editAnnouncement").value.trim();
    s.heroTitle = $("editHeroTitle").value.trim();
    s.heroSubtitle = $("editHeroSubtitle").value.trim();
    s.aboutTitle = $("editAboutTitle").value.trim();
    s.aboutText = $("editAboutText").value.trim();
    s.founderName = $("editFounderName").value.trim();
    s.founderRole = $("editFounderRole").value.trim();
    s.whatsappNumber = $("editWhatsappNumber").value.replace(/[^0-9]/g, "") || "917804872610";
    s.displayPhone = $("editDisplayPhone").value.trim();
    s.secondaryPhone = $("editSecondaryPhone").value.trim();
    s.email = $("editEmail").value.trim();
    s.address = $("editAddress").value.trim();

    state.aiConfig = {
      assistantName: $("editAiName").value.trim() || "AKS Assistant",
      geminiModel: $("editAiModel").value.trim() || "gemini-2.5-flash",
      welcomeMessage: $("editAiWelcome").value.trim(),
      proxyUrl: $("editAiProxy").value.trim(),
      geminiApiKey: $("editAiKey").value.trim()
    };
  }

  async function persistAll(msg = "Changes saved!") {
    collectBrandForm();
    try {
      const res = await window.AKSStore.saveSiteData(state);
      localStorage.setItem(window.AKS_STORAGE_KEYS.THEME, state.site.theme);
      document.documentElement.setAttribute("data-theme", state.site.theme);
      showToast(res.savedTo === "firebase+local" ? `${msg} (Synced to Firebase)` : `${msg} (Saved Locally)`);
    } catch (err) {
      alert(err.message);
    }
  }

  // --------------------------------------------------------------------------
  // Ventures List & Editor
  // --------------------------------------------------------------------------
  function renderAdminVentures() {
    const wrap = $("adminVenturesList");
    if (!state.ventures.length) {
      wrap.innerHTML = `<p style="color:var(--text-muted);">No ventures added yet.</p>`;
      return;
    }

    wrap.innerHTML = state.ventures
      .map(
        (v, idx) => `
      <div class="admin-venture-item">
        <div style="display:flex;align-items:center;gap:14px;flex:1;min-width:220px;">
          <div class="upload-preview" style="width:58px;height:58px;">
            ${v.imageUrl ? `<img src="${escapeHtml(v.imageUrl)}" alt="${escapeHtml(v.name)}" />` : escapeHtml(v.monogram || v.name.slice(0, 2))}
          </div>
          <div>
            <div style="font-weight:700;">${escapeHtml(v.name)} <span style="font-size:0.78rem;color:var(--accent);">(${escapeHtml(v.category)})</span></div>
            <div style="font-size:0.83rem;color:var(--text-muted);">${escapeHtml(v.tagline)}</div>
            <div style="font-size:0.76rem;color:var(--accent-bright);word-break:break-all;">${escapeHtml(v.url)}</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" data-edit-venture="${idx}">Edit</button>
          <button type="button" class="btn btn-outline btn-sm" data-del-venture="${idx}" style="border-color:rgba(248,113,113,0.45);color:#fca5a5;">Delete</button>
        </div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll("[data-edit-venture]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-edit-venture"));
        const v = state.ventures[idx];
        $("vEditIndex").value = idx;
        $("ventureFormHeading").textContent = `Editing: ${v.name}`;
        $("vName").value = v.name;
        $("vTagline").value = v.tagline;
        $("vCategory").value = v.category;
        $("vBadge").value = v.badge || "";
        $("vUrl").value = v.url;
        $("vMonogram").value = v.monogram || "";
        $("vImageUrl").value = v.imageUrl || "";
        $("vDesc").value = v.description || "";
        $("vHighlights").value = (v.highlights || []).join(", ");
        setPreview("vImgPreviewBox", v.imageUrl, v.monogram || "Monogram");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    wrap.querySelectorAll("[data-del-venture]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-del-venture"));
        if (!confirm(`Delete "${state.ventures[idx].name}"?`)) return;
        state.ventures.splice(idx, 1);
        renderAdminVentures();
        await persistAll("Venture deleted");
      });
    });
  }

  function resetVentureForm() {
    $("ventureEditorForm").reset();
    $("vEditIndex").value = "-1";
    $("ventureFormHeading").textContent = "Add / Edit Venture";
    setPreview("vImgPreviewBox", "", "Monogram");
  }

  // --------------------------------------------------------------------------
  // Leads CRM
  // --------------------------------------------------------------------------
  async function renderLeads() {
    leads = await window.AKSStore.loadLeads();
    $("leadsCount").textContent = leads.length;
    const wrap = $("adminLeadsList");
    if (!leads.length) {
      wrap.innerHTML = `<p style="color:var(--text-muted);">No customer inquiries yet. Leads submitted on index.html will appear here.</p>`;
      return;
    }

    wrap.innerHTML = leads
      .map((l) => {
        const cleanPhone = (l.phone || "").replace(/[^0-9]/g, "");
        const waReply = `https://wa.me/${cleanPhone.length === 10 ? "91" + cleanPhone : cleanPhone}?text=${encodeURIComponent(
          `Namaste ${l.name}, AKS Empire ki taraf se aapki ${l.venture} inquiry ke sambandh mein sampark kar rahe hain.`
        )}`;
        return `
        <div class="lead-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <div>
              <strong>${escapeHtml(l.name)}</strong> • <span style="color:var(--accent-bright);">${escapeHtml(l.phone)}</span>
              <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(l.venture)} • ${new Date(l.createdAt).toLocaleString()}</div>
            </div>
            <span class="status-badge status-${escapeHtml(l.status || "New")}">${escapeHtml(l.status || "New")}</span>
          </div>
          <p style="font-size:0.88rem;margin-bottom:12px;">${escapeHtml(l.message)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <select class="form-control" style="max-width:150px;padding:7px 10px;font-size:0.82rem;" data-lead-status="${escapeHtml(l.id)}">
              <option value="New" ${l.status === "New" ? "selected" : ""}>New</option>
              <option value="Contacted" ${l.status === "Contacted" ? "selected" : ""}>Contacted</option>
              <option value="Closed" ${l.status === "Closed" ? "selected" : ""}>Closed</option>
            </select>
            <a href="${waReply}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Reply on WhatsApp</a>
            <button type="button" class="btn btn-outline btn-sm" data-del-lead="${escapeHtml(l.id)}" style="color:#fca5a5;">Delete</button>
          </div>
        </div>`;
      })
      .join("");

    wrap.querySelectorAll("[data-lead-status]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        await window.AKSStore.updateLeadStatus(sel.getAttribute("data-lead-status"), sel.value);
        renderLeads();
        showToast("Lead status updated");
      });
    });

    wrap.querySelectorAll("[data-del-lead]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this lead?")) return;
        await window.AKSStore.deleteLead(btn.getAttribute("data-del-lead"));
        renderLeads();
        showToast("Lead deleted");
      });
    });
  }

  // --------------------------------------------------------------------------
  // Enter Dashboard & Bind Admin Events
  // --------------------------------------------------------------------------
  async function enterDashboard() {
    $("adminLoginView").style.display = "none";
    $("adminDashboardView").style.display = "block";
    $("storageStatusBadge").textContent = window.AKSStore.isFirebaseConfigured
      ? "Storage: Live Firebase Firestore + Local Sync"
      : "Storage: Local Sync + Exportable data.json (Add Firebase keys in firebase-config.js for cloud sync)";

    const loaded = await window.AKSStore.loadSiteData();
    state = loaded.data;
    populateBrandForm();
    renderAdminVentures();
    await renderLeads();
  }

  function bindAdminEvents() {
    // Tabs
    document.querySelectorAll(".admin-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".admin-panel-section").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        $(tab.getAttribute("data-tab")).classList.add("active");
      });
    });

    // Save All
    $("saveAllBtn").addEventListener("click", () => persistAll("All settings saved"));

    // Logo size live label
    $("logoSizeRange").addEventListener("input", () => {
      $("logoSizeVal").textContent = `${$("logoSizeRange").value}px`;
    });

    // Direct Image Uploads (Logo, Hero BG, About Photo, Venture Photo)
    $("logoUploadInput").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      state.site.logoDataUrl = await compressImage(file, 560, 0.88, true);
      setPreview("logoPreviewBox", state.site.logoDataUrl, "Default SVG");
      showToast("Logo ready — click Save All Changes");
    });
    $("clearLogoBtn").addEventListener("click", () => {
      state.site.logoDataUrl = "";
      $("logoUploadInput").value = "";
      setPreview("logoPreviewBox", "", "Default SVG");
    });

    $("heroBgUploadInput").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      state.site.heroBgDataUrl = await compressImage(file, 1280, 0.72, false);
      setPreview("heroBgPreviewBox", state.site.heroBgDataUrl, "None");
      showToast("Hero photo ready — click Save All Changes");
    });
    $("clearHeroBgBtn").addEventListener("click", () => {
      state.site.heroBgDataUrl = "";
      $("heroBgUploadInput").value = "";
      setPreview("heroBgPreviewBox", "", "None");
    });

    $("aboutImgUploadInput").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      state.site.aboutImageDataUrl = await compressImage(file, 960, 0.78, false);
      setPreview("aboutImgPreviewBox", state.site.aboutImageDataUrl, "None");
      showToast("About photo ready — click Save All Changes");
    });
    $("clearAboutImgBtn").addEventListener("click", () => {
      state.site.aboutImageDataUrl = "";
      $("aboutImgUploadInput").value = "";
      setPreview("aboutImgPreviewBox", "", "None");
    });

    $("vImgUploadInput").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const compressed = await compressImage(file, 840, 0.78, false);
      $("vImageUrl").value = compressed;
      setPreview("vImgPreviewBox", compressed, "Monogram");
    });

    // Venture Form Submit
    $("ventureEditorForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const idx = Number($("vEditIndex").value);
      const name = $("vName").value.trim();
      const item = {
        id: idx >= 0 ? state.ventures[idx].id : name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-3),
        name,
        tagline: $("vTagline").value.trim(),
        category: $("vCategory").value,
        badge: $("vBadge").value.trim() || "AKS Empire Venture",
        url: $("vUrl").value.trim(),
        monogram: ($("vMonogram").value.trim() || name.slice(0, 2)).toUpperCase(),
        imageUrl: $("vImageUrl").value.trim(),
        description: $("vDesc").value.trim(),
        highlights: $("vHighlights")
          .value.split(",")
          .map((x) => x.trim())
          .filter(Boolean)
      };

      if (idx >= 0) {
        state.ventures[idx] = item;
      } else {
        state.ventures.push(item);
      }

      renderAdminVentures();
      resetVentureForm();
      await persistAll("Venture saved");
    });
    $("vCancelEditBtn").addEventListener("click", resetVentureForm);

    // Leads Refresh
    $("refreshLeadsBtn").addEventListener("click", async () => {
      await renderLeads();
      showToast("Leads refreshed");
    });

    // Export updated data.json
    $("exportJsonBtn").addEventListener("click", () => {
      collectBrandForm();
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "data.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Updated data.json downloaded!");
    });

    // Import data.json
    $("importJsonInput").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        state = Object.assign({}, state, parsed);
        populateBrandForm();
        renderAdminVentures();
        await persistAll("data.json imported");
      } catch (_) {
        alert("Invalid JSON file.");
      }
    });

    // Reset Defaults
    $("resetDefaultsBtn").addEventListener("click", async () => {
      if (!confirm("Reset all site text, logos, and ventures back to default?")) return;
      state = await window.AKSStore.resetToDefaults();
      populateBrandForm();
      renderAdminVentures();
      showToast("Reset to default data");
    });

    // Logout
    $("logoutBtn").addEventListener("click", async () => {
      sessionStorage.removeItem("aks_admin_unlocked");
      if (window.AKSStore.auth) {
        try { await window.AKSStore.auth.signOut(); } catch (_) {}
      }
      location.reload();
    });
  }

  // --------------------------------------------------------------------------
  // Auth Boot
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    bindAdminEvents();

    if (window.AKSStore.isFirebaseConfigured && window.AKSStore.auth) {
      $("firebaseLoginForm").style.display = "block";
      $("pinLoginForm").style.display = "none";
      $("authModeHint").textContent = "Sign in with your Firebase Admin Email & Password";

      window.AKSStore.auth.onAuthStateChanged((user) => {
        if (user) enterDashboard();
      });

      $("firebaseLoginForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        $("loginError").textContent = "";
        try {
          await window.AKSStore.auth.signInWithEmailAndPassword(
            $("adminEmail").value.trim(),
            $("adminPassword").value
          );
        } catch (err) {
          $("loginError").textContent = err.message;
        }
      });
    } else {
      $("authModeHint").textContent = "Local Admin Mode (Add Firebase keys in firebase-config.js for Email/Password Auth)";
      if (sessionStorage.getItem("aks_admin_unlocked") === "1") {
        enterDashboard();
      }
      $("pinLoginForm").addEventListener("submit", (e) => {
        e.preventDefault();
        if ($("adminPin").value.trim() === window.AKS_STORAGE_KEYS.ADMIN_PIN) {
          sessionStorage.setItem("aks_admin_unlocked", "1");
          enterDashboard();
        } else {
          $("loginError").textContent = "Incorrect PIN. Default PIN is 2026.";
        }
      });
    }
  });
})();
