(function () {
  const data = window.PORTFOLIO_DATA;

  // 1. Disappearing top-center header on scroll down + active tab tracking
  const header = document.getElementById("siteHeader");
  const navTabs = document.getElementById("navTabs");
  const navToggle = document.getElementById("navToggle");
  const navLinks = Array.from(document.querySelectorAll(".nav-tab"));
  const sections = ["Home", "About", "Portfolio", "Contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let lastScrollY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY;
      if (currentY <= 40) {
        header.classList.remove("is-hidden");
      } else if (currentY > lastScrollY + 6) {
        header.classList.add("is-hidden");
        navTabs.classList.remove("open");
      } else if (currentY < lastScrollY - 6) {
        header.classList.remove("is-hidden");
      }
      lastScrollY = currentY;

      // Update active nav tab
      let activeId = "Home";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 180) {
          activeId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
      });
    },
    { passive: true }
  );

  navToggle?.addEventListener("click", () => {
    navTabs.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navTabs.classList.remove("open");
    });
  });

  // 2. Hero typing animation
  const typingEl = document.getElementById("typingText");
  if (typingEl && data.typingRoles.length) {
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = data.typingRoles[roleIdx];
      if (!deleting) {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 55);
      } else {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % data.typingRoles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 30);
      }
    }
    tick();
  }

  // 3. Portfolio Tabs (Projects / Tech Stack)
  const tabButtons = document.querySelectorAll(".portfolio-tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${target}`);
      });
    });
  });

  // 4. Render Projects Grid
  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid) {
    projectsGrid.innerHTML = data.projects
      .map((proj) => {
        const isWip = proj.status.toLowerCase() === "in progress";
        return `
          <article class="glass-card project-card">
            <div class="project-meta">
              <span class="project-num">${proj.number} / ${proj.category}</span>
              <span class="project-status ${isWip ? "wip" : ""}">${proj.status}</span>
            </div>
            <h3>${proj.title}</h3>
            <p>${proj.summary}</p>
            <div class="project-footer">
              <button class="details-btn" type="button" data-slug="${proj.slug}">
                Details <span aria-hidden="true">→</span>
              </button>
              <a class="repo-icon-link" href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // 5. Render Tech Stack Grid with clean SVG icons
  const ICONS = {
    ts: `<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6"/><path d="M13 11.2H7.5v1.6h1.9V19h1.8v-6.2H13v-1.6Zm5.9 5.5c0-1.4-.9-2-2.4-2.5-.9-.3-1.3-.5-1.3-1 0-.4.4-.7 1.1-.7.7 0 1.2.3 1.7.7l.9-1.2c-.6-.6-1.5-.9-2.5-.9-1.7 0-2.9.9-2.9 2.3 0 1.3.9 1.9 2.3 2.4 1 .3 1.4.6 1.4 1.1 0 .5-.5.8-1.2.8-.9 0-1.6-.4-2.1-1l-1 1.2c.7.8 1.8 1.2 3 1.2 1.9 0 3.1-.9 3.1-2.4Z" fill="#fff"/></svg>`,
    js: `<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E"/><path d="M12.5 16.7c0 1.5-.9 2.3-2.3 2.3-.9 0-1.6-.4-2-1.1l1.3-.8c.2.4.4.6.8.6.4 0 .7-.2.7-.9v-5.3h1.5v5.2Zm6.4-.1c0 1.5-1.1 2.4-2.8 2.4-1.4 0-2.4-.6-2.9-1.6l1.3-.8c.4.6.8.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.3-1.1l-.5-.2c-1.4-.6-2.2-1.3-2.2-2.6 0-1.3 1-2.2 2.5-2.2 1.1 0 2 .4 2.5 1.3l-1.3.8c-.3-.5-.6-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.2 1.1l.5.2c1.6.7 2.4 1.4 2.4 2.7Z" fill="#111"/></svg>`,
    python: `<svg viewBox="0 0 24 24" fill="none"><path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.8s2.2 3.7 2.2 3.7h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S15.9 2 11.9 2Zm-2.1 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z" fill="#3776AB"/><path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14.2s-2.2-3.7-2.2-3.7h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.4S8.1 22 12.1 22Zm2.1-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z" fill="#FFD43B"/></svg>`,
    java: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 17.5s-1 .6.7.8c2 .2 3 .2 5.2-.2 0 0 .6.4 1.4.7-4.9 2.1-11-.1-7.3-1.3Zm-.6-2.5s-1.1.8.6 1c2.1.2 3.8.2 6.7-.3 0 0 .4.4 1 .6-5.8 1.7-12.2.1-8.3-1.3Z" fill="#5382A1"/><path d="M13.2 11.4c1.2 1.4-.3 2.6-.3 2.6s3-1.5 1.6-3.4c-1.3-1.8-2.3-2.7 3.1-5.8 0 0-8.5 2.1-4.4 6.6Z" fill="#F89820"/><path d="M17.9 19.6s.7.6-.8 1c-2.9.9-12 .1-14.5-1.1-.8-.4.7-1.1 1.2-1.2.5-.1.8-.1.8-.1-.9-.6-5.8 1.3-2.5 1.8 9.1 1.5 16.5-.7 15.8-.4ZM9.4 12.5s-4.5 1.1-1.6 1.5c1.2.2 3.7.1 6-.1 1.9-.2 3.7-.5 3.7-.5s-.6.3-1.1.6c-4.5 1.2-13.2.6-10.7-.6 2.1-1 3.7-.9 3.7-.9Z" fill="#5382A1"/></svg>`,
    node: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Z" stroke="#339933" stroke-width="1.8" fill="rgba(51,153,51,0.14)"/><path d="M12 6.8v10.4M8.5 9.2l3.5-2.1 3.5 2.1" stroke="#68A063" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    react: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.1" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" stroke-width="1.4"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" stroke-width="1.4"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" stroke-width="1.4"/></svg>`,
    html: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26"/><path d="M12 4.6v14.8l5.2-1.4L18.4 4.6H12Z" fill="#EF652A"/><path d="M7.6 7.5h8.8l-.2 2h-6.4l.2 2h6l-.5 5.2-3.5 1-3.5-1-.2-2.6h2l.1 1.2 1.6.4 1.6-.4.2-2.1H7.9l-.3-5.7Z" fill="#fff"/></svg>`,
    css: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6"/><path d="M12 4.6v14.8l5.2-1.4L18.4 4.6H12Z" fill="#33A9DC"/><path d="M7.5 7.5h9l-.3 2H9.6l.2 2h6.1l-.5 5.2-3.4 1-3.4-1-.2-2.4h2l.1 1 1.5.4 1.5-.4.2-2H8l-.5-5.8Z" fill="#fff"/></svg>`,
    godot: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 7.5 7.5 4l2.5 1.5h4L16.5 4 19 7.5V16c0 2.5-3.1 4.5-7 4.5S5 18.5 5 16V7.5Z" fill="#478CBF"/><circle cx="9.2" cy="12" r="1.4" fill="#fff"/><circle cx="14.8" cy="12" r="1.4" fill="#fff"/><path d="M8.5 15.8c1 .8 2.2 1.2 3.5 1.2s2.5-.4 3.5-1.2" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    webgl: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" stroke="#F87171" stroke-width="1.7" fill="rgba(248,113,113,0.14)"/><path d="M4 7.5 12 12l8-4.5M12 12v9" stroke="#F87171" stroke-width="1.5"/></svg>`,
    sql: `<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="#79C0FF" stroke-width="1.7"/><path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" stroke="#79C0FF" stroke-width="1.7"/></svg>`,
    git: `<svg viewBox="0 0 24 24" fill="none"><rect x="4.5" y="4.5" width="15" height="15" rx="3" transform="rotate(45 12 12)" fill="#F05032"/><circle cx="12" cy="8.2" r="1.3" fill="#fff"/><circle cx="12" cy="15.8" r="1.3" fill="#fff"/><circle cx="15.5" cy="12" r="1.3" fill="#fff"/><path d="M12 9.5v5M12 9.5l2.8 2" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2.5A9.5 9.5 0 0 0 9 21c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.2 9.2 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" fill="#E6EDF3"/></svg>`,
    api: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 8 3 12l4 4M17 8l4 4-4 4M14 5l-4 14" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="#A78BFA" stroke-width="1.7"/><path d="m7.5 9.5 3 2.5-3 2.5M12.5 15h4" stroke="#A78BFA" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const techGrid = document.getElementById("techGrid");
  if (techGrid) {
    techGrid.innerHTML = data.techStack
      .map(
        (item) => `
          <div class="glass-card tech-card">
            <div class="tech-icon">${ICONS[item.icon] || ICONS.api}</div>
            <span class="tech-name">${item.name}</span>
          </div>
        `
      )
      .join("");
  }

  // 6. Project Detail Overlay
  const overlay = document.getElementById("detailOverlay");
  const detailTitle = document.getElementById("detailTitle");
  const detailCrumb = document.getElementById("detailCrumb");
  const detailDesc = document.getElementById("detailDesc");
  const detailTech = document.getElementById("detailTech");
  const detailRepo = document.getElementById("detailRepo");
  const detailClose = document.getElementById("detailClose");

  function openProjectDetail(slug) {
    const proj = data.projects.find((p) => p.slug === slug);
    if (!proj) return;
    detailTitle.textContent = proj.title;
    detailCrumb.textContent = proj.title;
    detailDesc.textContent = proj.description;
    detailTech.innerHTML = proj.tech.map((t) => `<span class="tech-badge">${t}</span>`).join("");
    detailRepo.href = proj.repoUrl;
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectDetail() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  projectsGrid?.addEventListener("click", (e) => {
    const btn = e.target.closest(".details-btn");
    if (btn) openProjectDetail(btn.dataset.slug);
  });

  detailClose?.addEventListener("click", closeProjectDetail);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) closeProjectDetail();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay?.classList.contains("open")) {
      closeProjectDetail();
    }
  });

  // 7. Copy to clipboard for Email & Phone + Toast
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const val = btn.dataset.copy;
      if (navigator.clipboard && val) {
        navigator.clipboard.writeText(val).then(() => showToast(`Copied: ${val}`));
      }
    });
  });

  // 8. Back to Top
  document.getElementById("backToTop")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 9. Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // 10. Dynamic interactive starry background (moves when cursor gets near)
  const canvas = document.getElementById("starfield");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let stars = [];
    let shootingStar = null;
    let nextShootingStarAt = performance.now() + 3000 + Math.random() * 4000;
    const mouse = { x: -9999, y: -9999, active: false };
    const REPEL_RADIUS = 150;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(200, Math.max(90, Math.floor((width * height) / 8000)));
      stars = Array.from({ length: count }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          ox: x,
          oy: y,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          r: Math.random() * 1.7 + 0.6,
          alpha: Math.random() * 0.6 + 0.35,
          twinkleSpeed: Math.random() * 0.02 + 0.008,
          phase: Math.random() * Math.PI * 2,
          tint: Math.random() > 0.68 ? "121, 192, 255" : "240, 246, 252"
        };
      });
    }

    window.addEventListener("resize", resize);
    window.addEventListener(
      "pointermove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      },
      { passive: true }
    );
    window.addEventListener("pointerleave", () => {
      mouse.active = false;
    });

    function spawnShootingStar() {
      const fromLeft = Math.random() > 0.35;
      const startX = fromLeft ? Math.random() * width * 0.65 : width * (0.35 + Math.random() * 0.65);
      const startY = Math.random() * height * 0.4;
      const angle = fromLeft ? (Math.PI / 7 + Math.random() * 0.25) : (Math.PI - Math.PI / 7 - Math.random() * 0.25);
      const speed = 13 + Math.random() * 6;
      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 95 + Math.random() * 55,
        life: 0,
        maxLife: 34 + Math.random() * 14
      };
    }

    function drawStars(now = performance.now()) {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        if (!reducedMotion) {
          s.ox += s.vx;
          s.oy += s.vy;
          if (s.ox < 0) s.ox = width;
          if (s.ox > width) s.ox = 0;
          if (s.oy < 0) s.oy = height;
          if (s.oy > height) s.oy = 0;

          let targetX = s.ox;
          let targetY = s.oy;

          if (mouse.active) {
            const dx = s.x - mouse.x;
            const dy = s.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < REPEL_RADIUS && dist > 0.001) {
              const force = (1 - dist / REPEL_RADIUS) * 42;
              targetX += (dx / dist) * force;
              targetY += (dy / dist) * force;
            }
          }

          s.x += (targetX - s.x) * 0.1;
          s.y += (targetY - s.y) * 0.1;
          s.phase += s.twinkleSpeed;
        }

        const twinkle = reducedMotion ? s.alpha : s.alpha + Math.sin(s.phase) * 0.2;
        const a = Math.max(0.08, Math.min(0.95, twinkle));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${a})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        if (!shootingStar && now >= nextShootingStarAt) {
          spawnShootingStar();
          nextShootingStarAt = now + 5000 + Math.random() * 6500;
        }

        if (shootingStar) {
          const st = shootingStar;
          st.x += st.vx;
          st.y += st.vy;
          st.life++;

          const progress = st.life / st.maxLife;
          const alpha = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
          const mag = Math.hypot(st.vx, st.vy);
          const tailX = st.x - (st.vx / mag) * st.len;
          const tailY = st.y - (st.vy / mag) * st.len;

          const grad = ctx.createLinearGradient(tailX, tailY, st.x, st.y);
          grad.addColorStop(0, "rgba(121, 192, 255, 0)");
          grad.addColorStop(0.65, `rgba(121, 192, 255, ${(alpha * 0.45).toFixed(3)})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`);

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(st.x, st.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.lineCap = "round";
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(st.x, st.y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.fill();

          if (st.life >= st.maxLife) {
            shootingStar = null;
          }
        }

        requestAnimationFrame(drawStars);
      }
    }

    resize();
    drawStars();
  }
})();
