/* ==========================================================================
   Ankit Yadav — Interactive Portfolio & Scholarly Record Scripts
   Pure vanilla JS, zero external dependencies.
   ========================================================================== */

const CITATIONS = {
  rasuwa2026: {
    title: "Lessons from the 2026 Rasuwa episode for the Garhwal Himalaya, Uttarakhand",
    apa: "Kumar, V., Sinha, R., Sinclair, H., & Yadav, A. (2026, October). Lessons from the 2026 Rasuwa episode for the Garhwal Himalaya, Uttarakhand. Current Science. https://www.researchgate.net/publication/415460599_Lessons_from_the_2026_Rasuwa_episode_for_the_Garhwal_Himalaya_Uttarakhand",
    bib: `@article{kumar2026rasuwa,
  author  = {Kumar, Vipin and Sinha, Rajiv and Sinclair, Hugh and Yadav, Ankit},
  title   = {Lessons from the 2026 Rasuwa episode for the Garhwal Himalaya, Uttarakhand},
  journal = {Current Science},
  year    = {2026},
  month   = oct,
  url     = {https://www.researchgate.net/publication/415460599_Lessons_from_the_2026_Rasuwa_episode_for_the_Garhwal_Himalaya_Uttarakhand}
}`
  },
  dharali2026: {
    title: "Pre-event Sediment-Connectivity Conditions along the 2025 Dharali Debris-Flow Pathway",
    apa: "Umrani, F. I., Devrani, R., Yadav, A., & Sinha, R. (2026, November). Pre-event Sediment-Connectivity Conditions along the 2025 Dharali Debris-Flow Pathway and Their Implications for Hazard Assessment [Conference paper]. ResearchGate. https://www.researchgate.net/publication/417586574_Pre-event_Sediment-Connectivity_Conditions_along_the_2025_Dharali_Debris-_Flow_Pathway_and_Their_Implications_for_Hazard_Assessment",
    bib: `@inproceedings{umrani2026dharali,
  author = {Umrani, Faisal Imam and Devrani, Rahul and Yadav, Ankit and Sinha, Rajiv},
  title  = {Pre-event Sediment-Connectivity Conditions along the 2025 Dharali Debris-Flow Pathway and Their Implications for Hazard Assessment},
  year   = {2026},
  month  = nov,
  note   = {Conference Paper},
  url    = {https://www.researchgate.net/publication/417586574_Pre-event_Sediment-Connectivity_Conditions_along_the_2025_Dharali_Debris-_Flow_Pathway_and_Their_Implications_for_Hazard_Assessment}
}`
  },
  alaknanda2026: {
    title: "Cascading Landslide-Sediment Hazards in the Alaknanda Basin",
    apa: "Yadav, A., & Sinha, R. (2026, November). Cascading Landslide-Sediment Hazards in the Alaknanda Basin: Sediment Connectivity, Process Interactions, and Future Climate Risk [Conference paper]. ResearchGate. https://www.researchgate.net/publication/419113606_Cascading_Landslide-Sediment_Hazards_in_the_Alaknanda_Basin_Sediment_Connectivity_Process_Interactions_and_Future_Climate_Risk",
    bib: `@inproceedings{yadav2026alaknanda,
  author = {Yadav, Ankit and Sinha, Rajiv},
  title  = {Cascading Landslide-Sediment Hazards in the Alaknanda Basin: Sediment Connectivity, Process Interactions, and Future Climate Risk},
  year   = {2026},
  month  = nov,
  note   = {Conference Paper},
  url    = {https://www.researchgate.net/publication/419113606_Cascading_Landslide-Sediment_Hazards_in_the_Alaknanda_Basin_Sediment_Connectivity_Process_Interactions_and_Future_Climate_Risk}
}`
  },
  lai2025: {
    title: "Point Cloud Classification and Estimation of Leaf Area Index (LAI) of Croplands",
    apa: "Yadav, A., & Sinha, R. (2025, December). Point Cloud Classification and Estimation of Leaf Area Index (LAI) of Croplands using UAV-based LiDAR datasets [Conference paper]. ResearchGate. https://www.researchgate.net/publication/419115121_Point_Cloud_Classification_and_Estimation_of_Leaf_Area_Index_LAI_of_Croplands_using_UAV-based_LiDAR_datasets",
    bib: `@inproceedings{yadav2025lai,
  author = {Yadav, Ankit and Sinha, Rajiv},
  title  = {Point Cloud Classification and Estimation of Leaf Area Index (LAI) of Croplands using UAV-based LiDAR datasets},
  year   = {2025},
  month  = dec,
  note   = {Conference Paper},
  url    = {https://www.researchgate.net/publication/419115121_Point_Cloud_Classification_and_Estimation_of_Leaf_Area_Index_LAI_of_Croplands_using_UAV-based_LiDAR_datasets}
}`
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || "Copied to clipboard");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(label || "Copied to clipboard");
      } catch {
        showToast("Copy failed — please select manually");
      }
      ta.remove();
    }
  }

  // 3. Theme toggle
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      localStorage.setItem("theme", next);
      if (window.__lidarRedraw) window.__lidarRedraw();
    });
  }

  // 4. Mobile menu
  const menuBtn = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      })
    );
  }

  // 5. Scroll progress & sticky header shadow
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const onScroll = () => {
    const sy = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", sy > 12);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (sy / max) * 100) : 0;
      progress.style.width = `${pct}%`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 6. Animate readership bars cleanly on load
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.querySelectorAll(".reads-fill").forEach((bar) => {
        const target = bar.getAttribute("data-pct");
        if (target) bar.style.width = `${target}%`;
      });
    }, 80);
  });

  // 7. Inline copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy");
      if (val) copyText(val, `Copied ${val}`);
    });
  });

  // 8. Citation / BibTeX modal
  const citeModal = document.getElementById("citeModal");
  const citeTitle = document.getElementById("citeModalTitle");
  const citeApa = document.getElementById("citeApaText");
  const citeBib = document.getElementById("citeBibText");
  const closeCite = document.getElementById("closeCite");
  const copyApaBtn = document.getElementById("copyApaBtn");
  const copyBibBtn = document.getElementById("copyBibBtn");
  let activeCite = null;

  function openCiteModal(id) {
    const entry = CITATIONS[id];
    if (!entry || !citeModal) return;
    activeCite = entry;
    citeTitle.textContent = "Cite Publication";
    citeApa.textContent = entry.apa;
    citeBib.textContent = entry.bib;
    citeModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCiteModal() {
    if (!citeModal) return;
    citeModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".js-cite").forEach((btn) => {
    btn.addEventListener("click", () => openCiteModal(btn.getAttribute("data-cite")));
  });
  if (closeCite) closeCite.addEventListener("click", closeCiteModal);
  if (citeModal) {
    citeModal.addEventListener("click", (e) => {
      if (e.target === citeModal) closeCiteModal();
    });
  }
  if (copyApaBtn) {
    copyApaBtn.addEventListener("click", () => activeCite && copyText(activeCite.apa, "Reference copied"));
  }
  if (copyBibBtn) {
    copyBibBtn.addEventListener("click", () => activeCite && copyText(activeCite.bib, "BibTeX copied"));
  }

  // 9. Figure Lightbox Modal
  const lbModal = document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  const closeLb = document.getElementById("closeLightbox");

  function openLightbox(src, alt, caption) {
    if (!lbModal || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = alt || "";
    if (lbCap) lbCap.textContent = caption || alt || "";
    lbModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lbModal) return;
    lbModal.classList.remove("open");
    document.body.style.overflow = "";
  }
  document.querySelectorAll(".js-zoom").forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(img.src, img.alt, img.getAttribute("data-caption"));
    });
  });
  if (closeLb) closeLb.addEventListener("click", closeLightbox);
  if (lbModal) {
    lbModal.addEventListener("click", (e) => {
      if (e.target === lbModal) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCiteModal();
      closeLightbox();
    }
  });

  // 10. Project Filters (index.html)
  const projFilters = document.getElementById("projectFilters");
  const projGrid = document.getElementById("projectGrid");
  const projCount = document.getElementById("projectCount");
  if (projFilters && projGrid) {
    const cards = Array.from(projGrid.querySelectorAll(".proj"));
    projFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      const filter = btn.getAttribute("data-filter");
      projFilters.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      let shown = 0;
      cards.forEach((card) => {
        const cats = (card.getAttribute("data-cat") || "").split(/\s+/);
        const match = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) {
          shown++;
          card.classList.add("visible");
        }
      });
      if (projCount) {
        projCount.textContent = filter === "all" ? `${cards.length} projects` : `${shown} of ${cards.length} projects`;
      }
    });
  }

  // 11. Publication Filters + Live Search (about.html)
  const pubFilters = document.getElementById("pubFilters");
  const pubSearch = document.getElementById("pubSearch");
  const pubList = document.getElementById("pubList");
  const pubEmpty = document.getElementById("pubEmpty");
  if (pubList) {
    const items = Array.from(pubList.querySelectorAll(".pub-item"));
    let currentFilter = "all";
    let currentQuery = "";

    function applyPubFilter() {
      const q = currentQuery.trim().toLowerCase();
      let shown = 0;
      items.forEach((item) => {
        const types = (item.getAttribute("data-types") || "").split(/\s+/);
        const typeMatch = currentFilter === "all" || types.includes(currentFilter);
        const textMatch = !q || item.textContent.toLowerCase().includes(q);
        const show = typeMatch && textMatch;
        item.classList.toggle("is-hidden", !show);
        if (show) {
          shown++;
          item.classList.add("visible");
        }
      });
      if (pubEmpty) pubEmpty.hidden = shown > 0;
    }

    if (pubFilters) {
      pubFilters.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        currentFilter = btn.getAttribute("data-pub-filter") || "all";
        pubFilters.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
        applyPubFilter();
      });
    }
    if (pubSearch) {
      pubSearch.addEventListener("input", () => {
        currentQuery = pubSearch.value;
        applyPubFilter();
      });
    }
  }

  // 12. Talks Filter (about.html)
  const talkFilters = document.getElementById("talkFilters");
  const talkList = document.getElementById("talkList");
  if (talkFilters && talkList) {
    const talks = Array.from(talkList.querySelectorAll(".talk"));
    talkFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      const filter = btn.getAttribute("data-talk-filter") || "all";
      talkFilters.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      talks.forEach((talk) => {
        const t = talk.getAttribute("data-talk-type");
        const show = filter === "all" || t === filter;
        talk.classList.toggle("is-hidden", !show);
        if (show) talk.classList.add("visible");
      });
    });
  }

  // 13. Dual-mode Hero Viewer Tabs (index.html)
  const viewerTabs = document.querySelectorAll(".viewer-tab");
  const paneInteractive = document.getElementById("paneInteractive");
  const paneSchematic = document.getElementById("paneSchematic");
  const rampControls = document.getElementById("rampControls");
  const viewerActionHint = document.getElementById("viewerActionHint");

  viewerTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.getAttribute("data-viewer");
      viewerTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      const isInteractive = mode === "interactive";
      if (paneInteractive) paneInteractive.hidden = !isInteractive;
      if (paneSchematic) paneSchematic.hidden = isInteractive;
      if (rampControls) rampControls.style.visibility = isInteractive ? "visible" : "hidden";
      if (viewerActionHint) viewerActionHint.textContent = isInteractive ? "Drag / scroll" : "Click to zoom";
      if (isInteractive && window.__lidarRedraw) window.__lidarRedraw();
    });
  });

  // 14. Interactive 3D Himalayan UAV-LiDAR Point Cloud Explorer
  initLidarCanvas();
});

function initLidarCanvas() {
  const canvas = document.getElementById("lidarCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const legendBar = document.getElementById("legendBar");
  const hudStats = document.getElementById("hudStats");

  // Deterministic pseudo-random helper for reproducible terrain
  function hash2(x, y) {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }
  function valueNoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }
  function fbm(x, y) {
    let v = 0, amp = 0.52, freq = 1;
    for (let i = 0; i < 4; i++) {
      v += amp * valueNoise(x * freq, y * freq);
      freq *= 2.08;
      amp *= 0.48;
    }
    return v;
  }

  // Build Himalayan valley heightfield + point cloud
  const N = 72; // 72x72 = 5,184 terrain points + ~450 canopy scatter points
  const gridH = [];
  function terrainHeight(nx, nz) {
    // Winding river valley running roughly diagonally along z
    const meander = 0.14 * Math.sin(nz * Math.PI * 1.65) + 0.05 * Math.cos(nz * Math.PI * 3.1);
    const distFromRiver = Math.abs(nx - meander);
    const gorge = Math.pow(Math.min(1, distFromRiver * 1.45), 1.38) * 0.85;
    const ridgeNoise = fbm((nx + 2.3) * 2.4, (nz + 1.7) * 2.4);
    const detail = Math.abs(fbm((nx + 5.1) * 4.5, (nz + 3.2) * 4.5) - 0.5) * 0.34;
    const downstreamTilt = (0.5 - nz) * 0.24;
    return Math.max(0.02, gorge * (0.65 + 0.62 * ridgeNoise) + detail + downstreamTilt * 0.5 + 0.08);
  }

  let minH = Infinity, maxH = -Infinity;
  for (let j = 0; j < N; j++) {
    const row = [];
    const nz = j / (N - 1) - 0.5;
    for (let i = 0; i < N; i++) {
      const nx = i / (N - 1) - 0.5;
      const h = terrainHeight(nx, nz);
      if (h < minH) minH = h;
      if (h > maxH) maxH = h;
      row.push(h);
    }
    gridH.push(row);
  }

  const points = [];
  let maxSlope = 0.001;
  for (let j = 0; j < N; j++) {
    const nz = j / (N - 1) - 0.5;
    for (let i = 0; i < N; i++) {
      const nx = i / (N - 1) - 0.5;
      const h = gridH[j][i];
      const hL = gridH[j][Math.max(0, i - 1)];
      const hR = gridH[j][Math.min(N - 1, i + 1)];
      const hD = gridH[Math.max(0, j - 1)][i];
      const hU = gridH[Math.min(N - 1, j + 1)][i];
      const dx = (hR - hL) * (N * 0.5);
      const dz = (hU - hD) * (N * 0.5);
      const slope = Math.sqrt(dx * dx + dz * dz);
      if (slope > maxSlope) maxSlope = slope;

      const elevNorm = (h - minH) / (maxH - minH);
      const isRiver = elevNorm < 0.14;
      const isVeg = !isRiver && elevNorm < 0.52 && slope < 1.35 && hash2(i * 1.9, j * 2.3) > 0.62;
      points.push({
        x: nx * 2.1,
        y: (elevNorm - 0.36) * 1.15,
        z: nz * 2.1,
        elev: elevNorm,
        slope,
        cls: isRiver ? 0 : isVeg ? 2 : elevNorm > 0.72 ? 3 : 1,
        jitter: hash2(i * 3.1, j * 4.7)
      });

      // Add subtle raised LiDAR canopy returns on vegetated mid-slopes
      if (isVeg && hash2(i * 5.7, j * 1.3) > 0.55) {
        points.push({
          x: nx * 2.1 + (hash2(i, j + 9) - 0.5) * 0.028,
          y: (elevNorm - 0.36) * 1.15 + 0.028 + hash2(i + 4, j) * 0.032,
          z: nz * 2.1 + (hash2(i + 7, j) - 0.5) * 0.028,
          elev: Math.min(1, elevNorm + 0.03),
          slope,
          cls: 2,
          jitter: hash2(i + 12, j + 2)
        });
      }
    }
  }
  points.forEach((p) => { p.slopeNorm = Math.min(1, p.slope / (maxSlope * 0.72)); });

  if (hudStats) {
    hudStats.textContent = `${points.length.toLocaleString()} pts · drag to orbit`;
  }

  // Color ramp interpolation
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpRgb(c1, c2, t) {
    return [
      Math.round(lerp(c1[0], c2[0], t)),
      Math.round(lerp(c1[1], c2[1], t)),
      Math.round(lerp(c1[2], c2[2], t))
    ];
  }
  function multiStop(stops, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const scaled = clamped * (stops.length - 1);
    const idx = Math.min(stops.length - 2, Math.floor(scaled));
    const localT = scaled - idx;
    return lerpRgb(stops[idx], stops[idx + 1], localT);
  }

  const RAMPS = {
    elevation: [
      [15, 37, 68],    // deep valley navy
      [29, 93, 155],   // cobalt
      [15, 118, 110],  // teal
      [101, 163, 13],  // alpine sage
      [217, 119, 6],   // warm ochre ridge
      [234, 224, 204]  // ivory peak
    ],
    slope: [
      [30, 58, 95],    // flat
      [20, 140, 132],  // gentle
      [234, 179, 8],   // moderate
      [220, 76, 46]    // steep scarp
    ],
    class: null
  };

  function getPointColor(p, mode, isDark) {
    if (mode === "elevation") {
      return multiStop(RAMPS.elevation, p.elev);
    }
    if (mode === "slope") {
      return multiStop(RAMPS.slope, p.slopeNorm);
    }
    // LiDAR LAS-like classification
    if (p.cls === 0) return isDark ? [56, 189, 248] : [29, 93, 155];      // Water / channel
    if (p.cls === 2) return isDark ? [52, 211, 153] : [15, 118, 110];     // Vegetation canopy
    if (p.cls === 3) return isDark ? [226, 232, 240] : [148, 163, 184];   // High ridge / snow
    return isDark ? [180, 146, 110] : [132, 108, 86];                     // Bare ground
  }

  let mode = "elevation";
  let yaw = 0.62;
  let pitch = 0.56;
  let zoom = 1.04;
  let dragging = false;
  let lastX = 0, lastY = 0;
  let idleSpin = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastInteraction = 0;

  function updateLegend() {
    if (!legendBar) return;
    if (mode === "elevation") {
      legendBar.style.background = "linear-gradient(90deg, #0f2544, #1d5d9b, #0f766e, #65a30d, #d97706, #eae0cc)";
    } else if (mode === "slope") {
      legendBar.style.background = "linear-gradient(90deg, #1e3a5f, #148c84, #eab308, #dc4c2e)";
    } else {
      legendBar.style.background = "linear-gradient(90deg, #1d5d9b 0 25%, #846c56 25% 50%, #0f766e 50% 75%, #94a3b8 75% 100%)";
    }
  }
  updateLegend();

  document.querySelectorAll(".ramp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.getAttribute("data-ramp") || "elevation";
      document.querySelectorAll(".ramp-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updateLegend();
      draw();
    });
  });

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const w = rect.width;
    const h = rect.height;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    ctx.clearRect(0, 0, w, h);

    // Subtle radial background wash
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.7);
    if (isDark) {
      grad.addColorStop(0, "#14223b");
      grad.addColorStop(1, "#0b1322");
    } else {
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(1, "#f2f6fb");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    const scale = Math.min(w, h) * 0.34 * zoom;
    const cx = w * 0.5;
    const cy = h * 0.52;
    const persp = 4.6;

    function project(x, y, z) {
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;
      const ry = y * cosP - rz * sinP;
      const rz2 = y * sinP + rz * cosP;
      const f = persp / (persp + rz2 + 1.2);
      return [cx + rx * scale * f, cy - ry * scale * f, rz2, f];
    }

    // Draw subtle wireframe bounding base
    const baseY = -0.44;
    const corners = [
      project(-1.05, baseY, -1.05),
      project(1.05, baseY, -1.05),
      project(1.05, baseY, 1.05),
      project(-1.05, baseY, 1.05)
    ];
    ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.22)" : "rgba(15, 37, 68, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(corners[0][0], corners[0][1]);
    for (let k = 1; k < 4; k++) ctx.lineTo(corners[k][0], corners[k][1]);
    ctx.closePath();
    ctx.stroke();

    // Vertical tick rails on corners
    for (let k = 0; k < 4; k++) {
      const bx = k === 1 || k === 2 ? 1.05 : -1.05;
      const bz = k >= 2 ? 1.05 : -1.05;
      const top = project(bx, 0.02, bz);
      ctx.beginPath();
      ctx.moveTo(corners[k][0], corners[k][1]);
      ctx.lineTo(top[0], top[1]);
      ctx.stroke();
    }

    // Project and depth-sort points back-to-front
    const projected = new Array(points.length);
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const pr = project(p.x, p.y, p.z);
      projected[i] = { x: pr[0], y: pr[1], z: pr[2], f: pr[3], p };
    }
    projected.sort((a, b) => b.z - a.z);

    for (let i = 0; i < projected.length; i++) {
      const item = projected[i];
      const [r, g, b] = getPointColor(item.p, mode, isDark);
      const sz = Math.max(1.2, item.f * (item.p.cls === 2 ? 2.45 : 2.15));
      const alpha = Math.max(0.45, Math.min(0.95, 0.52 + item.f * 0.42));
      ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
      ctx.fillRect(item.x - sz * 0.5, item.y - sz * 0.5, sz, sz);
    }
  }

  resize();
  draw();
  window.__lidarRedraw = () => { resize(); draw(); };
  window.addEventListener("resize", () => { resize(); draw(); });

  // Pointer orbit controls
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    lastInteraction = performance.now();
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    yaw += dx * 0.008;
    pitch = Math.max(0.18, Math.min(1.18, pitch + dy * 0.007));
    lastInteraction = performance.now();
    draw();
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoom = Math.max(0.75, Math.min(1.65, zoom - e.deltaY * 0.0009));
      lastInteraction = performance.now();
      draw();
    },
    { passive: false }
  );

  // Subtle ambient rotation when idle
  function tick(now) {
    if (idleSpin && !dragging && !canvas.closest("[hidden]") && now - lastInteraction > 2800) {
      yaw += 0.0022;
      draw();
    }
    requestAnimationFrame(tick);
  }
  if (idleSpin) requestAnimationFrame(tick);
}
