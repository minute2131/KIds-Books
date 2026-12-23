// StoryForge Interactive Studio Controller & Live A4 PDF Renderer

(function () {
  const { WORLDS, STORYLINES, TOPICS, generateBook } = window.STORYFORGE_DATA;
  const { renderSceneSvg } = window.STORYFORGE_ART;

  let state = {
    worldId: "avengers",
    storylineId: STORYLINES[0].id,
    topicIds: ["forces", "magnets", "rocks", "light"],
    childName: "Junior Hero",
    format: "modern",
    pageCount: 8,
    pureStoryMode: true,
    seed: 1,
    editMode: false,
  };

  const els = {
    worldGrid: document.getElementById("worldGrid"),
    storylineSelect: document.getElementById("storylineSelect"),
    topicChips: document.getElementById("topicChips"),
    childName: document.getElementById("childName"),
    formatSelect: document.getElementById("formatSelect"),
    pageCountSelect: document.getElementById("pageCountSelect"),
    pureStoryToggle: document.getElementById("pureStoryToggle"),
    generateBtn: document.getElementById("generateBtn"),
    printPdfBtn: document.getElementById("printPdfBtn"),
    surpriseBtn: document.getElementById("surpriseBtn"),
    editModeBtn: document.getElementById("editModeBtn"),
    statsBar: document.getElementById("statsBar"),
    bookPreview: document.getElementById("bookPreview"),
  };

  function fmtPop(txt) {
    return txt.replace(/\*\*(.*?)\*\*/g, '<span class="pop">$1</span>');
  }

  function initControls() {
    // Storylines
    STORYLINES.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = `${s.icon} ${s.name} (${s.tone})`;
      els.storylineSelect.appendChild(opt);
    });

    // Topic chips
    TOPICS.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.topicIds.includes(t.id) ? " active" : "");
      btn.dataset.id = t.id;
      btn.textContent = `${t.year}: ${t.short}`;
      btn.addEventListener("click", () => {
        if (state.topicIds.includes(t.id)) {
          if (state.topicIds.length > 1) {
            state.topicIds = state.topicIds.filter((x) => x !== t.id);
          }
        } else {
          state.topicIds.push(t.id);
        }
        syncChipClasses();
        renderBook();
      });
      els.topicChips.appendChild(btn);
    });

    // World buttons
    els.worldGrid.querySelectorAll(".world-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.worldId = b.dataset.world;
        els.worldGrid.querySelectorAll(".world-btn").forEach((x) => x.classList.toggle("active", x === b));
        // Smart default topic presets per world!
        if (state.worldId === "mario") {
          state.topicIds = ["matter", "watercycle", "sound", "electricity", "digestion", "habitats"];
        } else if (state.worldId === "ananse") {
          state.topicIds = ["forces", "magnets", "rocks", "light", "plants", "body"];
        } else {
          state.topicIds = ["forces", "magnets", "rocks", "light", "plants", "body"];
        }
        syncChipClasses();
        renderBook();
      });
    });

    els.storylineSelect.addEventListener("change", () => { state.storylineId = els.storylineSelect.value; renderBook(); });
    els.childName.addEventListener("input", () => { state.childName = els.childName.value; renderBook(); });
    els.formatSelect.addEventListener("change", () => { state.format = els.formatSelect.value; renderBook(); });
    els.pageCountSelect.addEventListener("change", () => { state.pageCount = Number(els.pageCountSelect.value); renderBook(); });
    els.pureStoryToggle.addEventListener("change", () => { state.pureStoryMode = els.pureStoryToggle.checked; renderBook(); });

    els.generateBtn.addEventListener("click", () => {
      state.seed += 1;
      renderBook();
    });

    els.surpriseBtn.addEventListener("click", () => {
      const worldKeys = Object.keys(WORLDS);
      state.worldId = worldKeys[Math.floor(Math.random() * worldKeys.length)];
      state.storylineId = STORYLINES[Math.floor(Math.random() * STORYLINES.length)].id;
      const shuffled = [...TOPICS].sort(() => Math.random() - 0.5);
      state.topicIds = shuffled.slice(0, 4).map((t) => t.id);
      state.seed += 1;

      els.worldGrid.querySelectorAll(".world-btn").forEach((x) => x.classList.toggle("active", x.dataset.world === state.worldId));
      els.storylineSelect.value = state.storylineId;
      syncChipClasses();
      renderBook();
    });

    els.editModeBtn.addEventListener("click", () => {
      state.editMode = !state.editMode;
      els.bookPreview.classList.toggle("edit-active", state.editMode);
      els.editModeBtn.textContent = state.editMode ? "✅ Done Editing" : "✏️ Edit Text";
      renderBook();
    });

    els.printPdfBtn.addEventListener("click", () => {
      window.print();
    });
  }

  function syncChipClasses() {
    els.topicChips.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("active", state.topicIds.includes(c.dataset.id));
    });
  }

  function renderPanelInner(panel, worldId, w, h, editAttr) {
    const svg = renderSceneSvg(panel.scene, worldId, panel.chars, w, h);
    const bHtml = panel.bubbles.map((b, idx) => `
      <div class="bub ${idx === 0 ? "b-left" : "b-right"}" ${editAttr}>
        <div class="spk" style="background:${b.color};">${b.speaker}</div>
        <div>${fmtPop(b.text)}</div>
      </div>`).join("");
    return `${svg}<div class="cap-box" ${editAttr}>${panel.caption}</div>${bHtml}`;
  }

  function renderBook() {
    const book = generateBook(state);
    const editAttr = state.editMode ? 'contenteditable="true"' : "";
    const pagesHtml = [];

    // 1. COVER PAGE
    const coverChars = book.world.heroes.slice(0, 3).map((h) => h.id);
    const coverArtHtml = book.world.id === "avengers"
      ? `<img src="assets/avengers_cover.jpg" onerror="this.outerHTML = window.STORYFORGE_ART.renderSceneSvg('celebration','avengers',['ironman','cap','hulk'],700,820)" alt="Cover Art" />`
      : renderSceneSvg(book.world.id === "ananse" ? "market" : "celebration", book.world.id, coverChars, 700, 820);

    pagesHtml.push(`
      <section class="a4-page cover-sheet">
        <div class="cov-issue">${book.world.badge}  ★  ${book.totalPages}-PAGE PRINTABLE A4 EDITION</div>
        <div class="cov-masthead" style="background:${book.world.accent};">
          <h2 ${editAttr}>${book.title}</h2>
          <p ${editAttr}>${book.subtitle}</p>
        </div>
        <div class="cov-art">${coverArtHtml}</div>
        <div class="cov-blurb">
          <div class="bhead" ${editAttr}>★ SPECIAL ADVENTURE FOR ${book.readerName.toUpperCase()}!</div>
          <div ${editAttr}>${book.coverBlurb}</div>
        </div>
      </section>`);

    // 2. INTERIOR STORY PAGES (3 Distinct Printable Styles!)
    book.pages.forEach((pg) => {
      if (state.format === "modern") {
        pagesHtml.push(`
          <section class="a4-page modern-comic">
            <div class="mc-top"><div class="mc-panel">${renderPanelInner(pg.panels[0], book.world.id, 840, 360, editAttr)}</div></div>
            <div class="mc-mid">
              <div class="mc-panel">${renderPanelInner(pg.panels[1], book.world.id, 420, 380, editAttr)}</div>
              <div class="mc-panel">${renderPanelInner(pg.panels[2], book.world.id, 420, 380, editAttr)}</div>
            </div>
            <div class="mc-bot">
              <div class="mc-panel">
                ${renderSceneSvg(pg.sceneType, book.world.id, pg.panels[0].chars, 840, 420)}
                <div class="mc-inset-notes" ${editAttr}>
                  <strong>🛡️ ${pg.fieldNotes.title}</strong><br/>
                  • ${pg.fieldNotes.facts[0]}<br/>
                  • ${pg.fieldNotes.facts[1]}
                </div>
                <div class="mc-pg">PAGE ${pg.pageNum}</div>
                <div class="mc-next">${pg.nextLabel}</div>
              </div>
            </div>
          </section>`);
      } else if (state.format === "classic") {
        pagesHtml.push(`
          <section class="a4-page classic-comic">
            <div class="cc-hdr">
              <h3 ${editAttr}>CH.${pg.chapterNum}: ${pg.chapterTitle}</h3>
              <span>PAGE ${pg.pageNum}</span>
            </div>
            <div class="cc-panel cc-top">${renderPanelInner(pg.panels[0], book.world.id, 840, 340, editAttr)}</div>
            <div class="cc-mid">
              <div class="cc-panel">${renderPanelInner(pg.panels[1], book.world.id, 420, 360, editAttr)}</div>
              <div class="cc-panel">${renderPanelInner(pg.panels[2], book.world.id, 420, 360, editAttr)}</div>
            </div>
            <div class="cc-notes" ${editAttr}>
              <strong>★ ${pg.fieldNotes.title}:</strong> ${pg.fieldNotes.facts[0]} ${pg.fieldNotes.facts[1]}
            </div>
          </section>`);
      } else {
        // 8+ ILLUSTRATED CHILDREN'S CHAPTER BOOK
        pagesHtml.push(`
          <section class="a4-page chapter-book">
            <div class="cb-running">${book.title}  •  PAGE ${pg.pageNum}</div>
            <div class="cb-chnum" style="color:${book.world.accent};">— CHAPTER ${pg.chapterNum} —</div>
            <h3 class="cb-title" ${editAttr}>${pg.chapterTitle}</h3>
            <div class="cb-art">${renderSceneSvg(pg.sceneType, book.world.id, pg.panels[0].chars, 800, 340)}</div>
            <div class="cb-prose">
              ${pg.prose.map((p) => `<p ${editAttr}>${p}</p>`).join("")}
            </div>
            <div class="cb-journal" ${editAttr}>
              <strong>📓 ${pg.fieldNotes.title}:</strong> ${pg.fieldNotes.facts[0]} ${pg.fieldNotes.facts[1]}
            </div>
          </section>`);
      }
    });

    // 3. FINAL QUIZ & PERSONALISED CERTIFICATE PAGE
    pagesHtml.push(`
      <section class="a4-page final-sheet">
        <div class="cov-masthead" style="background:${book.world.secondary}; padding:9px;">
          <h2 style="font-size:18px;">⚡ HERO EXPLORER CHALLENGE &amp; CERTIFICATE ⚡</h2>
          <p>PAGE ${book.totalPages} OF ${book.totalPages}  •  PERSONAL EDITION FOR ${book.readerName.toUpperCase()}</p>
        </div>
        <div class="q-grid">
          ${book.quiz.map((q) => `
            <div class="q-card" ${editAttr}>
              <div class="qq">${q.q}</div>
              <div class="qo">${q.opts}</div>
            </div>`).join("")}
        </div>
        <div class="cert-box">
          <h3>🏆 ${book.world.reward.toUpperCase()} 🏆</h3>
          <div style="font-size:11px;font-weight:700;">PROUDLY AWARDED TO</div>
          <div class="cert-name" ${editAttr}>${book.readerName}</div>
          <p style="font-size:11px;line-height:1.4;max-width:86%;margin:0 auto 10px;" ${editAttr}>
            For reading with curiosity, kindness, and courage—and helping the heroes of ${book.world.name}
            conquer "${book.storyline.name}"!
          </p>
          <div style="font-size:10.5px;font-weight:900;color:${book.world.secondary};">
            Signed: ${book.world.heroes.slice(0, 3).map((h) => h.name).join(" • ")}   |   Score: ____ / ${book.quiz.length}
          </div>
        </div>
        <div class="ans-foot">${book.answerKey}</div>
      </section>`);

    els.bookPreview.innerHTML = pagesHtml.join("");

    // Count live words & reading time estimate
    const wordCount = els.bookPreview.innerText.trim().split(/\s+/).length;
    const estMin = Math.max(5, Math.round(wordCount / 105));
    els.statsBar.innerHTML = `
      <div><strong>Pages:</strong> ${book.totalPages} Printable A4 Sheets</div>
      <div><strong>Topics Embedded:</strong> ${book.topics.length} selected</div>
      <div><strong>Word Count:</strong> ~${wordCount.toLocaleString()} words (~${estMin} mins)</div>
      <div><strong>Tip:</strong> Click <strong>Print / Save A4 PDF</strong> → choose <em>Save as PDF</em> on A4!</div>
    `;
  }

  initControls();
  renderBook();
})();
