const CATEGORIES = [
  { id: "body", label: "Body", icon: "●" },
  { id: "eyes", label: "Eyes", icon: "◕" },
  { id: "mouth", label: "Mouth", icon: "⌣" },
  { id: "ears", label: "Hair / Ears", icon: "♡" },
  { id: "outfit", label: "Outfit", icon: "◒" },
  { id: "accessory", label: "Accessories", icon: "✦" },
  { id: "background", label: "Background", icon: "▣" },
  { id: "dance", label: "Dance", icon: "♪" }
];

const OPTIONS = {
  body: [
    { id: "tangerine", name: "Tangerine Orange", note: "cute baby dino orange", color: "#ff9b3d" },
    { id: "strawberry", name: "Strawberry Pink", note: "soft berry jelly", color: "#ff9fc7" },
    { id: "cream", name: "Cream Yellow", note: "warm custard glow", color: "#ffe59a" },
    { id: "mint", name: "Mint Green", note: "fresh candy mint", color: "#91e8c8" },
    { id: "sky", name: "Sky Blue", note: "clean cloud blue", color: "#96dcff" },
    { id: "lavender", name: "Lavender Purple", note: "dreamy pastel purple", color: "#c4a8ff" },
    { id: "cookie", name: "Cookie Brown", note: "sweet biscuit tone", color: "#c99a70" },
    { id: "milk", name: "Milk White", note: "fluffy milk base", color: "#fff7eb" }
  ],
  eyes: [
    { id: "sparkle", name: "Sparkle Eyes", note: "big glossy highlights", icon: "✦" },
    { id: "sleepy", name: "Sleepy Eyes", note: "soft relaxed eyelids", icon: "⌒" },
    { id: "cat", name: "Cat Eyes", note: "tiny mischievous slant", icon: "◇" },
    { id: "round", name: "Round Eyes", note: "gentle button eyes", icon: "●" },
    { id: "star", name: "Star Eyes", note: "stage-ready shine", icon: "★" },
    { id: "heart", name: "Heart Eyes", note: "cute crush mode", icon: "♥" },
    { id: "mischief", name: "Mischief Eyes", note: "playful wink energy", icon: "◠" }
  ],
  mouth: [
    { id: "smile", name: "Tiny Smile", note: "sweet little curve", icon: "⌣" },
    { id: "grin", name: "Big Laugh", note: "happy open smile", icon: "▽" },
    { id: "shy", name: "Shy Mouth", note: "small blushy pout", icon: "w" },
    { id: "cat", name: "Cat Mouth", note: "tiny kitty grin", icon: "ㅅ" },
    { id: "wow", name: "Surprised", note: "round ooh face", icon: "o" },
    { id: "playful", name: "Playful", note: "cheeky side smile", icon: "~" }
  ],
  ears: [
    { id: "cat", name: "Cat Ears", note: "soft pointy ears", icon: "△" },
    { id: "bunny", name: "Bunny Ears", note: "tall ribbon-like ears", icon: "♢" },
    { id: "bear", name: "Bear Ears", note: "round teddy ears", icon: "●" },
    { id: "horns", name: "Tiny Horns", note: "little monster horns", icon: "∧" },
    { id: "dino", name: "Dino Fins", note: "cute back spikes", icon: "▲" },
    { id: "ribbon", name: "Ribbon Band", note: "pastel bow headband", icon: "⋈" },
    { id: "cookiepin", name: "Cookie Hairpin", note: "mini biscuit clip", icon: "◌" },
    { id: "strawberrypin", name: "Strawberry Pin", note: "tiny berry sparkle", icon: "♥" }
  ],
  outfit: [
    { id: "hoodie", name: "Cloud Hoodie", note: "cozy street pastel", color: "#91e8c8" },
    { id: "overalls", name: "Jelly Overalls", note: "mint pocket straps", color: "#8dd8ff" },
    { id: "dress", name: "Ribbon Dress", note: "soft pink bow fit", color: "#ff9fc7" },
    { id: "jacket", name: "Street Jacket", note: "Y2K arcade layer", color: "#b9a7ff" },
    { id: "pajama", name: "Star Pajama", note: "sleepover sparkle", color: "#ffe59a" },
    { id: "school", name: "School Style", note: "clean sailor collar", color: "#7aa8ff" },
    { id: "magical", name: "Magic Cape", note: "hero stage cloak", color: "#d6a5ff" },
    { id: "apron", name: "Cookie Apron", note: "dessert cafe outfit", color: "#d5a478" }
  ],
  accessory: [
    { id: "sunglasses", name: "Sunglasses", note: "cool tiny shades", icon: "▰" },
    { id: "roundglasses", name: "Round Glasses", note: "soft clever look", icon: "○" },
    { id: "heartglasses", name: "Heart Glasses", note: "lovely pink frames", icon: "♡" },
    { id: "necklace", name: "Star Necklace", note: "small stage charm", icon: "✦" },
    { id: "bag", name: "Tiny Bag", note: "side pouch detail", icon: "▢" },
    { id: "balloon", name: "Balloon", note: "floating heart balloon", icon: "♡" },
    { id: "cookie", name: "Cookie", note: "handheld snack", icon: "◌" },
    { id: "milk", name: "Strawberry Milk", note: "sweet carton prop", icon: "▤" },
    { id: "gamepad", name: "Gamepad", note: "mini handheld console", icon: "▣" },
    { id: "headset", name: "Headset", note: "arcade DJ mood", icon: "◜" },
    { id: "wand", name: "Magic Wand", note: "sparkly wand prop", icon: "✧" },
    { id: "wings", name: "Wings", note: "tiny fluffy wings", icon: "⋏" }
  ],
  background: [
    { id: "clouds", name: "Cloud Room", note: "fluffy sky pastel", icon: "☁" },
    { id: "stars", name: "Starlight Room", note: "purple night shine", icon: "✦" },
    { id: "gameroom", name: "Game Room", note: "soft arcade grid", icon: "▦" },
    { id: "cafe", name: "Dessert Cafe", note: "cookie cream warmth", icon: "◌" },
    { id: "park", name: "Amusement Park", note: "sunny candy park", icon: "☆" },
    { id: "stage", name: "Pink Stage", note: "idol spotlight floor", icon: "▱" },
    { id: "space", name: "Space", note: "cosmic lavender glow", icon: "●" },
    { id: "sea", name: "Sea", note: "fresh blue waves", icon: "≈" }
  ],
  dance: [
    { id: "bounce", name: "Bounce Dance", note: "soft jelly bounce", icon: "↕" },
    { id: "side", name: "Side Step", note: "left-right groove", icon: "↔" },
    { id: "spin", name: "Spin", note: "gentle stage spin", icon: "⟳" },
    { id: "wave", name: "Wave", note: "small hello sway", icon: "~" },
    { id: "jump", name: "Cute Jump", note: "happy pop jump", icon: "⌃" },
    { id: "wiggle", name: "Happy Wiggle", note: "playful wiggle", icon: "≋" }
  ]
};

const DEFAULT_STATE = {
  activeCategory: "body",
  selections: {
    eyes: "sparkle",
    mouth: "smile",
    body: "tangerine",
    ears: "dino",
    outfit: "hoodie",
    accessory: "balloon",
    background: "clouds",
    dance: "bounce"
  },
  name: "Dreamy Bean"
};

const dom = {};
let state = normalizeStudioState(DEFAULT_STATE);
let toastTimer;

function getOption(category, id) {
  return OPTIONS[category]?.find((option) => option.id === id) ?? OPTIONS[category]?.[0];
}

function normalizeStudioState(rawState) {
  const incoming = rawState && typeof rawState === "object" ? rawState : {};
  const selections = {};

  CATEGORIES.forEach(({ id }) => {
    const requested = incoming.selections?.[id];
    selections[id] = getOption(id, requested)?.id ?? OPTIONS[id][0].id;
  });

  return {
    activeCategory: CATEGORIES.some((category) => category.id === incoming.activeCategory)
      ? incoming.activeCategory
      : DEFAULT_STATE.activeCategory,
    selections,
    name: typeof incoming.name === "string" && incoming.name.trim() ? incoming.name.slice(0, 28) : DEFAULT_STATE.name
  };
}

function createRandomState(currentState = state) {
  const selections = {};
  CATEGORIES.forEach(({ id }) => {
    const options = OPTIONS[id];
    const randomIndex = Math.floor(Math.random() * options.length);
    selections[id] = options[randomIndex].id;
  });

  return normalizeStudioState({
    activeCategory: currentState.activeCategory,
    selections,
    name: currentState.name
  });
}

function characterPalette(studioState) {
  const body = getOption("body", studioState.selections.body);
  const outfit = getOption("outfit", studioState.selections.outfit);

  return {
    body: body.color,
    bodyShade: shadeColor(body.color, -12),
    belly: body.id === "cookie" ? "#ffd9aa" : "#ffe0a8",
    blush: studioState.selections.body === "cookie" ? "#f4a7a0" : "#ff8fb2",
    outfit: outfit.color,
    outfitShade: shadeColor(outfit.color, -14)
  };
}

function shadeColor(hex, percent) {
  const value = hex.replace("#", "");
  const num = parseInt(value, 16);
  const amount = Math.round(2.55 * percent);
  const red = Math.max(0, Math.min(255, (num >> 16) + amount));
  const green = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amount));
  const blue = Math.max(0, Math.min(255, (num & 0x0000ff) + amount));
  return `#${(0x1000000 + red * 0x10000 + green * 0x100 + blue).toString(16).slice(1)}`;
}

function renderTabs() {
  dom.categoryTabs.innerHTML = CATEGORIES.map(
    (category) => `
      <button
        class="tab-button ${category.id === state.activeCategory ? "active" : ""}"
        type="button"
        role="tab"
        aria-selected="${category.id === state.activeCategory}"
        data-category="${category.id}"
      >
        <span>${category.icon}</span>
        <span>${category.label}</span>
      </button>
    `
  ).join("");
}

function renderItems() {
  const options = OPTIONS[state.activeCategory];
  dom.itemGrid.innerHTML = options
    .map((option) => {
      const selected = state.selections[state.activeCategory] === option.id;
      const accent = option.color ?? "#b9a7ff";
      const preview =
        state.activeCategory === "body" || state.activeCategory === "outfit"
          ? `<span class="swatch" style="--accent:${accent}"></span>`
          : option.icon;

      return `
        <button
          class="item-card ${selected ? "selected" : ""}"
          type="button"
          style="--accent:${accent}; --accent-soft:${hexToSoft(accent)}"
          data-option="${option.id}"
          aria-pressed="${selected}"
        >
          <span class="item-preview">${preview}</span>
          <span>
            <strong>${option.name}</strong>
            <span>${option.note}</span>
          </span>
        </button>
      `;
    })
    .join("");
}

function hexToSoft(hex) {
  if (!hex.startsWith("#")) {
    return "rgba(185, 167, 255, 0.2)";
  }
  const value = parseInt(hex.slice(1), 16);
  const red = value >> 16;
  const green = (value >> 8) & 255;
  const blue = value & 255;
  return `rgba(${red}, ${green}, ${blue}, 0.22)`;
}

function renderDanceButtons() {
  dom.danceButtons.innerHTML = OPTIONS.dance
    .map(
      (dance) => `
        <button
          class="dance-button ${dance.id === state.selections.dance ? "active" : ""}"
          type="button"
          data-dance="${dance.id}"
        >
          ${dance.name}
        </button>
      `
    )
    .join("");
}

function renderCharacter() {
  const palette = characterPalette(state);
  dom.scene.className = `scene bg-${state.selections.background}`;
  dom.characterWrap.className = `character-wrap dance-${state.selections.dance}`;
  dom.character.innerHTML = buildCharacterSvg(state, palette);
  dom.nameDisplay.textContent = state.name || DEFAULT_STATE.name;
}

function buildCharacterSvg(studioState, palette) {
  const { eyes, mouth, ears, outfit, accessory } = studioState.selections;

  return `
    <svg viewBox="0 0 320 360" role="img" aria-label="${studioState.name}">
      <defs>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#5b4b89" flood-opacity="0.18"/>
        </filter>
      </defs>
      ${renderBackAccessory(accessory)}
      ${renderEars(ears, palette)}
      <ellipse cx="166" cy="330" rx="92" ry="17" fill="rgba(80,55,120,0.16)"/>
      <g filter="url(#softShadow)">
        <path d="M219 214c42 1 70-28 78-64 20 54-7 113-62 127-17 4-33-1-45-12z" fill="${palette.body}" stroke="${palette.bodyShade}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M104 174c0-52 31-89 72-89 44 0 76 37 76 91v51c0 58-35 91-79 91-43 0-78-33-78-91z" fill="${palette.body}" stroke="${palette.bodyShade}" stroke-width="5"/>
        <ellipse cx="161" cy="232" rx="43" ry="58" fill="${palette.belly}" opacity=".9"/>
        <path d="M82 147c0-45 35-82 85-82 51 0 87 34 87 80 0 48-37 82-88 82-50 0-84-32-84-80z" fill="${palette.body}" stroke="${palette.bodyShade}" stroke-width="5"/>
        <ellipse cx="160" cy="174" rx="50" ry="30" fill="${palette.belly}" opacity=".65"/>
        ${renderDinoFins(ears)}
        <ellipse cx="92" cy="232" rx="15" ry="30" fill="${palette.body}" transform="rotate(-20 92 232)"/>
        <ellipse cx="236" cy="232" rx="15" ry="30" fill="${palette.body}" transform="rotate(20 236 232)"/>
        <path d="M115 294c-24 17-23 42 5 41h27c9-22-1-39-32-41z" fill="${palette.body}" stroke="${palette.bodyShade}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M190 294c-11 28-2 45 27 45h24c5-24-14-39-51-45z" fill="${palette.body}" stroke="${palette.bodyShade}" stroke-width="5" stroke-linejoin="round"/>
        ${renderOutfit(outfit, palette)}
        ${renderEyes(eyes)}
        <ellipse cx="119" cy="164" rx="18" ry="11" fill="${palette.blush}" opacity="0.58"/>
        <ellipse cx="202" cy="164" rx="18" ry="11" fill="${palette.blush}" opacity="0.58"/>
        ${renderMouth(mouth)}
        ${renderFrontAccessory(accessory)}
      </g>
    </svg>
  `;
}

function renderEars(style, palette) {
  const body = palette.body;
  const shade = palette.bodyShade;
  const pink = "#ffbdd6";
  const pieces = {
    cat: `<path d="M99 75 127 24l20 59z" fill="${body}" stroke="${shade}" stroke-width="5"/><path d="M221 75 193 24l-20 59z" fill="${body}" stroke="${shade}" stroke-width="5"/><path d="M112 68 127 41l10 32z" fill="${pink}" opacity=".72"/><path d="M208 68 193 41l-10 32z" fill="${pink}" opacity=".72"/>`,
    bunny: `<path d="M121 80C96 34 95 3 113 0c18-3 32 34 34 75z" fill="${body}" stroke="${shade}" stroke-width="5"/><path d="M199 80c25-46 26-77 8-80-18-3-32 34-34 75z" fill="${body}" stroke="${shade}" stroke-width="5"/><path d="M124 66c-11-28-12-45-5-47 8-2 16 21 18 50z" fill="${pink}" opacity=".7"/><path d="M196 66c11-28 12-45 5-47-8-2-16 21-18 50z" fill="${pink}" opacity=".7"/>`,
    bear: `<circle cx="112" cy="72" r="27" fill="${body}" stroke="${shade}" stroke-width="5"/><circle cx="208" cy="72" r="27" fill="${body}" stroke="${shade}" stroke-width="5"/><circle cx="112" cy="72" r="13" fill="${pink}" opacity=".72"/><circle cx="208" cy="72" r="13" fill="${pink}" opacity=".72"/>`,
    horns: `<path d="M122 75c0-30 9-45 23-54 3 24-3 42-23 54z" fill="#fff4c7" stroke="#e9c978" stroke-width="4"/><path d="M198 75c0-30-9-45-23-54-3 24 3 42 23 54z" fill="#fff4c7" stroke="#e9c978" stroke-width="4"/>`,
    dino: `<path d="M151 65c8-24 23-24 31 0" fill="#79d56e" stroke="#42a84a" stroke-width="5" stroke-linecap="round"/><path d="M154 54c-16-25 3-42 22-25 10-20 36-8 28 13 24-1 29 25 7 36-20 10-41 2-57-24z" fill="#5dcc5d" stroke="#2f9639" stroke-width="5" stroke-linejoin="round"/>`,
    ribbon: `<path d="M134 60c-28-18-46-16-50 0 6 17 27 18 50 6z" fill="#ff8fc0"/><path d="M186 60c28-18 46-16 50 0-6 17-27 18-50 6z" fill="#ff8fc0"/><circle cx="160" cy="63" r="14" fill="#b9a7ff"/>`,
    cookiepin: `<circle cx="210" cy="74" r="18" fill="#d6a36f" stroke="#9b6b44" stroke-width="4"/><circle cx="203" cy="69" r="3" fill="#8a5b3b"/><circle cx="215" cy="76" r="3" fill="#8a5b3b"/><circle cx="211" cy="64" r="2.5" fill="#8a5b3b"/>`,
    strawberrypin: `<path d="M212 53c17 2 23 17 11 31-12 14-32 7-31-10 0-12 8-21 20-21z" fill="#ff638f"/><path d="M206 55c7-10 17-9 21-2-8 0-13 2-21 2z" fill="#69c47a"/>`
  };
  return pieces[style] ?? pieces.cat;
}

function renderDinoFins(style) {
  if (style !== "dino") {
    return "";
  }
  return `<path d="M233 124 257 110l-7 27 27 3-23 17 20 18-28 2 9 27-28-14" fill="#79d56e" stroke="#42a84a" stroke-width="5" stroke-linejoin="round"/>`;
}

function renderEyes(style) {
  const eyeBase = `<ellipse cx="130" cy="137" rx="18" ry="22" fill="#2d2848"/><ellipse cx="190" cy="137" rx="18" ry="22" fill="#2d2848"/>`;
  const shine = `<circle cx="123" cy="128" r="6" fill="#fff"/><circle cx="183" cy="128" r="6" fill="#fff"/><circle cx="136" cy="146" r="3" fill="#fff"/><circle cx="196" cy="146" r="3" fill="#fff"/>`;
  const pieces = {
    sparkle: `${eyeBase}${shine}<path d="M112 105l5 10 10 5-10 5-5 10-5-10-10-5 10-5z" fill="#ffe187"/><path d="M208 105l5 10 10 5-10 5-5 10-5-10-10-5 10-5z" fill="#ffe187"/>`,
    sleepy: `<path d="M111 139c10 10 27 10 38 0" fill="none" stroke="#352f55" stroke-width="8" stroke-linecap="round"/><path d="M171 139c10 10 27 10 38 0" fill="none" stroke="#352f55" stroke-width="8" stroke-linecap="round"/>`,
    cat: `<path d="M110 142c15-12 31-12 43 0-15 10-29 10-43 0z" fill="#352f55"/><path d="M167 142c15-12 31-12 43 0-15 10-29 10-43 0z" fill="#352f55"/><circle cx="132" cy="139" r="4" fill="#fff"/><circle cx="189" cy="139" r="4" fill="#fff"/>`,
    round: `${eyeBase}<circle cx="126" cy="130" r="7" fill="#fff"/><circle cx="186" cy="130" r="7" fill="#fff"/>`,
    star: `<text x="130" y="154" text-anchor="middle" font-size="36" fill="#352f55">★</text><text x="190" y="154" text-anchor="middle" font-size="36" fill="#352f55">★</text>`,
    heart: `<text x="130" y="155" text-anchor="middle" font-size="36" fill="#ff5fa5">♥</text><text x="190" y="155" text-anchor="middle" font-size="36" fill="#ff5fa5">♥</text>`,
    mischief: `<circle cx="130" cy="143" r="18" fill="#352f55"/><path d="M174 143c11-9 24-9 35 0" fill="none" stroke="#352f55" stroke-width="8" stroke-linecap="round"/><circle cx="124" cy="137" r="6" fill="#fff"/>`
  };
  return pieces[style] ?? pieces.sparkle;
}

function renderMouth(style) {
  const pieces = {
    smile: `<path d="M145 183c8 8 22 8 30 0" fill="none" stroke="#352f55" stroke-width="6" stroke-linecap="round"/>`,
    grin: `<path d="M137 178c8 23 38 23 46 0z" fill="#352f55"/><path d="M145 181h30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    shy: `<path d="M153 183c5 4 9 4 14 0" fill="none" stroke="#352f55" stroke-width="6" stroke-linecap="round"/>`,
    cat: `<path d="M160 179c0 13-18 13-18 1M160 179c0 13 18 13 18 1" fill="none" stroke="#352f55" stroke-width="5" stroke-linecap="round"/>`,
    wow: `<ellipse cx="160" cy="184" rx="11" ry="14" fill="#352f55"/><ellipse cx="160" cy="180" rx="5" ry="6" fill="#fff" opacity=".45"/>`,
    playful: `<path d="M144 181c11 9 26 9 36-2" fill="none" stroke="#352f55" stroke-width="6" stroke-linecap="round"/><path d="M178 185c5 8 14 5 13-3" fill="#ff8fc0"/>`
  };
  return pieces[style] ?? pieces.smile;
}

function renderOutfit(style, palette) {
  const main = palette.outfit;
  const shade = palette.outfitShade;
  const pieces = {
    hoodie: `<path d="M103 220c11-24 103-24 114 0l-10 62H113z" fill="${main}" stroke="${shade}" stroke-width="4"/><path d="M126 222c9 14 59 14 68 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M151 233v42M169 233v42" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    overalls: `<path d="M116 224h88l8 58h-104z" fill="${main}" stroke="${shade}" stroke-width="4"/><path d="M130 218v47M190 218v47" stroke="#fff" stroke-width="8" stroke-linecap="round"/><rect x="143" y="246" width="34" height="22" rx="7" fill="#fff" opacity=".56"/>`,
    dress: `<path d="M115 222h90l18 66H97z" fill="${main}" stroke="${shade}" stroke-width="4"/><path d="M160 223c-17-17-39-14-44 1 13 10 28 8 44-1 16 9 31 11 44 1-5-15-27-18-44-1z" fill="#fff" opacity=".72"/>`,
    jacket: `<path d="M109 221h102l8 60H101z" fill="${main}" stroke="${shade}" stroke-width="4"/><path d="M124 222l31 58M196 222l-31 58" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M132 239h20M188 239h-20" stroke="#ffe187" stroke-width="5" stroke-linecap="round"/>`,
    pajama: `<path d="M109 220h102l7 62H102z" fill="${main}" stroke="${shade}" stroke-width="4"/><text x="132" y="254" font-size="24" fill="#fff">★</text><text x="180" y="270" font-size="18" fill="#fff">★</text>`,
    school: `<path d="M109 220h102l7 62H102z" fill="${main}" stroke="${shade}" stroke-width="4"/><path d="M130 222l30 26 30-26" fill="#fff"/><path d="M160 248v31" stroke="#ffe187" stroke-width="6" stroke-linecap="round"/>`,
    magical: `<path d="M92 222c40 23 96 23 136 0l-19 71H111z" fill="${main}" stroke="${shade}" stroke-width="4"/><path d="M137 225c14 12 32 12 46 0" stroke="#fff" stroke-width="8" stroke-linecap="round"/><text x="160" y="268" text-anchor="middle" font-size="28" fill="#ffe187">✦</text>`,
    apron: `<path d="M110 221h100l9 61H101z" fill="${main}" stroke="${shade}" stroke-width="4"/><path d="M132 232h56l8 48h-72z" fill="#fff7eb" opacity=".86"/><circle cx="146" cy="255" r="4" fill="#9b6b44"/><circle cx="168" cy="244" r="4" fill="#9b6b44"/><circle cx="178" cy="265" r="4" fill="#9b6b44"/>`
  };
  return pieces[style] ?? pieces.hoodie;
}

function renderBackAccessory(style) {
  if (style === "wings") {
    return `<path d="M91 176c-55-12-66 48-19 65 8-28 28-37 49-34z" fill="#fff" opacity=".78"/><path d="M229 176c55-12 66 48 19 65-8-28-28-37-49-34z" fill="#fff" opacity=".78"/>`;
  }
  if (style === "balloon") {
    return `<path d="M232 93c30-37 80 7 44 42-18 18-44 4-44-42z" fill="#ff8fc0"/><path d="M244 135c-5 42-28 65-39 89" fill="none" stroke="#fff" stroke-width="3"/>`;
  }
  return "";
}

function renderFrontAccessory(style) {
  const pieces = {
    sunglasses: `<rect x="104" y="132" width="48" height="25" rx="10" fill="#352f55"/><rect x="168" y="132" width="48" height="25" rx="10" fill="#352f55"/><path d="M152 143h16" stroke="#352f55" stroke-width="6"/>`,
    roundglasses: `<circle cx="130" cy="143" r="25" fill="none" stroke="#7aa8ff" stroke-width="5"/><circle cx="190" cy="143" r="25" fill="none" stroke="#7aa8ff" stroke-width="5"/><path d="M155 143h10" stroke="#7aa8ff" stroke-width="5"/>`,
    heartglasses: `<text x="130" y="154" text-anchor="middle" font-size="42" fill="none" stroke="#ff5fa5" stroke-width="3">♡</text><text x="190" y="154" text-anchor="middle" font-size="42" fill="none" stroke="#ff5fa5" stroke-width="3">♡</text><path d="M154 143h12" stroke="#ff5fa5" stroke-width="4"/>`,
    necklace: `<path d="M132 221c12 16 44 16 56 0" fill="none" stroke="#ffe187" stroke-width="5" stroke-linecap="round"/><text x="160" y="249" text-anchor="middle" font-size="24" fill="#ffe187">★</text>`,
    bag: `<rect x="211" y="225" width="38" height="44" rx="12" fill="#ff8fc0" stroke="#d96c9e" stroke-width="4"/><path d="M219 226c5-21 27-21 32 0" fill="none" stroke="#d96c9e" stroke-width="4"/>`,
    cookie: `<circle cx="86" cy="235" r="20" fill="#d6a36f" stroke="#9b6b44" stroke-width="4"/><circle cx="79" cy="229" r="3" fill="#7b4a2f"/><circle cx="92" cy="239" r="3" fill="#7b4a2f"/><circle cx="88" cy="222" r="2.5" fill="#7b4a2f"/>`,
    milk: `<path d="M74 221h34l8 54H66z" fill="#fff" stroke="#8dd8ff" stroke-width="4"/><path d="M76 221l8-17h24l-8 17z" fill="#ff9fc7"/><text x="91" y="255" text-anchor="middle" font-size="17" fill="#ff5fa5">♥</text>`,
    gamepad: `<rect x="202" y="232" width="58" height="35" rx="17" fill="#352f55"/><circle cx="221" cy="250" r="5" fill="#7ee5d1"/><circle cx="244" cy="244" r="4" fill="#ff8fc0"/><circle cx="252" cy="254" r="4" fill="#ffe187"/>`,
    headset: `<path d="M103 132c4-45 110-45 114 0" fill="none" stroke="#352f55" stroke-width="8" stroke-linecap="round"/><rect x="93" y="128" width="20" height="38" rx="10" fill="#b9a7ff"/><rect x="207" y="128" width="20" height="38" rx="10" fill="#b9a7ff"/>`,
    wand: `<path d="M222 252l42-54" stroke="#7aa8ff" stroke-width="6" stroke-linecap="round"/><text x="269" y="199" text-anchor="middle" font-size="34" fill="#ffe187">✦</text>`
  };
  return pieces[style] ?? pieces.necklace;
}

function renderAll() {
  renderTabs();
  renderItems();
  renderDanceButtons();
  renderCharacter();
}

function setSelection(category, optionId) {
  state = normalizeStudioState({
    ...state,
    activeCategory: category,
    selections: {
      ...state.selections,
      [category]: optionId
    }
  });
  renderAll();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.classList.add("show");
  toastTimer = window.setTimeout(() => {
    dom.toast.classList.remove("show");
  }, 2200);
}

function bindEvents() {
  dom.categoryTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) {
      return;
    }
    state = normalizeStudioState({ ...state, activeCategory: button.dataset.category });
    renderAll();
  });

  dom.itemGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-option]");
    if (!button) {
      return;
    }
    setSelection(state.activeCategory, button.dataset.option);
  });

  dom.danceButtons.addEventListener("click", (event) => {
    const button = event.target.closest("[data-dance]");
    if (!button) {
      return;
    }
    setSelection("dance", button.dataset.dance);
  });

  dom.randomButton.addEventListener("click", () => {
    state = createRandomState(state);
    renderAll();
    showToast("A new dreamy look appeared!");
  });

  dom.resetButton.addEventListener("click", () => {
    state = normalizeStudioState(DEFAULT_STATE);
    dom.characterName.value = "";
    renderAll();
    showToast("Back to the cutest default look.");
  });

  dom.saveButton.addEventListener("click", () => {
    showToast("Your character look has been saved!");
  });

  dom.characterName.addEventListener("input", () => {
    state = normalizeStudioState({
      ...state,
      name: dom.characterName.value || DEFAULT_STATE.name
    });
    renderCharacter();
  });
}

function init() {
  dom.categoryTabs = document.querySelector("#categoryTabs");
  dom.itemGrid = document.querySelector("#itemGrid");
  dom.scene = document.querySelector("#scene");
  dom.characterWrap = document.querySelector("#characterWrap");
  dom.character = document.querySelector("#character");
  dom.danceButtons = document.querySelector("#danceButtons");
  dom.characterName = document.querySelector("#characterName");
  dom.nameDisplay = document.querySelector("#nameDisplay");
  dom.randomButton = document.querySelector("#randomButton");
  dom.resetButton = document.querySelector("#resetButton");
  dom.saveButton = document.querySelector("#saveButton");
  dom.toast = document.querySelector("#toast");

  bindEvents();
  renderAll();
}

if (typeof document !== "undefined") {
  init();
}

export { CATEGORIES, DEFAULT_STATE, OPTIONS, characterPalette, createRandomState, normalizeStudioState };
