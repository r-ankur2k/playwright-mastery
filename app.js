/* =========================================================
   Playwright Mastery - App Logic
   ========================================================= */

(function () {
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const TOPICS = window.TOPICS || [];
  const STORAGE_KEY = "pw-mastery.progress.v1";
  const THEME_KEY   = "pw-mastery.theme";

  // Separator char (U+E000, private use area) - won't appear in source
  const SEP = String.fromCharCode(0xE000);

  // --- Progress ----------------------------------------------------
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch { return {}; }
  }
  function saveProgress(map) { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); }
  function isDone(id) { return !!loadProgress()[id]; }
  function toggleDone(id) {
    const m = loadProgress();
    if (m[id]) delete m[id]; else m[id] = Date.now();
    saveProgress(m);
  }
  function doneCount() { return Object.keys(loadProgress()).length; }

  // --- Theme -------------------------------------------------------
  function applyTheme(t) { document.documentElement.setAttribute("data-theme", t); }
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) ||
                  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    applyTheme(saved);
    $("#themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // --- Helpers -----------------------------------------------------
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  function tokenize(code) {
    const tokens = [];
    const T = (cls, text) => { const t = { cls, text, i: tokens.length }; tokens.push(t); return t; };

    // 1) Comments
    let out = code.replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#[^\n]*)/gm, m => {
      const t = T("com", m); return SEP + t.i + SEP;
    });
    // 2) Strings
    out = out.replace(/(`[^`\\]*(?:\\.[^`\\]*)*`|'[^'\\\n]*(?:\\.[^'\\\n]*)*'|"[^"\\\n]*(?:\\.[^"\\\n]*)*")/g, m => {
      const t = T("str", m); return SEP + t.i + SEP;
    });
    // 3) Numbers - negative lookbehind/lookahead ensures we don't match inside SEP delimiters
    out = out.replace(/(?<!\d*)\b(\d+(?:\.\d+)?)\b(?!\d*)/g, m => {
      const t = T("num", m); return SEP + t.i + SEP;
    });
    // 4) Keywords
    const keys = ["import","export","from","const","let","var","function","return","async","await","if","else","for","while","switch","case","break","new","class","extends","implements","interface","type","public","private","protected","static","void","null","undefined","true","false","throw","try","catch","finally","in","of","typeof","instanceof","this","super","do","yield","as","default","require","module"];
    out = out.replace(new RegExp("(?<!\\uE000\\d*)\\b(" + keys.join("|") + ")\\b(?!\\d*\\uE000)", "g"), m => {
      const t = T("key", m); return SEP + t.i + SEP;
    });
    // 5) Method calls
    out = out.replace(/(?<!\d*)\.(test|expect|locator|click|fill|waitFor|getBy|press|toBe|toHave|toContain|toMatch|request|describe|beforeAll|afterAll|beforeEach|afterEach|run|tag|slow|skip|fixme|setTimeout|setViewportSize|emulateMedia|grantPermissions|setGeolocation|addCookies|clearCookies|route|fulfill|continue|abort|fetch|send|bringToFront|on|swipe|tap|hover|dblclick|dispatchEvent|dragTo|focus|blur|check|uncheck|setChecked|selectOption|setInputFiles|clear|pressSequentially|screenshot|scrollIntoViewIfNeeded|innerText|inputValue|allTextContents|evaluate|isVisible|isHidden|elementHandle)\b(?!\d*)/g, m => {
      const t = T("fn", m); return SEP + t.i + SEP;
    });
    return { code: out, tokens };
  }

  function highlight(code) {
    const { code: tagged, tokens } = tokenize(code);
    let html = "";
    let i = 0;
    while (i < tagged.length) {
      const ch = tagged[i];
      if (ch === SEP) {
        const close = tagged.indexOf(SEP, i + 1);
        if (close === -1) { html += escapeHtml(tagged.slice(i)); break; }
        const idx = Number(tagged.slice(i + 1, close));
        const t = tokens[idx];
        html += '<span class="tk-' + t.cls + '">' + escapeHtml(t.text) + '</span>';
        i = close + 1;
      } else {
        html += escapeHtml(ch);
        i++;
      }
    }
    return html;
  }

  function renderInline(text) {
    return escapeHtml(text)
      .replace(/`([^`]+)`/g, '<code class="inline">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  // --- Tree --------------------------------------------------------
  function buildTree() {
    const tree = {};
    for (const t of TOPICS) {
      tree[t.section] ??= {};
      tree[t.section][t.subtopic] ??= [];
      tree[t.section][t.subtopic].push(t);
    }
    return tree;
  }

  // --- Sidebar -----------------------------------------------------
  function renderSidebar(filter) {
    const tree = buildTree();
    const q = (filter || "").trim().toLowerCase();
    const nav = $("#navList");
    nav.innerHTML = "";
    let totalShown = 0;

    Object.entries(tree).forEach(([section, subs]) => {
      const filteredSubs = {};
      Object.entries(subs).forEach(([sub, items]) => {
        const matches = q
          ? items.filter(t => (t.title + " " + (t.summary || t.why || "") + " " + t.subtopic).toLowerCase().includes(q))
          : items;
        if (matches.length) filteredSubs[sub] = matches;
      });
      if (!Object.keys(filteredSubs).length) return;
      const total = Object.values(filteredSubs).reduce((a, b) => a + b.length, 0);
      totalShown += total;

      const wrap = document.createElement("div");
      wrap.className = "nav-section";
      const title = document.createElement("div");
      title.className = "nav-section-title";
      title.innerHTML = '<span class="chev">▾</span> <span>' + section + '</span> <span class="count">' + total + '</span>';
      title.addEventListener("click", () => wrap.classList.toggle("collapsed"));
      wrap.appendChild(title);
      const itemsEl = document.createElement("div");
      itemsEl.className = "nav-items";
      Object.entries(filteredSubs).forEach(([sub, items]) => {
        const head = document.createElement("div");
        head.className = "nav-sub-head";
        head.textContent = sub;
        itemsEl.appendChild(head);
        items.forEach(t => {
          const el = document.createElement("a");
          el.href = "#" + t.id;
          el.className = "nav-item" + (isDone(t.id) ? " done" : "");
          el.dataset.id = t.id;
          el.innerHTML = '<span class="dot"></span><span class="title">' + highlightText(t.title, q) + '</span><span class="lvl lvl-pill-' + t.level + '">' + t.level + '</span>';
          itemsEl.appendChild(el);
        });
      });
      wrap.appendChild(itemsEl);
      nav.appendChild(wrap);
    });
    if (totalShown === 0) {
      nav.innerHTML = '<div class="empty"><h2>No matches</h2><p>No topics match "<b>' + escapeHtml(q) + '</b>".</p></div>';
    }
  }

  function highlightText(text, q) {
    const esc = escapeHtml(text);
    if (!q) return esc;
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return esc.replace(re, '<mark class="hit">$1</mark>');
  }

  // --- Content -----------------------------------------------------
  function renderContent(filter) {
    const main = $("#content");
    main.innerHTML = "";
    const q = (filter || "").trim().toLowerCase();
    const tree = buildTree();
    const sectionOrder = Object.keys(tree);
    let total = 0;

    if (!q) {
      const hero = document.createElement("section");
      hero.className = "hero";
      hero.innerHTML =
        '<div class="badge"><span class="pulse"></span> Live · ' + TOPICS.length + ' topics indexed</div>' +
        '<h1>Master <span class="grad">Playwright</span>, from your first <code>goto</code> to senior-staff architecture.</h1>' +
        '<p class="lead">A complete, indexed learning portal covering the entire Playwright API — every locator, every matcher, every advanced pattern — built for engineers aiming at complete mastery.</p>' +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><div class="num">' + TOPICS.length + '</div><div class="lbl">Topics</div></div>' +
          '<div class="hero-stat"><div class="num">' + sectionOrder.length + '</div><div class="lbl">Sections</div></div>' +
          '<div class="hero-stat"><div class="num">4</div><div class="lbl">Skill Levels</div></div>' +
        '</div>';
      main.appendChild(hero);

      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML =
        '<h2>🗺️ How to use this site</h2>' +
        '<ol>' +
          '<li><strong>Pick a topic</strong> from the sidebar — every entry has a clear concept explanation, a real code snippet, and the "why" behind it.</li>' +
          '<li><strong>Read the concept first</strong>, then study the snippet. Each topic opens with a plain-English explanation.</li>' +
          '<li><strong>Mark topics done</strong> — progress is saved locally and shown in the sidebar\'s ring.</li>' +
          '<li><strong>Search anything</strong> in the top bar (try "iframe", "HAR", "axe").</li>' +
        '</ol>';
      main.appendChild(card);
    }

    sectionOrder.forEach((section, sIdx) => {
      const subs = tree[section];
      const filteredSubs = {};
      Object.entries(subs).forEach(([sub, items]) => {
        const matches = q
          ? items.filter(t => (t.title + " " + (t.summary || t.why || "") + " " + t.subtopic).toLowerCase().includes(q))
          : items;
        if (matches.length) filteredSubs[sub] = matches;
      });
      if (!Object.keys(filteredSubs).length) return;

      const secHead = document.createElement("div");
      secHead.className = "section-head";
      secHead.innerHTML = '<span class="sec-num">' + String(sIdx + 1).padStart(2, "0") + '</span><h2>' + section + '</h2>';
      main.appendChild(secHead);

      Object.entries(filteredSubs).forEach(([sub, items]) => {
        const subHead = document.createElement("div");
        subHead.className = "subtopic-head";
        subHead.textContent = sub;
        main.appendChild(subHead);

        items.forEach(t => {
          total++;
          const done = isDone(t.id);
          const topic = document.createElement("article");
          topic.className = "topic" + (done ? " done" : "");
          topic.id = t.id;
          topic.innerHTML =
            '<header class="topic-head">' +
              '<h2>' + highlightText(t.title, q) + '</h2>' +
              '<span class="topic-level lvl-' + t.level + '">' + t.level + '</span>' +
            '</header>' +
            '<div class="topic-body">' +
              renderWhy(t) +
              renderHow(t) +
              '<div class="code-wrap">' +
                '<div class="code-header">' +
                  '<span class="lang">' + (t.snippet.lang || "code").toUpperCase() + '</span>' +
                  '<button class="copy-btn" data-copy="' + t.id + '">Copy</button>' +
                '</div>' +
                '<pre><code>' + highlight(t.snippet.code) + '</code></pre>' +
              '</div>' +
              renderWhen(t) +
              '<div class="topic-foot">' +
                '<button class="btn-done ' + (done ? "completed" : "") + '" data-toggle="' + t.id + '">' +
                  '<svg class="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
                  (done ? "Completed" : "Mark as done") +
                '</button>' +
                '<span class="meta">' + t.id + ' · ' + t.level + '</span>' +
              '</div>' +
            '</div>';
          main.appendChild(topic);
        });
      });
    });

    if (total === 0) {
      main.innerHTML = '<div class="empty"><h2>No matches</h2><p>No topics match "<b>' + escapeHtml(q) + '</b>".</p></div>';
    }

    // wire copy
    $$(".copy-btn[data-copy]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.copy;
        const t = TOPICS.find(x => x.id === id);
        try {
          await navigator.clipboard.writeText(t.snippet.code);
          const old = btn.textContent;
          btn.textContent = "Copied ✓";
          btn.classList.add("copied");
          setTimeout(() => { btn.textContent = old; btn.classList.remove("copied"); }, 1500);
        } catch (e) {}
      });
    });
    // wire done
    $$(".btn-done").forEach(btn => {
      btn.addEventListener("click", () => {
        toggleDone(btn.dataset.toggle);
        renderSidebar($("#globalSearch").value);
        renderContent($("#globalSearch").value);
        updateProgressRing();
      });
    });
  }

  function renderWhy(t) {
    if (!t.detail || !t.detail.why) return "";
    return '<div class="detail-grid"><div class="detail-block why"><h4>Why</h4><p>' + renderInline(t.detail.why) + '</p></div></div>';
  }
  function renderHow(t) {
    if (!t.detail || !t.detail.how) return "";
    return '<div class="detail-grid"><div class="detail-block how"><h4>How</h4><p>' + renderInline(t.detail.how) + '</p></div></div>';
  }
  function renderWhen(t) {
    if (!t.detail || !t.detail.when) return "";
    return '<div class="detail-grid"><div class="detail-block when"><h4>When</h4><p>' + renderInline(t.detail.when) + '</p></div></div>';
  }

  // --- Progress ring ----------------------------------------------
  function updateProgressRing() {
    const total = TOPICS.length || 1;
    const done = doneCount();
    const pct = Math.round((done / total) * 100);
    const ring = $("#progressRing");
    const text = $("#ringText");
    if (ring) ring.style.strokeDashoffset = String(100 - pct);
    if (text) text.textContent = pct + "%";
    $("#doneCount").textContent = done;
    $("#totalCount").textContent = total;
  }

  // --- Back to top ------------------------------------------------
  function initBackToTop() {
    const btn = $("#backToTop");
    window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 400));
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // --- Search ------------------------------------------------------
  function initSearch() {
    const input = $("#globalSearch");
    let timer;
    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        renderSidebar(input.value);
        renderContent(input.value);
      }, 100);
    });
    document.addEventListener("keydown", e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  // --- Sidebar Toggle ----------------------------------------------
  const SIDEBAR_KEY = "pw_sidebar_collapsed";
  const isMobile = () => window.matchMedia("(max-width: 960px)").matches;
  // Phones are narrower than tablets; used to decide the default state so a
  // drawer doesn't cover content on first load on a phone, while tablets and
  // desktops open by default.
  const isPhone = () => window.matchMedia("(max-width: 600px)").matches;
  function applySidebarState(btn) {
    const collapsed = document.body.classList.contains("sidebar-collapsed");
    // 'active' means the sidebar is OPEN (accent shown); reverse of collapsed.
    btn.classList.toggle("active", !collapsed);
  }
  function initSidebarToggle() {
    const btn = $("#sidebarToggle");
    const scrim = $("#sidebarScrim");
    if (!btn) return;
    // Default: open on desktop and tablet, closed only on phones (so the
    // drawer doesn't cover content on first load on a phone). Only honor a
    // saved preference.
    let saved = localStorage.getItem(SIDEBAR_KEY);
    if (saved === null) {
      saved = isPhone() ? "true" : "false";
    }
    if (saved === "true") {
      document.body.classList.add("sidebar-collapsed");
    }
    applySidebarState(btn);

    const toggle = () => {
      const collapsed = document.body.classList.toggle("sidebar-collapsed");
      localStorage.setItem(SIDEBAR_KEY, collapsed ? "true" : "false");
      applySidebarState(btn);
    };

    btn.addEventListener("click", toggle);
    document.addEventListener("keydown", e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggle();
      }
    });

    // Close the drawer when tapping the scrim on mobile.
    if (scrim) {
      scrim.addEventListener("click", () => {
        if (!document.body.classList.contains("sidebar-collapsed")) {
          document.body.classList.add("sidebar-collapsed");
          localStorage.setItem(SIDEBAR_KEY, "true");
          applySidebarState(btn);
        }
      });
    }

    // Close the drawer after selecting a topic on mobile.
    document.addEventListener("click", e => {
      if (!isMobile()) return;
      if (e.target.closest && e.target.closest(".nav-item")) {
        document.body.classList.add("sidebar-collapsed");
        localStorage.setItem(SIDEBAR_KEY, "true");
        applySidebarState(btn);
      }
    });
  }

  // --- Reset -------------------------------------------------------
  function initReset() {
    const btn = $("#resetProgress");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (confirm("Reset all progress?")) {
        localStorage.removeItem(STORAGE_KEY);
        renderSidebar($("#globalSearch").value);
        renderContent($("#globalSearch").value);
        updateProgressRing();
      }
    });
  }

  // --- Init --------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSidebarToggle();
    initSearch();
    initBackToTop();
    initReset();
    renderSidebar("");
    renderContent("");
    updateProgressRing();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          $$(".nav-item").forEach(n => n.classList.remove("active"));
          const link = $(".nav-item[data-id=\"" + e.target.id + "\"]");
          if (link) link.classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".topic").forEach(t => observer.observe(t));
  });
})();
