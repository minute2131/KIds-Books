// StoryForge Realistic AI Art Engine
// Supports:
//   1. Built-in Bundled Realistic AI Gallery (instant, works offline & on GitHub Pages with 0 API key)
//   2. Live Kie.ai API (kling-4-0/image via /api/v1/jobs/createTask + /api/v1/jobs/recordInfo polling)
//   3. Live Google Gemini Interactions API (Nano Banana 2 Lite / 2.1 / 3)
//   4. Per-Panel Custom Image Upload & Persistent IndexedDB Caching

window.STORYFORGE_AI = (function () {
  const DB_NAME = "StoryForgeRealisticArtDB";
  const STORE_NAME = "panels";

  // 1. Pre-bundled realistic AI artwork (available immediately with zero API key)
  const BUNDLED_GALLERY = {
    avengers: {
      cover: "assets/gallery/avengers_cover.jpg",
      scenes: {
        bridge: ["assets/gallery/avengers_bridge_hero.jpg", "assets/gallery/avengers_bridge_friction.jpg", "assets/gallery/avengers_bridge_ice.jpg"],
        market: ["assets/gallery/avengers_magnet_plaza.jpg", "assets/gallery/avengers_magnet_repulsor.jpg", "assets/gallery/avengers_magnetism.jpg"],
        cavern: ["assets/gallery/avengers_soil_woods.jpg", "assets/gallery/avengers_magnetism.jpg", "assets/gallery/avengers_bridge_ice.jpg"],
        night: ["assets/gallery/avengers_magnet_repulsor.jpg", "assets/gallery/avengers_bridge_ice.jpg", "assets/gallery/avengers_bridge_hero.jpg"],
        woods: ["assets/gallery/avengers_soil_woods.jpg", "assets/gallery/avengers_victory.jpg", "assets/gallery/avengers_bridge_friction.jpg"],
        sky: ["assets/gallery/avengers_bridge_hero.jpg", "assets/gallery/avengers_bridge_ice.jpg", "assets/gallery/avengers_victory.jpg"],
        factory: ["assets/gallery/avengers_magnet_repulsor.jpg", "assets/gallery/avengers_magnet_plaza.jpg", "assets/gallery/avengers_magnetism.jpg"],
        celebration: ["assets/gallery/avengers_victory.jpg", "assets/gallery/avengers_soil_woods.jpg", "assets/gallery/avengers_bridge_hero.jpg"],
      },
      all: [
        "assets/gallery/avengers_bridge_hero.jpg",
        "assets/gallery/avengers_bridge_friction.jpg",
        "assets/gallery/avengers_bridge_ice.jpg",
        "assets/gallery/avengers_magnet_plaza.jpg",
        "assets/gallery/avengers_magnet_repulsor.jpg",
        "assets/gallery/avengers_magnetism.jpg",
        "assets/gallery/avengers_soil_woods.jpg",
        "assets/gallery/avengers_victory.jpg",
      ],
    },
    ananse: {
      cover: "assets/gallery/ananse_cover.jpg",
      scenes: {},
      all: [],
    },
    mario: { cover: null, scenes: {}, all: [] },
  };

  function getBundledArt(worldId, scene, slotIndex, isCover) {
    const pack = BUNDLED_GALLERY[worldId];
    if (!pack) return null;
    if (isCover) return pack.cover || null;
    const all = pack.all || [];
    if (!all.length) return null;
    const scenePool = pack.scenes[scene] || [];
    const posInPage = Math.abs(slotIndex) % 4;
    if (posInPage === 0 && scenePool.length) {
      return scenePool[Math.floor(Math.abs(slotIndex) / 4) % scenePool.length];
    }
    const primary = scenePool.length ? scenePool[Math.floor(Math.abs(slotIndex) / 4) % scenePool.length] : all[0];
    const others = all.filter((img) => img !== primary);
    return others[(Math.abs(slotIndex) + posInPage) % others.length];
  }

  // 2. Persistent IndexedDB cache for generated & uploaded realistic art
  function openDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function cacheGet(key) {
    try {
      const db = await openDb();
      if (!db) return null;
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  async function cacheSet(key, dataUrl) {
    try {
      const db = await openDb();
      if (!db) return false;
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(dataUrl, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      return false;
    }
  }

  async function cacheClearAll() {
    try {
      const db = await openDb();
      if (!db) return false;
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      return false;
    }
  }

  async function cacheCount() {
    try {
      const db = await openDb();
      if (!db) return 0;
      return await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).count();
        req.onsuccess = () => resolve(req.result || 0);
        req.onerror = () => resolve(0);
      });
    } catch {
      return 0;
    }
  }

  // 3. Rich, IP-safe cinematic character & scene visual descriptions
  const CHAR_DESCRIPTIONS = {
    ironman: "a sleek high-tech crimson-and-gold metallic armored flying superhero with a glowing cyan circular chest reactor and luminous visor eyes",
    cap: "a courageous blond team-leader superhero in navy-blue tactical armor with a silver star emblem and a gleaming circular red-white-and-blue metal shield",
    spidey: "an agile young masked superhero in a textured red-and-blue web-patterned acrobatic suit with expressive white lens eyes",
    hulk: "a colossal, muscular emerald-green gentle-giant superhero wearing purple trousers with kind, determined eyes",
    panther: "a regal warrior-king in a sleek matte-black futuristic suit accented with subtle glowing violet energy seams and feline helmet ears",
    marvel: "a radiant flying heroine in a crimson-blue-and-gold starlight suit surrounded by warm golden energy glow",
    ultron: "a towering sleek silver-chrome humanoid robot rival with glowing crimson eyes and a red chest core",

    mario: "a joyful, brave mustachioed plumber hero in a bright red cap, red shirt, textured blue denim overalls with brass buttons, and white gloves",
    luigi: "a tall, lean, clever mustachioed brother in an emerald-green cap, green shirt, blue denim overalls, and white gloves",
    peach: "a graceful blonde storybook princess in a flowing blush-pink silk gown with a sparkling golden crown",
    yoshi: "a friendly bright-green cheerful storybook dinosaur companion with big expressive eyes, a white belly, and a red saddle",
    toad: "a tiny energetic woodland scout wearing a royal-blue vest and a big white mushroom-shaped cap dotted with red spots",
    bowser: "a colossal spiky-shelled dragon-turtle king with a fiery red mane, horned crown, and golden armoured belly plates",

    ananse: "Kwaku Ananse as a charismatic, warm Ghanaian human man in his 40s with rich dark-brown skin, an unmistakably big round belly, expressive smiling eyes, wearing a richly woven gold-green-and-crimson Ashanti Kente cloth draped over his shoulder and a matching Kente cap",
    okonore: "Okonore Yaa, a warm, wise Ghanaian woman wearing an elegant emerald-green traditional dress, woven Ashanti Kente waist wrap, and a matching emerald-and-gold headtie",
    ntikuma: "Ntikuma, an observant 9-year-old Ghanaian boy in a bright cobalt-blue traditional tunic with golden trim carrying a small wooden notebook",
    chief: "Chief Nana Nyame, a dignified Ashanti chief in magnificent royal gold-and-crimson Kente robes and a traditional golden crown headband",
    akua: "Nana Akua, a kind Ghanaian market grandmother in purple-and-gold traditional cloth beside woven baskets of spiced golden fried plantains",
    kofi: "Kofi, a tall boastful merchant wearing a bold crimson-and-cream vertical striped traditional cloth robe",
  };

  const SCENE_DESCRIPTIONS = {
    bridge: "a dramatic sweeping suspension bridge at golden sunset with realistic steel cables and atmospheric clouds",
    market: "a vibrant sunlit open-air plaza and bustling colourful market square filled with woven canopies and warm light",
    cavern: "an awe-inspiring underground crystal and layered sandstone cavern illuminated by glowing mineral veins and sunbeams",
    night: "a moonlit atmospheric courtyard and twilight city skyline with dramatic silver moonlight and glowing beams of light",
    woods: "a lush sun-dappled emerald forest and blooming botanical garden with mossy boulders, wildflowers, and golden sunbeams",
    sky: "soaring sunlit cloud-tops high above the earth with towering cumulus clouds and crisp blue sky",
    factory: "a dramatic gleaming high-tech workshop filled with glowing copper coils, switches, and warm golden sparks",
    celebration: "a joyous twilight harvest festival glowing with warm golden lanterns, cheering townsfolk, and festive banners",
  };

  const STYLE_PROMPTS = {
    cinematic_comic:
      "Ultra-detailed realistic painted graphic novel illustration, rich cinematic movie lighting, lifelike fabric skin and metal textures, volumetric sunbeams, dynamic camera framing, vivid colours. STRICTLY NO text, NO speech bubbles, NO captions, NO letters or numbers anywhere in the image.",
    photorealistic:
      "Cinematic live-action family adventure film still, photorealistic lighting, 35mm movie camera depth of field, lifelike textures and natural skin and materials, dramatic golden-hour atmosphere. STRICTLY NO text, NO speech bubbles, NO captions, NO watermarks.",
    pixar_3d:
      "High-budget 3D animated feature film still, lush Pixar and Illumination cinematic lighting, realistic subsurface scattering and textures, expressive characters, vibrant depth of field. STRICTLY NO text, NO speech bubbles, NO letters anywhere.",
    storybook_oil:
      "Masterpiece gallery-quality children's storybook oil painting, warm luminous lighting, rich realistic brushwork, lifelike expressive faces, sweeping atmospheric background. STRICTLY NO text, NO speech bubbles, NO words anywhere.",
  };

  function buildPrompt({ worldId, scene, chars, caption, contextText, styleId, isCover }) {
    const style = STYLE_PROMPTS[styleId] || STYLE_PROMPTS.cinematic_comic;
    const worldSetting =
      worldId === "ananse"
        ? "Set authentically in Kumasi, Ghana, West Africa with lush tropical trees, warm golden-hour sunlight, traditional Ashanti architecture, and vibrant woven Kente patterns."
        : worldId === "mario"
          ? "Set in a whimsical yet richly textured cinematic fantasy kingdom with colourful toadstool hills, floating clouds, glowing crystal caverns, and sparkling lantern-lit cobblestone squares."
          : "Set in a grand, cinematic modern metropolis and sunlit futuristic crystal sanctuary with realistic architecture and dramatic hero lighting.";

    const charList = (chars || [])
      .map((id) => CHAR_DESCRIPTIONS[id])
      .filter(Boolean)
      .join("; alongside ");

    const sceneDesc = SCENE_DESCRIPTIONS[scene] || SCENE_DESCRIPTIONS.bridge;

    if (isCover) {
      return `${style} Epic vertical heroic book cover artwork (no title text). ${worldSetting} Centerpiece heroic group composition featuring ${charList}. Background: ${sceneDesc}. Dramatic golden light, unforgettable sense of wonder and friendship. Remember: ZERO text or letters anywhere in the artwork.`;
    }

    const cleanAction = (contextText || caption || "")
      .replace(/\*\*/g, "")
      .replace(/["“”]/g, "")
      .slice(0, 220);

    return `${style} ${worldSetting} Scene location: ${sceneDesc}. Characters in frame: ${charList}. Story moment being depicted visually: ${caption}. ${cleanAction}. Leave slightly calmer open sky or upper corners so comic speech balloons can sit cleanly near the top without covering the characters' faces. Remember: ZERO text, ZERO speech bubbles, ZERO letters in the generated image.`;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Try to convert remote HTTPS image URL to a persistent base64 Data URL for offline IndexedDB caching & crisp PDF printing
  async function tryUrlToDataUrl(url) {
    try {
      const resp = await fetch(url);
      if (!resp.ok) return url;
      const blob = await resp.blob();
      return await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result || url);
        reader.onerror = () => resolve(url);
        reader.readAsDataURL(blob);
      });
    } catch {
      // If remote CDN omits CORS headers, direct HTTPS URL still renders & prints cleanly in <img>!
      return url;
    }
  }

  // 4A. Kie.ai Asynchronous Image Generation (POST /api/v1/jobs/createTask -> GET /api/v1/jobs/recordInfo?taskId=...)
  async function generateKieImage({ apiKey, modelSpec, prompt, aspectRatio, onProgress }) {
    const cleanKey = (apiKey || "").trim();
    if (!cleanKey) {
      throw new Error("Please paste your Kie.ai API key in the sidebar first (from kie.ai/api-key).");
    }

    // Parse modelSpec e.g. "kling-4-0/image:2k" or "kling-4-0/image:1k"
    const [modelName, resPart] = (modelSpec || "kling-4-0/image:2k").split(":");
    const resolution = resPart || "2k";

    const createUrl = "https://api.kie.ai/api/v1/jobs/createTask";
    let createResp;
    try {
      createResp = await fetch(createUrl, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${cleanKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: modelName,
          input: {
            prompt,
            resolution,
            aspect_ratio: aspectRatio || "16:9",
          },
        }),
      });
    } catch (netErr) {
      throw new Error(
        `Could not reach api.kie.ai directly from browser (${netErr.message}). If Kie.ai blocks browser CORS on GitHub Pages, check your network or run locally via the Mac launcher.`
      );
    }

    const createJson = await createResp.json().catch(() => ({}));
    if (!createResp.ok || (createJson.code && createJson.code !== 200)) {
      const errMsg = createJson.msg || createJson.message || createJson?.error?.message || `HTTP ${createResp.status}`;
      throw new Error(`Kie.ai createTask error: ${errMsg}`);
    }

    const taskId = createJson?.data?.taskId || createJson?.taskId;
    if (!taskId) {
      throw new Error("Kie.ai did not return a taskId. Check your API key and credit balance.");
    }

    // Poll recordInfo until state === "success" or "fail"
    const pollUrl = `https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${encodeURIComponent(taskId)}`;
    const maxAttempts = 60; // ~2.5 minutes max
    const startTs = Date.now();

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      await sleep(attempt === 1 ? 2000 : 2500);
      const elapsedSec = Math.round((Date.now() - startTs) / 1000);
      if (onProgress) onProgress(`Kling 4.0 painting (${elapsedSec}s)...`);

      const pollResp = await fetch(pollUrl, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${cleanKey}`,
        },
      });
      const pollJson = await pollResp.json().catch(() => ({}));
      if (!pollResp.ok || (pollJson.code && pollJson.code !== 200)) {
        const errMsg = pollJson.msg || pollJson.message || `HTTP ${pollResp.status}`;
        throw new Error(`Kie.ai status check error: ${errMsg}`);
      }

      const d = pollJson.data || pollJson;
      const st = String(d.state || d.task_status || d.status || "").toLowerCase();

      if (st === "success" || st === "succeeded" || st === "completed") {
        let parsed = d.resultJson;
        if (typeof parsed === "string" && parsed.trim()) {
          try {
            parsed = JSON.parse(parsed);
          } catch {
            parsed = {};
          }
        }
        const imageUrl =
          (parsed && Array.isArray(parsed.resultUrls) && parsed.resultUrls[0]) ||
          (d.response && Array.isArray(d.response.resultUrls) && d.response.resultUrls[0]) ||
          (parsed && Array.isArray(parsed.images) && (parsed.images[0]?.url || parsed.images[0])) ||
          (parsed && parsed.url) ||
          (Array.isArray(d.resultUrls) && d.resultUrls[0]) ||
          d.imageUrl ||
          null;

        if (!imageUrl) {
          throw new Error("Kie.ai task succeeded but returned no image URL in resultJson.");
        }
        if (onProgress) onProgress("Saving realistic image...");
        return await tryUrlToDataUrl(imageUrl);
      }

      if (st === "fail" || st === "failed" || st === "error") {
        throw new Error(`Kie.ai generation failed: ${d.failMsg || d.failCode || d.error || "Unknown error"}`);
      }
    }

    throw new Error("Kie.ai image generation timed out after 2.5 minutes. Try again!");
  }

  // 4B. Google Gemini Interactions API (Nano Banana 2 Lite / 2.1 / 3)
  async function generateGeminiImage({ apiKey, model, prompt, aspectRatio }) {
    const cleanKey = (apiKey || "").trim();
    if (!cleanKey) {
      throw new Error("Please paste your Gemini API key in the sidebar first (from aistudio.google.com/apikey).");
    }

    const endpoint = "https://generativelanguage.googleapis.com/v1beta/interactions";
    const resp = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": cleanKey,
      },
      body: JSON.stringify({
        model: model || "gemini-3.1-flash-lite-image",
        input: prompt,
        response_modalities: ["image"],
        response_format: {
          type: "image",
          aspect_ratio: aspectRatio || "16:9",
          image_size: "1K",
        },
      }),
    });

    const json = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const apiMsg = json?.error?.message || json?.message || `HTTP ${resp.status}`;
      throw new Error(`Gemini API (${model}): ${apiMsg}`);
    }

    let imgData = null;
    let mimeType = "image/jpeg";

    if (Array.isArray(json.steps)) {
      for (const step of json.steps) {
        if (Array.isArray(step.content)) {
          for (const item of step.content) {
            if (item && item.type === "image" && item.data) {
              imgData = item.data;
              mimeType = item.mime_type || "image/jpeg";
            }
          }
        }
      }
    }
    if (!imgData && Array.isArray(json.outputs)) {
      for (const out of json.outputs) {
        if (out && out.type === "image" && out.data) {
          imgData = out.data;
          mimeType = out.mime_type || "image/jpeg";
        }
      }
    }

    if (!imgData) {
      throw new Error("Gemini returned no image for this prompt. Try regenerating or switching model.");
    }
    return `data:${mimeType};base64,${imgData}`;
  }

  // Unified Dispatcher
  async function generateImage({ apiKey, model, prompt, aspectRatio, onProgress }) {
    if (String(model).startsWith("kling-") || String(model).includes("/")) {
      return await generateKieImage({ apiKey, modelSpec: model, prompt, aspectRatio, onProgress });
    }
    return await generateGeminiImage({ apiKey, model, prompt, aspectRatio });
  }

  return {
    getBundledArt,
    cacheGet,
    cacheSet,
    cacheClearAll,
    cacheCount,
    buildPrompt,
    generateImage,
    generateKieImage,
    generateGeminiImage,
  };
})();
