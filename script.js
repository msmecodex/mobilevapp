// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Interactive "Under the Hood" stage tabs
const demoStages = {
  discovery: {
    title: "mDNS / NSD Service",
    status: "LAN ACTIVE",
    code: `Service: _mobilev._tcp.local
Host:    LivingRoom-TV.local
Port:    8080 (HTTP) / 8081 (WS)
Cloud:   None (0 external requests)`
  },
  pairing: {
    title: "6-Digit PIN Handshake",
    status: "TOKEN ISSUED",
    code: `POST /pair  { "pin": "482915" }
-> 200 OK
Header:  X-Mobilev-Token: <session-token>
Policy:  Single-sender exclusivity enforced`
  },
  streaming: {
    title: "HTTP/1.1 Byte-Range + WebSocket",
    status: "PLAYING 4K",
    code: `GET /media/movie.mkv
Range:   bytes=0-1048575
-> 206 Partial Content (Direct LAN)
WS Ctrl: PLAY | PAUSE | SEEK ±15s | FIT/FILL/ZOOM`
  }
};

const demoTabs = document.querySelectorAll(".demo-tab");
const demoTitle = document.getElementById("demoTitle");
const demoStatus = document.getElementById("demoStatus");
const demoCode = document.getElementById("demoCode");

if (demoTabs.length && demoTitle && demoStatus && demoCode) {
  demoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-stage");
      const stage = demoStages[key];
      if (!stage) return;

      demoTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      demoTitle.textContent = stage.title;
      demoStatus.textContent = stage.status;
      demoCode.textContent = stage.code;
    });
  });
}

// FAQ accordion
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const btn = item.querySelector(".faq-q");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

// Active navbar link highlighting on click & scroll (Scroll-Spy)
const sectionNavLinks = Array.from(
  document.querySelectorAll('.nav-links a[href^="#"]')
);

if (sectionNavLinks.length) {
  const sections = sectionNavLinks
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);

  const setActiveNav = (activeId) => {
    sectionNavLinks.forEach((link) => {
      const isMatch = activeId && link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", Boolean(isMatch));
    });
  };

  let clickLockUntil = 0;

  sectionNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      clickLockUntil = Date.now() + 700;
      setActiveNav(id);
    });
  });

  const updateActiveOnScroll = () => {
    if (Date.now() < clickLockUntil) return;

    const scrollPos = window.scrollY + 140;
    let currentId = null;

    for (const item of sections) {
      if (item.el.offsetTop <= scrollPos) {
        currentId = item.id;
      }
    }

    setActiveNav(currentId);
  };

  window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
  updateActiveOnScroll();
}

// Screenshot Lightbox for platform pages
const screenshotCards = document.querySelectorAll(".screenshot-card");
if (screenshotCards.length) {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close preview">&times;</button>
    <div class="lightbox-inner">
      <img src="" alt="" />
      <div class="lightbox-caption"></div>
    </div>
  `;
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector("img");
  const lbCap = lightbox.querySelector(".lightbox-caption");
  const lbClose = lightbox.querySelector(".lightbox-close");

  const closeLightbox = () => lightbox.classList.remove("open");

  screenshotCards.forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const cap = card.querySelector(".screenshot-title");
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent : img.alt;
      lightbox.classList.add("open");
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
}
