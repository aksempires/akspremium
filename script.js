// ============================================================================
// AKS EMPIRE — Customer-Facing Application Script (script.js)
// Strictly Customer-Facing: Zero Admin UI or Admin Hooks
// ============================================================================

(function () {
  let appData = null;
  let activeCategory = "All";
  let activeLayout = "grid";

  const $ = (id) => document.getElementById(id);

  function waLink(phone, text) {
    const num = (phone || "917804872610").replace(/[^0-9]/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --------------------------------------------------------------------------
  // Theme Management (4 Live Luxury Themes)
  // --------------------------------------------------------------------------
  function applyTheme(themeName, persist = false) {
    const valid = ["obsidian-gold", "royal-emerald", "midnight-sapphire", "velvet-bronze"];
    const next = valid.includes(themeName) ? themeName : "obsidian-gold";
    document.documentElement.setAttribute("data-theme", next);
    if (persist) {
      try {
        localStorage.setItem(window.AKS_STORAGE_KEYS.THEME, next);
      } catch (_) {}
    }
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-theme") === next);
    });
  }

  // --------------------------------------------------------------------------
  // Render Site Content (Brand, Floating Logo, Stats, About, Contact, Footer)
  // --------------------------------------------------------------------------
  function renderSite() {
    const s = appData.site;
    const savedTheme = localStorage.getItem(window.AKS_STORAGE_KEYS.THEME);
    applyTheme(savedTheme || s.theme || "obsidian-gold", false);

    document.title = `${s.brandName} — ${s.tagline}`;
    $("headerBrandName").textContent = s.brandName;
    $("headerDomain").textContent = s.domain;
    $("heroBadge").textContent = s.heroBadge;
    $("heroMotto").textContent = s.tagline;
    $("heroTitle").textContent = s.heroTitle;
    $("heroSubtitle").textContent = s.heroSubtitle;

    // Ticker (duplicated for seamless infinite marquee)
    const msg = escapeHtml(s.announcement);
    $("tickerTrack").innerHTML = `
      <span class="ticker-item"><span class="ticker-dot"></span>${msg}</span>
      <span class="ticker-item"><span class="ticker-dot"></span>${msg}</span>
      <span class="ticker-item"><span class="ticker-dot"></span>${msg}</span>
      <span class="ticker-item"><span class="ticker-dot"></span>${msg}</span>
    `;

    // Large Floating Hero Logo & Header Mini Logo
    const size = Number(s.logoSize) || 156;
    $("floatingLogoStage").style.setProperty("--hero-logo-size", `${size}px`);
    const logoBox = $("floatingLogoBox");
    logoBox.className = `floating-logo-box ${s.logoStyle === "transparent" ? "style-transparent" : "style-medallion"}`;

    if (s.logoDataUrl) {
      logoBox.innerHTML = `<img src="${escapeHtml(s.logoDataUrl)}" alt="${escapeHtml(s.brandName)} Logo" />`;
      $("headerMiniLogo").innerHTML = `<img src="${escapeHtml(s.logoDataUrl)}" alt="${escapeHtml(s.brandName)}" />`;
    }

    // Optional Hero Background Photo
    $("heroBgPhoto").style.backgroundImage = s.heroBgDataUrl ? `url("${s.heroBgDataUrl}")` : "none";

    // Stats Grid
    $("statsGrid").innerHTML = (s.stats || [])
      .map(
        (st) => `
      <div class="stat-card">
        <div class="stat-value text-gold-gradient font-display">${escapeHtml(st.value)}</div>
        <div class="stat-label">${escapeHtml(st.label)}</div>
      </div>`
      )
      .join("");

    // About Section
    $("aboutTitle").textContent = s.aboutTitle;
    $("aboutText").textContent = s.aboutText;
    $("founderName").textContent = s.founderName;
    $("founderRole").textContent = s.founderRole;

    if (s.aboutImageDataUrl) {
      $("aboutVisual").innerHTML = `<img src="${escapeHtml(s.aboutImageDataUrl)}" alt="About ${escapeHtml(s.brandName)}" />`;
    } else {
      $("aboutVisual").innerHTML = `
        <div class="about-fallback-card">
          <div>
            <div class="section-eyebrow">Headquarters</div>
            <h3 class="font-display text-gold-gradient" style="font-size:1.75rem;">${escapeHtml(s.brandName)}</h3>
            <p style="color:var(--text-muted);margin-top:8px;">${escapeHtml(s.address)}</p>
          </div>
          <div style="display:grid;gap:10px;">
            <div class="pillar-item"><strong>Direct WhatsApp Desk</strong>${escapeHtml(s.displayPhone)}</div>
            <div class="pillar-item"><strong>Official Web Hub</strong>${escapeHtml(s.domain)}</div>
          </div>
        </div>
      `;
    }

    // Contact Links
    const generalWa = waLink(s.whatsappNumber, `Namaste ${s.brandName}, mujhe aapki services ke baare mein jaankari chahiye.`);
    $("headerWhatsAppBtn").href = generalWa;
    $("mobileWhatsAppBtn").href = generalWa;
    $("heroWhatsAppBtn").href = generalWa;
    $("contactDirectWa").href = generalWa;
    $("contactDirectCall").href = `tel:${s.displayPhone.replace(/\s+/g, "")}`;
    $("contactAddress").textContent = s.address;
    $("contactPhones").textContent = s.secondaryPhone ? `${s.displayPhone} / ${s.secondaryPhone}` : s.displayPhone;
    $("contactEmail").textContent = `${s.email} • ${s.domain}`;

    // Footer
    $("footerBrand").textContent = s.brandName;
    $("footerTagline").textContent = `${s.tagline}. Serving Govindgarh, Rewa, and Madhya Pradesh across Mobility, Finance, Tech, and Living.`;
    $("footerAddress").textContent = s.address;
    $("footerWaLink").href = generalWa;
    $("footerWaLink").textContent = `WhatsApp: ${s.displayPhone}`;
    $("copyrightBrand").textContent = s.brandName;
    $("copyrightYear").textContent = new Date().getFullYear();

    // Venture Dropdown in Lead Form & Footer Links
    $("leadVenture").innerHTML =
      `<option value="General Inquiry">General Inquiry — AKS Empire</option>` +
      appData.ventures
        .map((v) => `<option value="${escapeHtml(v.name)}">${escapeHtml(v.name)} — ${escapeHtml(v.tagline)}</option>`)
        .join("");

    $("footerVentureLinks").innerHTML = appData.ventures
      .map(
        (v) =>
          `<a href="${escapeHtml(v.url)}" target="_blank" rel="noopener">${escapeHtml(v.name)}</a>`
      )
      .join("");

    // Chatbot title
    $("chatBotTitle").textContent = (appData.aiConfig && appData.aiConfig.assistantName) || "AKS Assistant";
  }

  // --------------------------------------------------------------------------
  // Render Ventures + 3D Mouse-Tracking Spotlight Tilt
  // --------------------------------------------------------------------------
  function renderVentures() {
    const grid = $("venturesGrid");
    grid.classList.toggle("bento-mode", activeLayout === "bento");

    const list =
      activeCategory === "All"
        ? appData.ventures
        : appData.ventures.filter((v) => (v.category || "").toLowerCase() === activeCategory.toLowerCase());

    if (!list.length) {
      grid.innerHTML = `<div class="glass-panel" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No ventures found in this category.</div>`;
      return;
    }

    const waNum = appData.site.whatsappNumber;
    grid.innerHTML = list
      .map((v) => {
        const ventureWa = waLink(waNum, `Namaste AKS Empire! Mujhe *${v.name}* (${v.tagline}) ke baare mein jaankari chahiye.`);
        const mediaHtml = v.imageUrl
          ? `<img src="${escapeHtml(v.imageUrl)}" alt="${escapeHtml(v.name)}" loading="lazy" />`
          : `<div class="venture-monogram font-display">${escapeHtml(v.monogram || v.name.slice(0, 2).toUpperCase())}</div>`;

        return `
        <article class="venture-card" data-venture-id="${escapeHtml(v.id)}">
          <div class="venture-media">
            <span class="venture-cat-chip">${escapeHtml(v.category)}</span>
            ${mediaHtml}
          </div>
          <div class="venture-body">
            <div class="venture-sub-badge">${escapeHtml(v.badge || "AKS Empire Venture")}</div>
            <h3 class="venture-title font-display">${escapeHtml(v.name)}</h3>
            <div class="venture-tagline">${escapeHtml(v.tagline)}</div>
            <p class="venture-desc">${escapeHtml(v.description)}</p>
            <div class="venture-actions">
              <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener" class="btn btn-gold" data-stop-modal="1">Visit Website</a>
              <a href="${ventureWa}" target="_blank" rel="noopener" class="btn btn-outline" data-stop-modal="1">WhatsApp</a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    // Bind 3D tilt + spotlight glow + quick preview modal
    grid.querySelectorAll(".venture-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });

      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-modal]")) return;
        const vId = card.getAttribute("data-venture-id");
        const found = appData.ventures.find((item) => item.id === vId);
        if (found) openVentureModal(found);
      });
    });
  }

  function openVentureModal(v) {
    const hero = $("modalHero");
    hero.innerHTML =
      (v.imageUrl
        ? `<img src="${escapeHtml(v.imageUrl)}" alt="${escapeHtml(v.name)}" />`
        : `<div class="venture-monogram font-display" style="width:96px;height:96px;font-size:2rem;">${escapeHtml(v.monogram || v.name.slice(0, 2).toUpperCase())}</div>`) +
      `<button class="modal-close" id="modalCloseBtn" aria-label="Close">&times;</button>`;

    $("modalBadge").textContent = `${v.badge || "AKS Empire Venture"} • ${v.category}`;
    $("modalTitle").textContent = v.name;
    $("modalTagline").textContent = v.tagline;
    $("modalDesc").textContent = v.description;
    $("modalHighlights").innerHTML = (v.highlights || [])
      .map((h) => `<li><span class="highlight-dot"></span>${escapeHtml(h)}</li>`)
      .join("");
    $("modalVisitBtn").href = v.url;
    $("modalWaBtn").href = waLink(
      appData.site.whatsappNumber,
      `Namaste AKS Empire! Mujhe *${v.name}* (${v.tagline}) ke baare mein details chahiye.`
    );

    $("ventureModal").classList.add("open");
    $("modalCloseBtn").addEventListener("click", closeVentureModal);
  }

  function closeVentureModal() {
    $("ventureModal").classList.remove("open");
  }

  // --------------------------------------------------------------------------
  // 60fps Gold Particle Constellation Canvas
  // --------------------------------------------------------------------------
  function startParticles() {
    const canvas = $("particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      const parent = canvas.parentElement;
      width = canvas.width = parent.offsetWidth;
      height = canvas.height = parent.offsetHeight;
      const count = Math.min(62, Math.max(24, Math.floor(width / 22)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1
      }));
    }

    function accentRgb() {
      return getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "212, 175, 55";
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const rgb = accentRgb();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.65)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 118) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 118) * 0.22})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${rgb}, ${(1 - mDist / 130) * 0.42})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -999;
      mouse.y = -999;
    });

    resize();
    tick();
  }

  // --------------------------------------------------------------------------
  // Scroll Reveal Observer (with mobile safety fallback)
  // --------------------------------------------------------------------------
  function initReveal() {
    const items = document.querySelectorAll(".reveal-item");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => obs.observe(el));
    setTimeout(() => items.forEach((el) => el.classList.add("visible")), 1400);
  }

  // --------------------------------------------------------------------------
  // AKS Assistant AI Chatbot (Smart Multilingual Fallback + Optional Gemini API)
  // --------------------------------------------------------------------------
  function appendChatMessage(role, text, links = []) {
    const box = $("chatMessages");
    const div = document.createElement("div");
    div.className = `chat-bubble ${role}`;
    div.textContent = text;

    if (links.length) {
      const linkRow = document.createElement("div");
      linkRow.className = "chat-quick-links";
      links.forEach((lnk) => {
        const a = document.createElement("a");
        a.className = "chat-chip-link";
        a.href = lnk.href;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = lnk.label;
        linkRow.appendChild(a);
      });
      div.appendChild(linkRow);
    }
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function smartFallbackReply(query) {
    const q = query.toLowerCase();
    const s = appData.site;
    const generalWa = waLink(s.whatsappNumber, `Namaste AKS Empire, mera sawal hai: ${query}`);

    // Check matching venture
    for (const v of appData.ventures) {
      const keys = [v.name.toLowerCase(), v.category.toLowerCase(), ...v.tagline.toLowerCase().split(/\W+/)];
      const extraMap = {
        safar: ["cab", "taxi", "car", "rental", "innova", "scorpio", "trip", "tour", "wedding", "gaadi", "booking"],
        solvia: ["online", "form", "document", "pan", "csc", "portal"],
        kreon: ["website", "web", "app", "logo", "qr", "menu", "tech", "design", "banner"],
        artham: ["insurance", "loan", "invest", "bima", "policy", "finance"],
        roomzy: ["room", "pg", "rent", "flat", "stay", "kiraya"],
        homecraft: ["home", "cleaning", "repair", "lifestyle", "maintenance"]
      };
      const allKeys = keys.concat(extraMap[v.id] || []);
      if (allKeys.some((k) => k.length > 2 && q.includes(k))) {
        return {
          text: `${v.name} — ${v.tagline}
${v.description}

Aap seedha website visit kar sakte hain ya WhatsApp par turant booking/details le sakte hain.`,
          links: [
            { label: `Visit ${v.name}`, href: v.url },
            { label: "WhatsApp Inquiry", href: waLink(s.whatsappNumber, `Namaste! Mujhe ${v.name} ke baare mein jaankari chahiye.`) }
          ]
        };
      }
    }

    if (q.includes("address") || q.includes("location") || q.includes("rewa") || q.includes("govindgarh") || q.includes("contact") || q.includes("number") || q.includes("phone")) {
      return {
        text: `AKS Empire Office:
${s.address}

WhatsApp / Call: ${s.displayPhone}
Website: ${s.domain}`,
        links: [{ label: "Chat on WhatsApp", href: generalWa }]
      };
    }

    if (q.includes("hello") || q.includes("hi") || q.includes("namaste") || q.includes("hii")) {
      return {
        text: `Namaste! AKS Empire mein aapka swagat hai. Humare paas ${appData.ventures.map((v) => v.name).join(", ")} services uplabdh hain. Aapko kis service ki jaankari chahiye?`,
        links: [{ label: "WhatsApp Desk", href: generalWa }]
      };
    }

    return {
      text: `AKS Empire Govindgarh, Rewa (M.P.) mein 6 flagship ventures chalata hai: ${appData.ventures.map((v) => `${v.name} (${v.tagline})`).join(", ")}.

Direct sahayata ke liye WhatsApp par message bhejein.`,
      links: [{ label: "Connect on WhatsApp", href: generalWa }]
    };
  }

  async function askAssistant(promptText) {
    const ai = appData.aiConfig || {};
    const sysPrompt = `You are ${ai.assistantName || "AKS Assistant"}, concise helpful concierge for AKS Empire (${appData.site.domain}), located in ${appData.site.address}, WhatsApp ${appData.site.displayPhone}. Reply in the same language as the user (Hindi, Hinglish, or English). Ventures: ${appData.ventures.map((v) => `${v.name}: ${v.tagline} (${v.url})`).join("; ")}. Keep answers under 4 short lines.`;

    // Option 1: Cloudflare Worker Proxy (recommended for production)
    if (ai.proxyUrl) {
      try {
        const res = await fetch(ai.proxyUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: promptText, systemInstruction: sysPrompt })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.reply) return { text: data.reply, links: [] };
        }
      } catch (_) {}
    }

    // Option 2: Direct Gemini API key (configured from admin.html for testing)
    if (ai.geminiApiKey) {
      try {
        const model = ai.geminiModel || "gemini-2.5-flash";
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(ai.geminiApiKey)}`;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: sysPrompt }] },
            contents: [{ role: "user", parts: [{ text: promptText }] }]
          })
        });
        if (res.ok) {
          const json = await res.json();
          const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) return { text: reply.trim(), links: [] };
        }
      } catch (_) {}
    }

    // Built-in zero-cost smart responder
    return smartFallbackReply(promptText);
  }

  // --------------------------------------------------------------------------
  // Event Bindings & Boot
  // --------------------------------------------------------------------------
  function bindEvents() {
    window.addEventListener("scroll", () => {
      $("siteHeader").classList.toggle("scrolled", window.scrollY > 18);
    });

    // Theme menu
    $("themeToggleBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      $("themeMenu").classList.toggle("open");
    });
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.getAttribute("data-set-theme"), true);
        $("themeMenu").classList.remove("open");
      });
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#themeMenu") && !e.target.closest("#themeToggleBtn")) {
        $("themeMenu").classList.remove("open");
      }
    });

    // Mobile drawer
    $("mobileMenuBtn").addEventListener("click", () => {
      $("mobileDrawer").classList.toggle("open");
    });
    $("mobileDrawer").querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => $("mobileDrawer").classList.remove("open"));
    });

    // Category Filters
    $("categoryFilters").querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("categoryFilters").querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.getAttribute("data-category");
        renderVentures();
      });
    });

    // Grid / Bento Layout Switcher
    document.querySelectorAll(".layout-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".layout-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeLayout = btn.getAttribute("data-layout");
        renderVentures();
      });
    });

    // Modal backdrop close
    $("ventureModal").addEventListener("click", (e) => {
      if (e.target === $("ventureModal")) closeVentureModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeVentureModal();
    });

    // Lead Form Submit
    $("leadForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("leadName").value.trim();
      const phone = $("leadPhone").value.trim();
      const venture = $("leadVenture").value;
      const message = $("leadMessage").value.trim();
      if (!name || !phone || !message) return;

      await window.AKSStore.addLead({ name, phone, venture, message });

      const waMsg = `Namaste AKS Empire!
Name: ${name}
Phone: ${phone}
Venture: ${venture}
Requirement: ${message}`;
      $("leadWhatsAppHandoff").href = waLink(appData.site.whatsappNumber, waMsg);
      $("leadFeedback").classList.add("show");
      $("leadForm").reset();
    });

    // Chatbot UI
    $("chatFab").addEventListener("click", () => {
      $("chatWindow").classList.toggle("open");
    });
    $("chatCloseBtn").addEventListener("click", () => {
      $("chatWindow").classList.remove("open");
    });

    document.querySelectorAll(".chat-suggest-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-prompt");
        $("chatInput").value = text;
        $("chatForm").dispatchEvent(new Event("submit"));
      });
    });

    $("chatForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = $("chatInput");
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      appendChatMessage("user", text);
      const reply = await askAssistant(text);
      appendChatMessage("bot", reply.text, reply.links);
    });
  }

  async function boot() {
    const res = await window.AKSStore.loadSiteData();
    appData = res.data;
    renderSite();
    renderVentures();
    bindEvents();
    startParticles();
    initReveal();

    const welcome =
      (appData.aiConfig && appData.aiConfig.welcomeMessage) ||
      "Namaste! Main AKS Assistant hoon. Aap kisi bhi AKS Empire venture ke baare mein pooch sakte hain.";
    appendChatMessage("bot", welcome);
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
