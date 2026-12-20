"use strict";

(function () {
  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const main = document.getElementById("main-content");
  const searchForm = document.getElementById("header-search-form");
  const searchInput = document.getElementById("header-search-input");

  const bySlug = new Map();
  const backlinks = new Map();
  for (const e of DATA.entries) {
    bySlug.set(e.slug, e);
    backlinks.set(e.slug, []);
  }
  for (const e of DATA.entries) {
    for (const target of e.links || []) {
      if (backlinks.has(target) && target !== e.slug) {
        const list = backlinks.get(target);
        if (!list.includes(e.slug)) list.push(e.slug);
      }
    }
  }

  const categoryLabels = {
    syntheses: "Syntheses",
    concepts: "Concepts",
    sources: "Sources",
    entities: DATA.meta.entitiesLabel || "Entities",
  };

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderInline(text) {
    let out = esc(text);
    // Wikilinks [[slug]] or [[slug|label]]
    out = out.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (_, slug, label) {
      const cleanSlug = slug.trim();
      const target = bySlug.get(cleanSlug);
      if (target) {
        const textLabel = label ? label.trim() : target.title;
        return '<a class="wikilink" href="#/entry/' + encodeURIComponent(target.slug) + '">' + textLabel + "</a>";
      }
      const fallback = (label ? label.trim() : cleanSlug.replace(/-/g, " "));
      return '<span class="wikilink-muted">' + fallback + "</span>";
    });
    // Markdown links [text](url)
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    // Inline code
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Bold
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic
    out = out.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
    return out;
  }

  function renderMarkdown(md) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let i = 0;

    function isTableLine(line) {
      return line && line.trim().startsWith("|") && line.trim().endsWith("|");
    }

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) { i++; continue; }

      // Fenced code block
      if (trimmed.startsWith("```")) {
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(esc(lines[i]));
          i++;
        }
        i++;
        html.push("<pre><code>" + codeLines.join("\n") + "</code></pre>");
        continue;
      }

      // Headings
      const hm = trimmed.match(/^(#{1,4})\s+(.*)$/);
      if (hm) {
        const level = hm[1].length;
        html.push("<h" + level + ">" + renderInline(hm[2]) + "</h" + level + ">");
        i++;
        continue;
      }

      // Table
      if (isTableLine(trimmed) && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
        const parseRow = (row) => row.trim().slice(1, -1).split("|").map(c => c.trim());
        const headers = parseRow(trimmed);
        i += 2;
        const rows = [];
        while (i < lines.length && isTableLine(lines[i])) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        let tbl = '<div class="table-wrap"><table><thead><tr>';
        for (const h of headers) tbl += "<th>" + renderInline(h) + "</th>";
        tbl += "</tr></thead><tbody>";
        for (const r of rows) {
          tbl += "<tr>";
          for (const c of r) tbl += "<td>" + renderInline(c) + "</td>";
          tbl += "</tr>";
        }
        tbl += "</tbody></table></div>";
        html.push(tbl);
        continue;
      }

      // Blockquote
      if (trimmed.startsWith(">")) {
        const q = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          q.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        html.push("<blockquote><p>" + renderInline(q.join(" ")) + "</p></blockquote>");
        continue;
      }

      // Unordered list
      if (/^[-*]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          items.push("<li>" + renderInline(lines[i].trim().replace(/^[-*]\s+/, "")) + "</li>");
          i++;
        }
        html.push("<ul>" + items.join("") + "</ul>");
        continue;
      }

      // Ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push("<li>" + renderInline(lines[i].trim().replace(/^\d+\.\s+/, "")) + "</li>");
          i++;
        }
        html.push("<ol>" + items.join("") + "</ol>");
        continue;
      }

      // Paragraph
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,4}\s|[-*]\s|\d+\.\s|>|```)/.test(lines[i].trim()) &&
        !isTableLine(lines[i].trim())
      ) {
        pLines.push(lines[i].trim());
        i++;
      }
      html.push("<p>" + renderInline(pLines.join(" ")) + "</p>");
    }
    return html.join("\n");
  }

  function cardHtml(e) {
    return (
      '<a class="card" href="#/entry/' + encodeURIComponent(e.slug) + '">' +
      '<span class="card-meta">' + esc(categoryLabels[e.category] || e.category) + "</span>" +
      "<h3>" + esc(e.title) + "</h3>" +
      "<p>" + esc(e.excerpt) + "</p>" +
      "</a>"
    );
  }

  function setActiveNav(key) {
    document.querySelectorAll(".site-nav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === key);
    });
  }

  function renderHome() {
    setActiveNav("home");
    const counts = { syntheses: 0, concepts: 0, sources: 0, entities: 0 };
    for (const e of DATA.entries) counts[e.category] = (counts[e.category] || 0) + 1;

    let html =
      '<section class="hero">' +
      '<p class="hero-kicker">' + esc(DATA.meta.kicker) + "</p>" +
      "<h1>" + esc(DATA.meta.title) + "</h1>" +
      '<p class="hero-sub">' + esc(DATA.meta.subtitle) + "</p>" +
      '<div class="stats-row">' +
      '<a class="stat-pill" href="#/syntheses"><strong>' + counts.syntheses + "</strong> Syntheses</a>" +
      '<a class="stat-pill" href="#/concepts"><strong>' + counts.concepts + "</strong> Concepts</a>" +
      '<a class="stat-pill" href="#/sources"><strong>' + counts.sources + "</strong> Sources</a>" +
      '<a class="stat-pill" href="#/entities"><strong>' + counts.entities + "</strong> " + esc(categoryLabels.entities) + "</a>" +
      "</div></section>";

    for (const cat of ["syntheses", "concepts", "sources", "entities"]) {
      const items = DATA.entries.filter(e => e.category === cat);
      if (!items.length) continue;
      const limit = cat === "syntheses" ? items.length : 6;
      html +=
        '<div class="section-head"><h2>' + esc(categoryLabels[cat]) + "</h2>" +
        '<a href="#/' + cat + '">View all ' + items.length + " &rarr;</a></div>" +
        '<div class="card-grid">' + items.slice(0, limit).map(cardHtml).join("") + "</div>";
    }
    main.innerHTML = html;
  }

  function renderCategory(cat) {
    setActiveNav(cat);
    const items = DATA.entries.filter(e => e.category === cat);
    main.innerHTML =
      '<div class="section-head"><h2>' + esc(categoryLabels[cat] || cat) + '</h2>' +
      '<span class="filter-count" id="cat-count">' + items.length + " entries</span></div>" +
      '<div class="filter-bar"><input type="search" id="cat-filter" placeholder="Filter ' +
      esc((categoryLabels[cat] || cat).toLowerCase()) + '..." aria-label="Filter entries"></div>' +
      '<div class="card-grid" id="cat-grid">' + items.map(cardHtml).join("") + "</div>";

    const input = document.getElementById("cat-filter");
    const grid = document.getElementById("cat-grid");
    const countEl = document.getElementById("cat-count");
    input.addEventListener("input", function () {
      const q = input.value.trim().toLowerCase();
      const filtered = q
        ? items.filter(e => (e.title + " " + e.excerpt + " " + e.body).toLowerCase().includes(q))
        : items;
      countEl.textContent = filtered.length + " of " + items.length + " entries";
      grid.innerHTML = filtered.length
        ? filtered.map(cardHtml).join("")
        : '<div class="empty-state">No matching entries.</div>';
    });
  }

  function renderEntry(slug) {
    const entry = bySlug.get(slug);
    if (!entry) {
      setActiveNav("");
      main.innerHTML = '<div class="empty-state">Entry not found. <a href="#/">Return to overview</a>.</div>';
      return;
    }
    setActiveNav(entry.category);
    const refs = (backlinks.get(entry.slug) || []).map(s => bySlug.get(s)).filter(Boolean);
    const backlinksHtml = refs.length
      ? '<aside class="backlinks"><h2>Referenced by</h2><div class="backlink-list">' +
        refs.map(r => '<a class="backlink-chip" href="#/entry/' + encodeURIComponent(r.slug) + '">' + esc(r.title) + "</a>").join("") +
        "</div></aside>"
      : "";

    main.innerHTML =
      '<article class="article-shell">' +
      '<nav class="breadcrumbs" aria-label="Breadcrumb">' +
      '<a href="#/">Overview</a> <span>/</span> ' +
      '<a href="#/' + entry.category + '">' + esc(categoryLabels[entry.category] || entry.category) + "</a> <span>/</span> " +
      "<span>" + esc(entry.title) + "</span></nav>" +
      '<div class="article-body">' + renderMarkdown(entry.body) + "</div>" +
      backlinksHtml +
      "</article>";
  }

  function renderSearch(query) {
    setActiveNav("");
    const q = (query || "").trim().toLowerCase();
    const matches = q
      ? DATA.entries.filter(e => (e.title + " " + e.body).toLowerCase().includes(q))
      : DATA.entries;

    main.innerHTML =
      '<div class="section-head"><h2>Search' + (q ? ': "' + esc(query) + '"' : "") + "</h2>" +
      '<span class="filter-count">' + matches.length + " results</span></div>" +
      (matches.length
        ? '<div class="card-grid">' + matches.map(cardHtml).join("") + "</div>"
        : '<div class="empty-state">No notes matched "' + esc(query) + '".</div>');
  }

  function route() {
    const hash = window.location.hash || "#/";
    const clean = hash.replace(/^#\/?/, "");
    if (!clean) {
      renderHome();
    } else if (clean.startsWith("entry/")) {
      renderEntry(decodeURIComponent(clean.slice(6)));
    } else if (clean.startsWith("search")) {
      const idx = clean.indexOf("?q=");
      const q = idx >= 0 ? decodeURIComponent(clean.slice(idx + 3)) : "";
      searchInput.value = q;
      renderSearch(q);
    } else if (categoryLabels[clean]) {
      renderCategory(clean);
    } else {
      renderHome();
    }
    window.scrollTo(0, 0);
  }

  searchForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    const q = searchInput.value.trim();
    window.location.hash = q ? "#/search?q=" + encodeURIComponent(q) : "#/";
  });

  window.addEventListener("hashchange", route);
  route();
})();
