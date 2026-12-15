document.addEventListener("DOMContentLoaded", () => {
  const featuredCards = [...document.querySelectorAll(".writing-card")];
  const featuredSearch = document.getElementById("writing-search");
  const featuredCategory = document.getElementById("writing-category");
  const featuredTier = document.getElementById("writing-tier");
  if (featuredSearch && featuredCategory && featuredTier) {
    const filterFeatured = () => {
      const q = (featuredSearch.value || "").toLowerCase();
      const c = featuredCategory.value.toLowerCase();
      const t = featuredTier.value.toLowerCase();
      featuredCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.hidden = !!((q && !text.includes(q)) || (c && !text.includes(c)) || (t && !text.includes(t)));
      });
    };
    featuredSearch.addEventListener("input", filterFeatured);
    featuredCategory.addEventListener("change", filterFeatured);
    featuredTier.addEventListener("change", filterFeatured);
  }
  const list = document.getElementById("archive-list");
  if (!list) return;
  const search = document.getElementById("archive-search");
  const category = document.getElementById("archive-category");
  const year = document.getElementById("archive-year");
  const count = document.getElementById("archive-count");
  const more = document.getElementById("archive-more");
  const pageSize = 30;
  let entries = [];
  let filtered = [];
  let visible = pageSize;
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  const statusLabel = item => {
    if (item.status === "EDITORIAL_HOLD") return "Featured - editorial hold";
    if (item.status === "SENSITIVITY_REVIEW_REQUIRED") return "Text under editorial review";
    if (item.featured) return "Featured selection";
    return "Restored historical text";
  };
  const render = () => {
    const q = (search?.value || "").trim().toLowerCase();
    const c = category?.value || "";
    const y = year?.value || "";
    filtered = entries.filter(item => {
      const haystack = [item.title, item.primaryCategory, item.secondaryCategories, item.editorialModes, item.contentType].join(" ").toLowerCase();
      return (!q || haystack.includes(q)) &&
        (!c || item.primaryCategory === c || (item.secondaryCategories || "").split(" | ").includes(c)) &&
        (!y || item.archiveYear === y);
    });
    const shown = filtered.slice(0, visible);
    list.innerHTML = shown.map(item => {
      const provisional = item.classificationProvisional ? " - provisional subject classification" : "";
      const flags = (item.reviewFlags || []).filter(flag => flag === "SHORT_SOURCE_BODY_REVIEW" || flag === "WORD_COUNT_DIVERGENCE_REVIEW");
      const note = flags.length ? " - content integrity review signal" : "";
      return '<article class="archive-list-item"><div><p class="archive-item-meta">' +
        escapeHTML(item.primaryCategory) + ' | Archive capture ' + escapeHTML(item.archiveDate) + ' | ' +
        escapeHTML(item.wordCount) + ' words</p><h3><a href="' + escapeHTML(item.route) + '">' +
        escapeHTML(item.title) + '</a></h3><p class="archive-item-tags">' +
        escapeHTML(item.contentType) + escapeHTML(provisional) + escapeHTML(note) +
        '</p></div><span class="archive-item-status">' + escapeHTML(statusLabel(item)) +
        '</span></article>';
    }).join("");
    count.textContent = filtered.length + " of " + entries.length + " historical records" +
      ((q || c || y) ? " match these filters." : ".");
    more.hidden = visible >= filtered.length;
    more.textContent = "Show more articles (" + Math.min(pageSize, filtered.length - visible) + " more)";
  };
  const load = async () => {
    try {
      const response = await fetch("/writing/data/archive-index.json", { credentials: "same-origin" });
      if (!response.ok) throw new Error("Archive catalogue unavailable");
      entries = await response.json();
      entries.sort((a, b) => (b.archiveDate || "").localeCompare(a.archiveDate || "") || a.title.localeCompare(b.title));
      render();
    } catch {
      count.textContent = "The archive catalogue could not be loaded. Please reload the page.";
    }
  };
  [search, category, year].forEach(control => {
    control?.addEventListener(control === search ? "input" : "change", () => { visible = pageSize; render(); });
  });
  more?.addEventListener("click", () => { visible += pageSize; render(); });
  load();
});