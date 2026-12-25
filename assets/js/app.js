(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme */
  const themeMeta = $('meta[name="theme-color"]');
  const themeToggle = $(".theme-toggle");

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", next === "dark" ? "#0B1220" : "#1B3A5F");
    }
  }

  try {
    applyTheme(localStorage.getItem("pp-theme") || "light");
  } catch {
    applyTheme("light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("pp-theme", next);
      } catch {
        /* ignore */
      }
    });
  }

  /* Mobile menu */
  const menuToggle = $(".menu-toggle");
  const nav = $("#site-nav");

  function closeMenu() {
    if (!menuToggle || !nav) return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    });

    $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* Header state */
  const header = $(".site-header");
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Reveal on scroll */
  const revealItems = $$(".reveal");
  if (revealItems.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            const aboveViewport = entry.boundingClientRect.top < 0;
            if (entry.isIntersecting || aboveViewport) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealItems.forEach((item) => revealObserver.observe(item));
    }
  }

  /* Generic tab groups */
  function setTab(group, selectedButton) {
    const buttons = $$('[role="tab"]', group);
    buttons.forEach((button) => {
      const active = button === selectedButton;
      button.setAttribute("aria-selected", active ? "true" : "false");
      button.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      if (panel) panel.hidden = !active;
    });
  }

  $$('[data-tabs]').forEach((group) => {
    const buttons = $$('[role="tab"]', group);
    if (!buttons.length) return;

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => setTab(group, button));
      button.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % buttons.length;
        if (event.key === "ArrowLeft")
          nextIndex = (index - 1 + buttons.length) % buttons.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = buttons.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        buttons[nextIndex].focus();
        setTab(group, buttons[nextIndex]);
      });
    });
  });

  /* Orders gallery */
  const gallery = $("[data-orders-gallery]");
  if (gallery) {
    const buttons = $$('[role="tab"]', gallery);
    const image = $("#orders-image");
    const caption = $("#orders-caption");

    buttons.forEach((button, index) => {
      const activate = () => {
        buttons.forEach((item) => {
          const active = item === button;
          item.setAttribute("aria-selected", active ? "true" : "false");
          item.tabIndex = active ? 0 : -1;
        });
        if (image) {
          image.src = button.dataset.img;
          image.alt = button.dataset.alt;
        }
        if (caption) caption.textContent = button.dataset.caption;
      };

      button.addEventListener("click", activate);
      button.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight")
          nextIndex = (index + 1) % buttons.length;
        if (event.key === "ArrowUp" || event.key === "ArrowLeft")
          nextIndex = (index - 1 + buttons.length) % buttons.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = buttons.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        buttons[nextIndex].focus();
        buttons[nextIndex].click();
      });
    });
  }

  /* Digital twin */
  const twinConfigNode = $("#twin-config");
  const twinShell = $("[data-twin]");
  if (twinConfigNode && twinShell) {
    let twin = null;
    try {
      twin = JSON.parse(twinConfigNode.textContent);
    } catch {
      twin = null;
    }

    if (twin && Array.isArray(twin.parts) && twin.parts.length) {
      const parts = twin.parts;
      const numbered = parts.filter((part) => typeof part.x === "number");
      const byNumber = new Map(parts.map((part) => [String(part.n), part]));
      let current = String(twin.initial || "15");

      const panel = {
        pos: $("#twin-pos"),
        name: $("#twin-name"),
        code: $("#twin-code"),
        qty: $("#twin-qty"),
        it: $("#twin-it"),
        note: $("#twin-note"),
        count: $("#twin-count"),
      };

      function format(template, values) {
        return String(template).replace(/\{(\w+)\}/g, (_, key) =>
          values[key] === undefined ? "" : values[key]
        );
      }

      function selectPart(number, options = {}) {
        const part = byNumber.get(String(number));
        if (!part) return;
        current = String(part.n);

        if (panel.pos) panel.pos.textContent = String(part.n);
        if (panel.name) panel.name.textContent = part.name;
        if (panel.code) panel.code.textContent = part.code;
        if (panel.qty) panel.qty.textContent = String(part.qty);
        if (panel.it) panel.it.textContent = part.it;
        if (panel.note) panel.note.textContent = part.note;
        if (panel.count) {
          panel.count.textContent =
            typeof part.x === "number"
              ? format(twin.labels.positionOf, { n: part.n })
              : twin.labels.notNumbered;
        }

        const readout = $("#twin-dialog-readout");
        if (readout && readout.children.length >= 3) {
          readout.children[0].textContent = String(part.n);
          readout.children[1].textContent = part.name;
          readout.children[2].textContent = part.code;
        }

        $$("[data-twin-hotspot]").forEach((button) => {
          const active = button.dataset.n === String(part.n);
          button.setAttribute("aria-pressed", active ? "true" : "false");
        });

        if (options.scroll) {
          twinShell.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        }
      }

      function step(direction) {
        const activeIndex = numbered.findIndex((part) => String(part.n) === current);
        let nextIndex = activeIndex;
        if (activeIndex === -1) {
          nextIndex = direction > 0 ? 0 : numbered.length - 1;
        } else {
          nextIndex = (activeIndex + direction + numbered.length) % numbered.length;
        }
        selectPart(numbered[nextIndex].n);
      }

      document.addEventListener("click", (event) => {
        const hotspot = event.target.closest("[data-twin-hotspot]");
        if (hotspot) {
          selectPart(hotspot.dataset.n);
          return;
        }

        const bomSelect = event.target.closest("[data-bom-select]");
        if (bomSelect) {
          selectPart(bomSelect.dataset.n, { scroll: true });
          const dialog = bomSelect.closest("dialog");
          if (dialog) dialog.close();
          return;
        }

        const openBom = event.target.closest("[data-open-bom]");
        if (openBom) {
          const dialog = $("#bom-dialog");
          if (dialog && !dialog.open) dialog.showModal();
          return;
        }

        const openTwin = event.target.closest("[data-open-twin]");
        if (openTwin) {
          const dialog = $("#twin-dialog");
          if (dialog && !dialog.open) dialog.showModal();
          return;
        }

        const closeButton = event.target.closest("[data-close-dialog]");
        if (closeButton) {
          const dialog = closeButton.closest("dialog");
          if (dialog) dialog.close();
        }
      });

      const prev = $("[data-twin-prev]");
      const next = $("[data-twin-next]");
      if (prev) prev.addEventListener("click", () => step(-1));
      if (next) next.addEventListener("click", () => step(1));

      $$("dialog").forEach((dialog) => {
        dialog.addEventListener("click", (event) => {
          if (event.target === dialog) dialog.close();
        });
      });

      const bomSearch = $("#bom-search");
      const bomRows = $$("[data-bom-row]");
      const bomEmpty = $("#bom-empty");
      if (bomSearch) {
        bomSearch.addEventListener("input", () => {
          const query = bomSearch.value.trim().toLowerCase();
          let visible = 0;
          bomRows.forEach((row) => {
            const matches = !query || row.dataset.search.includes(query);
            row.hidden = !matches;
            if (matches) visible += 1;
          });
          if (bomEmpty) bomEmpty.hidden = visible !== 0;
        });
      }

      selectPart(twin.initial || "15");
    }
  }

  /* 3D model */
  const modelViewer = $("#part-viewer");
  const modelStage = $(".model-stage");
  if (modelViewer && modelStage) {
    const loading = $(".model-loading");
    const error = $(".model-error");

    let guard = 0;

    const loaded = () => {
      window.clearTimeout(guard);
      modelStage.classList.add("is-loaded");
      if (loading) loading.setAttribute("aria-hidden", "true");
      if (error) error.hidden = true;
    };

    const failed = () => {
      window.clearTimeout(guard);
      modelStage.classList.add("is-loaded");
      if (loading) loading.setAttribute("aria-hidden", "true");
      if (error) error.hidden = false;
    };

    modelViewer.addEventListener("load", loaded);
    modelViewer.addEventListener("error", failed);
    guard = window.setTimeout(() => {
      if (!modelStage.classList.contains("is-loaded")) failed();
    }, 15000);
    if (modelViewer.loaded) loaded();

    if (reduceMotion) modelViewer.removeAttribute("auto-rotate");

    const fullscreen = $("[data-model-fullscreen]");
    if (fullscreen) {
      fullscreen.addEventListener("click", async () => {
        try {
          if (document.fullscreenElement) {
            await document.exitFullscreen();
          } else if (modelStage.requestFullscreen) {
            await modelStage.requestFullscreen();
          }
        } catch {
          /* ignore */
        }
      });
    }

    const reset = $("[data-model-reset]");
    if (reset) {
      reset.addEventListener("click", () => {
        try {
          modelViewer.cameraOrbit = "35deg 70deg 110%";
          modelViewer.fieldOfView = "30deg";
          if (modelViewer.jumpCameraToGoal) modelViewer.jumpCameraToGoal();
        } catch {
          /* ignore */
        }
      });
    }
  }

  /* Contact form -> mailto */
  const contactForm = $("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const company = String(data.get("company") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      const subject = contactForm.dataset.subject || "PartPulse demo request";
      const to = contactForm.dataset.email || "s.kuytov@skuytov.eu";

      const body = [
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        "",
        message,
      ].join("\n");

      window.location.href = `mailto:${to}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    });
  }

  /* Copy email */
  $$("[data-copy-email]").forEach((button) => {
    button.addEventListener("click", async () => {
      const email = button.dataset.email;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        const status = $(".copy-status");
        if (status) {
          const original = status.dataset.original || status.textContent;
          status.textContent = button.dataset.copied || "Copied";
          status.hidden = false;
          window.setTimeout(() => {
            status.textContent = original;
          }, 2200);
        }
      } catch {
        /* ignore */
      }
    });
  });

  /* Active nav link */
  const navLinks = $$("#site-nav a[href^='#']");
  if (navLinks.length && "IntersectionObserver" in window) {
    const sections = navLinks
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }
})();
