/**
 * NEXORA Campaign Website — Main Interactive Script
 * Pure Vanilla JavaScript (no external dependencies)
 */

(function () {
  "use strict";

  const config = window.NEXORA_CONFIG;
  if (!config) return;

  const ICONS = {
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
    wireless: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="19.5" r="1"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    design: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M12 22V12"/><path d="M22 7v10l-10 5"/><path d="M2 7v10l10 5"/></svg>`,
    performance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
    connectivity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    support: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  };

  /**
   * Helper to safely read nested config keys (e.g., "hero.heading")
   */
  function getConfigValue(path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), config);
  }

  /**
   * Populate text and link elements marked with data-config attributes
   */
  function hydrateStaticBindings() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const value = getConfigValue(el.getAttribute("data-config"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    const announcementLink = document.querySelector('[data-config-link="announcement"]');
    if (announcementLink && config.announcement) {
      announcementLink.href = config.announcement.linkHref;
      announcementLink.innerHTML = `${config.announcement.linkText} <span aria-hidden="true">&rarr;</span>`;
    }

    document.querySelectorAll('[data-config-link="navCta"]').forEach((el) => {
      if (config.navCta) {
        el.href = config.navCta.href;
        el.textContent = config.navCta.label;
      }
    });

    const linkMap = {
      "hero.primaryCta": config.hero?.primaryCta,
      "hero.secondaryCta": config.hero?.secondaryCta,
      "featuredProduct.cta": config.featuredProduct ? {
        label: config.featuredProduct.ctaLabel,
        href: config.featuredProduct.ctaHref,
      } : null,
      "promoBanner.cta": config.promoBanner ? {
        label: config.promoBanner.ctaLabel,
        href: config.promoBanner.ctaHref,
      } : null,
    };

    Object.entries(linkMap).forEach(([key, data]) => {
      const el = document.querySelector(`[data-config-link="${key}"]`);
      if (el && data) {
        el.href = data.href;
        el.textContent = data.label;
      }
    });

    // Images
    const heroImg = document.getElementById("hero-image");
    if (heroImg && config.hero) {
      heroImg.src = config.hero.image;
      heroImg.alt = config.hero.imageAlt;
    }

    const featuredImg = document.getElementById("featured-image");
    if (featuredImg && config.featuredProduct) {
      featuredImg.src = config.featuredProduct.image;
      featuredImg.alt = config.featuredProduct.imageAlt;
    }

    const featuredBadge = document.getElementById("featured-badge");
    if (featuredBadge && config.featuredProduct) {
      featuredBadge.textContent = config.featuredProduct.badge;
    }

    const innovationImg = document.getElementById("innovation-image");
    if (innovationImg && config.innovation) {
      innovationImg.src = config.innovation.image;
      innovationImg.alt = config.innovation.imageAlt;
    }

    const promoImg = document.getElementById("promo-image");
    if (promoImg && config.promoBanner) {
      promoImg.src = config.promoBanner.image;
      promoImg.alt = config.promoBanner.imageAlt;
    }

    // Contact section & Footer contact details (static informational)
    const contactEmail = document.getElementById("contact-email-link");
    const contactPhone = document.getElementById("contact-phone-text");
    const contactLocation = document.getElementById("contact-location-text");
    if (contactEmail && config.contact) {
      contactEmail.textContent = config.contact.email;
      contactEmail.href = `mailto:${config.contact.email}`;
    }
    if (contactPhone && config.contact) {
      contactPhone.textContent = config.contact.phone;
    }
    if (contactLocation && config.contact) {
      contactLocation.textContent = config.contact.location;
    }

    const footerEmail = document.getElementById("footer-email");
    const footerPhone = document.getElementById("footer-phone");
    const footerLocation = document.getElementById("footer-location");
    if (footerEmail && config.contact) {
      footerEmail.textContent = config.contact.email;
      footerEmail.href = `mailto:${config.contact.email}`;
    }
    if (footerPhone && config.contact) {
      footerPhone.textContent = config.contact.phone;
    }
    if (footerLocation && config.contact) {
      footerLocation.textContent = config.contact.location;
    }
  }

  /**
   * Render dynamic sections from config.js
   */
  function renderDynamicSections() {
    // Navigation & Mobile Navigation
    const navList = document.getElementById("nav-list");
    const mobileNavList = document.getElementById("mobile-nav-list");
    const footerNavLinks = document.getElementById("footer-nav-links");

    if (navList && Array.isArray(config.navigation)) {
      navList.innerHTML = config.navigation
        .map(
          (item, index) =>
            `<li><a href="${item.href}" class="nav-link${index === 0 ? " active" : ""}">${item.label}</a></li>`
        )
        .join("");
    }

    if (mobileNavList && Array.isArray(config.navigation)) {
      mobileNavList.innerHTML = config.navigation
        .map((item) => `<li><a href="${item.href}" class="nav-link">${item.label}</a></li>`)
        .join("");
    }

    if (footerNavLinks && Array.isArray(config.navigation)) {
      footerNavLinks.innerHTML = config.navigation
        .map((item) => `<li><a href="${item.href}" class="footer-link">${item.label}</a></li>`)
        .join("");
    }

    // Hero Stats
    const heroStats = document.getElementById("hero-stats");
    if (heroStats && Array.isArray(config.hero?.stats)) {
      heroStats.innerHTML = config.hero.stats
        .map(
          (stat) => `
          <div>
            <span class="hero-stat-value">${stat.value}</span>
            <span class="hero-stat-label">${stat.label}</span>
          </div>`
        )
        .join("");
    }

    // Featured Product Specs
    const featuredList = document.getElementById("featured-features-list");
    if (featuredList && Array.isArray(config.featuredProduct?.features)) {
      featuredList.innerHTML = config.featuredProduct.features
        .map(
          (feat) => `
          <li class="featured-spec-item">
            <strong>${feat.title}</strong>
            <span>${feat.detail}</span>
          </li>`
        )
        .join("");
    }

    // Categories Grid & Footer Category Links
    const categoriesGrid = document.getElementById("categories-grid");
    const footerCategoryLinks = document.getElementById("footer-category-links");

    if (categoriesGrid && Array.isArray(config.categories?.items)) {
      categoriesGrid.innerHTML = config.categories.items
        .map(
          (cat) => `
          <article class="category-card reveal">
            <div class="category-media">
              <img src="${cat.image}" alt="${cat.imageAlt}" loading="lazy" width="400" height="250" />
            </div>
            <div class="category-body">
              <h3 class="category-title">${cat.name}</h3>
              <p class="category-desc">${cat.description}</p>
              <a href="${cat.href}" class="category-link">
                Explore ${cat.name} <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </article>`
        )
        .join("");
    }

    if (footerCategoryLinks && Array.isArray(config.categories?.items)) {
      footerCategoryLinks.innerHTML = config.categories.items
        .map((cat) => `<li><a href="#products" class="footer-link">${cat.name}</a></li>`)
        .join("");
    }

    // Trending Products Grid
    const trendingGrid = document.getElementById("trending-grid");
    if (trendingGrid && Array.isArray(config.trending?.items)) {
      trendingGrid.innerHTML = config.trending.items
        .map(
          (product) => `
          <article class="product-card reveal">
            <div class="product-media">
              <span class="product-category-tag">${product.category}</span>
              <img src="${product.image}" alt="${product.imageAlt}" loading="lazy" width="400" height="300" />
            </div>
            <div class="product-body">
              <h3 class="product-name">${product.name}</h3>
              <p class="product-desc">${product.description}</p>
              <div class="product-footer">
                <span class="product-price">${product.price}</span>
                <button
                  type="button"
                  class="btn btn-outline btn-sm view-details-btn"
                  data-product-id="${product.id}"
                >
                  View Details
                </button>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    // Innovation Pillars
    const innovationPillars = document.getElementById("innovation-pillars");
    if (innovationPillars && Array.isArray(config.innovation?.highlights)) {
      innovationPillars.innerHTML = config.innovation.highlights
        .map(
          (item) => `
          <div class="pillar-card">
            <div class="pillar-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.cpu}</div>
            <h3 class="pillar-title">${item.title}</h3>
            <p class="pillar-desc">${item.description}</p>
          </div>`
        )
        .join("");
    }

    // Why Choose NEXORA
    const whyGrid = document.getElementById("why-grid");
    if (whyGrid && Array.isArray(config.whyChoose?.items)) {
      whyGrid.innerHTML = config.whyChoose.items
        .map(
          (item) => `
          <article class="why-card reveal">
            <div class="why-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.design}</div>
            <h3 class="why-title">${item.title}</h3>
            <p class="why-desc">${item.description}</p>
          </article>`
        )
        .join("");
    }

    // Social Links
    const footerSocials = document.getElementById("footer-socials");
    if (footerSocials && Array.isArray(config.socials)) {
      footerSocials.innerHTML = config.socials
        .map(
          (social) => `
          <a
            href="${social.href}"
            class="social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${social.name}"
          >
            ${ICONS[social.icon] || ""}
          </a>`
        )
        .join("");
    }
  }

  /**
   * Mobile Navigation Drawer Toggle
   */
  function initMobileNav() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    const closeDrawer = () => {
      toggleBtn.classList.remove("is-open");
      drawer.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("is-open");
      toggleBtn.classList.toggle("is-open", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /**
   * Sticky Header State, Active Nav Link on Scroll, and Back-to-Top Button
   */
  function initScrollHandlers() {
    const header = document.getElementById("site-header");
    const backToTopBtn = document.getElementById("back-to-top");
    const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
    const sections = navLinks
      .map((link) => {
        const href = link.getAttribute("href");
        return href && href.startsWith("#") ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    function onScroll() {
      const scrollY = window.scrollY;

      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 24);
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle("is-visible", scrollY > 420);
      }

      // Active navigation link highlighting
      const scrollPosition = scrollY + 140;
      let currentId = sections[0]?.id || "";

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
          currentId = section.id;
        }
      });

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", isActive);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /**
   * Scroll Reveal Animations via Intersection Observer
   */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /**
   * Product Quick-View Modal for Trending & Featured Products
   */
  function initProductModal() {
    const modal = document.getElementById("product-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const notifyBtn = document.getElementById("modal-notify-btn");
    const featuredQuickViewBtn = document.getElementById("featured-quick-view-btn");
    if (!modal) return;

    const modalImg = document.getElementById("modal-product-image");
    const modalCat = document.getElementById("modal-product-category");
    const modalTitle = document.getElementById("modal-product-title");
    const modalPrice = document.getElementById("modal-product-price");
    const modalDesc = document.getElementById("modal-product-description");
    const modalSpecs = document.getElementById("modal-product-specs");

    function openModal(product) {
      if (!product) return;
      modalImg.src = product.image;
      modalImg.alt = product.imageAlt || product.name;
      modalCat.textContent = product.category || "FLAGSHIP";
      modalTitle.textContent = product.name;
      modalPrice.textContent = product.price;
      modalDesc.textContent = product.description;
      modalSpecs.innerHTML = (product.specs || [])
        .map((spec) => `<li>${spec}</li>`)
        .join("");

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".view-details-btn");
      if (!trigger) return;
      const productId = trigger.getAttribute("data-product-id");
      const found = config.trending?.items?.find((item) => item.id === productId);
      openModal(found);
    });

    if (featuredQuickViewBtn && config.featuredProduct) {
      featuredQuickViewBtn.addEventListener("click", () => {
        openModal({
          name: config.featuredProduct.name,
          category: config.featuredProduct.badge,
          price: config.featuredProduct.price,
          description: config.featuredProduct.description,
          image: config.featuredProduct.image,
          imageAlt: config.featuredProduct.imageAlt,
          specs: config.featuredProduct.features.map((f) => `${f.title}: ${f.detail}`),
        });
      });
    }

    closeBtn?.addEventListener("click", closeModal);
    notifyBtn?.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /**
   * Featured Product Finish Swatches & Trending Category Filter
   */
  function initInteractiveFilters() {
    const finishSwatches = document.getElementById("featured-finish-swatches");
    const finishNameEl = document.getElementById("featured-finish-name");
    if (finishSwatches && finishNameEl) {
      finishSwatches.addEventListener("click", (event) => {
        const btn = event.target.closest(".finish-swatch");
        if (!btn) return;
        finishSwatches.querySelectorAll(".finish-swatch").forEach((s) => s.classList.remove("is-active"));
        btn.classList.add("is-active");
        finishNameEl.textContent = btn.getAttribute("data-finish") || "Obsidian Titanium";
      });
    }

    const filterBar = document.getElementById("trending-filters");
    const trendingGrid = document.getElementById("trending-grid");
    if (!filterBar || !trendingGrid) return;

    function applyFilter(category) {
      filterBar.querySelectorAll(".filter-pill").forEach((pill) => {
        const match = pill.getAttribute("data-filter") === category;
        pill.classList.toggle("is-active", match);
        pill.setAttribute("aria-selected", String(match));
      });

      const items = config.trending?.items || [];
      const filtered =
        category === "all"
          ? items
          : items.filter((item) => item.category.toLowerCase() === category.toLowerCase());

      const listToRender = filtered.length ? filtered : items;
      trendingGrid.innerHTML = listToRender
        .map(
          (product) => `
          <article class="product-card reveal is-visible">
            <div class="product-media">
              <span class="product-category-tag">${product.category}</span>
              <img src="${product.image}" alt="${product.imageAlt}" loading="lazy" width="400" height="300" />
            </div>
            <div class="product-body">
              <h3 class="product-name">${product.name}</h3>
              <p class="product-desc">${product.description}</p>
              <div class="product-footer">
                <span class="product-price">${product.price}</span>
                <button
                  type="button"
                  class="btn btn-outline btn-sm view-details-btn"
                  data-product-id="${product.id}"
                >
                  View Details
                </button>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    filterBar.addEventListener("click", (event) => {
      const pill = event.target.closest(".filter-pill");
      if (!pill) return;
      applyFilter(pill.getAttribute("data-filter") || "all");
    });

    // Clicking a category card link filters Trending Products if matching
    const categoriesGrid = document.getElementById("categories-grid");
    if (categoriesGrid) {
      categoriesGrid.addEventListener("click", (event) => {
        const link = event.target.closest(".category-link");
        if (!link) return;
        const card = link.closest(".category-card");
        const title = card?.querySelector(".category-title")?.textContent?.trim();
        if (!title) return;
        const hasMatchingPill = Array.from(filterBar.querySelectorAll(".filter-pill")).some(
          (p) => p.getAttribute("data-filter")?.toLowerCase() === title.toLowerCase()
        );
        applyFilter(hasMatchingPill ? title : "all");
      });
    }
  }

  /**
   * Initialize Application
   */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateStaticBindings();
    renderDynamicSections();
    initInteractiveFilters();
    initMobileNav();
    initScrollHandlers();
    initScrollReveal();
    initProductModal();
  });
})();
