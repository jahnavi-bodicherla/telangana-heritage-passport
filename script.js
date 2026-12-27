/* ==========================================================================
   Telangana Heritage Passport — Pure Vanilla JavaScript
   No frameworks · No build tools · Local browser persistence only
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "thp_collected_stamps_v1";

  const SITES = [
    {
      id: "ts-01",
      code: "TS-01",
      shortName: "Charminar",
      name: "Charminar",
      district: "Hyderabad",
      era: "1591 CE",
      period: "Qutb Shahi",
      category: "architecture",
      categoryLabel: "Forts & Palaces",
      image: "images/charminar.jpg",
      imageAlt: "Early morning view of Charminar monument in Hyderabad, Telangana",
      stampEligible: true,
      stampTitle: "Charminar",
      stampInk: "is-inked",
      stampRot: "rot-a",
      material: "Granite, lime mortar & stucco",
      summary:
        "Built in 1591 by Muhammad Quli Qutb Shah to mark the founding of Hyderabad, its four soaring minarets frame grand pointed arches at the historic heart of the old city.",
      dossier:
        "Rising 56 metres above the crossroads of Laad Bazaar, Charminar anchors the geometric street grid imagined for Hyderabad in the late sixteenth century. Each corner minaret houses a spiral staircase ascending past carved balconies and lotus-petal collars. On its uppermost terrace stands a quiet mosque opening toward the morning sky, overlooking the historic Char Kaman gateways.",
      visitingNote: "Best experienced at early dawn for calm plazas and soft light.",
      question:
        "Which ruler commissioned Charminar in 1591 at the founding center of Hyderabad?",
      options: [
        "Muhammad Quli Qutb Shah",
        "Rudrama Devi",
        "Ganapati Deva",
        "Mir Mahboob Ali Khan",
      ],
      answerIndex: 0,
      hint: "He was the fifth sultan of the Qutb Shahi dynasty.",
      explanation:
        "Charminar was commissioned in 1591 by Muhammad Quli Qutb Shah, the fifth Qutb Shahi sultan, anchoring the newly founded city south of the Musi River.",
    },
    {
      id: "ts-02",
      code: "TS-02",
      shortName: "Ramappa",
      name: "Ramappa Temple (Rudreshwara)",
      district: "Mulugu",
      era: "1213 CE",
      period: "Kakatiya",
      category: "sacred",
      categoryLabel: "Temples & Stone",
      image: "images/ramappa.jpg",
      imageAlt: "Ramappa Rudreshwara Temple in Mulugu with sculpted black basalt pillars",
      stampEligible: true,
      stampTitle: "Ramappa",
      stampInk: "is-inked-indigo",
      stampRot: "rot-b",
      material: "Dolerite basalt, sandstone & porous brick",
      summary:
        "A UNESCO World Heritage shrine celebrated for its seismic-cushion sandbox foundation, floating-brick roof tower, and exquisitely chiselled black basalt dancers.",
      dossier:
        "Constructed in 1213 CE under the Kakatiya dynasty by General Recharla Rudra, Rudreshwara Temple is uniquely named after its master sculptor, Ramappa. Its foundation trench is filled with sand, lime, and jaggery to absorb earth tremors. Above the carved sandstone walls rises a tiered pyramidal vimana made of bricks so porous they literally float in water, lightening the load on the stone beams below.",
      visitingNote: "Take time to inspect the bracket figures (Madanikas) under the eaves.",
      question:
        "What remarkable engineering feature keeps Ramappa Temple's tiered roof tower unexpectedly light?",
      options: [
        "Hollow bronze sheets bolted over timber",
        "Porous lightweight bricks that float in water",
        "Imported volcanic slate tiles pinned with iron",
        "Layered marble arches filled with granite chips",
      ],
      answerIndex: 1,
      hint: "Artisans fired clay mixed with chaff and sawdust so the finished masonry became porous.",
      explanation:
        "Ramappa's vimana spire is built from exceptionally porous 'floating bricks', drastically reducing the dead weight resting on its sanctum pillars.",
    },
    {
      id: "ts-03",
      code: "TS-03",
      shortName: "Golconda",
      name: "Golconda Fort",
      district: "Hyderabad",
      era: "12th–16th C.",
      period: "Kakatiya / Qutb Shahi",
      category: "architecture",
      categoryLabel: "Forts & Palaces",
      image: "images/golconda.jpg",
      imageAlt: "Weathered granite bastions of Golconda Fort rising over a rocky Deccan hill",
      stampEligible: true,
      stampTitle: "Golconda",
      stampInk: "is-inked-brass",
      stampRot: "rot-c",
      material: "Dressed Deccan granite & lime plaster",
      summary:
        "Originally a Kakatiya mud fort expanded into a formidable granite citadel by the Qutb Shahis, famed for its hilltop acoustics and historic diamond trade.",
      dossier:
        "Crowned by the Bala Hissar pavilion 120 metres above the plain, Golconda's triple circuit of granite ramparts stretches nearly ten kilometres with 87 semicircular bastions. Its celebrated acoustic portico at the Fateh Darwaza allows a sharp clap at the entrance to echo clearly up to the hilltop pavilion. Ingenious clay-pipe water channels once carried spring water upward across terraced royal gardens.",
      visitingNote: "Test the acoustic echo beneath the diamond-vaulted entrance portico.",
      question:
        "What famous architectural curiosity greets visitors standing beneath Golconda Fort's entrance portico?",
      options: [
        "A sunken mirror pool that reflects four minarets",
        "A rotating granite sundial aligned to the monsoon",
        "A clapping acoustic vault audible at the hilltop pavilion",
        "A carved underground tunnel leading to Charminar",
      ],
      answerIndex: 2,
      hint: "Visitors often pause near the entrance dome to make a sharp sound with their hands.",
      explanation:
        "Golconda's arched portico acts as a natural sound reflector: a clap near its center travels upward and can be heard at the Bala Hissar pavilion high above.",
    },
    {
      id: "ts-04",
      code: "TS-04",
      shortName: "Warangal",
      name: "Kakatiya Kala Thoranam",
      district: "Warangal",
      era: "12th–13th C.",
      period: "Kakatiya",
      category: "sacred",
      categoryLabel: "Temples & Stone",
      image: "images/warangal-torana.jpg",
      imageAlt: "Kakatiya Kala Thoranam carved stone gateway arch at Warangal Fort",
      stampEligible: true,
      stampTitle: "Warangal",
      stampInk: "is-inked",
      stampRot: "rot-d",
      material: "Monolithic grey-black granite",
      summary:
        "Four monumental carved stone gateways standing within the ruins of Warangal Fort, inspiring the official emblem of the state of Telangana.",
      dossier:
        "Standing at the four cardinal approaches to the ancient Swayambhu Shiva complex inside Warangal Fort, the Kala Thoranam arches epitomise Kakatiya sculptural symmetry. Each towering lintel rests on twin fluted pillars adorned with miniature lotus garlands, hamsa swans, and mythical makara motifs—all chiselled from colossal blocks of hard Deccan granite.",
      visitingNote: "Walk around all four cardinal arches to compare the lintel carvings.",
      question:
        "Which modern civic symbol incorporates the silhouette of the Kakatiya Kala Thoranam?",
      options: [
        "The official State Emblem of Telangana",
        "The seal of the Indian Postal Service",
        "The Deccan Railway crest",
        "The currency mark of the Reserve Bank",
      ],
      answerIndex: 0,
      hint: "You can spot this gateway arch paired with Charminar on state documents.",
      explanation:
        "The iconic Kakatiya Kala Thoranam arch frames Charminar inside the official State Emblem of Telangana, honouring the region's deep architectural lineage.",
    },
    {
      id: "ts-05",
      code: "TS-05",
      shortName: "1000 Pillar",
      name: "Thousand Pillar Temple",
      district: "Hanamkonda",
      era: "1163 CE",
      period: "Kakatiya",
      category: "sacred",
      categoryLabel: "Temples & Stone",
      image: "images/thousand-pillar.jpg",
      imageAlt: "Thousand Pillar Temple in Hanamkonda showing dark carved pillars and Nandi pavilion",
      stampEligible: true,
      stampTitle: "Hanamkonda",
      stampInk: "is-inked-indigo",
      stampRot: "rot-a",
      material: "Polished black basalt & granite",
      summary:
        "A Trikuta (three-shrine) star-plan temple dedicated to Shiva, Vishnu, and Surya, renowned for its mirror-smooth lathe-turned pillars and monolithic Nandi.",
      dossier:
        "Commissioned by King Rudra Deva in 1163 CE, the Thousand Pillar Temple (Rudreswara Swamy Temple) represents an early pinnacle of Kakatiya civic patronage. Its star-shaped raised platform aligns three sanctums around a shared pillared hall. Facing the eastern entrance rests a serene, six-foot monolithic Nandi carved from gleaming black basalt beneath an open pavilion.",
      visitingNote: "Notice the sharp bevelled lathe work reflecting daylight off the basalt columns.",
      question:
        "To which three deities are the shrines inside the Trikuta Thousand Pillar Temple dedicated?",
      options: [
        "Shiva, Vishnu, and Surya",
        "Brahma, Saraswati, and Ganesha",
        "Indra, Agni, and Varuna",
        "Shiva, Parvati, and Kartikeya",
      ],
      answerIndex: 0,
      hint: "One shrine honours the solar deity alongside the two major Hindu preserver and transformer deities.",
      explanation:
        "As a classic Trikuta (triple-shrine) temple, Hanamkonda's Thousand Pillar Temple unites shrines to Shiva, Vishnu, and Surya on a single star-shaped plinth.",
    },
    {
      id: "ts-06",
      code: "TS-06",
      shortName: "Pochampally",
      name: "Pochampally Ikat Looms",
      district: "Yadadri Bhuvanagiri",
      era: "Living Craft",
      period: "Handloom Heritage",
      category: "living",
      categoryLabel: "Craft & Water",
      image: "images/pochampally.jpg",
      imageAlt: "Pochampally artisan weaving geometric indigo and crimson silk on a traditional handloom",
      stampEligible: true,
      stampTitle: "Pochampally",
      stampInk: "is-inked",
      stampRot: "rot-c",
      material: "Mulberry silk, cotton & resist dyes",
      summary:
        "A living weaving town famous for double-ikat textiles, where both warp and weft threads are precisely tie-dyed with geometric patterns before weaving begins.",
      dossier:
        "Bhoodan Pochampally's weaving workshops preserve Telia Rumal and double-ikat traditions recognised with a Geographical Indication (GI) tag. Artisans first calculate each diamond, chevron, or step motif onto a wooden frame, bind tiny thread bundles to resist dye, immerse them sequentially in madder crimson, indigo, and ivory baths, and finally align both pre-dyed sets of yarns so the sharp pattern emerges pass by pass on the pit loom.",
      visitingNote: "Look closely at the feathered edges of each diamond motif—the signature of true ikat.",
      question:
        "What distinguishes Pochampally double-ikat weaving from surface printing or embroidery?",
      options: [
        "Designs are stamped onto finished cloth using wooden blocks",
        "Both warp and weft threads are tie-dyed before weaving begins",
        "Patterns are stitched onto plain silk after tailoring",
        "Gold wire is melted over raw cotton on heated stones",
      ],
      answerIndex: 1,
      hint: "The colour lives inside the individual yarns before the wooden shuttle ever moves.",
      explanation:
        "In double-ikat, weavers meticulously resist-dye both the lengthwise (warp) and crosswise (weft) yarns before setting them on the loom, making the pattern reversible and integral to the weave.",
    },
    {
      id: "ts-07",
      code: "TS-07",
      shortName: "Chowmahalla",
      name: "Chowmahalla Palace",
      district: "Hyderabad",
      era: "18th–19th C.",
      period: "Asaf Jahi",
      category: "architecture",
      categoryLabel: "Forts & Palaces",
      image: null,
      imageAlt: "Engraved architectural line elevation of Chowmahalla Palace arches",
      stampEligible: false,
      svgKind: "palace",
      material: "Stuccoed masonry, timber & marble",
      summary:
        "The ceremonial seat of the Asaf Jahi Nizams near Charminar, uniting four courtyard palaces around a serene central fountain garden and clock tower.",
      dossier:
        "Named after the Persian words meaning 'four palaces', Chowmahalla served as the official venue for royal receptions and state ceremonies across Hyderabad. Its Khilwat Mubarak grand hall gleams with chandeliers, slender arches, and polished stone floors, complemented by the northern courtyard's long arcade and the steadfast Khilwat Clock Tower ticking above the gardens since 1750.",
      visitingNote: "Archival bonus entry—included for reading without a quiz stamp.",
    },
    {
      id: "ts-08",
      code: "TS-08",
      shortName: "Laknavaram",
      name: "Laknavaram Lake & Bund",
      district: "Mulugu",
      era: "13th C.",
      period: "Kakatiya Waterworks",
      category: "living",
      categoryLabel: "Craft & Water",
      image: null,
      imageAlt: "Engraved architectural contour study of Kakatiya stepped lake bund and suspension bridge",
      stampEligible: false,
      svgKind: "lake",
      material: "Earthen bund, granite sluices & forested islands",
      summary:
        "An expansive man-made irrigation reservoir built by the Kakatiya rulers, cradling thirteen quiet islands tied together by gentle hill slopes and monsoon streams.",
      dossier:
        "Kakatiya engineers transformed the semi-arid Deccan plateau through a chain-tank system where overflow from higher lakes gracefully fed lower reservoirs. Laknavaram Lake in Mulugu district remains one of the finest living examples of this water stewardship, supporting farms and forests for over seven hundred years.",
      visitingNote: "Archival bonus entry—included for reading without a quiz stamp.",
    },
  ];

  const STAMP_SITES = SITES.filter((site) => site.stampEligible);

  /* ------------------------- Storage Helpers ------------------------- */
  function readCollectedStamps() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCollectedStamps(stamps) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamps));
    } catch {
      // Storage unavailable (private browsing); keep in-memory state working.
    }
  }

  function getEarnedCount(stamps) {
    return STAMP_SITES.filter((s) => Boolean(stamps[s.id])).length;
  }

  function formatStampDate(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      });
    } catch {
      return "Inked";
    }
  }

  /* ------------------------- Safe DOM Helper ------------------------- */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getArchivalSvgMarkup(kind, label) {
    if (kind === "palace") {
      return (
        '<div class="archival-svg-plate">' +
        '<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
        '<rect x="12" y="34" width="96" height="36"></rect>' +
        '<path d="M24 70 V48 Q34 38 44 48 V70"></path>' +
        '<path d="M50 70 V45 Q60 33 70 45 V70"></path>' +
        '<path d="M76 70 V48 Q86 38 96 48 V70"></path>' +
        '<path d="M46 34 V20 H74 V34"></path>' +
        '<path d="M52 20 Q60 6 68 20"></path>' +
        '<circle cx="60" cy="27" r="3"></circle>' +
        '<line x1="6" y1="70" x2="114" y2="70"></line>' +
        "</svg>" +
        "<span>ARCHIVAL ELEVATION · " +
        escapeHtml(label) +
        "</span>" +
        "</div>"
      );
    }
    return (
      '<div class="archival-svg-plate">' +
      '<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
      '<path d="M10 42 Q35 20 60 38 Q85 52 110 28"></path>' +
      '<path d="M12 50 Q40 44 60 50 Q85 56 108 48"></path>' +
      '<path d="M16 59 Q42 54 64 59 Q86 64 104 57"></path>' +
      '<path d="M22 68 Q52 63 82 68"></path>' +
      '<rect x="44" y="25" width="32" height="5"></rect>' +
      '<line x1="48" y1="25" x2="48" y2="38"></line>' +
      '<line x1="72" y1="25" x2="72" y2="38"></line>' +
      "</svg>" +
      "<span>HYDROGRAPHIC STUDY · " +
      escapeHtml(label) +
      "</span>" +
      "</div>"
    );
  }

  /* ------------------------- Global UI Init ------------------------- */
  function updateAllStampCounts(stamps) {
    const count = getEarnedCount(stamps);
    const total = STAMP_SITES.length;
    document.querySelectorAll("[data-stamp-count]").forEach((el) => {
      el.textContent = count + "/" + total;
    });
    const headerStatus = document.getElementById("quiz-header-status");
    if (headerStatus) {
      headerStatus.textContent = count + " / " + total + " Stamps";
    }
  }

  function initMobileNav() {
    const toggle = document.querySelector(".menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.contains("is-open");
      setOpen(!isOpen);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  function initScrollReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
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
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------- HOME PAGE ------------------------- */
  function initHomePage(stamps) {
    const ribbon = document.getElementById("home-ribbon-slots");
    if (ribbon) {
      ribbon.innerHTML = STAMP_SITES.map((site, idx) => {
        const earned = Boolean(stamps[site.id]);
        const num = String(idx + 1).padStart(2, "0");
        return (
          '<a class="mini-stamp-slot' +
          (earned ? " is-earned" : "") +
          '" href="quiz.html#' +
          site.id +
          '">' +
          '<span class="mini-stamp-circle">' +
          (earned ? "✓ " + num : num) +
          "</span>" +
          '<span class="mini-stamp-label">' +
          escapeHtml(site.shortName) +
          "</span>" +
          "</a>"
        );
      }).join("");
    }

    const preview = document.getElementById("home-stamp-preview");
    if (preview) {
      preview.innerHTML = STAMP_SITES.map((site) => {
        const stampDate = stamps[site.id];
        const earned = Boolean(stampDate);
        const cls = earned
          ? "heritage-stamp " + site.stampInk + " " + site.stampRot
          : "heritage-stamp";
        return (
          '<a class="spread-stamp-cell" href="quiz.html#' +
          site.id +
          '">' +
          '<div class="' +
          cls +
          '">' +
          '<span class="stamp-code">' +
          site.code +
          "</span>" +
          '<span class="stamp-name">' +
          escapeHtml(site.stampTitle) +
          "</span>" +
          '<span class="stamp-year">' +
          (earned ? escapeHtml(formatStampDate(stampDate)) : "Uninked") +
          "</span>" +
          "</div>" +
          '<span class="spread-caption">' +
          escapeHtml(site.district) +
          "</span>" +
          "</a>"
        );
      }).join("");
    }
  }

  /* ------------------------- EXPLORE PAGE ------------------------- */
  function initExplorePage(stamps) {
    const grid = document.getElementById("sites-grid");
    const countLabel = document.getElementById("results-count");
    const searchInput = document.getElementById("site-search");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const modal = document.getElementById("site-modal");
    const modalClose = document.getElementById("modal-close");
    const modalMedia = document.getElementById("modal-media");
    const modalContent = document.getElementById("modal-content");

    if (!grid) return;

    let activeFilter = "all";
    let query = "";
    let lastFocused = null;

    function openModal(siteId) {
      const site = SITES.find((s) => s.id === siteId);
      if (!site || !modal || !modalMedia || !modalContent) return;

      lastFocused = document.activeElement;
      const earned = Boolean(stamps[site.id]);

      modalMedia.innerHTML = site.image
        ? '<img src="' +
          escapeHtml(site.image) +
          '" alt="' +
          escapeHtml(site.imageAlt) +
          '" />'
        : getArchivalSvgMarkup(site.svgKind, site.code);

      const actionHtml = site.stampEligible
        ? '<a class="btn ' +
          (earned ? "btn-secondary" : "btn-crimson") +
          '" href="quiz.html#' +
          site.id +
          '">' +
          (earned ? "View Stamp in Passport" : "Answer Quiz to Collect Stamp") +
          "</a>"
        : '<span class="mono-code">Bonus reading entry · No quiz stamp required</span>';

      modalContent.innerHTML =
        '<div class="meta-line">' +
        '<span class="mono-code">' +
        escapeHtml(site.code) +
        "</span>" +
        '<span class="sep" aria-hidden="true">·</span>' +
        "<span>" +
        escapeHtml(site.categoryLabel) +
        "</span>" +
        '<span class="sep" aria-hidden="true">·</span>' +
        "<span>" +
        escapeHtml(site.district) +
        "</span>" +
        "</div>" +
        '<h2 id="modal-title">' +
        escapeHtml(site.name) +
        "</h2>" +
        '<p class="modal-description">' +
        escapeHtml(site.dossier) +
        "</p>" +
        '<dl class="accession-grid">' +
        '<div class="accession-item"><dt>District</dt><dd>' +
        escapeHtml(site.district) +
        "</dd></div>" +
        '<div class="accession-item"><dt>Period</dt><dd>' +
        escapeHtml(site.period) +
        " (" +
        escapeHtml(site.era) +
        ")</dd></div>" +
        '<div class="accession-item"><dt>Primary Material</dt><dd>' +
        escapeHtml(site.material) +
        "</dd></div>" +
        '<div class="accession-item"><dt>Passport Status</dt><dd>' +
        (site.stampEligible
          ? earned
            ? "Stamp Collected"
            : "Uncollected — Ready in Quiz"
          : "Bonus Archival Note") +
        "</dd></div>" +
        "</dl>" +
        '<p style="font-size: 0.9rem; color: var(--ink-muted); font-style: italic;">' +
        "Field Note: " +
        escapeHtml(site.visitingNote) +
        "</p>" +
        '<div class="modal-actions">' +
        actionHtml +
        "</div>";

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (modalClose) modalClose.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    function renderGrid() {
      const normalized = query.trim().toLowerCase();
      const filtered = SITES.filter((site) => {
        const matchesFilter =
          activeFilter === "all"
            ? true
            : activeFilter === "stamped"
              ? Boolean(stamps[site.id])
              : site.category === activeFilter;

        if (!matchesFilter) return false;
        if (!normalized) return true;

        const haystack = [
          site.name,
          site.district,
          site.period,
          site.era,
          site.categoryLabel,
          site.summary,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalized);
      });

      if (countLabel) {
        countLabel.textContent =
          "Showing " + filtered.length + " of " + SITES.length + " entries";
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="empty-state">' +
          "<h3>No matching heritage sites</h3>" +
          "<p>" +
          (activeFilter === "stamped"
            ? "You haven't collected any stamps yet. Try the Stamp-Collector Quiz to ink your first seal."
            : "Try clearing your search or selecting another heritage category.") +
          "</p>" +
          '<div style="margin-top: 18px; display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">' +
          '<button type="button" class="btn btn-secondary" id="clear-filters-btn">Show All Sites</button>' +
          (activeFilter === "stamped"
            ? '<a class="btn btn-crimson" href="quiz.html">Go to Stamp Quiz</a>'
            : "") +
          "</div></div>";

        const clearBtn = document.getElementById("clear-filters-btn");
        if (clearBtn) {
          clearBtn.addEventListener("click", () => {
            activeFilter = "all";
            query = "";
            if (searchInput) searchInput.value = "";
            filterButtons.forEach((btn) => {
              const isAll = btn.dataset.filter === "all";
              btn.classList.toggle("is-active", isAll);
              btn.setAttribute("aria-selected", String(isAll));
            });
            renderGrid();
          });
        }
        return;
      }

      grid.innerHTML = filtered
        .map((site) => {
          const earned = Boolean(stamps[site.id]);
          const mediaHtml = site.image
            ? '<img src="' +
              escapeHtml(site.image) +
              '" alt="' +
              escapeHtml(site.imageAlt) +
              '" loading="lazy" width="1200" height="900" />'
            : getArchivalSvgMarkup(site.svgKind, site.code);

          const statusHtml = site.stampEligible
            ? '<span class="stamp-state' +
              (earned ? " is-collected" : "") +
              '">' +
              (earned ? "✓ Stamp Collected" : "Stamp Available") +
              "</span>"
            : '<span class="stamp-state">Bonus Entry</span>';

          return (
            '<article class="site-card">' +
            '<a href="#' +
            site.id +
            '" class="site-card-media" data-open-site="' +
            site.id +
            '">' +
            mediaHtml +
            "</a>" +
            '<div class="site-card-body">' +
            '<div class="meta-line">' +
            '<span class="mono-code">' +
            escapeHtml(site.code) +
            "</span>" +
            '<span class="sep" aria-hidden="true">·</span>' +
            "<span>" +
            escapeHtml(site.district) +
            "</span>" +
            '<span class="sep" aria-hidden="true">·</span>' +
            "<span>" +
            escapeHtml(site.era) +
            "</span>" +
            "</div>" +
            '<h3><a href="#' +
            site.id +
            '" data-open-site="' +
            site.id +
            '">' +
            escapeHtml(site.name) +
            "</a></h3>" +
            "<p>" +
            escapeHtml(site.summary) +
            "</p>" +
            '<div class="site-card-foot">' +
            statusHtml +
            '<button type="button" class="btn-ghost" data-open-site="' +
            site.id +
            '">Read Dossier &rarr;</button>' +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      grid.querySelectorAll("[data-open-site]").forEach((trigger) => {
        trigger.addEventListener("click", (event) => {
          event.preventDefault();
          openModal(trigger.getAttribute("data-open-site"));
        });
      });
    }

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter || "all";
        filterButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });
        renderGrid();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        renderGrid();
      });
    }

    if (modalClose) {
      modalClose.addEventListener("click", closeModal);
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    renderGrid();

    // Support direct links like explore.html?site=ts-02
    const params = new URLSearchParams(window.location.search);
    const requestedSite = params.get("site");
    if (requestedSite && SITES.some((s) => s.id === requestedSite)) {
      openModal(requestedSite);
    }
  }

  /* ------------------------- QUIZ PAGE ------------------------- */
  function initQuizPage(initialStamps) {
    const stage = document.getElementById("quiz-stage");
    const folioGrid = document.getElementById("folio-grid");
    const folioCountLabel = document.getElementById("folio-count-label");
    const progressFill = document.getElementById("quiz-progress-fill");
    const printBtn = document.getElementById("print-passport-btn");
    const resetTrigger = document.getElementById("reset-trigger-btn");
    const resetBar = document.getElementById("reset-confirm-bar");
    const resetYes = document.getElementById("reset-confirm-yes");
    const resetNo = document.getElementById("reset-confirm-no");

    if (!stage || !folioGrid) return;

    let stamps = Object.assign({}, initialStamps);
    let currentIndex = 0;
    let selectedOption = null;
    let showHint = false;
    let justPressedId = null;

    // Jump to hash if provided (e.g. quiz.html#ts-04)
    const hashId = window.location.hash.replace("#", "").toLowerCase();
    const hashIdx = STAMP_SITES.findIndex((s) => s.id === hashId);
    if (hashIdx >= 0) {
      currentIndex = hashIdx;
    } else {
      const firstUncollected = STAMP_SITES.findIndex((s) => !stamps[s.id]);
      if (firstUncollected >= 0) currentIndex = firstUncollected;
    }

    function renderFolio() {
      const earnedCount = getEarnedCount(stamps);
      updateAllStampCounts(stamps);

      if (folioCountLabel) {
        folioCountLabel.textContent =
          earnedCount + " of " + STAMP_SITES.length + " seals inked";
      }
      if (progressFill) {
        const pct = (earnedCount / STAMP_SITES.length) * 100;
        progressFill.style.width = pct + "%";
      }

      folioGrid.innerHTML = STAMP_SITES.map((site, index) => {
        const date = stamps[site.id];
        const earned = Boolean(date);
        const active = index === currentIndex;
        const stampClasses = [
          "heritage-stamp",
          earned ? site.stampInk + " " + site.stampRot : "",
          justPressedId === site.id ? "stamp-just-pressed" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          '<button type="button" class="folio-slot' +
          (active ? " is-active" : "") +
          (earned ? " is-earned" : "") +
          '" data-jump-index="' +
          index +
          '">' +
          '<div class="' +
          stampClasses +
          '">' +
          '<span class="stamp-code">' +
          escapeHtml(site.code) +
          "</span>" +
          '<span class="stamp-name">' +
          escapeHtml(site.stampTitle) +
          "</span>" +
          '<span class="stamp-year">' +
          (earned ? escapeHtml(formatStampDate(date)) : "Uninked") +
          "</span>" +
          "</div>" +
          '<span class="folio-slot-title">' +
          escapeHtml(site.shortName) +
          "</span>" +
          '<span class="folio-slot-meta">' +
          (earned ? "Collected" : "Click to answer") +
          "</span>" +
          "</button>"
        );
      }).join("");

      folioGrid.querySelectorAll("[data-jump-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentIndex = Number(btn.getAttribute("data-jump-index"));
          selectedOption = null;
          showHint = false;
          justPressedId = null;
          renderStage();
          renderFolio();
        });
      });

      justPressedId = null;
    }

    function renderCertificate() {
      stage.innerHTML =
        '<div class="quiz-body">' +
        '<div class="certificate-box">' +
        '<p class="meta-kicker meta-kicker-crimson">Passport Completed</p>' +
        "<h3>All Six Telangana Seals Collected</h3>" +
        "<p>" +
        "You have answered every heritage checkpoint across Hyderabad, " +
        "Mulugu, Warangal, Hanamkonda, and Pochampally. Your completed " +
        "passport folio is saved in this browser and ready to print." +
        "</p>" +
        '<div class="certificate-credits">' +
        "CMR School, Kundapally &nbsp;&times;&nbsp; Powered by Oroindia.com" +
        "</div>" +
        '<div style="margin-top: 24px; display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">' +
        '<button type="button" class="btn btn-primary" id="cert-print-btn">Print Completed Passport</button>' +
        '<a class="btn btn-secondary" href="explore.html">Revisit Site Dossiers</a>' +
        "</div>" +
        "</div>" +
        "</div>";

      const certPrint = document.getElementById("cert-print-btn");
      if (certPrint) {
        certPrint.addEventListener("click", () => window.print());
      }
    }

    function renderStage() {
      const site = STAMP_SITES[currentIndex];
      if (!site) return;

      const earnedDate = stamps[site.id];
      const alreadyEarned = Boolean(earnedDate);
      const answered = selectedOption !== null;
      const isCorrect = answered && selectedOption === site.answerIndex;
      const letters = ["A", "B", "C", "D"];

      const optionsHtml = site.options
        .map((optionText, idx) => {
          const classes = ["quiz-option"];
          if (alreadyEarned && idx === site.answerIndex) {
            classes.push("is-correct");
          } else if (answered) {
            if (idx === site.answerIndex && isCorrect) {
              classes.push("is-correct");
            } else if (idx === selectedOption && !isCorrect) {
              classes.push("is-wrong");
            }
          }
          const disabled = alreadyEarned || isCorrect;
          return (
            '<button type="button" class="' +
            classes.join(" ") +
            '" data-option-index="' +
            idx +
            '"' +
            (disabled ? " disabled" : "") +
            ">" +
            '<span class="quiz-option-letter">' +
            letters[idx] +
            ".</span>" +
            "<span>" +
            escapeHtml(optionText) +
            "</span>" +
            "</button>"
          );
        })
        .join("");

      let feedbackHtml = "";
      if (alreadyEarned || isCorrect) {
        feedbackHtml =
          '<div class="quiz-feedback is-success">' +
          '<p class="quiz-feedback-title">Stamp Inked · ' +
          escapeHtml(site.code) +
          " (" +
          escapeHtml(site.stampTitle) +
          ")</p>" +
          "<p>" +
          escapeHtml(site.explanation) +
          "</p>" +
          "</div>";
      } else if (answered && !isCorrect) {
        feedbackHtml =
          '<div class="quiz-feedback is-error">' +
          '<p class="quiz-feedback-title">Not quite — try another answer</p>' +
          "<p>Re-read the clue below or check the dossier on the Explore page, then select again to press this stamp.</p>" +
          "</div>";
      }

      const nextUncollectedIdx = STAMP_SITES.findIndex(
        (s, idx) => idx !== currentIndex && !stamps[s.id]
      );
      const allComplete = getEarnedCount(stamps) === STAMP_SITES.length;

      stage.innerHTML =
        '<div class="quiz-media-strip">' +
        '<img src="' +
        escapeHtml(site.image) +
        '" alt="' +
        escapeHtml(site.imageAlt) +
        '" width="1200" height="900" />' +
        "</div>" +
        '<div class="quiz-body">' +
        '<div class="quiz-step-row">' +
        '<div class="meta-line">' +
        '<span class="mono-code">' +
        escapeHtml(site.code) +
        "</span>" +
        '<span class="sep" aria-hidden="true">·</span>' +
        "<span>" +
        escapeHtml(site.name) +
        "</span>" +
        '<span class="sep" aria-hidden="true">·</span>' +
        "<span>" +
        escapeHtml(site.district) +
        "</span>" +
        "</div>" +
        '<span class="mono-code">Stop ' +
        (currentIndex + 1) +
        " / " +
        STAMP_SITES.length +
        "</span>" +
        "</div>" +
        '<h2 class="quiz-question">' +
        escapeHtml(site.question) +
        "</h2>" +
        '<div class="quiz-options">' +
        optionsHtml +
        "</div>" +
        (!alreadyEarned && !isCorrect
          ? '<div class="quiz-hint-wrap">' +
            '<button type="button" class="btn-ghost" id="toggle-hint-btn" style="font-size: 0.86rem">' +
            (showHint ? "Hide hint" : "Show a hint") +
            "</button>" +
            (showHint
              ? '<div class="quiz-hint-text">Hint: ' +
                escapeHtml(site.hint) +
                "</div>"
              : "") +
            "</div>"
          : "") +
        feedbackHtml +
        '<div class="quiz-controls">' +
        '<button type="button" class="btn btn-secondary" id="prev-q-btn"' +
        (currentIndex === 0 ? " disabled" : "") +
        ">&larr; Previous</button>" +
        (allComplete
          ? '<button type="button" class="btn btn-crimson" id="view-cert-btn">View Certificate &rarr;</button>'
          : nextUncollectedIdx >= 0 && (alreadyEarned || isCorrect)
            ? '<button type="button" class="btn btn-primary" id="next-uncollected-btn">Next Uninked Stamp &rarr;</button>'
            : '<button type="button" class="btn btn-secondary" id="next-q-btn"' +
              (currentIndex === STAMP_SITES.length - 1 ? " disabled" : "") +
              ">Next Stop &rarr;</button>") +
        "</div>" +
        "</div>";

      stage.querySelectorAll("[data-option-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-option-index"));
          selectedOption = idx;
          if (idx === site.answerIndex) {
            if (!stamps[site.id]) {
              stamps[site.id] = new Date().toISOString();
              saveCollectedStamps(stamps);
              justPressedId = site.id;
            }
          }
          renderFolio();
          renderStage();
        });
      });

      const hintBtn = document.getElementById("toggle-hint-btn");
      if (hintBtn) {
        hintBtn.addEventListener("click", () => {
          showHint = !showHint;
          renderStage();
        });
      }

      const prevBtn = document.getElementById("prev-q-btn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (currentIndex > 0) {
            currentIndex -= 1;
            selectedOption = null;
            showHint = false;
            renderFolio();
            renderStage();
          }
        });
      }

      const nextBtn = document.getElementById("next-q-btn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (currentIndex < STAMP_SITES.length - 1) {
            currentIndex += 1;
            selectedOption = null;
            showHint = false;
            renderFolio();
            renderStage();
          }
        });
      }

      const nextUnBtn = document.getElementById("next-uncollected-btn");
      if (nextUnBtn) {
        nextUnBtn.addEventListener("click", () => {
          if (nextUncollectedIdx >= 0) {
            currentIndex = nextUncollectedIdx;
            selectedOption = null;
            showHint = false;
            renderFolio();
            renderStage();
          }
        });
      }

      const certBtn = document.getElementById("view-cert-btn");
      if (certBtn) {
        certBtn.addEventListener("click", renderCertificate);
      }
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    if (resetTrigger && resetBar) {
      resetTrigger.addEventListener("click", () => {
        resetBar.classList.add("is-open");
      });
    }

    if (resetNo && resetBar) {
      resetNo.addEventListener("click", () => {
        resetBar.classList.remove("is-open");
      });
    }

    if (resetYes && resetBar) {
      resetYes.addEventListener("click", () => {
        stamps = {};
        saveCollectedStamps(stamps);
        currentIndex = 0;
        selectedOption = null;
        showHint = false;
        justPressedId = null;
        resetBar.classList.remove("is-open");
        renderFolio();
        renderStage();
      });
    }

    renderFolio();
    if (getEarnedCount(stamps) === STAMP_SITES.length && hashIdx < 0) {
      renderCertificate();
    } else {
      renderStage();
    }
  }

  /* ------------------------- Bootstrap ------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const stamps = readCollectedStamps();
    updateAllStampCounts(stamps);
    initMobileNav();
    initScrollReveals();

    const page = document.body.getAttribute("data-page");
    if (page === "home") {
      initHomePage(stamps);
    } else if (page === "explore") {
      initExplorePage(stamps);
    } else if (page === "quiz") {
      initQuizPage(stamps);
    }
  });
})();
