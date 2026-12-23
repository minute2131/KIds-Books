// StoryForge Interactive Studio Controller, Realistic AI Art Orchestrator & Live A4 PDF Renderer

(function () {
  const { WORLDS, STORYLINES, TOPICS, generateBook } = window.STORYFORGE_DATA;
  const { renderSceneSvg } = window.STORYFORGE_ART;
  const AI = window.STORYFORGE_AI;

  const LS_KIE_KEY = "storyforge_kie_api_key_v1";
  const LS_GEMINI_KEY = "storyforge_gemini_api_key_v1";
  const LS_POS_KEY = "storyforge_bubble_positions_v1";

  let bubblePositions = {};
  try {
    bubblePositions = JSON.parse(localStorage.getItem(LS_POS_KEY) || "{}") || {};
  } catch {
    bubblePositions = {};
  }

  function saveBubblePos(dragKey, leftPct, topPct) {
    bubblePositions[dragKey] = { left: leftPct, top: topPct };
    try {
      localStorage.setItem(LS_POS_KEY, JSON.stringify(bubblePositions));
    } catch {}
  }

  function clearBubblePos(dragKey) {
    delete bubblePositions[dragKey];
    try {
      localStorage.setItem(LS_POS_KEY, JSON.stringify(bubblePositions));
    } catch {}
  }

  function posStyleAttr(dragKey) {
    const pos = bubblePositions[dragKey];
    if (!pos) return "";
    return `style="left:${pos.left}%;top:${pos.top}%;right:auto;bottom:auto;"`;
  }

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
    artMode: "realistic",
    artStyle: "cinematic_comic",
    aiModel: "kling-4-0/image:2k",
    kieApiKey: localStorage.getItem(LS_KIE_KEY) || "",
    geminiApiKey: localStorage.getItem(LS_GEMINI_KEY) || "",
  };

  function isKieModel(m) {
    return String(m || "").startsWith("kling-") || String(m || "").includes("/");
  }
  function getActiveApiKey() {
    return isKieModel(state.aiModel) ? state.kieApiKey : state.geminiApiKey;
  }

  let currentBook = null;
  let currentSlots = []; // metadata for every paintable art slot in currentBook
  let paintingAll = false;
  let stopRequested = false;
  let pendingUploadSlot = null;

  const els = {
    worldGrid: document.getElementById("worldGrid"),
    storylineSelect: document.getElementById("storylineSelect"),
    topicChips: document.getElementById("topicChips"),
    childName: document.getElementById("childName"),
    formatSelect: document.getElementById("formatSelect"),
    pageCountSelect: document.getElementById("pageCountSelect"),
    pureStoryToggle: document.getElementById("pureStoryToggle"),
    artModeSelect: document.getElementById("artModeSelect"),
    artStyleSelect: document.getElementById("artStyleSelect"),
    aiModelSelect: document.getElementById("aiModelSelect"),
    apiKeyInput: document.getElementById("apiKeyInput"),
    apiKeyLink: document.getElementById("apiKeyLink"),
    toggleKeyBtn: document.getElementById("toggleKeyBtn"),
    paintBookBtn: document.getElementById("paintBookBtn"),
    aiProgressWrap: document.getElementById("aiProgressWrap"),
    aiProgressFill: document.getElementById("aiProgressFill"),
    aiStatusText: document.getElementById("aiStatusText"),
    aiErrorText: document.getElementById("aiErrorText"),
    cacheCountLabel: document.getElementById("cacheCountLabel"),
    clearCacheBtn: document.getElementById("clearCacheBtn"),
    generateBtn: document.getElementById("generateBtn"),
    printPdfBtn: document.getElementById("printPdfBtn"),
    surpriseBtn: document.getElementById("surpriseBtn"),
    editModeBtn: document.getElementById("editModeBtn"),
    statsBar: document.getElementById("statsBar"),
    bookPreview: document.getElementById("bookPreview"),
    panelUploadInput: document.getElementById("panelUploadInput"),
  };

  function fmtPop(txt) {
    return txt.replace(/\*\*(.*?)\*\*/g, '<span class="pop">$1</span>');
  }

  function makeSlotKey(slotId) {
    return `${state.worldId}__${state.storylineId}__${state.format}__s${state.seed}__${slotId}`;
  }

  function showError(msg) {
    if (!msg) {
      els.aiErrorText.style.display = "none";
      els.aiErrorText.textContent = "";
    } else {
      els.aiErrorText.style.display = "block";
      els.aiErrorText.textContent = msg;
    }
  }

  async function refreshCacheCounter() {
    const n = await AI.cacheCount();
    els.cacheCountLabel.textContent = `Saved AI Panels: ${n}`;
  }

  function syncApiKeyUi() {
    if (isKieModel(state.aiModel)) {
      els.apiKeyInput.value = state.kieApiKey;
      els.apiKeyInput.placeholder = "Paste Kie.ai API key (saved locally only)...";
      els.apiKeyLink.href = "https://kie.ai/api-key";
      els.apiKeyLink.textContent = "Get Kie.ai Key ↗";
    } else {
      els.apiKeyInput.value = state.geminiApiKey;
      els.apiKeyInput.placeholder = "Paste Gemini API key (saved locally only)...";
      els.apiKeyLink.href = "https://aistudio.google.com/apikey";
      els.apiKeyLink.textContent = "Get Gemini Key ↗";
    }
  }

  function initControls() {
    syncApiKeyUi();

    STORYLINES.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = `${s.icon} ${s.name} (${s.tone})`;
      els.storylineSelect.appendChild(opt);
    });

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

    els.worldGrid.querySelectorAll(".world-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.worldId = b.dataset.world;
        els.worldGrid.querySelectorAll(".world-btn").forEach((x) => x.classList.toggle("active", x === b));
        if (state.worldId === "mario") {
          state.topicIds = ["matter", "watercycle", "sound", "electricity", "digestion", "habitats"];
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

    els.artModeSelect.addEventListener("change", () => { state.artMode = els.artModeSelect.value; renderBook(); });
    els.artStyleSelect.addEventListener("change", () => { state.artStyle = els.artStyleSelect.value; });
    els.aiModelSelect.addEventListener("change", () => {
      state.aiModel = els.aiModelSelect.value;
      syncApiKeyUi();
      showError("");
    });
    els.apiKeyInput.addEventListener("input", () => {
      const val = els.apiKeyInput.value.trim()
        .replace(/^["'`]+|["'`]+$/g, "").trim()
        .replace(/^authorization\s*:\s*/i, "").trim()
        .replace(/^bearer\s+/i, "").trim()
        .replace(/^["'`]+|["'`]+$/g, "").trim();
      if (isKieModel(state.aiModel)) {
        state.kieApiKey = val;
        localStorage.setItem(LS_KIE_KEY, val);
      } else {
        state.geminiApiKey = val;
        localStorage.setItem(LS_GEMINI_KEY, val);
      }
      showError("");
    });

    if (els.toggleKeyBtn) {
      els.toggleKeyBtn.addEventListener("click", () => {
        const isPwd = els.apiKeyInput.type === "password";
        els.apiKeyInput.type = isPwd ? "text" : "password";
        els.toggleKeyBtn.textContent = isPwd ? "🙈" : "👁️";
      });
    }

    els.paintBookBtn.addEventListener("click", () => {
      if (paintingAll) {
        stopRequested = true;
        els.aiStatusText.textContent = "Stopping after current panel...";
        return;
      }
      paintWholeBook();
    });

    els.clearCacheBtn.addEventListener("click", async () => {
      await AI.cacheClearAll();
      await refreshCacheCounter();
      renderBook();
    });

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

    // Delegate click events for per-panel "AI Paint" and "Upload" buttons
    els.bookPreview.addEventListener("click", (e) => {
      const paintBtn = e.target.closest(".pt-btn.paint");
      if (paintBtn) {
        e.stopPropagation();
        const slotId = paintBtn.dataset.slotId;
        const slot = currentSlots.find((s) => s.slotId === slotId);
        if (slot) paintSingleSlot(slot);
        return;
      }
      const upBtn = e.target.closest(".pt-btn.upload");
      if (upBtn) {
        e.stopPropagation();
        const slotId = upBtn.dataset.slotId;
        pendingUploadSlot = currentSlots.find((s) => s.slotId === slotId) || null;
        if (pendingUploadSlot) {
          els.panelUploadInput.value = "";
          els.panelUploadInput.click();
        }
      }
    });

    els.panelUploadInput.addEventListener("change", () => {
      const file = els.panelUploadInput.files && els.panelUploadInput.files[0];
      if (!file || !pendingUploadSlot) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        await AI.cacheSet(pendingUploadSlot.slotKey, dataUrl);
        applyImageToDom(pendingUploadSlot.slotId, dataUrl);
        await refreshCacheCounter();
      };
      reader.readAsDataURL(file);
    });

    // Smooth Drag-and-Drop for Speech Bubbles, Captions, and Inset Field Notes!
    let dragCtx = null;

    els.bookPreview.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const target = e.target.closest(".bub, .cap-box, .mc-inset-notes");
      if (!target) return;
      // In Edit Text mode, allow dragging via speaker badge (.spk), otherwise let user select/edit text
      if (state.editMode && !e.target.closest(".spk")) return;

      const panel = target.closest(".art-slot");
      if (!panel) return;

      e.preventDefault();
      const panelRect = panel.getBoundingClientRect();
      const elRect = target.getBoundingClientRect();

      dragCtx = {
        el: target,
        panel,
        panelRect,
        elWidth: elRect.width,
        elHeight: elRect.height,
        offsetX: e.clientX - elRect.left,
        offsetY: e.clientY - elRect.top,
        dragKey: target.dataset.dragKey || "",
        moved: false,
      };
      target.classList.add("is-dragging");
      if (target.setPointerCapture) {
        try { target.setPointerCapture(e.pointerId); } catch {}
      }
    });

    els.bookPreview.addEventListener("pointermove", (e) => {
      if (!dragCtx) return;
      const { el, panelRect, elWidth, elHeight, offsetX, offsetY } = dragCtx;
      dragCtx.moved = true;

      let pxLeft = e.clientX - panelRect.left - offsetX;
      let pxTop = e.clientY - panelRect.top - offsetY;

      // Clamp smoothly inside the panel so bubbles never disappear off-edge
      pxLeft = Math.max(0, Math.min(panelRect.width - elWidth, pxLeft));
      pxTop = Math.max(0, Math.min(panelRect.height - elHeight, pxTop));

      const leftPct = Number(((pxLeft / panelRect.width) * 100).toFixed(2));
      const topPct = Number(((pxTop / panelRect.height) * 100).toFixed(2));

      el.style.left = `${leftPct}%`;
      el.style.top = `${topPct}%`;
      el.style.right = "auto";
      el.style.bottom = "auto";
      dragCtx.lastLeft = leftPct;
      dragCtx.lastTop = topPct;
    });

    function finishDrag(e) {
      if (!dragCtx) return;
      const { el, dragKey, moved, lastLeft, lastTop } = dragCtx;
      el.classList.remove("is-dragging");
      if (el.releasePointerCapture && e && e.pointerId !== undefined) {
        try { el.releasePointerCapture(e.pointerId); } catch {}
      }
      if (moved && dragKey && lastLeft !== undefined && lastTop !== undefined) {
        saveBubblePos(dragKey, lastLeft, lastTop);
      }
      dragCtx = null;
    }

    els.bookPreview.addEventListener("pointerup", finishDrag);
    els.bookPreview.addEventListener("pointercancel", finishDrag);

    // Double-click any moved bubble/caption (outside Edit Text mode) to snap back to default position
    els.bookPreview.addEventListener("dblclick", (e) => {
      if (state.editMode) return;
      const target = e.target.closest(".bub, .cap-box, .mc-inset-notes");
      if (!target || !target.dataset.dragKey) return;
      clearBubblePos(target.dataset.dragKey);
      target.style.left = "";
      target.style.top = "";
      target.style.right = "";
      target.style.bottom = "";
    });
  }

  function syncChipClasses() {
    els.topicChips.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("active", state.topicIds.includes(c.dataset.id));
    });
  }

  function registerSlot(meta) {
    const slotKey = makeSlotKey(meta.slotId);
    const full = { ...meta, slotKey };
    currentSlots.push(full);
    return full;
  }

  function panelToolsHtml(slotId) {
    return `
      <div class="panel-tools">
        <button type="button" class="pt-btn paint" data-slot-id="${slotId}" title="Generate realistic AI artwork for this panel">🎨 AI Paint</button>
        <button type="button" class="pt-btn upload" data-slot-id="${slotId}" title="Upload a custom image for this panel">📁 Upload</button>
      </div>`;
  }

  function artLayerHtml(slot, fallbackSvg) {
    if (state.artMode === "realistic") {
      const bundled = AI.getBundledArt(slot.worldId, slot.scene, slot.galleryIdx || 0, slot.isCover);
      if (bundled) {
        return `<img class="real-art" src="${bundled}" alt="Scene Artwork" />`;
      }
    }
    return fallbackSvg;
  }

  function renderPanelInner(slot, panel, w, h, editAttr) {
    const fallbackSvg = renderSceneSvg(panel.scene, slot.worldId, panel.chars, w, h);
    const artHtml = artLayerHtml(slot, fallbackSvg);
    const capKey = `${slot.slotKey}__cap`;
    const bHtml = panel.bubbles.map((b, idx) => {
      const bKey = `${slot.slotKey}__b${idx}`;
      return `
      <div class="bub ${idx === 0 ? "b-left" : "b-right"}" data-drag-key="${bKey}" ${posStyleAttr(bKey)} title="Drag to move • Double-click to reset" ${editAttr}>
        <div class="spk" style="background:${b.color};">${b.speaker}</div>
        <div>${fmtPop(b.text)}</div>
      </div>`;
    }).join("");
    return `<div class="art-media" style="width:100%;height:100%;">${artHtml}</div><div class="cap-box" data-drag-key="${capKey}" ${posStyleAttr(capKey)} title="Drag to move • Double-click to reset" ${editAttr}>${panel.caption}</div>${bHtml}${panelToolsHtml(slot.slotId)}`;
  }

  function applyImageToDom(slotId, dataUrl) {
    const el = els.bookPreview.querySelector(`[data-art-slot="${slotId}"] .art-media`);
    if (!el) return;
    el.innerHTML = `<img class="real-art" src="${dataUrl}" alt="AI Realistic Artwork" />`;
  }

  function setSlotLoading(slotId, isLoading, label) {
    const host = els.bookPreview.querySelector(`[data-art-slot="${slotId}"]`);
    if (!host) return;
    const existing = host.querySelector(".painting-overlay");
    if (existing) existing.remove();
    if (isLoading) {
      const div = document.createElement("div");
      div.className = "painting-overlay";
      div.innerHTML = `<div class="spinner"></div><div>${label || "Painting realistic AI art..."}</div>`;
      host.appendChild(div);
    }
  }

  async function hydrateCachedImages() {
    if (state.artMode !== "realistic") return;
    for (const slot of currentSlots) {
      const cached = await AI.cacheGet(slot.slotKey);
      if (cached) {
        applyImageToDom(slot.slotId, cached);
      }
    }
  }

  async function paintSingleSlot(slot) {
    showError("");
    if (state.artMode !== "realistic") {
      state.artMode = "realistic";
      els.artModeSelect.value = "realistic";
    }
    setSlotLoading(slot.slotId, true, "Painting realistic AI art...");
    try {
      const prompt = AI.buildPrompt({
        worldId: slot.worldId,
        scene: slot.scene,
        chars: slot.chars,
        caption: slot.caption,
        contextText: slot.contextText,
        styleId: state.artStyle,
        isCover: slot.isCover,
        title: currentBook ? currentBook.title : "",
      });
      const dataUrl = await AI.generateImage({
        apiKey: getActiveApiKey(),
        model: state.aiModel,
        prompt,
        aspectRatio: slot.aspectRatio,
        onProgress: (msg) => setSlotLoading(slot.slotId, true, msg),
      });
      await AI.cacheSet(slot.slotKey, dataUrl);
      applyImageToDom(slot.slotId, dataUrl);
      await refreshCacheCounter();
      return true;
    } catch (err) {
      showError(err.message || "Could not generate image.");
      return false;
    } finally {
      setSlotLoading(slot.slotId, false);
    }
  }

  async function paintWholeBook() {
    showError("");
    if (!getActiveApiKey()) {
      const providerName = isKieModel(state.aiModel) ? "Kie.ai (kie.ai/api-key)" : "Gemini (aistudio.google.com/apikey)";
      showError(`Paste your ${providerName} API key above first to generate brand-new realistic artwork for every panel!`);
      els.apiKeyInput.focus();
      return;
    }
    if (state.artMode !== "realistic") {
      state.artMode = "realistic";
      els.artModeSelect.value = "realistic";
      renderBook();
    }

    paintingAll = true;
    stopRequested = false;
    els.paintBookBtn.classList.add("running");
    els.paintBookBtn.textContent = "⏹ Stop Painting";
    els.aiProgressWrap.style.display = "block";

    const total = currentSlots.length;
    let done = 0;
    let paintedNow = 0;

    for (const slot of currentSlots) {
      if (stopRequested) break;
      const pct = Math.round((done / total) * 100);
      els.aiProgressFill.style.width = `${pct}%`;

      // Skip already-cached panels so resuming never wastes API calls!
      const existing = await AI.cacheGet(slot.slotKey);
      if (existing) {
        applyImageToDom(slot.slotId, existing);
        done += 1;
        els.aiStatusText.textContent = `Loaded cached panel ${done} of ${total}...`;
        continue;
      }

      els.aiStatusText.textContent = `Painting ${slot.label} (${done + 1} of ${total})...`;
      const ok = await paintSingleSlot(slot);
      if (!ok) {
        break;
      }
      paintedNow += 1;
      done += 1;
      els.aiProgressFill.style.width = `${Math.round((done / total) * 100)}%`;
    }

    paintingAll = false;
    els.paintBookBtn.classList.remove("running");
    els.paintBookBtn.textContent = "🎨 Generate Realistic AI Art for Book";
    if (!stopRequested && done === total) {
      els.aiStatusText.textContent = `✅ Done! All ${total} realistic AI artworks ready for A4 PDF printing!`;
    } else if (stopRequested) {
      els.aiStatusText.textContent = `Paused after painting ${paintedNow} panel(s). Click again to resume!`;
    }
    await refreshCacheCounter();
  }

  function renderBook() {
    const book = generateBook(state);
    currentBook = book;
    currentSlots = [];
    const editAttr = state.editMode ? 'contenteditable="true"' : "";
    const pagesHtml = [];
    let galleryCounter = state.seed;

    // 1. COVER PAGE
    const coverChars = book.world.heroes.slice(0, 3).map((h) => h.id);
    const coverSlot = registerSlot({
      slotId: "cover",
      label: "Cover Art",
      worldId: book.world.id,
      scene: book.world.id === "ananse" ? "market" : "celebration",
      chars: coverChars,
      caption: book.title,
      contextText: book.coverBlurb,
      aspectRatio: "3:4",
      isCover: true,
      galleryIdx: 0,
    });
    const coverFallback = renderSceneSvg(coverSlot.scene, book.world.id, coverChars, 700, 820);
    const coverArtHtml = artLayerHtml(coverSlot, coverFallback);

    pagesHtml.push(`
      <section class="a4-page cover-sheet">
        <div class="cov-issue">${book.world.badge}  ★  ${book.totalPages}-PAGE PRINTABLE A4 EDITION</div>
        <div class="cov-masthead" style="background:${book.world.accent};">
          <h2 ${editAttr}>${book.title}</h2>
          <p ${editAttr}>${book.subtitle}</p>
        </div>
        <div class="cov-art art-slot" data-art-slot="${coverSlot.slotId}">
          <div class="art-media" style="width:100%;height:100%;">${coverArtHtml}</div>
          ${panelToolsHtml(coverSlot.slotId)}
        </div>
        <div class="cov-blurb">
          <div class="bhead" ${editAttr}>★ SPECIAL ADVENTURE FOR ${book.readerName.toUpperCase()}!</div>
          <div ${editAttr}>${book.coverBlurb}</div>
        </div>
      </section>`);

    // 2. INTERIOR STORY PAGES
    book.pages.forEach((pg) => {
      if (state.format === "modern") {
        const s0 = registerSlot({
          slotId: `p${pg.pageNum}_0`, label: `Page ${pg.pageNum} Top`,
          worldId: book.world.id, scene: pg.panels[0].scene, chars: pg.panels[0].chars,
          caption: pg.panels[0].caption, contextText: pg.panels[0].bubbles.map((b) => b.text).join(" "),
          aspectRatio: "16:9", isCover: false, galleryIdx: galleryCounter++,
        });
        const s1 = registerSlot({
          slotId: `p${pg.pageNum}_1`, label: `Page ${pg.pageNum} Left`,
          worldId: book.world.id, scene: pg.panels[1].scene, chars: pg.panels[1].chars,
          caption: pg.panels[1].caption, contextText: pg.panels[1].bubbles.map((b) => b.text).join(" "),
          aspectRatio: "4:3", isCover: false, galleryIdx: galleryCounter++,
        });
        const s2 = registerSlot({
          slotId: `p${pg.pageNum}_2`, label: `Page ${pg.pageNum} Right`,
          worldId: book.world.id, scene: pg.panels[2].scene, chars: pg.panels[2].chars,
          caption: pg.panels[2].caption, contextText: pg.panels[2].bubbles.map((b) => b.text).join(" "),
          aspectRatio: "4:3", isCover: false, galleryIdx: galleryCounter++,
        });
        const s3 = registerSlot({
          slotId: `p${pg.pageNum}_3`, label: `Page ${pg.pageNum} Finale`,
          worldId: book.world.id, scene: pg.sceneType, chars: pg.panels[0].chars,
          caption: pg.fieldNotes.title, contextText: pg.fieldNotes.facts.join(" "),
          aspectRatio: "16:9", isCover: false, galleryIdx: galleryCounter++,
        });
        const botFallback = renderSceneSvg(pg.sceneType, book.world.id, pg.panels[0].chars, 840, 420);

        pagesHtml.push(`
          <section class="a4-page modern-comic">
            <div class="mc-top">
              <div class="mc-panel art-slot" data-art-slot="${s0.slotId}">${renderPanelInner(s0, pg.panels[0], 840, 360, editAttr)}</div>
            </div>
            <div class="mc-mid">
              <div class="mc-panel art-slot" data-art-slot="${s1.slotId}">${renderPanelInner(s1, pg.panels[1], 420, 380, editAttr)}</div>
              <div class="mc-panel art-slot" data-art-slot="${s2.slotId}">${renderPanelInner(s2, pg.panels[2], 420, 380, editAttr)}</div>
            </div>
            <div class="mc-bot">
              <div class="mc-panel art-slot" data-art-slot="${s3.slotId}">
                <div class="art-media" style="width:100%;height:100%;">${artLayerHtml(s3, botFallback)}</div>
                <div class="mc-inset-notes" data-drag-key="${s3.slotKey}__notes" ${posStyleAttr(`${s3.slotKey}__notes`)} title="Drag to move • Double-click to reset" ${editAttr}>
                  <strong>🛡️ ${pg.fieldNotes.title}</strong><br/>
                  • ${pg.fieldNotes.facts[0]}<br/>
                  • ${pg.fieldNotes.facts[1]}
                </div>
                <div class="mc-pg">PAGE ${pg.pageNum}</div>
                <div class="mc-next">${pg.nextLabel}</div>
                ${panelToolsHtml(s3.slotId)}
              </div>
            </div>
          </section>`);
      } else if (state.format === "classic") {
        const s0 = registerSlot({
          slotId: `p${pg.pageNum}_0`, label: `Page ${pg.pageNum} Top`,
          worldId: book.world.id, scene: pg.panels[0].scene, chars: pg.panels[0].chars,
          caption: pg.panels[0].caption, contextText: pg.panels[0].bubbles.map((b) => b.text).join(" "),
          aspectRatio: "16:9", isCover: false, galleryIdx: galleryCounter++,
        });
        const s1 = registerSlot({
          slotId: `p${pg.pageNum}_1`, label: `Page ${pg.pageNum} Left`,
          worldId: book.world.id, scene: pg.panels[1].scene, chars: pg.panels[1].chars,
          caption: pg.panels[1].caption, contextText: pg.panels[1].bubbles.map((b) => b.text).join(" "),
          aspectRatio: "4:3", isCover: false, galleryIdx: galleryCounter++,
        });
        const s2 = registerSlot({
          slotId: `p${pg.pageNum}_2`, label: `Page ${pg.pageNum} Right`,
          worldId: book.world.id, scene: pg.panels[2].scene, chars: pg.panels[2].chars,
          caption: pg.panels[2].caption, contextText: pg.panels[2].bubbles.map((b) => b.text).join(" "),
          aspectRatio: "4:3", isCover: false, galleryIdx: galleryCounter++,
        });

        pagesHtml.push(`
          <section class="a4-page classic-comic">
            <div class="cc-hdr">
              <h3 ${editAttr}>CH.${pg.chapterNum}: ${pg.chapterTitle}</h3>
              <span>PAGE ${pg.pageNum}</span>
            </div>
            <div class="cc-panel cc-top art-slot" data-art-slot="${s0.slotId}">${renderPanelInner(s0, pg.panels[0], 840, 340, editAttr)}</div>
            <div class="cc-mid">
              <div class="cc-panel art-slot" data-art-slot="${s1.slotId}">${renderPanelInner(s1, pg.panels[1], 420, 360, editAttr)}</div>
              <div class="cc-panel art-slot" data-art-slot="${s2.slotId}">${renderPanelInner(s2, pg.panels[2], 420, 360, editAttr)}</div>
            </div>
            <div class="cc-notes" ${editAttr}>
              <strong>★ ${pg.fieldNotes.title}:</strong> ${pg.fieldNotes.facts[0]} ${pg.fieldNotes.facts[1]}
            </div>
          </section>`);
      } else {
        // 8+ ILLUSTRATED CHILDREN'S CHAPTER BOOK (1 glorious wide illustration per chapter = super fast to paint all realistic!)
        const sCh = registerSlot({
          slotId: `ch${pg.chapterNum}`, label: `Chapter ${pg.chapterNum} Illustration`,
          worldId: book.world.id, scene: pg.sceneType, chars: pg.panels[0].chars,
          caption: pg.chapterTitle, contextText: pg.prose.slice(0, 2).join(" "),
          aspectRatio: "16:9", isCover: false, galleryIdx: galleryCounter++,
        });
        const chFallback = renderSceneSvg(pg.sceneType, book.world.id, pg.panels[0].chars, 800, 340);

        pagesHtml.push(`
          <section class="a4-page chapter-book">
            <div class="cb-running">${book.title}  •  PAGE ${pg.pageNum}</div>
            <div class="cb-chnum" style="color:${book.world.accent};">— CHAPTER ${pg.chapterNum} —</div>
            <h3 class="cb-title" ${editAttr}>${pg.chapterTitle}</h3>
            <div class="cb-art art-slot" data-art-slot="${sCh.slotId}">
              <div class="art-media" style="width:100%;height:100%;">${artLayerHtml(sCh, chFallback)}</div>
              ${panelToolsHtml(sCh.slotId)}
            </div>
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
      <div><strong>Pages:</strong> ${book.totalPages} Printable A4 Sheets (${currentSlots.length} art panels)</div>
      <div><strong>Topics Embedded:</strong> ${book.topics.length} selected</div>
      <div><strong>Word Count:</strong> ~${wordCount.toLocaleString()} words (~${estMin} mins)</div>
      <div><strong>Tip:</strong> Drag any speech bubble or caption to reposition it (double-click to reset). Click <strong>Print / Save A4 PDF</strong> when ready!</div>
    `;

    hydrateCachedImages();
    refreshCacheCounter();
  }

  initControls();
  renderBook();
})();
