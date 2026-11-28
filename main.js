document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Theme Toggle with Persistence
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("ay_theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("ay_theme", next);
    });
  }

  // 3. Mobile Menu Toggle
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  // 4. Interactive GeoAI Workbench Tabs
  const wbTabs = document.querySelectorAll(".wb-tab");
  const wbPanes = document.querySelectorAll(".wb-pane");
  wbTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      wbTabs.forEach((t) => t.classList.remove("active"));
      wbPanes.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const targetId = tab.getAttribute("data-tab");
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add("active");
    });
  });

  // 5. Interactive Project Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const categories = card.getAttribute("data-category") || "";
        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 6. Interactive 3D LiDAR Point-Cloud Terrain Mesh Animation
  const canvas = document.getElementById("lidarCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height, t = 0;
    let mouseX = 0.5, mouseY = 0.5;

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    });
    resize();

    const cols = 38;
    const rows = 22;

    const renderPointCloud = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = root.getAttribute("data-theme") !== "light";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / (cols - 1);
          const ny = r / (rows - 1);

          // Elevation surface function simulating Himalayan ridge & valley relief
          const elev =
            Math.sin(nx * 5.2 + t + mouseX * 1.5) * 26 +
            Math.cos(ny * 4.5 - t * 0.8 + mouseY * 1.5) * 22 +
            Math.sin((nx + ny) * 7.0 + t * 0.5) * 10;

          const screenX = nx * width;
          const screenY = ny * height * 0.88 + height * 0.08 - elev;

          // Elevation-based color ramp (Hypsometric LiDAR tint)
          const normElev = Math.max(0, Math.min(1, (elev + 58) / 116));
          if (isDark) {
            const rCol = Math.round(56 + normElev * 95);
            const gCol = Math.round(189 - normElev * 45);
            const bCol = Math.round(248);
            ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${0.22 + normElev * 0.48})`;
          } else {
            ctx.fillStyle = `rgba(2, 132, 199, ${0.15 + normElev * 0.35})`;
          }

          const radius = 1.3 + normElev * 1.5;
          ctx.beginPath();
          ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      t += 0.012;
      requestAnimationFrame(renderPointCloud);
    };
    renderPointCloud();
  }
});
