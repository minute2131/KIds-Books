// StoryForge Vector Art & Character Renderer
// Crisp infinite-DPI SVG scenes & characters for Avengers, Super Mario, and Human Kwaku Ananse (Ghana)

window.STORYFORGE_ART = (function () {
  function defsSvg(uid) {
    return `<defs>
      <pattern id="kente_${uid}" width="26" height="14" patternUnits="userSpaceOnUse">
        <rect width="26" height="14" fill="#EAB308"/>
        <rect x="0" y="0" width="9" height="7" fill="#15803D"/>
        <rect x="9" y="0" width="9" height="7" fill="#B91C1C"/>
        <rect x="18" y="7" width="8" height="7" fill="#1D4ED8"/>
        <line x1="0" y1="7" x2="26" y2="7" stroke="#FEF08A" stroke-width="1.5"/>
      </pattern>
      <pattern id="stripe_${uid}" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#FAF5EB"/>
        <rect x="0" y="0" width="7" height="14" fill="#B91C1C"/>
      </pattern>
      <pattern id="hatch_${uid}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <line x1="0" y1="0" x2="0" y2="9" stroke="#09090B" stroke-width="1.2" stroke-opacity="0.16"/>
      </pattern>
    </defs>`;
  }

  function sceneBg(scene, worldId, w, h, uid) {
    const palettes = {
      bridge: ["#1E3A8A", "#38BDF8", "#64748B"],
      market: ["#9A3412", "#F59E0B", "#C26D3A"],
      cavern: ["#1E1B4B", "#6D28D9", "#312E81"],
      night:  ["#09090B", "#1E3A5F", "#334155"],
      woods:  ["#064E3B", "#22C55E", "#14532D"],
      sky:    ["#1E3A8A", "#60A5FA", "#E2E8F0"],
      factory:["#18181B", "#EA580C", "#475569"],
      celebration: ["#3B0764", "#F59E0B", "#78350F"],
    };
    const [c1, c2, ground] = palettes[scene] || palettes.bridge;
    let decor = "";
    if (scene === "woods") {
      decor = `<circle cx="${w*0.14}" cy="${h*0.56}" r="58" fill="#15803D" stroke="#09090B" stroke-width="2.5"/>
               <circle cx="${w*0.86}" cy="${h*0.54}" r="64" fill="#166534" stroke="#09090B" stroke-width="2.5"/>`;
    } else if (scene === "sky") {
      decor = `<ellipse cx="${w*0.22}" cy="${h*0.74}" rx="115" ry="34" fill="#F8FAFC" stroke="#09090B" stroke-width="2.5"/>
               <ellipse cx="${w*0.78}" cy="${h*0.76}" rx="125" ry="36" fill="#E2E8F0" stroke="#09090B" stroke-width="2.5"/>`;
    } else if (scene === "market" || worldId === "ananse") {
      decor = `<rect x="0" y="${h*0.48}" width="${w}" height="10" fill="url(#kente_${uid})"/>
               <circle cx="${w*0.84}" cy="${h*0.24}" r="30" fill="#FEF08A" opacity="0.88"/>`;
    } else if (scene === "night" || scene === "celebration") {
      decor = `<circle cx="${w*0.85}" cy="${h*0.22}" r="24" fill="#FEF08A"/>
               <circle cx="${w*0.20}" cy="${h*0.20}" r="3" fill="#FFF"/><circle cx="${w*0.54}" cy="${h*0.16}" r="3" fill="#FFF"/>`;
    } else if (scene === "factory") {
      decor = `<polyline points="${w*0.08},${h*0.62} ${w*0.38},${h*0.62} ${w*0.45},${h*0.54} ${w*0.62},${h*0.54} ${w*0.70},${h*0.62} ${w*0.92},${h*0.62}" fill="none" stroke="#FACC15" stroke-width="5"/>`;
    } else {
      decor = `<rect x="${w*0.05}" y="${h*0.38}" width="${w*0.14}" height="${h*0.38}" fill="#1E293B" stroke="#09090B" stroke-width="2.5"/>
               <rect x="${w*0.81}" y="${h*0.34}" width="${w*0.14}" height="${h*0.42}" fill="#1E293B" stroke="#09090B" stroke-width="2.5"/>`;
    }
    return `
      <linearGradient id="g_${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient>
      <rect width="${w}" height="${h}" fill="url(#g_${uid})"/>
      ${decor}
      <rect x="0" y="${h*0.74}" width="${w}" height="${h*0.26}" fill="${ground}" stroke="#09090B" stroke-width="2.5"/>
      <rect width="${w}" height="${h}" fill="url(#hatch_${uid})"/>`;
  }

  function drawChar(cid, x, y, scale, facing, uid) {
    const flip = facing === "left" ? -1 : 1;

    // === KWAKU ANANSE (HUMAN MAN WITH BIG ROUND TUMMY!) ===
    if (cid === "ananse") {
      return `<g transform="translate(${x},${y}) scale(${scale * flip},${scale})">
        <ellipse cx="4" cy="18" rx="58" ry="52" fill="#6B3A1F" stroke="#09090B" stroke-width="3"/>
        <path d="M-44,-24 Q-8,-34 28,-18 L54,14 Q58,62 4,68 Q-52,66 -50,22 Z" fill="url(#kente_${uid})" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="0" cy="-66" rx="27" ry="29" fill="#6B3A1F" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="-10" cy="-69" rx="6" ry="7" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <ellipse cx="10" cy="-69" rx="6" ry="7" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <circle cx="-9" cy="-69" r="3" fill="#09090B"/><circle cx="11" cy="-69" r="3" fill="#09090B"/>
        <path d="M-11,-52 Q0,-43 11,-52 Z" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <path d="M-27,-86 Q0,-112 28,-84 Z" fill="url(#kente_${uid})" stroke="#09090B" stroke-width="2.6"/>
        <rect x="-28" y="-90" width="56" height="8" rx="3" fill="#FDE047" stroke="#09090B" stroke-width="2"/>
      </g>`;
    }
    if (cid === "okonore" || cid === "akua") {
      const col = cid === "okonore" ? "#15803D" : "#7E22CE";
      return `<g transform="translate(${x},${y}) scale(${scale * flip},${scale})">
        <path d="M-38,68 L-30,-24 Q0,-34 30,-24 L38,68 Z" fill="${col}" stroke="#09090B" stroke-width="2.8"/>
        <path d="M-32,12 Q0,24 32,12 L36,42 Q0,54 -36,42 Z" fill="url(#kente_${uid})" stroke="#09090B" stroke-width="2.2"/>
        <ellipse cx="0" cy="-66" rx="24" ry="27" fill="#5D3118" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="-9" cy="-69" rx="5.5" ry="6.5" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <ellipse cx="9" cy="-69" rx="5.5" ry="6.5" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <circle cx="-8" cy="-69" r="2.8" fill="#09090B"/><circle cx="10" cy="-69" r="2.8" fill="#09090B"/>
        <path d="M-10,-52 Q0,-44 10,-52" fill="none" stroke="#FFF" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M-27,-78 Q-24,-114 0,-112 Q24,-114 27,-78 Q0,-90 -27,-78 Z" fill="${col}" stroke="#09090B" stroke-width="2.6"/>
        <path d="M-24,-84 Q0,-96 24,-84" fill="none" stroke="#FDE047" stroke-width="4"/>
      </g>`;
    }
    if (cid === "ntikuma") {
      return `<g transform="translate(${x},${y+14}) scale(${scale * 0.8 * flip},${scale * 0.8})">
        <path d="M-32,68 L-26,-22 Q0,-30 26,-22 L32,68 Z" fill="#1D4ED8" stroke="#09090B" stroke-width="2.8"/>
        <line x1="-26" y1="8" x2="26" y2="8" stroke="#FDE047" stroke-width="6"/>
        <ellipse cx="0" cy="-66" rx="25" ry="26" fill="#6B3A1F" stroke="#09090B" stroke-width="2.8"/>
        <path d="M-25,-72 Q-22,-98 0,-98 Q22,-98 25,-72 Q0,-84 -25,-72 Z" fill="#09090B"/>
        <ellipse cx="-9" cy="-68" rx="6" ry="7" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <ellipse cx="9" cy="-68" rx="6" ry="7" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <circle cx="-8" cy="-68" r="3" fill="#09090B"/><circle cx="10" cy="-68" r="3" fill="#09090B"/>
        <path d="M-9,-50 Q0,-42 9,-50 Z" fill="#FFF" stroke="#09090B" stroke-width="2"/>
      </g>`;
    }
    if (cid === "chief" || cid === "kofi") {
      const fill = cid === "chief" ? `url(#kente_${uid})` : `url(#stripe_${uid})`;
      const hat = cid === "chief"
        ? `<rect x="-26" y="-92" width="52" height="13" rx="3" fill="#FDE047" stroke="#09090B" stroke-width="2.4"/><polygon points="0,-106 9,-92 -9,-92" fill="#FDE047" stroke="#09090B" stroke-width="2.2"/>`
        : `<path d="M-23,-82 Q0,-102 23,-82 Z" fill="#09090B"/>`;
      return `<g transform="translate(${x},${y}) scale(${scale * flip},${scale})">
        <path d="M-42,70 L-36,-26 Q0,-36 36,-26 L42,70 Z" fill="${fill}" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="0" cy="-68" rx="25" ry="28" fill="#5D3118" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="-9" cy="-70" rx="5.5" ry="6.5" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <ellipse cx="9" cy="-70" rx="5.5" ry="6.5" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <circle cx="-8" cy="-70" r="2.8" fill="#09090B"/><circle cx="10" cy="-70" r="2.8" fill="#09090B"/>
        ${hat}
      </g>`;
    }

    // === SUPER MARIO CAST ===
    if (cid === "mario" || cid === "luigi") {
      const col = cid === "mario" ? "#DC2626" : "#16A34A";
      const letTxt = cid === "mario" ? "M" : "L";
      return `<g transform="translate(${x},${y}) scale(${scale * flip},${scale})">
        <path d="M-38,68 L-32,-24 Q0,-34 32,-24 L38,68 Z" fill="${col}" stroke="#09090B" stroke-width="2.8"/>
        <path d="M-28,68 L-24,-22 L-10,-22 L-10,4 L10,4 L10,-22 L24,-22 L28,68 Z" fill="#1D4ED8" stroke="#09090B" stroke-width="2.6"/>
        <circle cx="-16" cy="10" r="5.5" fill="#FACC15" stroke="#09090B" stroke-width="1.8"/>
        <circle cx="16" cy="10" r="5.5" fill="#FACC15" stroke="#09090B" stroke-width="1.8"/>
        <ellipse cx="0" cy="-65" rx="26" ry="27" fill="#FDBA8C" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="-9" cy="-68" rx="5.2" ry="7" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <ellipse cx="9" cy="-68" rx="5.2" ry="7" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <circle cx="-8" cy="-68" r="2.8" fill="#1D4ED8"/><circle cx="10" cy="-68" r="2.8" fill="#1D4ED8"/>
        <ellipse cx="2" cy="-59" rx="8" ry="6.5" fill="#FB923C" stroke="#09090B" stroke-width="2"/>
        <path d="M-18,-52 Q-9,-59 0,-52 Q9,-59 18,-52 Q9,-45 0,-49 Q-9,-45 -18,-52 Z" fill="#291A12"/>
        <path d="M-28,-82 Q0,-112 30,-82 Z" fill="${col}" stroke="#09090B" stroke-width="2.8"/>
        <path d="M-28,-82 Q10,-88 40,-78 Q8,-74 -28,-82 Z" fill="${col}" stroke="#09090B" stroke-width="2.4"/>
        <circle cx="4" cy="-92" r="9" fill="#FFF" stroke="#09090B" stroke-width="2"/>
        <g transform="translate(4,-92) scale(${flip},1)"><text x="0" y="3.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="${col}">${letTxt}</text></g>
      </g>`;
    }
    if (cid === "peach") {
      return `<g transform="translate(${x},${y}) scale(${scale * flip},${scale})">
        <path d="M-34,-70 Q-38,-14 -24,18 L24,18 Q38,-14 34,-70 Z" fill="#FACC15" stroke="#09090B" stroke-width="2.6"/>
        <path d="M-40,70 L-26,-24 Q0,-34 26,-24 L40,70 Z" fill="#F472B6" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="0" cy="-65" rx="23" ry="26" fill="#FDE2C8" stroke="#09090B" stroke-width="2.6"/>
        <ellipse cx="-8" cy="-67" rx="5" ry="6.2" fill="#FFF" stroke="#09090B" stroke-width="1.8"/>
        <ellipse cx="8" cy="-67" rx="5" ry="6.2" fill="#FFF" stroke="#09090B" stroke-width="1.8"/>
        <circle cx="-7" cy="-67" r="2.6" fill="#2563EB"/><circle cx="9" cy="-67" r="2.6" fill="#2563EB"/>
        <polygon points="-15,-90 -10,-109 -4,-96 0,-112 4,-96 10,-109 15,-90" fill="#FACC15" stroke="#09090B" stroke-width="2.2"/>
      </g>`;
    }
    if (cid === "yoshi") {
      return `<g transform="translate(${x},${y+6}) scale(${scale * flip},${scale})">
        <ellipse cx="0" cy="24" rx="32" ry="42" fill="#22C55E" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="8" cy="26" rx="18" ry="32" fill="#F8FAFC"/>
        <circle cx="14" cy="-56" r="23" fill="#22C55E" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="-5" cy="-74" rx="11" ry="14" fill="#FFF" stroke="#09090B" stroke-width="2.2"/>
        <ellipse cx="8" cy="-74" rx="11" ry="14" fill="#FFF" stroke="#09090B" stroke-width="2.2"/>
        <circle cx="-2" cy="-74" r="4" fill="#09090B"/><circle cx="11" cy="-74" r="4" fill="#09090B"/>
      </g>`;
    }
    if (cid === "toad") {
      return `<g transform="translate(${x},${y+14}) scale(${scale * 0.85 * flip},${scale * 0.85})">
        <path d="M-26,66 L-22,-18 L22,-18 L26,66 Z" fill="#1D4ED8" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="0" cy="-48" rx="21" ry="21" fill="#FDE2C8" stroke="#09090B" stroke-width="2.6"/>
        <circle cx="-7" cy="-50" r="3.6" fill="#09090B"/><circle cx="7" cy="-50" r="3.6" fill="#09090B"/>
        <ellipse cx="0" cy="-82" rx="42" ry="28" fill="#F8FAFC" stroke="#09090B" stroke-width="2.8"/>
        <circle cx="-20" cy="-86" r="10" fill="#DC2626"/><circle cx="20" cy="-86" r="10" fill="#DC2626"/><circle cx="0" cy="-95" r="11" fill="#DC2626"/>
      </g>`;
    }
    if (cid === "bowser") {
      return `<g transform="translate(${x},${y-6}) scale(${scale * 1.1 * flip},${scale * 1.1})">
        <ellipse cx="-10" cy="14" rx="50" ry="50" fill="#15803D" stroke="#09090B" stroke-width="3"/>
        <ellipse cx="10" cy="22" rx="38" ry="44" fill="#FACC15" stroke="#09090B" stroke-width="2.8"/>
        <path d="M-22,-84 Q0,-116 22,-84 Z" fill="#DC2626" stroke="#09090B" stroke-width="2.6"/>
        <ellipse cx="4" cy="-62" rx="28" ry="26" fill="#4ADE80" stroke="#09090B" stroke-width="2.8"/>
        <ellipse cx="10" cy="-52" rx="20" ry="14" fill="#FACC15" stroke="#09090B" stroke-width="2.4"/>
        <circle cx="-4" cy="-68" r="4" fill="#DC2626"/><circle cx="14" cy="-68" r="4" fill="#DC2626"/>
      </g>`;
    }

    // === AVENGERS CAST ===
    const avColors = {
      ironman: ["#B91C1C", "#FACC15", "#38BDF8"],
      cap:     ["#1D4ED8", "#F8FAFC", "#DC2626"],
      spidey:  ["#DC2626", "#2563EB", "#FFFFFF"],
      hulk:    ["#15803D", "#7E22CE", "#14532D"],
      panther: ["#1E1B4B", "#A855F7", "#E2E8F0"],
      marvel:  ["#1D4ED8", "#DC2626", "#FACC15"],
      ultron:  ["#475569", "#0F172A", "#EF4444"],
    };
    const [suit, trim, glow] = avColors[cid] || avColors.ironman;
    const bulk = cid === "hulk" ? 1.24 : 1.0;
    const emblem = cid === "ironman"
      ? `<circle cx="0" cy="-2" r="11" fill="#38BDF8" stroke="#09090B" stroke-width="2.2"/>`
      : cid === "ultron"
        ? `<circle cx="0" cy="-2" r="10" fill="#EF4444" stroke="#09090B" stroke-width="2.2"/>`
      : cid === "cap"
        ? `<circle cx="38" cy="14" r="24" fill="#DC2626" stroke="#09090B" stroke-width="2.5"/><circle cx="38" cy="14" r="16" fill="#FFF"/><circle cx="38" cy="14" r="9" fill="#1D4ED8"/>`
        : `<polygon points="0,-14 6,0 16,2 8,10 10,20 0,14 -10,20 -8,10 -16,2 -6,0" fill="${glow}" stroke="#09090B" stroke-width="1.8"/>`;

    const faceFill = cid === "hulk" ? "#22C55E" : cid === "ironman" ? "#FACC15" : cid === "spidey" ? "#DC2626" : cid === "panther" ? "#1E1B4B" : cid === "ultron" ? "#CBD5E1" : "#FDBA8C";
    const eyeFill = cid === "ultron" ? "#EF4444" : (cid === "ironman" || cid === "spidey" || cid === "panther") ? "#E0F2FE" : "#FFF";
    return `<g transform="translate(${x},${y}) scale(${scale * bulk * flip},${scale * bulk})">
      <path d="M-42,70 L-36,-26 Q0,-36 36,-26 L42,70 Z" fill="${suit}" stroke="#09090B" stroke-width="3"/>
      <rect x="-34" y="34" width="68" height="18" fill="${trim}" stroke="#09090B" stroke-width="2.2"/>
      ${emblem}
      <ellipse cx="0" cy="-66" rx="26" ry="28" fill="${faceFill}" stroke="#09090B" stroke-width="3"/>
      <polygon points="-16,-74 -5,-70 -16,-65" fill="${eyeFill}" stroke="#09090B" stroke-width="1.8"/>
      <polygon points="16,-74 5,-70 16,-65" fill="${eyeFill}" stroke="#09090B" stroke-width="1.8"/>
    </g>`;
  }

  let uidCounter = 1;
  function renderSceneSvg(scene, worldId, charIds, w, h) {
    const uid = "u" + (uidCounter++);
    const positions = charIds.length === 1 ? [50] : charIds.length === 2 ? [28, 72] : [22, 50, 78];
    const sc = w >= 700 ? 1.15 : 0.92;
    const chars = charIds.map((c, i) => drawChar(c, w * (positions[i] / 100), h * 0.78, sc, i === charIds.length - 1 && charIds.length > 1 ? "left" : "right", uid)).join("");
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${defsSvg(uid)}${sceneBg(scene, worldId, w, h, uid)}${chars}</svg>`;
  }

  return { renderSceneSvg };
})();
