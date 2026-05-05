const defaultStoreData = {
  hero: {
    eyebrow: "Luxury interior accents for glowing spaces",
    title: "Elegant lights and statement wallpapers for luxurious modern homes.",
    description:
      "Discover chandeliers, ambient lighting, textured wallpapers, and refined decor details curated to turn everyday rooms into signature interiors.",
    highlights: [
      "Premium lights and wallpaper selections",
      "Warm showroom inspiration and on-site support",
      "Same-day delivery available in select cases",
    ],
  },
  metrics: [
    {
      value: "200+",
      text: "decor-forward lighting styles and wallpaper inspirations",
    },
    {
      value: "Open 6 days",
      text: "Visit the store Monday to Sunday schedule below",
    },
  ],
  collections: [
    {
      title: "Fancy Lights",
      description:
        "Chandeliers, pendant lights, wall lights, and layered ambient options with a refined gold-lit finish.",
      visualClass: "visual-lights",
    },
    {
      title: "Designer Wallpaper",
      description:
        "Classic textures, modern patterns, and rich statement walls tailored for stylish bedrooms and living spaces.",
      visualClass: "visual-wallpaper",
    },
    {
      title: "Interior Styling Support",
      description:
        "Blend lighting and wall finishes with expert guidance to create a cohesive, premium home atmosphere.",
      visualClass: "visual-interior",
    },
  ],
  categories: [
    {
      title: "Fancy Ceiling Lights",
      description:
        "Statement ceiling fixtures that instantly elevate drawing rooms, lounges, and entrance spaces.",
    },
    {
      title: "LED Lights",
      description:
        "Energy-smart lighting options with a clean premium glow for modern interiors.",
    },
    {
      title: "Chandeliers",
      description:
        "Grand chandelier designs crafted to become the visual centerpiece of any room.",
    },
    {
      title: "Wall Lamps",
      description:
        "Decorative wall lighting that adds warmth, depth, and a boutique hotel feel.",
    },
    {
      title: "Modern Wallpapers",
      description:
        "Contemporary patterns and refined textures for sleek and stylish interiors.",
    },
    {
      title: "3D Wallpapers",
      description:
        "Dimensional wall finishes that create bold statement surfaces with luxury appeal.",
    },
    {
      title: "Kids Room Wallpapers",
      description:
        "Playful and charming wallpaper choices to make children's spaces feel imaginative and bright.",
    },
    {
      title: "Wooden & Marble Texture Wallpapers",
      description:
        "Rich texture-inspired finishes that bring designer depth to walls without major renovation.",
    },
  ],
  services: [
    {
      title: "Delivery",
      description: "Convenient product delivery for your selected decor pieces.",
    },
    {
      title: "In-store Pick-up",
      description:
        "Reserve your favorites and collect them directly from the showroom.",
    },
    {
      title: "In-store Shopping",
      description:
        "Browse lighting and wallpaper selections in a warm, premium display environment.",
    },
    {
      title: "On-site Services",
      description:
        "Get practical assistance for selecting solutions that suit your interior setting.",
    },
    {
      title: "Same-day Delivery",
      description:
        "Fast support for urgent decor needs whenever availability allows.",
    },
  ],
  reviews: [
    {
      rating: "5/5",
      text: "Beautiful wallpaper collection and very good guidance in choosing the right design for our living room. The final look feels premium.",
      author: "Priya S.",
    },
    {
      rating: "5/5",
      text: "We bought decorative lights for our hall and bedroom. The glow, finish, and service experience were all excellent.",
      author: "Amit R.",
    },
    {
      rating: "5/5",
      text: "Galaxy Decor has stylish options that don't feel ordinary. The store helped us match lighting and wallpaper perfectly.",
      author: "Neha K.",
    },
  ],
  store: {
    name: "Galaxy Decor",
    subtitle: "Fancy Lights & Wallpaper Store",
    address:
      "Ramdih More Rd, near Shree Hospital, market, Sector 9, Bokaro Steel City, Jharkhand 827009",
    phone: "09431393104",
  },
  hours: [
    { day: "Monday", time: "9 am - 8:30 pm" },
    { day: "Tuesday", time: "Closed" },
    { day: "Wednesday", time: "9 am - 8:30 pm" },
    { day: "Thursday", time: "9 am - 8:30 pm" },
    { day: "Friday", time: "9 am - 8:30 pm" },
    { day: "Saturday", time: "9 am - 8:30 pm" },
    { day: "Sunday", time: "9 am - 8:30 pm" },
  ],
};

const storageKey = "galaxy-decor-store-data";
const adminSessionKey = "galaxy-decor-admin-auth";
const adminCredentials = {
  id: "galaxyadmin",
  password: "Galaxy@123",
};

document.documentElement.classList.add("js");

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function parseLines(value) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function loadStoreData() {
  const stored = localStorage.getItem(storageKey);
  if (!stored) {
    return cloneData(defaultStoreData);
  }

  try {
    return { ...cloneData(defaultStoreData), ...JSON.parse(stored) };
  } catch (error) {
    return cloneData(defaultStoreData);
  }
}

let storeData = loadStoreData();

function saveStoreData() {
  localStorage.setItem(storageKey, JSON.stringify(storeData));
}

function fillStaticText() {
  document.querySelectorAll("[data-store-name]").forEach((element) => {
    element.textContent = storeData.store.name;
  });
  document.querySelectorAll("[data-store-subtitle]").forEach((element) => {
    element.textContent = storeData.store.subtitle;
  });
  document.querySelector("[data-store-title]").textContent = storeData.store.name;
  document.querySelector("[data-store-address]").textContent =
    storeData.store.address;

  const phoneText = document.querySelector("[data-store-phone-text]");
  phoneText.textContent = storeData.store.phone;
  phoneText.setAttribute("href", `tel:${storeData.store.phone}`);

  const phoneLinks = document.querySelectorAll("[data-store-phone-link]");
  phoneLinks.forEach((link) => {
    link.setAttribute("href", `tel:${storeData.store.phone}`);
  });

  const mapsLink = document.querySelector("[data-store-map]");
  mapsLink.setAttribute(
    "href",
    `https://maps.google.com/?q=${encodeURIComponent(
      `${storeData.store.name} ${storeData.store.address}`
    )}`
  );

  document.querySelector("[data-hero-eyebrow]").textContent =
    storeData.hero.eyebrow;
  document.querySelector("[data-hero-title]").textContent = storeData.hero.title;
  document.querySelector("[data-hero-description]").textContent =
    storeData.hero.description;
}

function renderList(containerSelector, items, renderItem) {
  const container = document.querySelector(containerSelector);
  container.innerHTML = items.map(renderItem).join("");
}

function renderSite() {
  fillStaticText();

  renderList(
    "[data-hero-highlights]",
    storeData.hero.highlights,
    (item) => `<li>${escapeHtml(item)}</li>`
  );

  renderList(
    "[data-metrics]",
    storeData.metrics,
    (metric) => `
      <article class="showcase-card">
        <span class="metric">${escapeHtml(metric.value)}</span>
        <p>${escapeHtml(metric.text)}</p>
      </article>
    `
  );

  renderList(
    "[data-collections]",
    storeData.collections,
    (collection) => `
      <article class="collection-card reveal">
        <div class="collection-visual ${escapeHtml(collection.visualClass)}"></div>
        <div class="collection-copy">
          <h3>${escapeHtml(collection.title)}</h3>
          <p>${escapeHtml(collection.description)}</p>
        </div>
      </article>
    `
  );

  renderList(
    "[data-categories]",
    storeData.categories,
    (category, index) => `
      <article class="category-card reveal">
        <span class="category-number">${String(index + 1).padStart(2, "0")}</span>
        <h3>${escapeHtml(category.title)}</h3>
        <p>${escapeHtml(category.description)}</p>
      </article>
    `
  );

  renderList(
    "[data-services]",
    storeData.services,
    (service) => `
      <article class="service-card reveal">
        <h3>${escapeHtml(service.title)}</h3>
        <p>${escapeHtml(service.description)}</p>
      </article>
    `
  );

  renderList(
    "[data-reviews]",
    storeData.reviews,
    (review) => `
      <article class="review-card reveal">
        <div class="stars">${escapeHtml(review.rating)}</div>
        <p>${escapeHtml(review.text)}</p>
        <span class="reviewer">${escapeHtml(review.author)}</span>
      </article>
    `
  );

  renderList(
    "[data-hours]",
    storeData.hours,
    (item) => `
      <li><span>${escapeHtml(item.day)}</span><strong>${escapeHtml(item.time)}</strong></li>
    `
  );

  hydrateAdminLists();
  activateReveal();
}

function hydrateAdminLists() {
  renderList(
    "[data-admin-categories]",
    storeData.categories,
    (category, index) => `
      <div class="admin-list-item">
        <div>
          <strong>${escapeHtml(category.title)}</strong>
          <p>${escapeHtml(category.description)}</p>
        </div>
        <button type="button" class="admin-delete" data-delete-category="${index}">Delete</button>
      </div>
    `
  );

  renderList(
    "[data-admin-reviews]",
    storeData.reviews,
    (review, index) => `
      <div class="admin-list-item">
        <div>
          <strong>${escapeHtml(review.author)} | ${escapeHtml(review.rating)}</strong>
          <p>${escapeHtml(review.text)}</p>
        </div>
        <button type="button" class="admin-delete" data-delete-review="${index}">Delete</button>
      </div>
    `
  );

  document.querySelector("[name='heroEyebrow']").value = storeData.hero.eyebrow;
  document.querySelector("[name='heroTitle']").value = storeData.hero.title;
  document.querySelector("[name='heroDescription']").value =
    storeData.hero.description;
  document.querySelector("[name='heroHighlights']").value =
    storeData.hero.highlights.join("\n");
  document.querySelector("[name='storeName']").value = storeData.store.name;
  document.querySelector("[name='storeSubtitle']").value =
    storeData.store.subtitle;
  document.querySelector("[name='storePhone']").value = storeData.store.phone;
  document.querySelector("[name='storeAddress']").value = storeData.store.address;
  document.querySelector("[name='storeHours']").value = storeData.hours
    .map((item) => `${item.day}|${item.time}`)
    .join("\n");
}

function bindAdminActions() {
  const adminPanel = document.querySelector("[data-admin-panel]");
  const adminToggle = document.querySelector("[data-admin-toggle]");
  const adminClose = document.querySelector("[data-admin-close]");
  const adminStatus = document.querySelector("[data-admin-status]");
  const adminLoginForm = document.querySelector("[data-admin-login-form]");
  const adminProtected = document.querySelector("[data-admin-protected]");
  const adminLogout = document.querySelector("[data-admin-logout]");

  function isAdminAuthenticated() {
    return sessionStorage.getItem(adminSessionKey) === "true";
  }

  function syncAdminState(message) {
    const authenticated = isAdminAuthenticated();
    adminLoginForm.hidden = authenticated;
    adminProtected.hidden = !authenticated;

    if (message) {
      adminStatus.textContent = message;
      return;
    }

    adminStatus.textContent = authenticated
      ? "You are logged in. Changes will persist in this browser."
      : "Login required to access the admin panel.";
  }

  adminToggle.addEventListener("click", () => {
    adminPanel.classList.add("is-open");
    syncAdminState();
  });

  adminClose.addEventListener("click", () => {
    adminPanel.classList.remove("is-open");
  });

  adminLoginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const adminId = form.get("adminId").trim();
    const adminPassword = form.get("adminPassword").trim();

    if (
      adminId === adminCredentials.id &&
      adminPassword === adminCredentials.password
    ) {
      sessionStorage.setItem(adminSessionKey, "true");
      event.currentTarget.reset();
      syncAdminState("Login successful.");
      return;
    }

    syncAdminState("Invalid admin ID or password.");
  });

  adminLogout.addEventListener("click", () => {
    sessionStorage.removeItem(adminSessionKey);
    syncAdminState("Logged out.");
  });

  document
    .querySelector("[data-admin-store-form]")
    .addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);

      storeData.hero.eyebrow = form.get("heroEyebrow").trim();
      storeData.hero.title = form.get("heroTitle").trim();
      storeData.hero.description = form.get("heroDescription").trim();
      storeData.hero.highlights = parseLines(form.get("heroHighlights"));
      storeData.store.name = form.get("storeName").trim();
      storeData.store.subtitle = form.get("storeSubtitle").trim();
      storeData.store.phone = form.get("storePhone").trim();
      storeData.store.address = form.get("storeAddress").trim();
      storeData.hours = parseLines(form.get("storeHours"))
        .map((line) => {
          const [day, ...timeParts] = line.split("|");
          return {
            day: (day || "").trim(),
            time: timeParts.join("|").trim(),
          };
        })
        .filter((item) => item.day && item.time);

      saveStoreData();
      renderSite();
      adminStatus.textContent = "Store details updated.";
    });

  document
    .querySelector("[data-admin-category-form]")
    .addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const title = form.get("categoryTitle").trim();
      const description = form.get("categoryDescription").trim();

      if (!title || !description) {
        adminStatus.textContent = "Category title and description are required.";
        return;
      }

      storeData.categories.push({ title, description });
      saveStoreData();
      renderSite();
      event.currentTarget.reset();
      adminStatus.textContent = "Category added.";
    });

  document
    .querySelector("[data-admin-review-form]")
    .addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const author = form.get("reviewAuthor").trim();
      const rating = form.get("reviewRating").trim();
      const text = form.get("reviewText").trim();

      if (!author || !rating || !text) {
        adminStatus.textContent = "Review author, rating, and text are required.";
        return;
      }

      storeData.reviews.push({ author, rating, text });
      saveStoreData();
      renderSite();
      event.currentTarget.reset();
      adminStatus.textContent = "Review added.";
    });

  document
    .querySelector("[data-admin-reset]")
    .addEventListener("click", () => {
      storeData = cloneData(defaultStoreData);
      saveStoreData();
      renderSite();
      adminStatus.textContent = "Website content reset to default.";
    });

  document.addEventListener("click", (event) => {
    const categoryIndex = event.target.getAttribute("data-delete-category");
    const reviewIndex = event.target.getAttribute("data-delete-review");

    if (categoryIndex !== null) {
      storeData.categories.splice(Number(categoryIndex), 1);
      saveStoreData();
      renderSite();
      adminStatus.textContent = "Category removed.";
    }

    if (reviewIndex !== null) {
      storeData.reviews.splice(Number(reviewIndex), 1);
      saveStoreData();
      renderSite();
      adminStatus.textContent = "Review removed.";
    }
  });

  syncAdminState();
}

function bindMobileNav() {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector(".nav-links");
  if (!navToggle || !navLinks) {
    return;
  }

  function setMenuOpen(isOpen) {
    navLinks.classList.toggle("is-open", isOpen);
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  navToggle.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("is-open"));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      setMenuOpen(false);
    }
  });
}

function activateReveal() {
  const revealItems = document.querySelectorAll(".reveal");

  revealItems.forEach((item, index) => {
    item.classList.remove("is-visible");
    item.style.transitionDelay = `${index * 70}ms`;
  });

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

bindMobileNav();
bindAdminActions();
renderSite();
