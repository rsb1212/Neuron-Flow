/* ============================================================
   Neuron Flow — Application Logic & Client-Side Router
   Zero-dependency static SPA supporting file:// and HTTP hosts.
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    done: 'ns-done',          // preserved from original app
    theme: 'ns-theme',
    notes: 'ns-notes',
    bookmarks: 'ns-bookmarks',
    last: 'ns-last',
    solved: 'ns-solved'
  };

  const ICONS = {
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="22" height="22"><path d="M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" width="22" height="22"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" width="22" height="22"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    bookmark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    bookmarkFilled: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    list: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>'
  };

  /* ---------- State Helpers ---------- */
  const loadJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
  const saveJSON = (key, val) => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  };

  let done = new Set(loadJSON(STORAGE_KEYS.done, []));
  let bookmarks = new Set(loadJSON(STORAGE_KEYS.bookmarks, []));
  let notes = loadJSON(STORAGE_KEYS.notes, {});
  let solved = new Set(loadJSON(STORAGE_KEYS.solved, []));
  let lastLessonId = localStorage.getItem(STORAGE_KEYS.last) || null;

  function getTheory(lessonId) {
    return (window.LESSON_THEORY && window.LESSON_THEORY[lessonId]) || null;
  }
  function getTheoryResources(trackId) {
    return (window.THEORY_RESOURCES && window.THEORY_RESOURCES[trackId]) || null;
  }
  function getProblems(lessonId) {
    return (window.PRACTICE_PROBLEMS && window.PRACTICE_PROBLEMS[lessonId]) || [];
  }
  function getTotalProblemsCount() {
    return LESSONS.reduce((sum, l) => sum + getProblems(l.id).length, 0);
  }
  function getSolvedForLesson(lessonId) {
    const probs = getProblems(lessonId);
    return probs.filter((_, i) => solved.has(`${lessonId}:${i}`)).length;
  }
  let activeCleanups = [];
  let curriculumFilter = 'all';
  let curriculumQuery = '';
  let collapsedTracks = new Set();
  let currentLessonIndex = -1;
  let toastTimer = 0;

  const $ = (sel, root = document) => root.querySelector(sel);
  const appEl = $('#app');

  function runCleanups() {
    while (activeCleanups.length) {
      try { activeCleanups.pop()(); } catch {}
    }
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return tmp.textContent || tmp.innerText || '';
  }

  function copyText(text, onSuccess) {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand('copy')) onSuccess();
        else showToast('Select the code and press Ctrl+C to copy');
      } catch {
        showToast('Select the code and press Ctrl+C to copy');
      }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess, fallback);
    } else {
      fallback();
    }
  }

  function getTrack(trackId) {
    return TRACKS.find((t) => t.id === trackId) || TRACKS[0];
  }

  function getTrackStats(trackId) {
    const list = LESSONS.filter((l) => l.track === trackId);
    const completed = list.filter((l) => done.has(l.id)).length;
    return { total: list.length, completed, pct: list.length ? Math.round((completed / list.length) * 100) : 0 };
  }

  function updateGlobalProgress() {
    const pct = LESSONS.length ? Math.round((done.size / LESSONS.length) * 100) : 0;
    $('#top-prog-bar').style.width = pct + '%';
    $('#top-prog-text').textContent = `${pct}%`;
    $('#top-prog-dot').style.setProperty('--pct', `${pct}%`);
    $('#top-prog-pill').title = `${done.size} of ${LESSONS.length} lessons completed (${pct}%)`;
  }

  function setActiveTopNav(route) {
    document.querySelectorAll('#topnav a').forEach((a) => {
      a.classList.toggle('on', a.dataset.route === route);
    });
  }

  /* ---------- Theme Management ---------- */
  function getEffectiveTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.setAttribute('data-theme', theme);
      try { localStorage.setItem(STORAGE_KEYS.theme, theme); } catch {}
    }
    const eff = getEffectiveTheme();
    $('#theme-toggle').innerHTML = eff === 'dark' ? ICONS.sun : ICONS.moon;
    $('#theme-toggle').setAttribute('aria-label', eff === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  $('#theme-toggle').addEventListener('click', () => {
    const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // Mobile nav menu toggle
  const topnav = $('#topnav');
  $('#mobile-menu-btn').addEventListener('click', () => {
    const open = topnav.classList.toggle('open');
    $('#mobile-menu-btn').setAttribute('aria-expanded', String(open));
  });
  topnav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      topnav.classList.remove('open');
      $('#mobile-menu-btn').setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- Search Modal (Ctrl+K) ---------- */
  const searchModal = $('#search-modal');
  const searchInput = $('#search-input');
  const searchResults = $('#search-results');

  function openSearch() {
    searchModal.classList.add('open');
    searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => searchInput.focus(), 20);
  }
  function closeSearch() {
    searchModal.classList.remove('open');
  }
  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? LESSONS.filter((l) => {
          const tr = getTrack(l.track).name.toLowerCase();
          return (
            l.t.toLowerCase().includes(q) ||
            stripHtml(l.h).toLowerCase().includes(q) ||
            tr.includes(q) ||
            (l.c && l.c.toLowerCase().includes(q))
          );
        })
      : LESSONS.slice(0, 12);

    if (!matches.length) {
      searchResults.innerHTML = `<div class="modal-empty">No lessons match "<strong>${escapeHtml(query)}</strong>". Try searching for <em>RAG</em>, <em>RNN</em>, <em>Python</em>, or <em>LoRA</em>.</div>`;
      return;
    }

    searchResults.innerHTML = matches.slice(0, 20).map((l) => {
      const tr = getTrack(l.track);
      const isDone = done.has(l.id);
      return `
        <a href="#${l.id}" class="search-result" data-close-search>
          <div>
            <strong>${escapeHtml(l.num)}. ${escapeHtml(l.t)}</strong>
            <small>${escapeHtml(tr.name)} · ${l.mins} min · ${l.level}</small>
          </div>
          ${isDone ? '<span class="badge ok">Done ✓</span>' : l.demo ? '<span class="badge ac2">Lab</span>' : ''}
        </a>`;
    }).join('');
  }

  $('#search-open').addEventListener('click', openSearch);
  $('#search-close').addEventListener('click', closeSearch);
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal || e.target.closest('[data-close-search]')) closeSearch();
  });
  searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

  /* ---------- View: HOME ---------- */
  function renderHome() {
    currentLessonIndex = -1;
    setActiveTopNav('home');
    document.title = 'Neuron Flow — Learn AI & ML from Scratch';

    const pct = LESSONS.length ? Math.round((done.size / LESSONS.length) * 100) : 0;
    const continueLesson = lastLessonId
      ? LESSONS.find((l) => l.id === lastLessonId)
      : LESSONS.find((l) => !done.has(l.id)) || LESSONS[0];
    const hasStarted = done.size > 0 || Boolean(lastLessonId);

    const labItems = [
      { id: 'basics', ico: '⇄', title: 'ML vs Code', desc: 'Flip between hand-written rules and learned models.' },
      { id: 'regression', ico: '📈', title: 'Linear Regression', desc: 'Fit a line live and click to add your own points.' },
      { id: 'descent', ico: '⛰️', title: 'Gradient Descent', desc: 'Roll downhill and test tiny vs oversized step sizes.' },
      { id: 'classify', ico: '🎯', title: 'k-NN Classifier', desc: 'Drag a test point across a live decision map.' },
      { id: 'network', ico: '🧠', title: 'Neural Network', desc: 'Slide inputs and watch pulses flow through layers.' }
    ];

    appEl.innerHTML = `
      <div class="view-enter">
        <section class="hero">
          <div class="container hero-grid">
            <div>
              <div class="hero-eyebrow">
                <i class="pulse" aria-hidden="true"></i>
                Interactive AI &amp; ML Curriculum · Free &amp; Open
              </div>
              <h1>Learn <span class="grad">AI &amp; ML</span> from scratch, by playing with it.</h1>
              <p class="hero-lead">
                Start with visual, hands-on machine learning labs, master Python fundamentals, and build all the way up to Transformers, RAG, multi-agent systems, LoRA fine-tuning, and LangGraph.
              </p>
              <div class="hero-cta">
                <a href="#${continueLesson.id}" class="btn lg">
                  ${hasStarted ? `Continue: ${escapeHtml(continueLesson.t)}` : 'Start Learning Free'} →
                </a>
                <a href="#lab" class="btn lg ghost">Explore ML Lab</a>
              </div>
              <div class="hero-note">
                <span>${ICONS.check} No install required</span>
                <span>${ICONS.check} One-click Google Colab code</span>
                <span>${ICONS.check} Auto-saved progress</span>
              </div>
            </div>

            <div class="hero-visual">
              <div class="hero-visual-head">
                <span class="hero-visual-title">Live Neural Network Preview</span>
                <span class="badge ac">Interactive</span>
              </div>
              <div class="hero-canvas-wrap" id="hero-net"></div>
              <div class="hero-mini-progress">
                <div class="hero-mini-progress-top">
                  <span>Your Course Progress</span>
                  <span>${done.size} / ${LESSONS.length} lessons (${pct}%)</span>
                </div>
                <div class="prog"><i style="width:${pct}%"></i></div>
              </div>
            </div>
          </div>
        </section>

        <section class="container">
          <div class="stats-strip">
            <div class="stat-card"><strong>${LESSONS.length}</strong><span>Structured lessons</span></div>
            <div class="stat-card"><strong>${getTotalProblemsCount()}</strong><span>Coding problems + explanations</span></div>
            <div class="stat-card"><strong>5</strong><span>Interactive canvas labs</span></div>
            <div class="stat-card"><strong>100%</strong><span>Free &amp; Colab-ready</span></div>
          </div>
        </section>

        <section class="container section">
          <div class="section-head">
            <div>
              <h2>Guided Learning Tracks</h2>
              <p>Follow the tracks in order from zero experience, or jump straight into the topic you need next.</p>
            </div>
            <a href="#curriculum" class="btn ghost sm">View Full Syllabus →</a>
          </div>

          <div class="tracks-grid">
            ${TRACKS.map((tr, idx) => {
              const st = getTrackStats(tr.id);
              const firstLesson = LESSONS.find((l) => l.track === tr.id);
              return `
                <a href="#${firstLesson.id}" class="track-card ${idx === 0 ? 'featured' : ''}">
                  <div class="track-card-meta">
                    <div class="track-icon ${tr.accent}">${ICONS[tr.icon]}</div>
                    <span class="badge">${escapeHtml(tr.range || tr.level)}</span>
                  </div>
                  <h3>${escapeHtml(tr.name)}</h3>
                  <p>${escapeHtml(tr.desc)}</p>
                  <div class="track-card-foot">
                    <div class="track-card-foot-row">
                      <span>${st.completed} / ${st.total} done</span>
                      <span>${st.pct}%</span>
                    </div>
                    <div class="prog sm ${st.pct === 100 ? 'ok' : ''}"><i style="width:${st.pct}%"></i></div>
                  </div>
                </a>`;
            }).join('')}
          </div>
        </section>

        <section class="container section">
          <div class="section-head">
            <div>
              <h2>Interactive ML Lab</h2>
              <p>Understand core algorithms visually before writing a single line of PyTorch or scikit-learn.</p>
            </div>
            <a href="#lab" class="btn soft sm">Open All Labs →</a>
          </div>
          <div class="lab-grid">
            ${labItems.map((it) => `
              <a href="#${it.id}" class="lab-tile">
                <div class="lab-tile-ico" aria-hidden="true">${it.ico}</div>
                <h3>${it.title}</h3>
                <p>${it.desc}</p>
              </a>`).join('')}
          </div>
        </section>

        <section class="container section">
          <div class="section-head">
            <div>
              <h2>How Neuron Flow Works</h2>
              <p>Short, focused lessons built to get you coding instead of passively watching videos.</p>
            </div>
          </div>
          <div class="steps-grid">
            <div class="step-card">
              <div class="step-num">1</div>
              <h3>Play with the Intuition</h3>
              <p>Adjust sliders, drag test points, and watch live canvas animations make abstract math feel obvious.</p>
            </div>
            <div class="step-card">
              <div class="step-num">2</div>
              <h3>Run Real Code in Colab</h3>
              <p>Every coding lesson includes a syntax-highlighted snippet and an Open in Colab button that copies it straight to your clipboard.</p>
            </div>
            <div class="step-card">
              <div class="step-num">3</div>
              <h3>Verify &amp; Track Progress</h3>
              <p>Answer a targeted quick-check quiz, save personal study notes, and watch your track progress bars fill up locally.</p>
            </div>
          </div>
        </section>
      </div>`;

    const heroBox = $('#hero-net');
    if (heroBox && DEMO_REGISTRY.hero) {
      activeCleanups.push(DEMO_REGISTRY.hero(heroBox));
    }
  }

  /* ---------- View: CURRICULUM ---------- */
  function renderCurriculum() {
    currentLessonIndex = -1;
    setActiveTopNav('curriculum');
    document.title = 'Curriculum — Neuron Flow';

    const chips = [
      { id: 'all', label: `All (${LESSONS.length})` },
      { id: 'seq49', label: 'Sequence 01–49' },
      ...TRACKS.map((tr) => ({ id: tr.id, label: `${tr.short} (${getTrackStats(tr.id).total})` })),
      { id: 'bookmarked', label: `Saved (${bookmarks.size})` },
      { id: 'incomplete', label: `Remaining (${LESSONS.length - done.size})` }
    ];

    appEl.innerHTML = `
      <div class="container view-enter">
        <div class="page-head">
          <h1>Full Curriculum</h1>
          <p>All 49 core topics in exact sequence (01–49) from Python Introduction to LangGraph, plus the 15-lesson Warm-up &amp; Interactive ML Lab bonus track.</p>
        </div>

        <div class="filter-bar">
          <div class="filter-chips" id="cur-chips">
            ${chips.map((c) => `<button type="button" class="chip ${curriculumFilter === c.id ? 'on' : ''}" data-filter="${c.id}">${escapeHtml(c.label)}</button>`).join('')}
          </div>
          <div class="inline-search">
            ${ICONS.search}
            <input type="search" id="cur-search" placeholder="Filter lessons..." value="${escapeHtml(curriculumQuery)}">
          </div>
        </div>

        <div id="cur-list"></div>
      </div>`;

    const renderList = () => {
      const q = curriculumQuery.trim().toLowerCase();
      const target = $('#cur-list');
      let html = '';
      let totalShown = 0;

      const renderLessonRow = (l) => {
        const isDone = done.has(l.id);
        const isSaved = bookmarks.has(l.id);
        const probCount = getProblems(l.id).length;
        const probSolved = getSolvedForLesson(l.id);
        return `
          <a href="#${l.id}" class="lesson-row ${isDone ? 'done' : ''}">
            <span class="lesson-status">${isDone ? '✓' : escapeHtml(l.num)}</span>
            <div class="lesson-row-body">
              <h3>${escapeHtml(l.t)}</h3>
              <p>${escapeHtml(stripHtml(l.h))}</p>
              <div class="lesson-row-tags">
                <span class="badge">${l.level}</span>
                <span class="badge">${l.mins} min</span>
                ${probCount ? `<span class="badge ${probSolved === probCount ? 'ok' : ''}">${probSolved ? `${probSolved}/` : ''}${probCount} problems</span>` : ''}
                ${l.demo ? '<span class="badge ac2">Interactive Lab</span>' : ''}
                ${l.c ? '<span class="badge ac">Colab Code</span>' : ''}
                ${isSaved ? '<span class="badge ok">Saved</span>' : ''}
              </div>
            </div>
          </a>`;
      };

      if (curriculumFilter === 'seq49') {
        const seqItems = LESSONS.filter((l) => {
          if (!l.seq) return false;
          if (!q) return true;
          return (
            l.t.toLowerCase().includes(q) ||
            stripHtml(l.h).toLowerCase().includes(q) ||
            (l.c && l.c.toLowerCase().includes(q))
          );
        });
        const seqDone = seqItems.filter((l) => done.has(l.id)).length;
        html = seqItems.length
          ? `<section class="syllabus-group">
              <div class="syllabus-group-head">
                <h2>Complete Topic Sequence (01–49)</h2>
                <span class="badge ${seqDone === seqItems.length ? 'ok' : 'ac'}">${seqDone} / ${seqItems.length} completed</span>
              </div>
              <div class="syllabus-list">${seqItems.map(renderLessonRow).join('')}</div>
            </section>`
          : '';
        totalShown = seqItems.length;
      } else {
        const filteredTracks = TRACKS.filter((tr) => {
          if (['all', 'bookmarked', 'incomplete'].includes(curriculumFilter)) return true;
          return tr.id === curriculumFilter;
        });

        for (const tr of filteredTracks) {
          const items = LESSONS.filter((l) => {
            if (l.track !== tr.id) return false;
            if (curriculumFilter === 'bookmarked' && !bookmarks.has(l.id)) return false;
            if (curriculumFilter === 'incomplete' && done.has(l.id)) return false;
            if (q) {
              return (
                l.t.toLowerCase().includes(q) ||
                stripHtml(l.h).toLowerCase().includes(q) ||
                (l.c && l.c.toLowerCase().includes(q))
              );
            }
            return true;
          });

          if (!items.length) continue;
          totalShown += items.length;
          const st = getTrackStats(tr.id);

          html += `
            <section class="syllabus-group">
              <div class="syllabus-group-head">
                <h2>${escapeHtml(tr.name)}</h2>
                <span class="badge ${st.pct === 100 ? 'ok' : ''}">${st.completed} / ${st.total} completed</span>
              </div>
              <div class="syllabus-list">
                ${items.map(renderLessonRow).join('')}
              </div>
            </section>`;
        }
      }

      target.innerHTML = totalShown
        ? html
        : `<div class="panel" style="text-align:center;color:var(--mut);margin-bottom:48px;">No lessons match the current filter. Try clearing the search box or switching to <strong>All</strong>.</div>`;
    };

    $('#cur-chips').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      curriculumFilter = btn.dataset.filter;
      document.querySelectorAll('#cur-chips .chip').forEach((c) => c.classList.toggle('on', c === btn));
      renderList();
    });
    $('#cur-search').addEventListener('input', (e) => {
      curriculumQuery = e.target.value;
      renderList();
    });

    renderList();
  }

  /* ---------- View: ML LAB ---------- */
  function renderLab() {
    currentLessonIndex = -1;
    setActiveTopNav('lab');
    document.title = 'Interactive ML Lab — Neuron Flow';

    const labSpecs = [
      { id: 'd1', lesson: 'basics', wide: true, title: 'Machine Learning vs Normal Programming', badge: 'Concept', desc: 'Flip the flow to see how machine learning swaps hand-coded rules for examples and answers.' },
      { id: 'd2', lesson: 'regression', wide: false, title: 'Linear Regression', badge: 'Regression', desc: 'Watch the line adjust slope (w) and intercept (b) to minimize the orange residual errors.' },
      { id: 'd3', lesson: 'descent', wide: false, title: 'Gradient Descent', badge: 'Optimization', desc: 'See how learning rate controls downhill steps — and how bumpy curves create local minima.' },
      { id: 'd4', lesson: 'classify', wide: false, title: 'k-Nearest Neighbours (k-NN)', badge: 'Classification', desc: 'Drag the ringed test dot across live Voronoi-style decision regions and vary k.' },
      { id: 'd5', lesson: 'network', wide: false, title: 'Neural Network Forward Pass', badge: 'Deep Learning', desc: 'Adjust the three inputs and randomize weights to watch activations propagate across layers.' },
      { id: 'map', lesson: 'map', wide: false, title: 'AI, ML & Deep Learning', badge: 'Overview', desc: 'How artificial intelligence, machine learning, and deep learning nest inside one another.' },
      { id: 'steps', lesson: 'pipeline', wide: false, title: 'The 7-Step ML Project Lifecycle', badge: 'Workflow', desc: 'Tap each stage from defining the question to monitoring a deployed model in production.' }
    ];

    appEl.innerHTML = `
      <div class="container view-enter">
        <div class="page-head">
          <h1>Interactive ML Lab</h1>
          <p>Seven visual sandboxes to build intuition fast. Every widget runs smoothly right in your browser — click, drag, and experiment.</p>
        </div>

        <div class="lab-showcase-grid">
          ${labSpecs.map((spec) => `
            <article class="lab-card ${spec.wide ? 'wide' : ''}">
              <div class="lab-card-head">
                <div>
                  <span class="badge ac2" style="margin-bottom:8px">${spec.badge}</span>
                  <h2>${spec.title}</h2>
                </div>
                <a href="#${spec.lesson}" class="btn sm ghost">Open Lesson →</a>
              </div>
              <p class="desc">${spec.desc}</p>
              <div class="demo" id="lab-box-${spec.id}" style="margin:auto 0 0"></div>
            </article>`).join('')}
        </div>
      </div>`;

    for (const spec of labSpecs) {
      const box = $(`#lab-box-${spec.id}`);
      if (box && DEMO_REGISTRY[spec.id]) {
        activeCleanups.push(DEMO_REGISTRY[spec.id](box));
      }
    }
  }

  /* ---------- View: PROGRESS ---------- */
  function renderProgress() {
    currentLessonIndex = -1;
    setActiveTopNav('progress');
    document.title = 'Your Progress — Neuron Flow';

    const pct = LESSONS.length ? Math.round((done.size / LESSONS.length) * 100) : 0;
    const r = 40;
    const circ = 2 * Math.PI * r;
    const offset = circ - (pct / 100) * circ;
    const savedLessons = LESSONS.filter((l) => bookmarks.has(l.id));
    const notesCount = Object.values(notes).filter((v) => v && v.trim()).length;

    appEl.innerHTML = `
      <div class="container view-enter" style="padding-bottom:64px">
        <div class="page-head">
          <h1>Your Progress</h1>
          <p>All completion status, bookmarks, and personal study notes are stored privately in your browser’s <code>localStorage</code>.</p>
        </div>

        <div class="prog-grid">
          <div class="panel">
            <div class="overall-hero">
              <svg class="ring-svg" viewBox="0 0 96 96" aria-hidden="true">
                <circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--bg-subtle)" stroke-width="9"/>
                <circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--ok)" stroke-width="9"
                  stroke-linecap="round" transform="rotate(-90 48 48)"
                  stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/>
                <text x="48" y="53" text-anchor="middle" fill="var(--ink)" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="20">${pct}%</text>
              </svg>
              <div>
                <h2 style="margin-bottom:4px">${done.size} of ${LESSONS.length} lessons completed</h2>
                <p style="margin:0;color:var(--mut);font-size:14.5px">
                  ${solved.size} / ${getTotalProblemsCount()} coding problems solved · ${bookmarks.size} bookmarked · ${notesCount} note${notesCount === 1 ? '' : 's'}
                </p>
              </div>
            </div>

            ${TRACKS.map((tr) => {
              const st = getTrackStats(tr.id);
              const first = LESSONS.find((l) => l.track === tr.id);
              return `
                <div class="track-prog-row">
                  <div class="track-prog-top">
                    <a href="#${first.id}">${escapeHtml(tr.name)}</a>
                    <span>${st.completed} / ${st.total} (${st.pct}%)</span>
                  </div>
                  <div class="prog sm ${st.pct === 100 ? 'ok' : ''}"><i style="width:${st.pct}%"></i></div>
                </div>`;
            }).join('')}
          </div>

          <div style="display:flex;flex-direction:column;gap:20px">
            <div class="panel">
              <h2>Bookmarked Lessons</h2>
              ${savedLessons.length
                ? `<div class="saved-list">${savedLessons.map((l) => `
                    <a href="#${l.id}" class="saved-item">
                      <span>${escapeHtml(l.num)}. ${escapeHtml(l.t)}</span>
                      <span class="badge ${done.has(l.id) ? 'ok' : ''}">${done.has(l.id) ? 'Done' : l.mins + 'm'}</span>
                    </a>`).join('')}</div>`
                : `<p style="color:var(--mut);margin:0;font-size:14.5px">No bookmarks yet. Click the bookmark button inside any lesson to save it here for quick review.</p>`}
            </div>

            <div class="panel">
              <h2>Backup &amp; Data</h2>
              <p style="color:var(--mut);margin:0 0 12px;font-size:14px">Export your progress and notes as a JSON file, restore from a backup, or start fresh.</p>
              <div class="settings-actions">
                <button type="button" class="btn sm ghost" id="export-btn">Export JSON</button>
                <label class="btn sm ghost" style="cursor:pointer">
                  Import JSON
                  <input type="file" id="import-input" accept=".json" hidden>
                </label>
                <button type="button" class="btn sm danger" id="reset-btn">Reset progress</button>
              </div>
            </div>
          </div>
        </div>

        ${pct === 100 ? `
          <div class="cert-banner">
            <span class="badge ok" style="margin-bottom:10px">Course Complete!</span>
            <h2>🎉 Congratulations — You finished all 64 lessons!</h2>
            <p>You have worked through interactive ML foundations, Python, NLP, RNNs, Transformers, LangChain, RAG, agents, LoRA fine-tuning, and LangGraph.</p>
            <a href="#lab" class="btn">Revisit the ML Lab</a>
          </div>` : ''}
      </div>`;

    $('#export-btn').addEventListener('click', () => {
      const payload = {
        app: 'neuron-flow',
        exportedAt: new Date().toISOString(),
        done: [...done],
        solved: [...solved],
        bookmarks: [...bookmarks],
        notes
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'neuron-flow-progress.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Progress exported as JSON');
    });

    $('#import-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          if (Array.isArray(data.done)) done = new Set(data.done);
          if (Array.isArray(data.solved)) solved = new Set(data.solved);
          if (Array.isArray(data.bookmarks)) bookmarks = new Set(data.bookmarks);
          if (data.notes && typeof data.notes === 'object') notes = data.notes;
          saveJSON(STORAGE_KEYS.done, [...done]);
          saveJSON(STORAGE_KEYS.solved, [...solved]);
          saveJSON(STORAGE_KEYS.bookmarks, [...bookmarks]);
          saveJSON(STORAGE_KEYS.notes, notes);
          updateGlobalProgress();
          renderProgress();
          showToast('Progress restored!');
        } catch {
          showToast('Could not read JSON backup file');
        }
      };
      reader.readAsText(file);
    });

    $('#reset-btn').addEventListener('click', () => {
      if (!confirm('Reset all completed lessons, bookmarks, and notes? This cannot be undone.')) return;
      done.clear();
      solved.clear();
      bookmarks.clear();
      notes = {};
      lastLessonId = null;
      saveJSON(STORAGE_KEYS.done, []);
      saveJSON(STORAGE_KEYS.solved, []);
      saveJSON(STORAGE_KEYS.bookmarks, []);
      saveJSON(STORAGE_KEYS.notes, {});
      try { localStorage.removeItem(STORAGE_KEYS.last); } catch {}
      updateGlobalProgress();
      renderProgress();
      showToast('All progress reset');
    });
  }

  /* ---------- View: LESSON WORKSPACE ---------- */
  function buildSidebarHtml(activeId, query = '') {
    const q = query.trim().toLowerCase();
    return TRACKS.map((tr) => {
      const list = LESSONS.filter((l) => l.track === tr.id && (!q || l.t.toLowerCase().includes(q) || l.num.toLowerCase().includes(q)));
      if (!list.length) return '';
      const st = getTrackStats(tr.id);
      const isActiveTrack = LESSONS.find((l) => l.id === activeId)?.track === tr.id;
      const collapsed = !q && !isActiveTrack && collapsedTracks.has(tr.id);

      return `
        <div class="sb-group">
          <button type="button" class="sb-group-btn" data-toggle-track="${tr.id}" aria-expanded="${!collapsed}">
            <span>${escapeHtml(tr.name)}</span>
            <span class="sb-group-count">${st.completed}/${st.total}</span>
          </button>
          <div class="sb-items ${collapsed ? 'collapsed' : ''}">
            ${list.map((l) => {
              const isDone = done.has(l.id);
              const isOn = l.id === activeId;
              return `
                <a href="#${l.id}" class="sb-item ${isDone ? 'done' : ''} ${isOn ? 'on' : ''}">
                  <span class="sb-dot">${isDone ? '✓' : ''}</span>
                  <span class="sb-title">${escapeHtml(l.num)}. ${escapeHtml(l.t)}</span>
                </a>`;
            }).join('')}
          </div>
        </div>`;
    }).join('');
  }

  function renderLesson(lessonIdx) {
    currentLessonIndex = lessonIdx;
    const m = LESSONS[lessonIdx];
    const tr = getTrack(m.track);
    const prev = lessonIdx > 0 ? LESSONS[lessonIdx - 1] : null;
    const next = lessonIdx < LESSONS.length - 1 ? LESSONS[lessonIdx + 1] : null;
    const isDone = done.has(m.id);
    const isSaved = bookmarks.has(m.id);
    const lang = m.lang || 'python';

    lastLessonId = m.id;
    try { localStorage.setItem(STORAGE_KEYS.last, m.id); } catch {}

    setActiveTopNav('curriculum');
    document.title = `${m.t} — Neuron Flow`;

    // Build code editor block if present
    let codeBlockHtml = '';
    if (m.c) {
      const lines = m.c.split('\n');
      const lineNums = lines.map((_, i) => i + 1).join('\n');
      codeBlockHtml = `
        <div class="code-lab">
          <div class="code-lab-head">
            <div class="code-lab-left">
              <span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="code-lang">${escapeHtml(lang)}</span>
            </div>
            <div class="code-actions">
              <button type="button" class="code-btn" id="cp-btn">${ICONS.copy} <span>Copy code</span></button>
              <a class="code-btn primary" id="colab-btn" href="https://colab.new" target="_blank" rel="noopener">Open in Colab ${ICONS.external}</a>
            </div>
          </div>
          <div class="code-body">
            <div class="code-lines" aria-hidden="true">${lineNums}</div>
            <pre class="code-pre"><code>${highlightCode(m.c, lang)}</code></pre>
          </div>
        </div>
        ${m.k ? `
          <div class="challenge-box">
            <div class="challenge-ico" aria-hidden="true">${ICONS.bolt}</div>
            <div>
              <h3>Hands-on Challenge</h3>
              <p>${escapeHtml(m.k)}</p>
            </div>
          </div>` : ''}`;
    }

    const letters = ['A', 'B', 'C', 'D'];
    const quizHtml = m.q ? `
      <section class="quiz-box" aria-label="Quick check quiz">
        <div class="quiz-head">
          <span class="badge ac">Quick Check</span>
          <span style="font-size:12.5px;color:var(--mut)">${isDone ? 'Completed ✓' : 'Answer correctly to complete'}</span>
        </div>
        <h2 class="quiz-q">${escapeHtml(m.q[0])}</h2>
        <div class="quiz-opts" id="quiz-opts">
          ${m.q[1].map((opt, idx) => `
            <button type="button" class="opt ${isDone && idx === m.q[2] ? 'ok' : ''}" data-idx="${idx}">
              <span class="letter">${letters[idx] || idx + 1}</span>
              <span>${escapeHtml(opt)}</span>
            </button>`).join('')}
        </div>
        <div class="quiz-feedback ${isDone ? 'ok' : ''}" id="quiz-fb">${isDone && m.q[3] ? '✓ ' + escapeHtml(m.q[3]) : ''}</div>
      </section>` : '';

    const theory = getTheory(m.id);
    const theoryResources = getTheoryResources(m.track);
    const theoryHtml = theory ? `
      <section class="theory-section" id="sec-theory" aria-label="Detailed theory guide">
        <div class="theory-head">
          <div>
            <h2>Detailed Theory (Simple English)</h2>
            <p>Read this clear explanation first before trying the coding problems below.</p>
          </div>
          <span class="badge ok">Beginner-Friendly</span>
        </div>

        <p class="theory-big">${escapeHtml(theory.bigPicture)}</p>

        ${theory.analogy ? `
          <div class="theory-analogy">
            <span class="theory-analogy-ico" aria-hidden="true">💡</span>
            <div>
              <strong>Real-Life Example</strong>
              ${escapeHtml(theory.analogy)}
            </div>
          </div>` : ''}

        ${theory.sections && theory.sections.length ? `
          <div class="theory-grid">
            ${theory.sections.map((s) => `
              <div class="theory-block">
                <h3>${escapeHtml(s.heading)}</h3>
                <p>${escapeHtml(s.text)}</p>
                ${s.bullets && s.bullets.length ? `<ul>${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
              </div>`).join('')}
          </div>` : ''}

        ${theory.howItWorks && theory.howItWorks.length ? `
          <div class="theory-steps-wrap">
            <h3>How It Works (Step by Step)</h3>
            <ol class="theory-steps">
              ${theory.howItWorks.map((step, i) => `
                <li>
                  <span class="theory-step-num">${i + 1}</span>
                  <span>${escapeHtml(step)}</span>
                </li>`).join('')}
            </ol>
          </div>` : ''}

        ${theory.keyTerms && theory.keyTerms.length ? `
          <div class="glossary-wrap">
            <h3>Important Words Made Simple</h3>
            <div class="glossary-grid">
              ${theory.keyTerms.map(([term, def]) => `
                <div class="glossary-item">
                  <strong>${escapeHtml(term)}</strong>
                  <span>${escapeHtml(def)}</span>
                </div>`).join('')}
            </div>
          </div>` : ''}

        ${(theory.commonMistakes && theory.commonMistakes.length) || (theory.takeaways && theory.takeaways.length) ? `
          <div class="theory-callouts">
            ${theory.commonMistakes && theory.commonMistakes.length ? `
              <div class="mistakes-box">
                <h3>⚠ Common Mistakes to Avoid</h3>
                <ul>${theory.commonMistakes.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
              </div>` : ''}
            ${theory.takeaways && theory.takeaways.length ? `
              <div class="takeaways-box">
                <h3>✓ Key Takeaways</h3>
                <ul>${theory.takeaways.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
              </div>` : ''}
          </div>` : ''}

        ${theory.realWorld ? `
          <div class="theory-steps-wrap">
            <h3>Real-World Module Example</h3>
            <p>${escapeHtml(theory.realWorld.description)}</p>
            ${theory.realWorld.files ? `<pre class="theory-realworld-code"><code>${escapeHtml(theory.realWorld.files)}</code></pre>` : ''}
            ${theory.realWorld.code ? `<pre class="theory-realworld-code"><code>${escapeHtml(theory.realWorld.code)}</code></pre>` : ''}
          </div>` : ''}

        ${theoryResources && theoryResources.links.length ? `
          <div class="glossary-wrap">
            <h3>Further Reading: ${escapeHtml(theoryResources.title)}</h3>
            <div class="glossary-grid">
              ${theoryResources.links.map((link) => `
                <div class="glossary-item">
                  <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.title)} ↗</a>
                  <span>${escapeHtml(link.description)}</span>
                </div>`).join('')}
            </div>
          </div>` : ''}
      </section>` : '';

    const noteText = notes[m.id] || '';
    const lessonProblems = getProblems(m.id);
    const solvedCount = getSolvedForLesson(m.id);
    const problemsHtml = lessonProblems.length ? `
      <section class="problems-section" id="sec-problems" aria-label="Practice coding problems">
        <div class="problems-head">
          <div>
            <h2>Practice Coding Problems (${lessonProblems.length})</h2>
            <p>Try each problem yourself first, then reveal the runnable solution &amp; explanation.</p>
          </div>
          <span class="badge ${solvedCount === lessonProblems.length ? 'ok' : 'ac'}" id="prob-counter">${solvedCount} / ${lessonProblems.length} solved</span>
        </div>
        <div class="problems-list" id="problems-list">
          ${lessonProblems.map((prob, idx) => {
            const key = `${m.id}:${idx}`;
            const isSolved = solved.has(key);
            const pLang = prob.lang || lang;
            const diffClass = prob.difficulty === 'Hard' ? 'diff-hard' : prob.difficulty === 'Medium' ? 'diff-medium' : 'diff-easy';
            const pLineNums = prob.code.split('\n').map((_, i) => i + 1).join('\n');
            return `
              <details class="problem-card ${isSolved ? 'solved' : ''}" data-prob-idx="${idx}" ${idx === 0 ? 'open' : ''}>
                <summary class="problem-summary">
                  <div class="problem-summary-left">
                    <span class="problem-num">${isSolved ? '✓' : idx + 1}</span>
                    <span class="problem-title">${escapeHtml(prob.title)}</span>
                  </div>
                  <div class="problem-summary-right">
                    <span class="diff-badge ${diffClass}">${escapeHtml(prob.difficulty)}</span>
                    <span class="prob-chev" aria-hidden="true">▾</span>
                  </div>
                </summary>
                <div class="problem-body">
                  <p class="problem-prompt">${escapeHtml(prob.prompt)}</p>
                  <div class="problem-actions">
                    ${prob.hint ? `<button type="button" class="btn sm ghost" data-toggle-hint="${idx}">💡 Show Hint</button>` : ''}
                    <button type="button" class="btn sm soft" data-toggle-sol="${idx}">Show Solution &amp; Explanation</button>
                    <button type="button" class="btn sm ${isSolved ? 'ok' : 'ghost'}" data-toggle-solved="${idx}">${isSolved ? '✓ Solved' : 'Mark Solved'}</button>
                  </div>
                  ${prob.hint ? `<div class="prob-hint" id="prob-hint-${idx}" hidden><strong>Hint:</strong> ${escapeHtml(prob.hint)}</div>` : ''}
                  <div class="prob-solution" id="prob-sol-${idx}" hidden>
                    <div class="code-lab">
                      <div class="code-lab-head">
                        <div class="code-lab-left">
                          <span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                          <span class="code-lang">${escapeHtml(pLang)}</span>
                        </div>
                        <div class="code-actions">
                          <button type="button" class="code-btn" data-copy-prob="${idx}">${ICONS.copy} <span>Copy code</span></button>
                          <a class="code-btn primary" data-colab-prob="${idx}" href="https://colab.new" target="_blank" rel="noopener">Open in Colab ${ICONS.external}</a>
                        </div>
                      </div>
                      <div class="code-body">
                        <div class="code-lines" aria-hidden="true">${pLineNums}</div>
                        <pre class="code-pre"><code>${highlightCode(prob.code, pLang)}</code></pre>
                      </div>
                    </div>
                    <div class="prob-explain">
                      <strong>Explanation:</strong> ${escapeHtml(prob.explanation)}
                    </div>
                  </div>
                </div>
              </details>`;
          }).join('')}
        </div>
      </section>` : '';

    appEl.innerHTML = `
      <div class="mobile-lesson-bar">
        <button type="button" class="btn sm ghost" id="sb-open-btn">${ICONS.list} Lessons</button>
        <span style="font-size:13px;font-weight:600;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(tr.short)} · ${escapeHtml(m.num)}</span>
        <button type="button" class="btn sm ${isDone ? 'ok-soft' : ''}" id="mob-done-btn">${isDone ? 'Done ✓' : 'Complete'}</button>
      </div>

      <div class="sidebar-backdrop" id="sb-backdrop"></div>

      <div class="workspace">
        <aside class="sidebar" id="lesson-sidebar" aria-label="Course lessons">
          <div class="sidebar-search">
            ${ICONS.search}
            <input type="search" id="sb-search" placeholder="Filter sidebar..." autocomplete="off">
          </div>
          <div id="sb-tree">${buildSidebarHtml(m.id)}</div>
        </aside>

        <div class="lesson-pane view-enter">
          <div class="breadcrumb">
            <div class="breadcrumb-links">
              <a href="#home">Home</a> <span>/</span>
              <a href="#curriculum">Curriculum</a> <span>/</span>
              <span>${escapeHtml(tr.name)}</span>
            </div>
            <div class="breadcrumb-actions">
              <button type="button" class="btn sm ${isSaved ? 'soft' : 'ghost'}" id="bm-btn" title="Bookmark lesson">
                ${isSaved ? ICONS.bookmarkFilled : ICONS.bookmark}
                <span>${isSaved ? 'Saved' : 'Save'}</span>
              </button>
              <button type="button" class="btn sm ${isDone ? 'ok' : 'ghost'}" id="done-btn">
                ${ICONS.check}
                <span>${isDone ? 'Completed' : 'Mark complete'}</span>
              </button>
            </div>
          </div>

          <article class="lesson-card">
            <div class="lesson-meta">
              <span class="badge ac">${escapeHtml(tr.short)} · ${escapeHtml(m.num)}</span>
              <span class="badge">${m.level}</span>
              <span class="badge">${m.mins} min read</span>
              ${m.demo ? '<span class="badge ac2">Interactive Lab</span>' : ''}
            </div>

            <h1>${escapeHtml(m.t)}</h1>

            <div class="lesson-body">
              <p>${m.h}</p>
            </div>

            ${m.demo ? '<div class="demo" id="lesson-demo"></div>' : ''}

            <div class="callout">
              <strong>Key note:</strong> ${m.p}
            </div>

            <div class="lesson-jump-bar" aria-label="Jump to section">
              ${theory ? '<a href="#sec-theory" data-jump="sec-theory">📖 Theory Guide</a>' : ''}
              ${m.c ? '<a href="#sec-code" data-jump="sec-code">💻 Example Code</a>' : ''}
              ${lessonProblems.length ? `<a href="#sec-problems" data-jump="sec-problems">🧩 ${lessonProblems.length} Practice Problems</a>` : ''}
              ${m.q ? '<a href="#sec-quiz" data-jump="sec-quiz">✓ Quick Check</a>' : ''}
            </div>

            ${theoryHtml}
            ${m.c ? `<div id="sec-code">${codeBlockHtml}</div>` : codeBlockHtml}
            ${problemsHtml}
            ${m.q ? `<div id="sec-quiz">${quizHtml}</div>` : quizHtml}

            <details class="notes-box" ${noteText ? 'open' : ''}>
              <summary>
                <span style="display:inline-flex;align-items:center;gap:7px">${ICONS.note} My Study Notes</span>
                <span id="note-status" style="font-size:12px;color:var(--mut)">${noteText ? 'Saved locally' : 'Click to add notes'}</span>
              </summary>
              <textarea id="lesson-note" placeholder="Write key takeaways, Colab URLs, or questions about this lesson...">${escapeHtml(noteText)}</textarea>
            </details>
          </article>

          <nav class="lesson-nav-cards" aria-label="Lesson pagination">
            ${prev
              ? `<a href="#${prev.id}" class="nav-card prev"><small>← Previous</small><strong>${escapeHtml(prev.num)}. ${escapeHtml(prev.t)}</strong></a>`
              : `<div class="nav-card empty"></div>`}
            ${next
              ? `<a href="#${next.id}" class="nav-card next"><small>Next →</small><strong>${escapeHtml(next.num)}. ${escapeHtml(next.t)}</strong></a>`
              : `<a href="#progress" class="nav-card next"><small>Finish 🎉</small><strong>View Course Progress</strong></a>`}
          </nav>
          <p style="text-align:center;color:var(--mut);font-size:12.5px;margin-top:16px">
            Shortcuts: <code>←</code> / <code>→</code> switch lessons · <code>Ctrl+K</code> search
          </p>
        </div>
      </div>`;

    // Initialize smooth section jump links (keeps hash routing untouched!)
    document.querySelectorAll('.lesson-jump-bar a[data-jump]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const el = document.getElementById(link.dataset.jump);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Initialize interactive demo
    if (m.demo && DEMO_REGISTRY[m.demo]) {
      activeCleanups.push(DEMO_REGISTRY[m.demo]($('#lesson-demo')));
    }

    // Scroll active item smoothly inside sidebar
    const activeSb = $('#sb-tree .sb-item.on');
    if (activeSb) {
      activeSb.scrollIntoView({ block: 'nearest' });
    }

    // Sidebar accordion & search
    const sbTree = $('#sb-tree');
    sbTree.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-toggle-track]');
      if (btn) {
        const tid = btn.dataset.toggleTrack;
        if (collapsedTracks.has(tid)) collapsedTracks.delete(tid);
        else collapsedTracks.add(tid);
        const list = btn.nextElementSibling;
        const isCollapsed = collapsedTracks.has(tid);
        list.classList.toggle('collapsed', isCollapsed);
        btn.setAttribute('aria-expanded', String(!isCollapsed));
      } else if (e.target.closest('a.sb-item')) {
        closeMobileSidebar();
      }
    });
    $('#sb-search').addEventListener('input', (e) => {
      sbTree.innerHTML = buildSidebarHtml(m.id, e.target.value);
    });

    // Mobile sidebar drawer
    const sbEl = $('#lesson-sidebar');
    const sbBg = $('#sb-backdrop');
    const closeMobileSidebar = () => {
      sbEl.classList.remove('open');
      sbBg.classList.remove('open');
    };
    $('#sb-open-btn').addEventListener('click', () => {
      sbEl.classList.add('open');
      sbBg.classList.add('open');
    });
    sbBg.addEventListener('click', closeMobileSidebar);

    // Copy & Colab buttons
    if (m.c) {
      const cpBtn = $('#cp-btn');
      const handleCopy = (openToast) => {
        copyText(m.c, () => {
          cpBtn.classList.add('copied');
          cpBtn.querySelector('span').textContent = 'Copied ✓';
          showToast(openToast ? 'Code copied! Paste it into your new Colab cell.' : 'Code copied to clipboard!');
          setTimeout(() => {
            cpBtn.classList.remove('copied');
            if (cpBtn.querySelector('span')) cpBtn.querySelector('span').textContent = 'Copy code';
          }, 2200);
        });
      };
      cpBtn.addEventListener('click', () => handleCopy(false));
      $('#colab-btn').addEventListener('click', () => handleCopy(true));
    }

    // Sync completion UI helper
    const syncDoneUI = (completed) => {
      if (completed) done.add(m.id);
      else done.delete(m.id);
      saveJSON(STORAGE_KEYS.done, [...done]);
      updateGlobalProgress();

      const dBtn = $('#done-btn');
      dBtn.className = 'btn sm ' + (completed ? 'ok' : 'ghost');
      dBtn.querySelector('span').textContent = completed ? 'Completed' : 'Mark complete';

      const mBtn = $('#mob-done-btn');
      mBtn.className = 'btn sm ' + (completed ? 'ok-soft' : '');
      mBtn.textContent = completed ? 'Done ✓' : 'Complete';

      // Refresh sidebar checkmarks without wiping scroll position
      const scrollTop = sbEl.scrollTop;
      sbTree.innerHTML = buildSidebarHtml(m.id, $('#sb-search').value);
      sbEl.scrollTop = scrollTop;
    };

    $('#done-btn').addEventListener('click', () => {
      const nextState = !done.has(m.id);
      syncDoneUI(nextState);
      showToast(nextState ? 'Lesson marked complete ✓' : 'Lesson marked incomplete');
    });
    $('#mob-done-btn').addEventListener('click', () => {
      syncDoneUI(!done.has(m.id));
    });

    // Bookmark toggle
    $('#bm-btn').addEventListener('click', () => {
      const bmBtn = $('#bm-btn');
      const nowSaved = !bookmarks.has(m.id);
      if (nowSaved) bookmarks.add(m.id);
      else bookmarks.delete(m.id);
      saveJSON(STORAGE_KEYS.bookmarks, [...bookmarks]);
      bmBtn.className = 'btn sm ' + (nowSaved ? 'soft' : 'ghost');
      bmBtn.innerHTML = `${nowSaved ? ICONS.bookmarkFilled : ICONS.bookmark}<span>${nowSaved ? 'Saved' : 'Save'}</span>`;
      showToast(nowSaved ? 'Bookmarked for later' : 'Removed from bookmarks');
    });

    // Practice coding problems interactions
    const probList = $('#problems-list');
    if (probList) {
      probList.addEventListener('click', (e) => {
        const hintBtn = e.target.closest('button[data-toggle-hint]');
        if (hintBtn) {
          const idx = hintBtn.dataset.toggleHint;
          const el = $(`#prob-hint-${idx}`);
          const nowHidden = !el.hidden;
          el.hidden = nowHidden;
          hintBtn.textContent = nowHidden ? '💡 Show Hint' : '💡 Hide Hint';
          return;
        }
        const solBtn = e.target.closest('button[data-toggle-sol]');
        if (solBtn) {
          const idx = solBtn.dataset.toggleSol;
          const el = $(`#prob-sol-${idx}`);
          const nowHidden = !el.hidden;
          el.hidden = nowHidden;
          solBtn.textContent = nowHidden ? 'Show Solution & Explanation' : 'Hide Solution';
          return;
        }
        const solvedBtn = e.target.closest('button[data-toggle-solved]');
        if (solvedBtn) {
          const idx = Number(solvedBtn.dataset.toggleSolved);
          const key = `${m.id}:${idx}`;
          const nowSolved = !solved.has(key);
          if (nowSolved) solved.add(key);
          else solved.delete(key);
          saveJSON(STORAGE_KEYS.solved, [...solved]);

          const card = solvedBtn.closest('.problem-card');
          card.classList.toggle('solved', nowSolved);
          card.querySelector('.problem-num').textContent = nowSolved ? '✓' : String(idx + 1);
          solvedBtn.className = 'btn sm ' + (nowSolved ? 'ok' : 'ghost');
          solvedBtn.textContent = nowSolved ? '✓ Solved' : 'Mark Solved';

          const sc = getSolvedForLesson(m.id);
          const counter = $('#prob-counter');
          counter.textContent = `${sc} / ${lessonProblems.length} solved`;
          counter.className = 'badge ' + (sc === lessonProblems.length ? 'ok' : 'ac');
          showToast(nowSolved ? 'Problem marked solved! ✓' : 'Marked unsolved');
          return;
        }
        const cpProb = e.target.closest('button[data-copy-prob]');
        if (cpProb) {
          const idx = Number(cpProb.dataset.copyProb);
          copyText(lessonProblems[idx].code, () => {
            cpProb.classList.add('copied');
            cpProb.querySelector('span').textContent = 'Copied ✓';
            showToast('Solution copied to clipboard!');
            setTimeout(() => {
              cpProb.classList.remove('copied');
              if (cpProb.querySelector('span')) cpProb.querySelector('span').textContent = 'Copy code';
            }, 2000);
          });
          return;
        }
        const colabProb = e.target.closest('a[data-colab-prob]');
        if (colabProb) {
          const idx = Number(colabProb.dataset.colabProb);
          copyText(lessonProblems[idx].code, () => {
            showToast('Solution copied! Paste into your new Colab cell.');
          });
        }
      });
    }

    // Quiz interaction
    if (m.q) {
      const fb = $('#quiz-fb');
      const opts = document.querySelectorAll('#quiz-opts .opt');
      opts.forEach((optEl) => {
        optEl.addEventListener('click', () => {
          const chosen = Number(optEl.dataset.idx);
          if (chosen === m.q[2]) {
            opts.forEach((o) => o.classList.remove('no'));
            optEl.classList.add('ok');
            fb.className = 'quiz-feedback ok';
            fb.textContent = '✓ Correct! ' + (m.q[3] || '');
            if (!done.has(m.id)) {
              syncDoneUI(true);
              showToast('Great job — lesson completed! ✓');
            }
          } else {
            optEl.classList.remove('no');
            void optEl.offsetWidth;
            optEl.classList.add('no');
            fb.className = 'quiz-feedback no';
            fb.textContent = 'Not quite — try another answer.';
          }
        });
      });
    }

    // Personal study notes auto-save
    const noteEl = $('#lesson-note');
    const noteStatus = $('#note-status');
    let noteTimer = 0;
    noteEl.addEventListener('input', () => {
      noteStatus.textContent = 'Saving...';
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        const val = noteEl.value;
        if (val.trim()) notes[m.id] = val;
        else delete notes[m.id];
        saveJSON(STORAGE_KEYS.notes, notes);
        noteStatus.textContent = val.trim() ? 'Saved locally ✓' : 'Click to add notes';
      }, 300);
    });
  }

  /* ---------- Router ---------- */
  function route() {
    runCleanups();
    updateGlobalProgress();

    const hash = location.hash.replace(/^#/, '').trim();
    if (!hash || hash === 'home') {
      renderHome();
    } else if (hash === 'curriculum') {
      renderCurriculum();
    } else if (hash === 'lab') {
      renderLab();
    } else if (hash === 'progress') {
      renderProgress();
    } else {
      const idx = LESSONS.findIndex((l) => l.id === hash);
      if (idx >= 0) renderLesson(idx);
      else renderHome();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ---------- Keyboard Shortcuts ---------- */
  document.addEventListener('keydown', (e) => {
    // Ctrl+K / Cmd+K opens quick search
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal.classList.contains('open')) closeSearch();
      else openSearch();
      return;
    }
    if (e.key === 'Escape' && searchModal.classList.contains('open')) {
      closeSearch();
      return;
    }
    // Arrow keys navigate between lessons when not typing in an input
    const tag = (e.target && e.target.tagName) || '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || searchModal.classList.contains('open')) return;

    if (currentLessonIndex >= 0) {
      if (e.key === 'ArrowRight' && currentLessonIndex < LESSONS.length - 1) {
        location.hash = LESSONS[currentLessonIndex + 1].id;
      } else if (e.key === 'ArrowLeft' && currentLessonIndex > 0) {
        location.hash = LESSONS[currentLessonIndex - 1].id;
      }
    }
  });

  // Boot
  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || '');
  window.addEventListener('hashchange', route);
  route();
})();
