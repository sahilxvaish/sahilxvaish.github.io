/* ═══════════════════════════════════════════════════════════════
   SAHIL VAISH — DATA ANALYST PORTFOLIO
   Interactions · Motion · Dynamic project rendering
   ═══════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────────
   PROJECTS DATA
   To add a future project, just append one object to this array.
───────────────────────────────────────────────────────────── */
const projectsData = [
  {
    title: "Customer360 Analytics Dashboard",
    tagline: "End-to-End E-Commerce Analytics",
    tech: ["PostgreSQL", "Python", "Power BI", "SQL", "DAX"],
    description:
      "Built an end-to-end analytics solution on the Olist Brazilian E-Commerce dataset — from optimized SQL queries and Python EDA to a real-time Power BI dashboard for tracking sales trends and customer behavior.",
    points: [
      "Wrote optimized SQL queries on the Olist Brazilian E-Commerce dataset",
      "Performed EDA using Python (Pandas, NumPy) to uncover sales and customer insights",
      "Designed a 5-page Power BI dashboard with advanced DAX measures and KPI cards",
      "Enabled stakeholders to track sales trends and customer behavior in real time"
    ],
    image: "assets/images/project-customer360.svg",
    alt: "Customer360 Analytics Dashboard — Power BI screenshot placeholder",
    buttons: [
      { label: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/sahilxvaish/Customer360Analytics", primary: false },
      { label: "Case Study", icon: "fa-solid fa-file-lines", url: "https://github.com/sahilxvaish/Customer360Analytics#readme", primary: false },
      { label: "View Dashboard", icon: "fa-solid fa-chart-column", url: "https://github.com/sahilxvaish/Customer360Analytics/tree/main/PowerBI", primary: true }
    ]
  },
  {
    title: "Mobile Sales Dashboard",
    tagline: "Interactive Power BI Report",
    tech: ["Power BI", "Power Query", "DAX"],
    description:
      "Designed an interactive Power BI dashboard to visualize mobile sales performance, helping identify top-performing models and key revenue drivers.",
    points: [
      "Cleaned and structured raw datasets using Power Query ETL workflows",
      "Created dynamic KPIs and filters to support faster decision-making",
      "Delivered sales analysis and revenue insights through interactive visuals"
    ],
    image: "assets/images/project-mobile.svg",
    alt: "Mobile Sales Dashboard — Power BI screenshot placeholder",
    buttons: [
      { label: "View Live Dashboard", icon: "fa-solid fa-chart-column", url: "https://app.powerbi.com/singleSignOn?experience=power-bi&ru=https%3A%2F%2Fapp.powerbi.com%2Fgroups%2Fme%2Freports%2F6c423b21-6e85-4b55-ba10-437b1dee88d0%2F9940ddc61591d0641cef%3Fexperience%3Dpower-bi%26noSignUpCheck%3D1", primary: true }
    ]
  },
  {
    title: "Excel Sales Dashboard",
    tagline: "Interactive Excel Reporting",
    tech: ["Microsoft Excel", "Pivot Tables", "Charts", "Conditional Formatting", "Slicers"],
    description:
      "Built an interactive sales performance dashboard using Pivot Tables, dynamic charts, and conditional formatting, with dynamic filters and slicers for real-time analysis.",
    points: [
      "Interactive sales performance dashboard for real-time analysis",
      "Dynamic filters and slicers for on-the-fly data segmentation",
      "Pivot Tables, dynamic charts and conditional formatting turning raw sales data into business insights"
    ],
    image: "assets/images/project-excel.svg",
    alt: "Excel Sales Dashboard — screenshot placeholder",
    buttons: [
      { label: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/sahilxvaish/Sales-Report-excel-dashboard", primary: true }
    ]
  }
];

/* ── Render projects from the array above ─────────────────── */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  projectsData.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", String((i % 2) * 80));

    // Media
    const media = document.createElement("div");
    media.className = "project-media";
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.alt || p.title;
    img.loading = "lazy";
    media.appendChild(img);
    const index = document.createElement("span");
    index.className = "project-index";
    index.textContent = String(i + 1).padStart(2, "0") + " / " + String(projectsData.length).padStart(2, "0");
    media.appendChild(index);

    // Body
    const body = document.createElement("div");
    body.className = "project-body";

    const tagline = document.createElement("span");
    tagline.className = "project-tagline";
    tagline.textContent = p.tagline;

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = p.title;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = p.description;

    const points = document.createElement("ul");
    points.className = "project-points";
    p.points.forEach(pt => {
      const li = document.createElement("li");
      li.textContent = pt;
      points.appendChild(li);
    });

    const tech = document.createElement("div");
    tech.className = "project-tech";
    p.tech.forEach(t => {
      const pill = document.createElement("span");
      pill.className = "tech-pill";
      pill.textContent = t;
      tech.appendChild(pill);
    });

    const actions = document.createElement("div");
    actions.className = "project-actions";
    p.buttons.forEach(b => {
      const a = document.createElement("a");
      a.className = "project-btn" + (b.primary ? " primary" : "");
      a.href = b.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("data-hover", "");
      const icon = document.createElement("i");
      icon.className = b.icon;
      const label = document.createElement("span");
      label.textContent = b.label;
      a.appendChild(icon);
      a.appendChild(label);
      actions.appendChild(a);
    });

    body.append(tagline, title, desc, points, tech, actions);
    card.append(media, body);
    grid.appendChild(card);
  });
}

renderProjects();

/* ─────────────────────────────────────────────────────────────
   SETUP
───────────────────────────────────────────────────────────── */
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
gsap.registerPlugin(ScrollTrigger);

/* ── Lenis smooth scroll ──────────────────────────────────── */
let lenis = null;
if (!prefersReduced && typeof Lenis !== "undefined") {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
function scrollToTarget(target) {
  if (lenis) lenis.scrollTo(target, { offset: -70, duration: 1.4 });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* ── Anchor links ─────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      scrollToTarget(id);
      closeMobileMenu();
    }
  });
});

/* ── Loading screen ───────────────────────────────────────── */
const loader = document.getElementById("loader");
const loaderFill = document.getElementById("loader-fill");
const loaderPct = document.getElementById("loader-pct");
const loadState = { pct: 0 };

function heroEntrance() {
  if (prefersReduced) return;
  gsap.fromTo("[data-hero]",
    { y: 46, opacity: 0, filter: "blur(8px)" },
    { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.12, ease: "power3.out" }
  );
  gsap.fromTo(".float-chip",
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.9, stagger: 0.1, delay: 0.7, ease: "back.out(1.8)" }
  );
  gsap.fromTo(".scroll-indicator", { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.2 });
}

gsap.to(loadState, {
  pct: 100,
  duration: prefersReduced ? 0.2 : 1.6,
  ease: "power2.inOut",
  onUpdate() {
    const v = Math.round(loadState.pct);
    loaderFill.style.width = v + "%";
    loaderPct.textContent = v + "%";
  },
  onComplete() {
    gsap.timeline()
      .to(".loader-inner", { y: -30, opacity: 0, duration: 0.5, ease: "power2.in" })
      .to("#loader", {
        yPercent: -100, duration: 0.85, ease: "power4.inOut",
        onComplete() { loader.style.display = "none"; }
      }, "-=0.1")
      .add(heroEntrance, "-=0.45");
  }
});

/* ── tsParticles background ───────────────────────────────── */
if (typeof tsParticles !== "undefined") {
  tsParticles.load("tsparticles", {
    fullScreen: false,
    fpsLimit: 60,
    detectRetina: true,
    particles: {
      number: { value: 70, density: { enable: true, area: 1000 } },
      color: { value: ["#6366f1", "#8b5cf6", "#22d3ee"] },
      shape: { type: "circle" },
      opacity: { value: { min: 0.12, max: 0.45 } },
      size: { value: { min: 1, max: 2.6 } },
      links: { enable: true, distance: 150, color: "#6366f1", opacity: 0.14, width: 1 },
      move: { enable: true, speed: 0.55, direction: "none", random: true, straight: false, outModes: "out" }
    },
    interactivity: {
      events: { onHover: { enable: finePointer, mode: "grab" }, resize: true },
      modes: { grab: { distance: 170, links: { opacity: 0.32 } } }
    }
  });
}

/* ── Typed.js hero roles ──────────────────────────────────── */
if (typeof Typed !== "undefined") {
  new Typed("#typed-role", {
    strings: ["Data Analyst", "MIS Executive", "Dashboard Developer", "Data Storyteller"],
    typeSpeed: 62,
    backSpeed: 34,
    backDelay: 1700,
    loop: true,
    smartBackspace: true
  });
}

/* ── AOS ──────────────────────────────────────────────────── */
if (typeof AOS !== "undefined") {
  AOS.init({ duration: 850, offset: 90, once: true, easing: "ease-out-cubic" });
}

/* ── Certifications Swiper ────────────────────────────────── */
if (typeof Swiper !== "undefined") {
  new Swiper(".cert-swiper", {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    speed: 750,
    autoplay: { delay: 3400, disableOnInteraction: false, pauseOnMouseEnter: true },
    pagination: { el: ".cert-pagination", clickable: true },
    navigation: { nextEl: ".cert-next", prevEl: ".cert-prev" },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });
}

/* ── Vanilla Tilt (after Swiper so loop clones tilt too) ──── */
if (finePointer && typeof VanillaTilt !== "undefined") {
  VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 6, speed: 500, glare: true, "max-glare": 0.12, scale: 1.01
  });
}

/* ── Animated counters ────────────────────────────────────── */
document.querySelectorAll(".counter").forEach(el => {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  const obj = { val: 0 };
  ScrollTrigger.create({
    trigger: el,
    start: "top 88%",
    once: true,
    onEnter() {
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: "power3.out",
        onUpdate() {
          el.textContent = Math.round(obj.val).toLocaleString("en-IN") + suffix;
        }
      });
    }
  });
});

/* ── Word-split text reveal on section titles ─────────────── */
if (!prefersReduced) {
  document.querySelectorAll(".reveal-text").forEach(el => {
    const nodes = Array.from(el.childNodes);
    el.innerHTML = "";
    nodes.forEach(node => {
      const isGradient = node.nodeType === 1 && node.classList.contains("gradient-text");
      const text = node.textContent;
      text.split(/\s+/).filter(Boolean).forEach(word => {
        const wrap = document.createElement("span");
        wrap.className = "w";
        const inner = document.createElement("span");
        inner.textContent = word;
        if (isGradient) inner.classList.add("gradient-text");
        wrap.appendChild(inner);
        el.appendChild(wrap);
        el.appendChild(document.createTextNode(" "));
      });
    });
    gsap.to(el.querySelectorAll(".w > span"), {
      y: 0,
      yPercent: -0,
      duration: 1,
      stagger: 0.06,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onStart() { },
      // animate from CSS state translateY(110%)
      onComplete() { },
      startAt: { yPercent: 0 }
    });
  });
}

/* ── Timeline fill ────────────────────────────────────────── */
gsap.to("#timeline-fill", {
  height: "100%",
  ease: "none",
  scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 45%", scrub: 0.6 }
});

/* ── Parallax blobs & hero drift ──────────────────────────── */
if (!prefersReduced) {
  gsap.to(".blob-1", { yPercent: 24, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "max", scrub: 1.2 } });
  gsap.to(".blob-2", { yPercent: -18, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "max", scrub: 1.4 } });
  gsap.to(".blob-3", { yPercent: 16, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "max", scrub: 1.1 } });
  gsap.to(".hero-content", {
    yPercent: -10, opacity: 0.25, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });
}

/* ── Custom cursor ────────────────────────────────────────── */
if (finePointer) {
  document.body.classList.add("custom-cursor");
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const glow = document.getElementById("mouse-glow");
  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my, gx = mx, gy = my;

  window.addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });

  (function cursorLoop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    gx += (mx - gx) * 0.06;
    gy += (my - gy) * 0.06;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
    requestAnimationFrame(cursorLoop);
  })();

  document.addEventListener("mouseover", e => {
    if (e.target.closest("[data-hover], a, button, .swiper-slide")) ring.classList.add("is-hover");
  });
  document.addEventListener("mouseout", e => {
    if (e.target.closest("[data-hover], a, button, .swiper-slide")) ring.classList.remove("is-hover");
  });
  document.addEventListener("mousedown", () => ring.classList.add("is-down"));
  document.addEventListener("mouseup", () => ring.classList.remove("is-down"));
}

/* ── Magnetic buttons ─────────────────────────────────────── */
if (finePointer && !prefersReduced) {
  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(el, { x: x * 0.22, y: y * 0.28, duration: 0.4, ease: "power2.out" });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    });
  });
}

/* ── Glass card spotlight (mouse position → CSS vars) ─────── */
document.querySelectorAll(".glass-card, .project-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  });
});

/* ── Scroll progress / navbar / back-to-top ───────────────── */
const progressFill = document.getElementById("scroll-progress-fill");
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("back-to-top");

function onScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - innerHeight;
  progressFill.style.width = (height > 0 ? (scrollTop / height) * 100 : 0) + "%";
  navbar.classList.toggle("scrolled", scrollTop > 40);
  backToTop.classList.toggle("show", scrollTop > 600);
}
window.addEventListener("scroll", onScroll, { passive: true });
if (lenis) lenis.on("scroll", onScroll);
onScroll();

backToTop.addEventListener("click", () => scrollToTarget(0));

/* ── Active nav link highlighting ─────────────────────────── */
const sections = ["about", "skills", "projects", "experience", "certifications", "contact"];
const navAnchors = document.querySelectorAll(".nav-links a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach(id => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});

/* ── Mobile menu ──────────────────────────────────────────── */
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
function closeMobileMenu() {
  menuToggle.classList.remove("open");
  mobileMenu.classList.remove("open");
  if (lenis) lenis.start();
}
menuToggle.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  if (lenis) open ? lenis.stop() : lenis.start();
});

/* ── Hero mousemove parallax on floating chips ────────────── */
if (finePointer && !prefersReduced) {
  const hero = document.querySelector(".hero");
  hero.addEventListener("mousemove", e => {
    const x = (e.clientX / innerWidth - 0.5);
    const y = (e.clientY / innerHeight - 0.5);
    gsap.to(".float-chip", { x: x * 26, y: y * 20, duration: 1, ease: "power2.out", stagger: 0.02 });
  });
}
