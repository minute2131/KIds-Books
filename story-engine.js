// StoryForge Storyline & Embedded Learning Engine
// Generates distinct multi-page comic & chapter-book storylines across:
//   3 Worlds: Avengers, Super Mario, Kwaku Ananse (Ghana)
//   5 Distinct Storyline Blueprints
//   12 Embedded Year 3 & Year 4 Learning Topics (with Pure Story Mode zero-"science" filter!)

window.STORYFORGE_DATA = (function () {
  const WORLDS = {
    avengers: {
      id: "avengers",
      name: "Marvel Avengers",
      tagline: "Earth's Mightiest Heroes",
      badge: "AVENGERS SPECIAL",
      accent: "#C1121F",
      secondary: "#1B4F9C",
      gold: "#FFD60A",
      setting: "New York & Wakanda",
      villain: "Ultron",
      villainTitle: "Ultron's Sky-Scrambler",
      rival: { id: "ultron", name: "ULTRON", color: "#475569", role: "Grumpy Bot", voice: "Metal schemer who secretly feels left out" },
      heroes: [
        { id: "ironman", name: "IRON MAN", color: "#B11226", role: "Tech Genius", voice: "Smart-talking inventor who builds clever fixes" },
        { id: "cap", name: "CAPTAIN AMERICA", color: "#1B4F9C", role: "Team Leader", voice: "Kind, encouraging leader who believes in courage" },
        { id: "spidey", name: "SPIDER-MAN", color: "#C1121F", role: "Young Hero", voice: "Witty, curious teenager who loves Aunt May" },
        { id: "hulk", name: "HULK", color: "#2D6A4F", role: "Gentle Giant", voice: "Big-hearted powerhouse learning gentle strength" },
        { id: "panther", name: "BLACK PANTHER", color: "#6A0DAD", role: "Wakanda King", voice: "Wise, observant strategist" },
        { id: "marvel", name: "CAPTAIN MARVEL", color: "#DC2626", role: "Star Flyer", voice: "Radiant, fearless protector" },
      ],
      locations: ["New York Bridge", "Stark Plaza", "Wakanda Crystal Caverns", "Sunshine Park Biodome", "Avengers Tower"],
      reward: "Official 11th Avenger Hero Certificate",
      celebration: "Sunshine Park burst back into golden bloom as the whole neighbourhood cheered!",
    },
    mario: {
      id: "mario",
      name: "Super Mario",
      tagline: "Mushroom Kingdom Wonders",
      badge: "MUSHROOM KINGDOM",
      accent: "#DC2626",
      secondary: "#16A34A",
      gold: "#FACC15",
      setting: "Toad Town, Sky World & Yoshi's Island",
      villain: "Bowser",
      villainTitle: "Bowser's Iron Airship",
      rival: { id: "bowser", name: "BOWSER", color: "#B45309", role: "Grumpy Rival", voice: "Booming Koopa King who secretly feels left out" },
      heroes: [
        { id: "mario", name: "MARIO", color: "#DC2626", role: "Fearless Plumber", voice: "Cheerful, energetic older brother" },
        { id: "luigi", name: "LUIGI", color: "#16A34A", role: "Clever Brother", voice: "Cautious, observant brother whose curiosity saves the day" },
        { id: "peach", name: "PRINCESS PEACH", color: "#DB2777", role: "Kingdom Ruler", voice: "Calm, wise explorer and baker of Star-Berry Cake" },
        { id: "yoshi", name: "YOSHI", color: "#15803D", role: "Dino Buddy", voice: "Joyful, apple-loving woodland friend" },
        { id: "toad", name: "TOAD", color: "#1D4ED8", role: "Swift Scout", voice: "Loyal, enthusiastic helper" },
        { id: "bowser", name: "BOWSER", color: "#B45309", role: "Grumpy Rival", voice: "Booming Koopa King who secretly feels left out" },
      ],
      locations: ["Toad Town Square", "Sky World Clouds", "Koopa Echo Caverns", "Yoshi's Island Woods", "Bowser's Volcano Keep"],
      reward: "Official Mushroom Kingdom Super Hero Certificate",
      celebration: "Toad Town glowed with lanterns as Princess Peach served warm Star-Berry Cake to every friend—even Bowser!",
    },
    ananse: {
      id: "ananse",
      name: "Kwaku Ananse (Ghana)",
      tagline: "Kumasi Tales of Wit & Heart",
      badge: "GHANA FOLKTALE",
      accent: "#B45309",
      secondary: "#15803D",
      gold: "#FDE047",
      setting: "Kumasi, Lake Bosomtwe & Kakum Forest",
      villain: "Kofi the Boastful Merchant",
      villainTitle: "Kofi's Prideful Trap",
      rival: { id: "kofi", name: "KOFI", color: "#C2410C", role: "Boastful Rival", voice: "Proud striped-robe trader who learns humility" },
      heroes: [
        { id: "ananse", name: "KWAKU ANANSE", color: "#B91C1C", role: "Big-Tummy Trickster", voice: "Cheeky, big-bellied Ghanaian hero with a tender heart" },
        { id: "okonore", name: "OKONORE YAA", color: "#15803D", role: "Wise Wife", voice: "Sharp-eyed, warm wife in emerald Kente cloth" },
        { id: "ntikuma", name: "NTIKUMA", color: "#1D4ED8", role: "Curious Son", voice: "Observant 9-year-old with a wooden detective notebook" },
        { id: "chief", name: "CHIEF NANA NYAME", color: "#B45309", role: "Ashanti Chief", voice: "Fair, dignified leader of Kumasi" },
        { id: "akua", name: "NANA AKUA", color: "#7E22CE", role: "Market Elder", voice: "Kind grandmother with golden kelewele and proverbs" },
        { id: "kofi", name: "KOFI", color: "#C2410C", role: "Boastful Rival", voice: "Proud striped-robe trader who learns humility" },
      ],
      locations: ["Kumasi Courtyard", "Kumasi Central Market", "Lake Bosomtwe Shore", "Kakum Canopy Bridge", "The Great Baobab Tree"],
      reward: "Official Golden Drum Storyteller Certificate",
      celebration: "BOOM-BA-DA-BOOM! The Golden Talking Drum sang across Kumasi as Ananse happily shared Okonore Yaa's sweet kelewele with everyone!",
    },
  };

  const STORYLINES = [
    {
      id: "midnight_mystery",
      name: "The Midnight Mystery",
      icon: "🌙",
      hook: "stole the town's prized festival treasure right before the big celebration while the whole neighbourhood slept!",
      twist: "A trail of glowing footprints and an unexpected clue expose who was really behind the prank—and why they felt lonely!",
      tone: "Detective Suspense & Heart",
      chapterFrames: [
        { phase: "The Vanishing", mood: "surprised", sceneHint: "night", lead: "Under a silver moon, something priceless disappeared without a sound!" },
        { phase: "Following the Clues", mood: "curious", sceneHint: "market", lead: "Sharp eyes spotted the first hidden trail—yet a tricky obstacle blocked the road!" },
        { phase: "The Secret Test", mood: "determined", sceneHint: "cavern", lead: "To unlock the hidden passage, the team had to outthink a clever puzzle!" },
        { phase: "The Heartwarming Truth", mood: "warm", sceneHint: "celebration", lead: "When the mystery unfolded at sunset, kindness turned a rival into a brand-new friend!" },
      ],
    },
    {
      id: "great_race",
      name: "The Great Sunset Race",
      icon: "🏁",
      hook: "challenged our heroes to a high-stakes race across three wild landscapes before sunset!",
      twist: "The boastful rival tries shortcuts and bulky machines—while our heroes win using brains, patience, and helping a teammate along the way!",
      tone: "Fast Action & Comedy",
      chapterFrames: [
        { phase: "Ready, Set, Go!", mood: "cheeky", sceneHint: "bridge", lead: "At the starting drum, the boastful challenger laughed loudly—sure of an easy win!" },
        { phase: "The Tricky Shortcut", mood: "determined", sceneHint: "sky", lead: "Halfway across the hills, a sudden hazard stalled the engines—time for clever thinking!" },
        { phase: "Lending a Hand", mood: "warm", sceneHint: "woods", lead: "Even in the middle of a race, true heroes pause to help someone stuck in trouble!" },
        { phase: "Crossing the Finish Line", mood: "happy", sceneHint: "celebration", lead: "As the golden sun dipped low, brains and teamwork crossed the finish line together!" },
      ],
    },
    {
      id: "sky_rescue",
      name: "The Sky Fortress Rescue",
      icon: "☁️",
      hook: "lifted a treasured landmark straight up into the clouds behind three impossible locks!",
      twist: "The quietest, most nervous hero on the team discovers that staying calm and observing closely is the greatest superpower of all!",
      tone: "Epic Courage & Teamwork",
      chapterFrames: [
        { phase: "Shadow in the Clouds", mood: "worried", sceneHint: "sky", lead: "A towering shadow swept over town—and the bravest rescue mission began!" },
        { phase: "Unlocking the First Gate", mood: "curious", sceneHint: "factory", lead: "Sparks flew around the locked gate, yet one smart observation cracked the code!" },
        { phase: "Braver Than You Think", mood: "determined", sceneHint: "cavern", lead: "With knees wobbling slightly, our quiet hero stepped forward to lead the team!" },
        { phase: "Touchdown Home!", mood: "happy", sceneHint: "celebration", lead: "Returning beneath cheering skies, everyone celebrated the hero who never gave up!" },
      ],
    },
    {
      id: "stolen_feast",
      name: "The Stolen Harvest Feast",
      icon: "🎉",
      hook: "froze the gardens and hid every treat right before the biggest community celebration of the year!",
      twist: "Using nature's hidden secrets, our heroes revive the feast—and invite the grumpy trickster to share the very first plate!",
      tone: "Warm, Funny & Joyful",
      chapterFrames: [
        { phase: "The Empty Tables", mood: "surprised", sceneHint: "market", lead: "Just hours before the grand banquet, the town square fell cold and silent!" },
        { phase: "Waking Up Nature", mood: "curious", sceneHint: "woods", lead: "From roots to clouds, the heroes discovered how nature heals itself with a little care!" },
        { phase: "The Clever Reversal", mood: "cheeky", sceneHint: "bridge", lead: "One hilarious bit of quick wit tricked the show-off into opening the vault himself!" },
        { phase: "A Seat for Everyone", mood: "warm", sceneHint: "celebration", lead: "Lanterns lit the night as former rivals laughed and shared the sweetest feast in town!" },
      ],
    },
    {
      id: "lost_riddle",
      name: "The Three Ancient Riddles",
      icon: "🗺️",
      hook: "sealed the Ancient Map of Wonders inside a crystal vault guarded by three legendary riddles!",
      twist: "Brute force bounces right off the vault—only careful listening, asking questions, and combining clues opens the door!",
      tone: "Wonder & Puzzle-Solving",
      chapterFrames: [
        { phase: "The Whispering Map", mood: "curious", sceneHint: "cavern", lead: "An old map shimmered to life, pointing toward three legendary trials across the land!" },
        { phase: "Trial of the First Seal", mood: "determined", sceneHint: "bridge", lead: "The first seal demanded sharp eyes and an understanding of how things move and change!" },
        { phase: "Trial of the Living World", mood: "warm", sceneHint: "woods", lead: "Deep in the emerald forest, tiny creatures held the key to the second seal!" },
        { phase: "The Vault Opens!", mood: "happy", sceneHint: "celebration", lead: "With all three riddles solved, the Golden Vault opened—revealing that shared wisdom is the real treasure!" },
      ],
    },
  ];

  // 12 Rich Embedded Learning Topics (UK Year 3 + Year 4 — zero "science" wording in story lines!)
  const TOPICS = [
    {
      id: "forces", year: "Year 3", name: "Forces & Friction", short: "Forces & Grip",
      keywords: ["CONTACT FORCE", "FRICTION", "ROUGH", "SMOOTH"],
      sceneType: "bridge",
      problem: "the road ahead turned slick and slippery as polished glass, sending wheels sliding wildly out of control!",
      aha: "Smooth surfaces create VERY LITTLE FRICTION so things slide fast—while ROUGH surfaces like gravel or woven mats create HIGH FRICTION to grip and brake!",
      action: "laid down rough gripping tracks and used a push-and-pull contact force to halt the runaway vehicle cleanly!",
      fieldFact1: "A FORCE is a push or a pull. CONTACT FORCES (push, pull, and friction) happen when two surfaces touch.",
      fieldFact2: "FRICTION slows moving things down: ROUGH surfaces create MORE friction; SMOOTH surfaces create LESS friction.",
      quiz: { q: "Which surface creates MORE friction to slow a sliding sled or rover down?", opts: ["A) Glossy smooth ice", "B) Rough gravel", "C) Polished glass"], ans: "B" },
    },
    {
      id: "magnets", year: "Year 3", name: "Magnets & Poles", short: "Magnets & Poles",
      keywords: ["NON-CONTACT FORCE", "ATTRACT", "REPEL", "MAGNETIC"],
      sceneType: "market",
      problem: "an invisible pulling trap began yanking iron keys and steel bolts straight through the air without even touching them!",
      aha: "Magnetism is a NON-CONTACT FORCE! It only attracts magnetic metals (iron, steel, nickel, cobalt)—never wood, plastic, copper, or gold! And SAME POLES REPEL!",
      action: "aimed a North magnet pole straight at the trap's North pole—sending the mechanism sliding backward with a loud SNAP!",
      fieldFact1: "MAGNETIC FORCE acts at a distance (non-contact). Magnetic metals: iron, steel, nickel, cobalt (NOT plastic, wood, copper, or aluminium!).",
      fieldFact2: "Every magnet has NORTH & SOUTH poles: OPPOSITE poles ATTRACT (N–S); SAME poles REPEL (N–N or S–S).",
      quiz: { q: "What happens when two NORTH magnet poles are pushed toward each other?", opts: ["A) They attract", "B) They repel (push apart)", "C) They melt"], ans: "B" },
    },
    {
      id: "rocks", year: "Year 3", name: "Rocks, Fossils & Soil", short: "Rocks & Fossils",
      keywords: ["IGNEOUS", "SEDIMENTARY", "PERMEABLE", "FOSSIL", "SOIL"],
      sceneType: "cavern",
      problem: "three colossal cliff walls—hard volcanic granite, layered crumbly sandstone, and swirled marble—blocked the hidden passage!",
      aha: "IGNEOUS granite cooled from lava (hard & IMPERMEABLE), METAMORPHIC marble was baked by heat & pressure, and layered SEDIMENTARY sandstone is PERMEABLE—and holds ancient FOSSILS formed over millions of years!",
      action: "tested water droplets on all three rocks, spotted an ancient stone fossil, and uncovered rich living SOIL full of pebbles, rotted leaves, air, water, and earthworms!",
      fieldFact1: "IGNEOUS rocks (granite) cooled from lava & are impermeable; SEDIMENTARY rocks (sandstone) form in pressed layers & hold FOSSILS; METAMORPHIC rocks (marble) change via heat & pressure.",
      fieldFact2: "Living SOIL is made from tiny weathered ROCK particles + ORGANIC MATTER (rotted plants/creatures) + WATER + AIR.",
      quiz: { q: "In which type of rock are ancient fossils almost always formed over millions of years?", opts: ["A) Igneous lava", "B) Sedimentary rock", "C) Clouds"], ans: "B" },
    },
    {
      id: "light", year: "Year 3", name: "Light, Mirrors & Shadows", short: "Light & Shadows",
      keywords: ["ABSENCE OF LIGHT", "REFLECT", "OPAQUE", "SHADOW"],
      sceneType: "night",
      problem: "every single lantern went out at once, plunging the hall into pitch-black darkness while guards watched the doorway!",
      aha: "DARKNESS is simply the ABSENCE OF LIGHT! Light travels in straight lines and REFLECTS off shiny mirrors—and holding an OPAQUE object CLOSER to a light makes a GIGANTIC SHADOW!",
      action: "bounced a bright beam around corners with angled mirrors and projected a towering giant shadow that sent the guards fleeing in laughter!",
      fieldFact1: "We need LIGHT to see; DARKNESS is the absence of light. Shiny surfaces REFLECT light (even the Moon reflects sunlight!). Never look straight at the Sun.",
      fieldFact2: "OPAQUE objects block all light and make shadows (TRANSPARENT lets all light pass; TRANSLUCENT lets some). CLOSER to light = BIGGER shadow; FURTHER = SMALLER!",
      quiz: { q: "Moving an opaque toy CLOSER to a torch makes its shadow grow...", opts: ["A) Bigger", "B) Smaller", "C) Disappear"], ans: "A" },
    },
    {
      id: "plants", year: "Year 3", name: "Plants & Pollination", short: "Plants & Bees",
      keywords: ["ROOTS", "STEM", "POLLINATION", "SEED DISPERSAL"],
      sceneType: "woods",
      problem: "the beloved festival garden drooped and wilted after the sunbeams were blocked and the buzzing bees flew away!",
      aha: "Plants need AIR, LIGHT, WATER, NUTRIENTS & ROOM! ROOTS drink water, the STEM carries it up, LEAVES make food from sunlight, and bees help FLOWERS with POLLINATION and SEED DISPERSAL!",
      action: "opened the sky to warm sunshine, watered the thirsty roots, and welcomed buzzing bees back to dust golden pollen from bloom to bloom!",
      fieldFact1: "ROOTS anchor & absorb water; STEM supports & transports water up; LEAVES make food with sunlight; FLOWERS make seeds.",
      fieldFact2: "Bees & wind help with POLLINATION, and SEED DISPERSAL spreads seeds by wind, water, animals, or popping pods.",
      quiz: { q: "Which part of a flowering plant carries water upward from the roots to the leaves?", opts: ["A) Petals", "B) Stem", "C) Seeds"], ans: "B" },
    },
    {
      id: "body", year: "Year 3", name: "Skeletons, Muscles & Food", short: "Bones & Muscles",
      keywords: ["SKELETON", "RIBCAGE", "MUSCLES IN PAIRS", "CONTRACTS", "NUTRITION"],
      sceneType: "celebration",
      problem: "exhausted after a long climb, the team needed steady energy and strength to lift the heavy bronze lever together!",
      aha: "Our SKELETON gives SUPPORT, PROTECTION (skull -> brain; ribcage -> heart & lungs) & MOVEMENT! MUSCLES work in PAIRS (one CONTRACTS while the other RELAXES), fuelled by balanced NUTRITION!",
      action: "shared a balanced hero meal of energy carbs, muscle protein, calcium dairy, and colourful fruit & veg—then pulled the lever in perfect teamwork!",
      fieldFact1: "Humans cannot make food like plants—we need balanced NUTRITION. SKELETONS provide support, protection (skull, ribcage), and movement.",
      fieldFact2: "Muscles can only pull, so they work in PAIRS: when your bicep CONTRACTS to bend your elbow, your tricep RELAXES!",
      quiz: { q: "How do arm muscles work together to bend and straighten your elbow?", opts: ["A) In pairs (one contracts, one relaxes)", "B) One muscle pushes and pulls alone", "C) Bones move without muscles"], ans: "A" },
    },
    {
      id: "matter", year: "Year 4", name: "States of Matter", short: "Solids, Liquids & Gases",
      keywords: ["SOLID", "LIQUID", "GAS", "MELTING", "EVAPORATING"],
      sceneType: "bridge",
      problem: "a sudden frost blast locked the courtyard fountain—and the heroes' boots—inside crystal-hard SOLID ice!",
      aha: "SOLIDS keep a fixed shape (ice), LIQUIDS flow to fit a container (water), and GASES spread out through the air (steam)! Gentle heat MELTS solid ice back into flowing liquid!",
      action: "applied careful warmth right around the frozen rings, melting the solid ice into harmless flowing puddles without scorching anything!",
      fieldFact1: "Matter comes in three states: SOLIDS (fixed shape), LIQUIDS (flow & pour), and GASES (spread out to fill space).",
      fieldFact2: "Heating MELTS solids into liquids and EVAPORATES liquids into gases; cooling CONDENSES gases and FREEZES liquids!",
      quiz: { q: "What happens when solid ice is gently warmed above 0°C?", opts: ["A) It melts into liquid water", "B) It turns into granite", "C) It stays frozen harder"], ans: "A" },
    },
    {
      id: "watercycle", year: "Year 4", name: "The Water Cycle", short: "The Water Cycle",
      keywords: ["EVAPORATION", "CONDENSATION", "PRECIPITATION", "COLLECTION"],
      sceneType: "sky",
      problem: "scorching heat-shields guarded the high sky-fortress while the gardens down below thirsted for rain!",
      aha: "Warm sun lifts liquid water as invisible vapour (EVAPORATION), chilly sky air cools it into heavy clouds (CONDENSATION), and droplets fall as rain (PRECIPITATION)!",
      action: "nudged a cool condensed raincloud directly above the sizzling shields—quenching the heat and watering every garden below!",
      fieldFact1: "The Water Cycle recycles Earth's water: EVAPORATION (sun warms water to vapour) -> CONDENSATION (vapour cools into clouds).",
      fieldFact2: "PRECIPITATION (heavy droplets fall as rain, hail, or snow) -> COLLECTION (water flows back into rivers, lakes & seas).",
      quiz: { q: "What is it called when warm water vapour cools high in the sky to form clouds?", opts: ["A) Melting", "B) Condensation", "C) Friction"], ans: "B" },
    },
    {
      id: "sound", year: "Year 4", name: "Sound & Vibrations", short: "Sound & Pitch",
      keywords: ["VIBRATIONS", "HIGH PITCH", "LOW PITCH", "VOLUME"],
      sceneType: "cavern",
      problem: "a towering Crystal Pipe Door refused to budge until the team played one exact high note followed by one gentle low note!",
      aha: "Every sound starts with VIBRATIONS! Short, thin pipes vibrate fast for a HIGH PITCH; long, wide pipes vibrate slowly for a LOW PITCH—and gentle taps keep the VOLUME safe!",
      action: "tapped the slender short pipe (DING!) and then the tall wide pipe (BOOOOM!) with soft control—vibrating the crystal latch right open!",
      fieldFact1: "All sounds are made by VIBRATIONS travelling through air, liquids, or solids to our ears. Sounds get fainter the further away you travel.",
      fieldFact2: "Fast/short vibrations make a HIGH PITCH; slow/long vibrations make a LOW PITCH. Stronger vibrations create a LOUDER VOLUME!",
      quiz: { q: "Which pipe makes a HIGH-pitched musical chime?", opts: ["A) A short, thin pipe vibrating fast", "B) A huge wide pipe vibrating slowly", "C) A silent rock"], ans: "A" },
    },
    {
      id: "electricity", year: "Year 4", name: "Electricity & Circuits", short: "Circuits & Switches",
      keywords: ["COMPLETE CIRCUIT", "SWITCH", "CONDUCTOR", "INSULATOR"],
      sceneType: "factory",
      problem: "a snapped wire broke the power loop to the rescue hatch, leaving the control bulb cold and dark!",
      aha: "Electricity only flows around a COMPLETE CLOSED CIRCUIT controlled by a SWITCH! Plastic and wood are INSULATORS (they block flow), while metals like copper are CONDUCTORS!",
      action: "bridged the broken gap with gleaming copper coins, kept hands dry, and flipped the switch CLOSED—lighting the bulb and popping the hatch open!",
      fieldFact1: "Electricity needs a power cell and a COMPLETE CLOSED LOOP to flow. A SWITCH opens or closes the gap to turn power off or on.",
      fieldFact2: "CONDUCTORS (metals like copper, gold, steel) let electricity pass; INSULATORS (plastic, rubber, wood) block it and keep us safe.",
      quiz: { q: "Why did metal copper coins complete the circuit while a plastic block did not?", opts: ["A) Copper is a conductor; plastic is an insulator", "B) Plastic is too shiny", "C) Copper is colder"], ans: "A" },
    },
    {
      id: "digestion", year: "Year 4", name: "Teeth, Digestion & Food Chains", short: "Digestion & Food Chains",
      keywords: ["INCISORS", "MOLARS", "SMALL INTESTINE", "PRODUCER", "PREDATOR"],
      sceneType: "woods",
      problem: "smog pipes wilted the sunlit berry bushes—and suddenly the beetles, frogs, and hawks vanished from the silent woods!",
      aha: "Our INCISORS bite, CANINES tear, and MOLARS grind food before our stomach and SMALL INTESTINE absorb fuel—and in nature, every FOOD CHAIN begins with a sunlit plant PRODUCER!",
      action: "plugged the smog pipes so sunlight hit the berry PRODUCERS again—bringing back the beetle CONSUMERS, frogs, and soaring PREDATORS!",
      fieldFact1: "Digestion path: Mouth & Teeth (incisors/canines/molars) -> Oesophagus -> Stomach -> Small Intestine (absorbs nutrients) -> Large Intestine (absorbs water).",
      fieldFact2: "Every FOOD CHAIN starts with a green plant PRODUCER -> plant-eating CONSUMER (PREY) -> hunting PREDATOR!",
      quiz: { q: "In a woodland food chain (Berry Bush -> Beetle -> Frog -> Hawk), which one is the PRODUCER?", opts: ["A) Hawk", "B) Frog", "C) Sunlit Berry Bush"], ans: "C" },
    },
    {
      id: "habitats", year: "Year 4", name: "Habitats & Classification", short: "Habitats & Keys",
      keywords: ["HABITAT", "VERTEBRATE", "INVERTEBRATE", "BRANCHING KEY"],
      sceneType: "woods",
      problem: "leaking barrels threatened a fragile misty marsh, and the secret gate was hidden beside a rare golden-striped amphibian!",
      aha: "Using a yes-or-no BRANCHING KEY sorts animals into VERTEBRATES (with backbones: fish, amphibians, reptiles, birds, mammals) and INVERTEBRATES (no backbone: snails, dragonflies, fireflies)!",
      action: "followed the branching key without stepping on a single nest, hauled every leaking barrel away, and saved the entire wetland HABITAT!",
      fieldFact1: "A HABITAT gives living things food, water, and shelter. Pollution puts fragile habitats and creatures in danger.",
      fieldFact2: "VERTEBRATES have backbones (fish, amphibians, reptiles, birds, mammals); INVERTEBRATES have no backbone (insects, snails, worms).",
      quiz: { q: "Which group of marsh creatures has NO backbone (such as dragonflies and snails)?", opts: ["A) Vertebrates", "B) Invertebrates", "C) Mammals"], ans: "B" },
    },
  ];

  function sanitizeStoryMode(str, pureStoryMode) {
    if (!pureStoryMode) return str;
    return str
      .replace(/\bscientific\b/gi, "clever")
      .replace(/\bscientist(s)?\b/gi, "explorer$1")
      .replace(/\bscience\b/gi, "wonder");
  }

  function generateBook({ worldId, storylineId, topicIds, childName, format, pageCount, pureStoryMode, seed }) {
    const world = WORLDS[worldId] || WORLDS.avengers;
    const storyline = STORYLINES.find((s) => s.id === storylineId) || STORYLINES[0];
    const pickedTopics = (topicIds && topicIds.length ? topicIds : ["forces", "magnets", "matter"])
      .map((id) => TOPICS.find((t) => t.id === id))
      .filter(Boolean);

    const readerName = (childName || "").trim() || "Junior Hero";
    const numStoryPages = Math.max(4, Math.min(18, Number(pageCount) || 8)); // interior story pages (total = +2 for cover & quiz/cert)

    // Pick rotating cast pairs with deterministic seed variety
    const h = world.heroes;
    const leadHero = h[seed % 3];
    const partnerHero = h[(seed + 1) % 3];
    const wiseHero = h[3 + (seed % 2)] || h[2];
    const helperHero = h[4] || h[1];
    const rivalHero = world.rival || h[5] || h[0];

    const titleMap = {
      avengers: `THE AVENGERS: ${storyline.name.toUpperCase()}!`,
      mario: `SUPER MARIO: ${storyline.name.toUpperCase()}!`,
      ananse: `KWAKU ANANSE: ${storyline.name.toUpperCase()}!`,
    };

    const subtitle = sanitizeStoryMode(
      `Starring ${leadHero.name}, ${partnerHero.name} & ${readerName} • ${pickedTopics.map((t) => t.short).join(" • ")}`,
      pureStoryMode
    );

    const coverBlurb = sanitizeStoryMode(
      `Trouble strikes ${world.setting} when ${world.villain} ${storyline.hook} ${storyline.twist} Join ${leadHero.name}, ${partnerHero.name}, ${wiseHero.name}, and special guest hero ${readerName} across ${numStoryPages + 2} printable A4 pages!`,
      pureStoryMode
    );

    const pages = [];
    for (let i = 0; i < numStoryPages; i++) {
      const topic = pickedTopics[i % pickedTopics.length];
      const frame = storyline.chapterFrames[Math.min(storyline.chapterFrames.length - 1, Math.floor((i / numStoryPages) * storyline.chapterFrames.length))];
      const loc = world.locations[i % world.locations.length];
      const pageNum = i + 2;
      const isLastStoryPage = i === numStoryPages - 1;

      const hA = i % 2 === 0 ? leadHero : partnerHero;
      const hB = i % 2 === 0 ? partnerHero : wiseHero;
      const hC = i % 3 === 0 ? wiseHero : helperHero;

      const cap1 = sanitizeStoryMode(`${loc.toUpperCase()} — ${frame.phase.toUpperCase()}!`, pureStoryMode);
      const cap2 = sanitizeStoryMode(`DISCOVERY CLUE: ${topic.short.toUpperCase()}!`, pureStoryMode);
      const cap3 = sanitizeStoryMode(isLastStoryPage ? `FINALE WITH ${readerName.toUpperCase()}!` : `CLEVER TEAMWORK WINS!`, pureStoryMode);

      const p1Bubbles = [
        {
          speaker: hA.name, color: hA.color, charId: hA.id, mood: frame.mood,
          text: sanitizeStoryMode(
            i === 0
              ? `WHOA, ${hB.name}! ${world.villain.toUpperCase()} JUST STRUCK ${loc.toUpperCase()} — ${topic.problem.toUpperCase()}`
              : `WATCH OUT AT ${loc.toUpperCase()}! ${topic.problem.toUpperCase()}`,
            pureStoryMode
          ),
        },
        {
          speaker: hB.name, color: hB.color, charId: hB.id, mood: "curious",
          text: sanitizeStoryMode(
            `DON'T WORRY, ${hA.name}! TAKE A CALM BREATH—IF WE LOOK CLOSELY WITH **${readerName.toUpperCase()}**, WE CAN OUTSMART THIS TRAP!`,
            pureStoryMode
          ),
        },
      ];

      const p2Bubbles = [
        {
          speaker: hC.name, color: hC.color, charId: hC.id, mood: "determined",
          text: sanitizeStoryMode(`AHA! REMEMBER THE SECRET OF **${topic.short.toUpperCase()}:** ${topic.aha.toUpperCase()}`, pureStoryMode),
        },
        {
          speaker: hA.name, color: hA.color, charId: hA.id, mood: "happy",
          text: sanitizeStoryMode(`BRILLIANT IDEA, ${hC.name}! LET'S USE **${topic.keywords[0]}** AND **${topic.keywords[1]}** RIGHT NOW!`, pureStoryMode),
        },
      ];

      const p3Bubbles = [
        {
          speaker: hB.name, color: hB.color, charId: hB.id, mood: "happy",
          text: sanitizeStoryMode(
            isLastStoryPage
              ? `WE DID IT!! WE ${topic.action.toUpperCase()} AND THANK YOU, **${readerName.toUpperCase()}**, FOR HELPING US SAVE THE DAY!`
              : `YES!! WE ${topic.action.toUpperCase()} THAT STOPPED ${world.villain.toUpperCase()}'S TRAP COLD!`,
            pureStoryMode
          ),
        },
        {
          speaker: isLastStoryPage ? rivalHero.name : hA.name,
          color: isLastStoryPage ? rivalHero.color : hA.color,
          charId: isLastStoryPage ? rivalHero.id : hA.id,
          mood: isLastStoryPage ? "warm" : "cheeky",
          text: sanitizeStoryMode(
            isLastStoryPage
              ? `I'M SORRY FOR BEING SO STUBBORN... CAN I JOIN ${readerName.toUpperCase()} AND THE TEAM FOR THE CELEBRATION TOO?!`
              : `ONE MORE STEP CLOSER! ONWARD TO ${world.locations[(i + 1) % world.locations.length].toUpperCase()}!`,
            pureStoryMode
          ),
        },
      ];

      // Rich chapter-book prose paragraphs for Book Mode (8+ Children's Chapter Book!)
      const prose = [
        sanitizeStoryMode(
          `${frame.lead} Across ${loc}, ${hA.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} and ${hB.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} halted in amazement: ${topic.problem}`,
          pureStoryMode
        ),
        sanitizeStoryMode(
          `"Hold on, everyone!" called ${hB.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}, resting a reassuring hand on ${hA.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}'s shoulder. "Remember what ${readerName} noticed earlier—when a problem looks huge, staying curious and calm beats rushing in blind!"`,
          pureStoryMode
        ),
        sanitizeStoryMode(
          `Stepping carefully closer, ${hC.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} smiled as everything clicked into place. "${topic.aha}"`,
          pureStoryMode
        ),
        sanitizeStoryMode(
          `Working shoulder to shoulder with boundless courage, the heroes ${topic.action} ${isLastStoryPage ? world.celebration + " Everyone turned with a proud cheer for " + readerName + "!" : "With a relieved laugh, they gathered their clues and hurried onward toward the next horizon."}`,
          pureStoryMode
        ),
      ];

      pages.push({
        pageNum,
        chapterNum: i + 1,
        chapterTitle: `${frame.phase}: ${topic.short}`,
        location: loc,
        sceneType: topic.sceneType || frame.sceneHint,
        topic,
        nextLabel: isLastStoryPage ? "NEXT: HERO QUIZ & AWARD" : `NEXT: ${world.locations[(i + 1) % world.locations.length].toUpperCase()}`,
        panels: [
          { caption: cap1, scene: topic.sceneType, chars: [hA.id, hB.id], bubbles: p1Bubbles },
          { caption: cap2, scene: frame.sceneHint, chars: [hC.id, hA.id], bubbles: p2Bubbles },
          { caption: cap3, scene: isLastStoryPage ? "celebration" : topic.sceneType, chars: [hB.id, isLastStoryPage ? rivalHero.id : hA.id], bubbles: p3Bubbles },
        ],
        fieldNotes: {
          title: sanitizeStoryMode(`${hB.name}'S FIELD NOTES: ${topic.short.toUpperCase()}`, pureStoryMode),
          facts: [sanitizeStoryMode(topic.fieldFact1, pureStoryMode), sanitizeStoryMode(topic.fieldFact2, pureStoryMode)],
        },
        prose,
      });
    }

    // Build unique quiz questions from selected topics (+ filler if needed)
    const quizPool = [...pickedTopics];
    for (const t of TOPICS) {
      if (quizPool.length >= 6) break;
      if (!quizPool.find((x) => x.id === t.id)) quizPool.push(t);
    }
    const quiz = quizPool.slice(0, 6).map((t, idx) => ({
      num: idx + 1,
      q: `${idx + 1}. ${t.quiz.q}`,
      opts: t.quiz.opts.join("    "),
      ans: `${idx + 1}-${t.quiz.ans}`,
    }));

    return {
      world,
      storyline,
      topics: pickedTopics,
      readerName,
      format,
      pureStoryMode,
      title: titleMap[world.id],
      subtitle,
      coverBlurb,
      pages,
      quiz,
      totalPages: pages.length + 2,
      answerKey: "Answer Key: " + quiz.map((q) => q.ans).join("  •  "),
    };
  }

  return { WORLDS, STORYLINES, TOPICS, generateBook };
})();
