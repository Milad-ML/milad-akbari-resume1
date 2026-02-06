document.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");
  const accordions = document.querySelectorAll(".accordion");
  const yearSpan = document.getElementById("year");
  const themeToggle = document.getElementById("themeToggle");

  /* ---- Section navigation ---- */
  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const targetSection = document.getElementById(targetId);

      // Update nav active state
      navButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Show target section
      sections.forEach((section) => {
        section.classList.toggle("active-section", section.id === targetId);
      });

      // Smooth scroll to top of main area
      const main = document.getElementById("main");
      if (main) {
        main.focus({ preventScroll: true });
        window.scrollTo({
          top: main.getBoundingClientRect().top + window.pageYOffset - 18,
          behavior: "smooth",
        });
      }
    });
  });

  /* ---- Accordion behavior ---- */
  accordions.forEach((acc) => {
    const header = acc.querySelector(".accordion-header");
    const body = acc.querySelector(".accordion-body");

    // Initial open state if data-open="true"
    const initialOpen = acc.getAttribute("data-open") === "true";
    const controlsId = body.id;
    const isExpanded = initialOpen;

    header.setAttribute("aria-expanded", String(isExpanded));
    if (initialOpen) {
      acc.dataset.open = "true";
      body.style.maxHeight = body.scrollHeight + "px";
    }

    header.addEventListener("click", () => {
      const openNow = acc.getAttribute("data-open") === "true";
      const parentGroup = acc.closest(".accordion-group");
      const inGroup = parentGroup ? parentGroup.querySelectorAll(".accordion") : [];

      // Close other accordions in the same group (accordion behavior)
      inGroup.forEach((sib) => {
        if (sib !== acc) {
          sib.dataset.open = "false";
          const sibHeader = sib.querySelector(".accordion-header");
          const sibBody = sib.querySelector(".accordion-body");
          if (sibHeader) {
            sibHeader.setAttribute("aria-expanded", "false");
            if (sibBody) sibBody.style.maxHeight = null;
          }
        }
      });

      // Toggle current
      const newState = !openNow;
      acc.dataset.open = String(newState);
      header.setAttribute("aria-expanded", String(newState));
      if (newState) {
        body.style.maxHeight = body.scrollHeight + "px";
      } else {
        body.style.maxHeight = null;
      }
    });

    // Allow keyboard toggle with Enter/Space (already buttons, but extra safety)
    header.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        header.click();
      }
    });
  });

  /* ---- Theme toggle (light / dark) ---- */
  const root = document.documentElement;
  const storedTheme = window.localStorage.getItem("theme-preference");

  const applyTheme = (mode) => {
    if (mode === "dark") {
      root.classList.add("dark");
      if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", "true");
        themeToggle.querySelector(".theme-icon").textContent = "☀️";
        themeToggle.querySelector(".theme-label").textContent = "Light mode";
      }
    } else {
      root.classList.remove("dark");
      if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", "false");
        themeToggle.querySelector(".theme-icon").textContent = "🌙";
        themeToggle.querySelector(".theme-label").textContent = "Dark mode";
      }
    }
  };

  // Initial theme from storage or system preference
  if (storedTheme === "dark" || storedTheme === "light") {
    applyTheme(storedTheme);
  } else {
    const prefersDark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = root.classList.contains("dark");
      const newMode = isDark ? "light" : "dark";
      applyTheme(newMode);
      window.localStorage.setItem("theme-preference", newMode);
    });
  }

  /* ---- Footer year ---- */
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});