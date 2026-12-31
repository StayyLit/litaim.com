(function () {
  "use strict";

  /**
   * Initialize responsive mobile navigation toggle.
   */
  function initNavToggle() {
    var toggleBtn = document.getElementById("nav-toggle");
    var navLinks = document.getElementById("nav-links");
    if (!toggleBtn || !navLinks) {
      return;
    }

    toggleBtn.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /**
   * Create a single project tile element from a registry object.
   * @param {Object} project
   * @returns {HTMLElement}
   */
  function buildProjectTile(project) {
    var hasUrl = Boolean(project.url && project.url.trim().length > 0);
    var tile = document.createElement(hasUrl ? "a" : "div");
    tile.className = "build-tile";
    tile.setAttribute("data-category", String(project.category || "other"));

    if (hasUrl) {
      tile.href = project.url;
      if (project.external) {
        tile.target = "_blank";
        tile.rel = "noopener noreferrer";
      }
    } else {
      tile.setAttribute("aria-disabled", "true");
    }

    var header = document.createElement("div");
    header.className = "build-tile-header";

    var nameEl = document.createElement("span");
    nameEl.className = "build-tile-name";
    nameEl.textContent = project.name || "Untitled Build";

    var statusEl = document.createElement("span");
    var statusText = String(project.status || "Planned");
    var isLive = statusText.toLowerCase() === "live";
    statusEl.className = isLive ? "build-tile-status" : "build-tile-status soon";
    statusEl.textContent = statusText;

    header.appendChild(nameEl);
    header.appendChild(statusEl);

    var descEl = document.createElement("p");
    descEl.className = "build-tile-desc";
    descEl.textContent = project.description || "";

    var footer = document.createElement("div");
    footer.className = "build-tile-footer";

    var catEl = document.createElement("span");
    catEl.textContent = String(project.category || "build").toUpperCase();

    var arrowEl = document.createElement("span");
    arrowEl.className = "build-tile-arrow";
    arrowEl.textContent = hasUrl ? (project.external ? "↗" : "→") : "—";

    footer.appendChild(catEl);
    footer.appendChild(arrowEl);

    tile.appendChild(header);
    tile.appendChild(descEl);
    tile.appendChild(footer);

    return tile;
  }

  /**
   * Render More Builds grid and bind category filter buttons.
   */
  function initProjectsGrid() {
    var grid = document.getElementById("more-builds-grid");
    var filterBar = document.getElementById("builds-filter-bar");
    if (!grid) {
      return;
    }

    var projects = Array.isArray(window.LITAIM_PROJECTS)
      ? window.LITAIM_PROJECTS
      : [];

    function render(category) {
      grid.textContent = "";
      var filtered = category === "all"
        ? projects
        : projects.filter(function (item) {
            return String(item.category || "").toLowerCase() === category;
          });

      if (filtered.length === 0) {
        var empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "No builds listed in this category yet.";
        grid.appendChild(empty);
        return;
      }

      var fragment = document.createDocumentFragment();
      filtered.forEach(function (project) {
        fragment.appendChild(buildProjectTile(project));
      });
      grid.appendChild(fragment);
    }

    if (filterBar) {
      var buttons = filterBar.querySelectorAll(".filter-btn");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var selected = String(btn.getAttribute("data-filter") || "all").toLowerCase();
          buttons.forEach(function (b) {
            b.classList.remove("active");
            b.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("active");
          btn.setAttribute("aria-pressed", "true");
          render(selected);
        });
      });
    }

    render("all");
  }

  /**
   * Bind copy-email button in the support panel.
   */
  function initCopyEmail() {
    var copyBtn = document.getElementById("copy-email-btn");
    var feedback = document.getElementById("copy-email-feedback");
    if (!copyBtn) {
      return;
    }

    var emailAddress = "stayylit@litaim.com";

    copyBtn.addEventListener("click", function () {
      function showStatus(msg) {
        if (feedback) {
          feedback.textContent = msg;
          window.setTimeout(function () {
            feedback.textContent = "";
          }, 2600);
        }
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(emailAddress).then(
          function () {
            showStatus("Copied: " + emailAddress);
          },
          function () {
            showStatus("Email: " + emailAddress);
          }
        );
      } else {
        showStatus("Email: " + emailAddress);
      }
    });
  }

  /**
   * Update copyright year automatically.
   */
  function initFooterYear() {
    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavToggle();
    initProjectsGrid();
    initCopyEmail();
    initFooterYear();
  });
})();
