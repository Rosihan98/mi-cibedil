/* =========================================================
   WEBSITE MI MATHLA'UL ANWAR CIBEDIL
   ---------------------------------------------------------
   JavaScript Controller
   Version : 3.0
   ========================================================= */

"use strict";

/* =========================================================
   DOM ELEMENTS
========================================================= */

const header = document.querySelector(".header");

const menuToggle = document.getElementById("menuToggle");

const navWrapper = document.getElementById("navWrapper");

const navMenu = document.getElementById("navMenu");

const dropdowns = document.querySelectorAll(".nav-menu .dropdown");

const navLinks = document.querySelectorAll(".nav-menu a");

/* =========================================================
   MOBILE NAVIGATION
========================================================= */

function setMenuIcon(isOpen) {
  if (!menuToggle) {
    return;
  }

  const icon = menuToggle.querySelector("i");

  if (!icon) {
    return;
  }

  icon.classList.toggle("fa-bars", !isOpen);

  icon.classList.toggle("fa-xmark", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

/* =========================================================
   CLOSE MOBILE MENU
========================================================= */

function closeMobileMenu() {
  if (navWrapper) {
    navWrapper.classList.remove("active");
  }

  dropdowns.forEach((dropdown) => {
    dropdown.classList.remove("active");
  });

  setMenuIcon(false);
}

/* =========================================================
   OPEN / CLOSE HAMBURGER
========================================================= */

if (menuToggle && navWrapper) {
  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();

    const isOpen = navWrapper.classList.toggle("active");

    setMenuIcon(isOpen);
  });
}

/* =========================================================
   MOBILE DROPDOWN
========================================================= */

dropdowns.forEach((dropdown) => {
  const dropdownLink = dropdown.querySelector(":scope > a");

  if (!dropdownLink) {
    return;
  }

  dropdownLink.addEventListener("click", (event) => {
    if (window.innerWidth <= 850) {
      event.preventDefault();

      event.stopPropagation();

      dropdown.classList.toggle("active");
    }
  });
});

/* =========================================================
   CLOSE MENU AFTER LINK CLICK
========================================================= */

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth > 850) {
      return;
    }

    const parentDropdown = link.closest(".dropdown");

    const isDropdownButton =
      parentDropdown && link === parentDropdown.querySelector(":scope > a");

    /*
     * Jangan tutup menu ketika
     * tombol dropdown utama diklik.
     */

    if (isDropdownButton) {
      return;
    }

    closeMobileMenu();
  });
});

/* =========================================================
   CLOSE MENU WHEN CLICKING OUTSIDE
========================================================= */

document.addEventListener("click", (event) => {
  if (!navWrapper || !menuToggle) {
    return;
  }

  if (window.innerWidth > 850) {
    return;
  }

  const clickedInsideMenu = navWrapper.contains(event.target);

  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    closeMobileMenu();
  }
});

/* =========================================================
   RESET MENU WHEN RETURNING TO DESKTOP
========================================================= */

window.addEventListener("resize", () => {
  if (window.innerWidth > 850) {
    closeMobileMenu();
  }
});

/* =========================================================
   LIGHTBOX STRUKTUR ORGANISASI
========================================================= */

const openLightbox = document.getElementById("openLightbox");

const lightbox = document.getElementById("lightbox");

const closeLightbox = document.querySelector(".close-lightbox");

function hideLightbox() {
  if (!lightbox) {
    return;
  }

  lightbox.classList.remove("active");

  document.body.style.overflow = "";
}

if (openLightbox && lightbox) {
  openLightbox.addEventListener("click", () => {
    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
  });
}

if (closeLightbox) {
  closeLightbox.addEventListener("click", hideLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      hideLightbox();
    }
  });
}

/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

window.addEventListener(
  "scroll",
  () => {
    if (!header) {
      return;
    }

    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  },
  {
    passive: true,
  },
);

/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections = document.querySelectorAll("section[id]");

if (sections.length > 0 && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const currentId = entry.target.id;

        navLinks.forEach((link) => {
          const href = link.getAttribute("href");

          if (href === `#${currentId}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      });
    },
    {
      rootMargin: "-25% 0px -65% 0px",
    },
  );

  sections.forEach((section) => {
    observer.observe(section);
  });
}

/* =========================================================
   IMAGE ERROR HANDLING
========================================================= */

const images = document.querySelectorAll("img");

images.forEach((image) => {
  image.addEventListener("error", () => {
    image.classList.add("image-error");

    console.warn(`Gambar tidak ditemukan: ${image.src}`);
  });
});

/* =========================================================
   PAGE READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");
});

/* =========================================================
   GALLERY FILTER
========================================================= */

const galleryFilters = document.querySelectorAll(".gallery-filter button");

const galleryCards = document.querySelectorAll(".gallery-card");

galleryFilters.forEach((button) => {
  button.addEventListener("click", () => {
    galleryFilters.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    galleryCards.forEach((card) => {
      const category = card.dataset.category;

      if (filter === "all" || category === filter) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
});

/* =========================================================
   GALLERY LIGHTBOX
========================================================= */

const galleryLightbox = document.getElementById("galleryLightbox");

const galleryLightboxImage = document.getElementById("galleryLightboxImage");

const galleryCaption = document.getElementById("galleryCaption");

const galleryClose = document.getElementById("galleryClose");

galleryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");

    if (!image || !galleryLightbox) {
      return;
    }

    if (galleryLightboxImage) {
      galleryLightboxImage.src = image.src;

      galleryLightboxImage.alt = image.alt;
    }

    if (galleryCaption) {
      galleryCaption.textContent = card.dataset.title || "";
    }

    galleryLightbox.classList.add("active");

    document.body.style.overflow = "hidden";
  });
});

/* =========================================================
   CLOSE GALLERY LIGHTBOX
========================================================= */

function closeGalleryLightbox() {
  if (!galleryLightbox) {
    return;
  }

  galleryLightbox.classList.remove("active");

  document.body.style.overflow = "";

  setTimeout(() => {
    if (galleryLightboxImage) {
      galleryLightboxImage.src = "";
    }
  }, 300);
}

if (galleryClose) {
  galleryClose.addEventListener("click", closeGalleryLightbox);
}

if (galleryLightbox) {
  galleryLightbox.addEventListener("click", (event) => {
    if (event.target === galleryLightbox) {
      closeGalleryLightbox();
    }
  });
}

/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  if (lightbox && lightbox.classList.contains("active")) {
    hideLightbox();
  }

  if (galleryLightbox && galleryLightbox.classList.contains("active")) {
    closeGalleryLightbox();
  }
});
