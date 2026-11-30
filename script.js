// ================= NAVIGASI MOBILE (HAMBURGER) =================
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll('#nav-menu a[href^="#"]');

function setNavOpen(open) {
  if (!navToggle || !navMenu) return;
  navMenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  const icon = navToggle.querySelector("i");
  if (icon) {
    icon.className = open ? "fas fa-xmark" : "fas fa-bars";
  }
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    setNavOpen(!navMenu.classList.contains("open"));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      setNavOpen(false);
    }
  });
}

// ================= SCROLL PROGRESS, BACK TO TOP & ACTIVE NAV =================
const scrollProgress = document.getElementById("scroll-progress");
const backToTop = document.getElementById("back-to-top");
const articles = document.querySelectorAll("#content article[id]");

function handleScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && scrollable > 0) {
    const pct = Math.min((window.scrollY / scrollable) * 100, 100);
    scrollProgress.style.width = `${pct}%`;
  }

  if (backToTop) {
    backToTop.classList.toggle("show", window.scrollY > 400);
  }

  let currentId = "";
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

  if (atBottom && articles.length > 0) {
    currentId = articles[articles.length - 1].id;
  } else {
    articles.forEach((article) => {
      if (window.scrollY >= article.offsetTop - 130) {
        currentId = article.id;
      }
    });
  }

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ================= SCROLL REVEAL (ANTI-TERLEWAT) =================
const reveals = document.querySelectorAll("#content .card");

reveals.forEach((el) => el.classList.add("reveal"));

function revealPassedCards() {
  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add("active");
    }
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  reveals.forEach((el) => observer.observe(el));
  window.addEventListener("scroll", revealPassedCards, { passive: true });
  revealPassedCards();
} else {
  reveals.forEach((el) => el.classList.add("active"));
}

// ================= LIGHTBOX FOTO =================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const previewImages = document.querySelectorAll(".featured-image");

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

if (lightbox && lightboxImg && lightboxCaption) {
  previewImages.forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = img.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
}
// ================= PETA INTERAKTIF SURAKARTA (LEAFLET) =================
const mapEl = document.getElementById("solo-map");
const mapChips = document.querySelectorAll(".map-chip");

if (mapEl && typeof L !== "undefined") {
  const spots = [
    {
      name: "Keraton Kasunanan Surakarta",
      desc: "Pusat sejarah dan warisan budaya Kota Solo.",
      coords: [-7.5775, 110.8278]
    },
    {
      name: "Kampung Batik Laweyan",
      desc: "Kampung batik tertua dengan arsitektur heritage Jawa-kolonial.",
      coords: [-7.5697, 110.7925]
    },
    {
      name: "Pasar Gede & Kota Tua Balong",
      desc: "Sentra kuliner Timlo Solo dan spot lampion Kota Tua Balong.",
      coords: [-7.5692, 110.8317]
    },
    {
      name: "Stasiun Solo Balapan",
      desc: "Stasiun utama kereta jarak jauh & KRL Jogja–Solo.",
      coords: [-7.5567, 110.8223]
    }
  ];

  const map = L.map(mapEl).setView(spots[0].coords, 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  const markers = spots.map((spot) => {
    const popupBox = document.createElement("div");
    const title = document.createElement("strong");
    const desc = document.createElement("p");
    title.textContent = spot.name;
    desc.textContent = spot.desc;
    desc.style.margin = "4px 0 0";
    popupBox.append(title, desc);

    return L.marker(spot.coords).addTo(map).bindPopup(popupBox);
  });

  markers[0].openPopup();

  mapChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const idx = Number(chip.dataset.spot);
      const target = spots[idx];
      if (!target) return;

      mapChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      map.flyTo(target.coords, 15, { duration: 0.8 });
      markers[idx].openPopup();
    });
  });
}

// ================= CHECKLIST ITINERARY & SHARE WHATSAPP =================
const itineraryCheckboxes = document.querySelectorAll('#itinerary-list input[type="checkbox"]');
const itineraryCount = document.getElementById("itinerary-count");
const resetItineraryBtn = document.getElementById("reset-itinerary");
const shareItineraryBtn = document.getElementById("share-itinerary");
const STORAGE_KEY = "solo-itinerary-checked";

function updateItineraryUI() {
  const selected = [];
  itineraryCheckboxes.forEach((cb, index) => {
    if (cb.checked) selected.push(index);
  });

  if (itineraryCount) {
    itineraryCount.textContent = `${selected.length} dari ${itineraryCheckboxes.length} lokasi dipilih`;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
  } catch {
    // Abaikan jika storage diblokir
  }
}

if (itineraryCheckboxes.length > 0) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) {
      saved.forEach((idx) => {
        if (itineraryCheckboxes[idx]) {
          itineraryCheckboxes[idx].checked = true;
        }
      });
    }
  } catch {
    // Abaikan jika JSON tidak valid
  }

  updateItineraryUI();

  itineraryCheckboxes.forEach((cb) => {
    cb.addEventListener("change", updateItineraryUI);
  });
}

if (resetItineraryBtn) {
  resetItineraryBtn.addEventListener("click", () => {
    itineraryCheckboxes.forEach((cb) => {
      cb.checked = false;
    });
    updateItineraryUI();
  });
}

if (shareItineraryBtn) {
  shareItineraryBtn.addEventListener("click", () => {
    const chosen = Array.from(itineraryCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => `- ${cb.value}`);

    const listText =
      chosen.length > 0
        ? chosen.join("\n")
        : Array.from(itineraryCheckboxes)
            .map((cb) => `- ${cb.value}`)
            .join("\n");

    const message = `Rencana Wisata 1 Hari di Surakarta (Solo):\n\n${listText}\n\nLihat panduan lengkap: https://kay313115.github.io/Kota-Surakarta/`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}
