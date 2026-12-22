(function () {
  if (window.__mfMobileNavLoaded) return;
  window.__mfMobileNavLoaded = true;

  function initMobileNav() {
    const header = document.querySelector("header");
    if (!header) return;

    const nav = header.querySelector("nav");
    if (!nav) return;

    if (header.querySelector(".mf-menu-toggle")) return;

    const style = document.createElement("style");
    style.textContent = `
      .mf-menu-toggle {
        display: none;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 10px;
        border: 1px solid rgba(212, 175, 55, 0.45);
        background: rgba(14, 16, 21, 0.9);
        color: #d4af37;
        font-size: 20px;
        cursor: pointer;
        flex-shrink: 0;
        transition: background 0.2s, border-color 0.2s;
      }
      .mf-menu-toggle:hover {
        background: rgba(212, 175, 55, 0.14);
        border-color: #f5d76e;
      }
      @media (max-width: 768px) {
        header {
          position: relative;
          flex-wrap: wrap;
        }
        .mf-menu-toggle {
          display: inline-flex;
        }
        header nav {
          display: none !important;
          position: absolute;
          top: 100%;
          inset-inline-start: 0;
          inset-inline-end: 0;
          flex-direction: column;
          gap: 6px;
          padding: 12px 16px;
          background: rgba(10, 12, 16, 0.98);
          border-top: 1px solid rgba(212, 175, 55, 0.25);
          border-bottom: 1px solid rgba(212, 175, 55, 0.35);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65);
          z-index: 9999;
        }
        header nav.mf-nav-open {
          display: flex !important;
        }
        header nav a,
        header nav button {
          width: 100%;
          text-align: start;
          padding: 10px 12px;
          border-radius: 8px;
          box-sizing: border-box;
        }
      }
    `;
    document.head.appendChild(style);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mf-menu-toggle";
    btn.setAttribute("aria-label", "Toggle menu");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = "&#9776;";

    nav.parentNode.insertBefore(btn, nav);

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = nav.classList.toggle("mf-nav-open");
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.innerHTML = isOpen ? "&#10005;" : "&#9776;";
    });

    document.addEventListener("click", function (e) {
      if (!header.contains(e.target) && nav.classList.contains("mf-nav-open")) {
        nav.classList.remove("mf-nav-open");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = "&#9776;";
      }
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("mf-nav-open");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = "&#9776;";
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileNav);
  } else {
    initMobileNav();
  }
})();
