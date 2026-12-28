(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  const yearEl = document.getElementById("current-year");

  // Dynamic footer year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme initialization & persistence
  const savedTheme = localStorage.getItem("ya-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("ya-theme", next);
    });
  }

  // Mobile navigation drawer
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive project category filter
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const visible = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !visible);
        if (visible) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  // Copy email address
  if (copyEmailBtn && copyFeedback) {
    const defaultNote = copyFeedback.textContent;
    copyEmailBtn.addEventListener("click", async () => {
      const email = "yousab000ashraf@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = "Copied yousab000ashraf@gmail.com to clipboard.";
      } catch {
        copyFeedback.textContent = "Email: yousab000ashraf@gmail.com";
      }
      window.setTimeout(() => {
        copyFeedback.textContent = defaultNote;
      }, 3000);
    });
  }

  // Scroll-reveal observer (only hides below-the-fold elements when observer is active)
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    root.classList.add("js-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // Active section highlighting in navbar
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__links a");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
