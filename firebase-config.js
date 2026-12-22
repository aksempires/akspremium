// ============================================================================
// AKS EMPIRE — Firebase Configuration & Shared Data Service
// ============================================================================
// Production Setup:
// 1. Go to https://console.firebase.google.com/ -> Create Project
// 2. Add Web App -> Copy your firebaseConfig values below
// 3. Enable Firestore Database & Authentication (Email/Password)
// 4. Until you paste real keys below, the site runs smoothly in Zero-Cost
//    Local + data.json mode automatically.
// ============================================================================

window.AKS_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

window.AKS_STORAGE_KEYS = {
  DATA: "aks_empire_site_data_v3",
  LEADS: "aks_empire_leads_v3",
  THEME: "aks_empire_theme_v3",
  ADMIN_PIN: "2026"
};

window.AKS_DEFAULT_DATA = {
  "site": {
    "brandName": "AKS EMPIRE",
    "domain": "aksempire.com",
    "tagline": "One Empire • Infinite Solutions",
    "announcement": "Welcome to AKS Empire — Govindgarh, Rewa's Multi-Venture Group • Mobility, Finance, Tech & Living Solutions • Direct WhatsApp Support: +91 7804872610",
    "heroBadge": "GOVINDGARH • REWA • MADHYA PRADESH",
    "heroTitle": "Building Trusted Ventures Across Mobility, Finance, Tech & Living",
    "heroSubtitle": "AKS Empire brings together modern digital services, reliable transport, smart financial guidance, and lifestyle solutions under one roof—built for Vindhya and beyond.",
    "theme": "obsidian-gold",
    "logoDataUrl": "",
    "logoStyle": "medallion",
    "logoSize": 156,
    "heroBgDataUrl": "",
    "aboutImageDataUrl": "",
    "aboutTitle": "One Vision. Multiple Everyday Solutions.",
    "aboutText": "Headquartered in Govindgarh, District Rewa (Madhya Pradesh), AKS Empire is a multi-vertical enterprise focused on delivering dependable, transparent, and technology-driven services. From seamless outstation cab bookings and smart digital platforms to online financial facilitation and comfortable living solutions, every venture is designed around real local needs with modern standards.",
    "founderName": "Atul Singh Bahroliya",
    "founderRole": "Founder & Managing Director, AKS Empire",
    "whatsappNumber": "917804872610",
    "displayPhone": "+91 7804872610",
    "secondaryPhone": "+91 9630115035",
    "email": "contact@aksempire.com",
    "address": "Ward No. 09, Govindgarh, District Rewa, Madhya Pradesh, India",
    "stats": [
      {
        "value": "6+",
        "label": "Active Ventures"
      },
      {
        "value": "24/7",
        "label": "WhatsApp Support"
      },
      {
        "value": "100%",
        "label": "Transparent Service"
      },
      {
        "value": "Rewa MP",
        "label": "Regional Hub"
      }
    ]
  },
  "aiConfig": {
    "assistantName": "AKS Assistant",
    "welcomeMessage": "Namaste! Main AKS Assistant hoon. Aap Safar, Solvia, Kreon, Artham, Roomzy ya HomeCraft ke baare mein Hindi, Hinglish ya English mein kuch bhi pooch sakte hain.",
    "proxyUrl": "",
    "geminiApiKey": "",
    "geminiModel": "gemini-2.5-flash"
  },
  "ventures": [
    {
      "id": "safar",
      "name": "Safar",
      "tagline": "Car Rentals & Taxi Services",
      "category": "Mobility",
      "badge": "AKS Lifestyle & Services",
      "description": "Reliable outstation cabs, local rides, wedding luxury cars, and regional pilgrimage tour packages across Rewa, Maihar, Chitrakoot, Prayagraj, Kashi, and Ayodhya.",
      "highlights": [
        "Innova Crysta, Scorpio N & Sedan Fleet",
        "One-Way, Round-Trip & Wedding Cars",
        "Instant WhatsApp Fare & Booking"
      ],
      "url": "https://aksempires.github.io/Safar/",
      "imageUrl": "",
      "monogram": "SF"
    },
    {
      "id": "solvia",
      "name": "Solvia",
      "tagline": "Online • Finance • Services",
      "category": "Finance",
      "badge": "AKS Enterprises",
      "description": "Your one-stop hub for online documentation, digital applications, financial utility support, and streamlined citizen & business services in Govindgarh and Rewa.",
      "highlights": [
        "Fast Online Form & Portal Services",
        "Dedicated Document Checklist Support",
        "Transparent Local Assistance"
      ],
      "url": "https://aksempires.github.io/Solvia/",
      "imageUrl": "",
      "monogram": "SL"
    },
    {
      "id": "kreon",
      "name": "Kreon",
      "tagline": "Smart Tech Solutions",
      "category": "Tech",
      "badge": "AKS Technology",
      "description": "Modern business websites, QR digital ordering menus for restaurants & dhabas, brand identity kits, and custom digital growth tools built for local enterprises.",
      "highlights": [
        "Dynamic Websites & Admin Panels",
        "QR Menu & WhatsApp Ordering Systems",
        "Brand Logos, Banners & Digital Identity"
      ],
      "url": "https://aksempires.github.io/Kreon/",
      "imageUrl": "",
      "monogram": "KR"
    },
    {
      "id": "artham",
      "name": "Artham",
      "tagline": "Insurance, Investments & Loans",
      "category": "Finance",
      "badge": "AKS Financial Services",
      "description": "Structured guidance for personal and business financial protection, vehicle & health insurance, loan assistance, and long-term wealth planning.",
      "highlights": [
        "Motor, Health & Term Insurance",
        "Loan & Financial Documentation Guidance",
        "Personalized Portfolio Support"
      ],
      "url": "https://aksempires.github.io/Artham/",
      "imageUrl": "",
      "monogram": "AR"
    },
    {
      "id": "roomzy",
      "name": "Roomzy",
      "tagline": "Room Rent & PG Services",
      "category": "Living",
      "badge": "AKS Home Connect",
      "description": "Verified rooms, student PGs, and comfortable rental stays tailored for students, working professionals, and families looking for hassle-free accommodation.",
      "highlights": [
        "Verified Rooms & PG Listings",
        "Direct Owner & Support Connect",
        "Budget-Friendly Local Options"
      ],
      "url": "https://aksempires.github.io/Roomzy/",
      "imageUrl": "",
      "monogram": "RM"
    },
    {
      "id": "homecraft",
      "name": "HomeCraft",
      "tagline": "Lifestyle & Home Services",
      "category": "Living",
      "badge": "AKS Lifestyle & Services",
      "description": "Everyday residential maintenance, essential home support, and curated lifestyle services designed to keep your home running smoothly without stress.",
      "highlights": [
        "Trusted Local Home Assistance",
        "Scheduled Maintenance & Support",
        "Quick WhatsApp Service Booking"
      ],
      "url": "https://aksempires.github.io/Homecraft/",
      "imageUrl": "",
      "monogram": "HC"
    }
  ],
  "leads": []
};

(function initAksStore() {
  const cfg = window.AKS_FIREBASE_CONFIG;
  const isFirebaseConfigured = Boolean(cfg && cfg.apiKey && cfg.projectId);
  let db = null;
  let auth = null;

  if (isFirebaseConfigured && typeof firebase !== "undefined") {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(cfg);
      }
      db = firebase.firestore();
      auth = firebase.auth();
    } catch (err) {
      console.warn("Firebase init fallback to local/data.json:", err);
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeWithDefaults(raw) {
    const base = clone(window.AKS_DEFAULT_DATA);
    if (!raw || typeof raw !== "object") return base;
    return {
      site: Object.assign({}, base.site, raw.site || {}),
      aiConfig: Object.assign({}, base.aiConfig, raw.aiConfig || {}),
      ventures: Array.isArray(raw.ventures) && raw.ventures.length ? raw.ventures : base.ventures,
      leads: Array.isArray(raw.leads) ? raw.leads : []
    };
  }

  async function fetchJsonFile() {
    try {
      const res = await fetch("./data.json?v=" + Date.now(), { cache: "no-store" });
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    }
  }

  async function loadSiteData() {
    // 1. Try Firebase Firestore first if configured
    if (db) {
      try {
        const snap = await db.collection("aks_empire").doc("site_data").get();
        if (snap.exists) {
          const merged = mergeWithDefaults(snap.data());
          try {
            localStorage.setItem(window.AKS_STORAGE_KEYS.DATA, JSON.stringify(merged));
          } catch (_) {}
          return { data: merged, source: "firebase" };
        }
      } catch (err) {
        console.warn("Firestore read failed, falling back:", err);
      }
    }

    // 2. Try localStorage (live edits from admin.html on same device)
    try {
      const saved = localStorage.getItem(window.AKS_STORAGE_KEYS.DATA);
      if (saved) {
        return { data: mergeWithDefaults(JSON.parse(saved)), source: "localStorage" };
      }
    } catch (_) {}

    // 3. Try hosted data.json
    const jsonData = await fetchJsonFile();
    if (jsonData) {
      return { data: mergeWithDefaults(jsonData), source: "data.json" };
    }

    // 4. Built-in fallback
    return { data: clone(window.AKS_DEFAULT_DATA), source: "default" };
  }

  async function saveSiteData(payload) {
    const clean = mergeWithDefaults(payload);
    // Keep leads separate in Firestore if needed, store site+ventures+aiConfig
    const siteDoc = {
      site: clean.site,
      aiConfig: clean.aiConfig,
      ventures: clean.ventures,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(window.AKS_STORAGE_KEYS.DATA, JSON.stringify(clean));
    } catch (err) {
      throw new Error("Local storage limit reached. Try uploading smaller images.");
    }

    if (db) {
      await db.collection("aks_empire").doc("site_data").set(siteDoc, { merge: true });
      return { savedTo: "firebase+local" };
    }
    return { savedTo: "local" };
  }

  async function loadLeads() {
    if (db) {
      try {
        const snap = await db.collection("aks_empire_leads").orderBy("createdAt", "desc").get();
        const items = snap.docs.map(d => Object.assign({ id: d.id }, d.data()));
        localStorage.setItem(window.AKS_STORAGE_KEYS.LEADS, JSON.stringify(items));
        return items;
      } catch (err) {
        console.warn("Firestore leads fetch failed, using localStorage:", err);
      }
    }
    try {
      const saved = localStorage.getItem(window.AKS_STORAGE_KEYS.LEADS);
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  }

  async function addLead(lead) {
    const entry = {
      id: "lead_" + Date.now(),
      name: lead.name || "",
      phone: lead.phone || "",
      venture: lead.venture || "General Inquiry",
      message: lead.message || "",
      status: "New",
      createdAt: new Date().toISOString()
    };

    // Always store locally for instant visibility
    const current = await loadLeadsLocalOnly();
    current.unshift(entry);
    try {
      localStorage.setItem(window.AKS_STORAGE_KEYS.LEADS, JSON.stringify(current));
    } catch (_) {}

    if (db) {
      try {
        await db.collection("aks_empire_leads").doc(entry.id).set(entry);
      } catch (err) {
        console.warn("Firestore lead save warning:", err);
      }
    }
    return entry;
  }

  function loadLeadsLocalOnly() {
    try {
      const saved = localStorage.getItem(window.AKS_STORAGE_KEYS.LEADS);
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  }

  async function updateLeadStatus(id, status) {
    const current = loadLeadsLocalOnly().map(item =>
      item.id === id ? Object.assign({}, item, { status }) : item
    );
    localStorage.setItem(window.AKS_STORAGE_KEYS.LEADS, JSON.stringify(current));

    if (db) {
      try {
        await db.collection("aks_empire_leads").doc(id).update({ status });
      } catch (err) {
        console.warn("Firestore lead status update warning:", err);
      }
    }
    return current;
  }

  async function deleteLead(id) {
    const current = loadLeadsLocalOnly().filter(item => item.id !== id);
    localStorage.setItem(window.AKS_STORAGE_KEYS.LEADS, JSON.stringify(current));

    if (db) {
      try {
        await db.collection("aks_empire_leads").doc(id).delete();
      } catch (err) {
        console.warn("Firestore lead delete warning:", err);
      }
    }
    return current;
  }

  window.AKSStore = {
    isFirebaseConfigured,
    db,
    auth,
    loadSiteData,
    saveSiteData,
    loadLeads,
    addLead,
    updateLeadStatus,
    deleteLead,
    resetToDefaults: async function () {
      localStorage.removeItem(window.AKS_STORAGE_KEYS.DATA);
      const fresh = clone(window.AKS_DEFAULT_DATA);
      if (db) {
        await db.collection("aks_empire").doc("site_data").set({
          site: fresh.site,
          aiConfig: fresh.aiConfig,
          ventures: fresh.ventures,
          updatedAt: new Date().toISOString()
        });
      }
      return fresh;
    }
  };
})();
