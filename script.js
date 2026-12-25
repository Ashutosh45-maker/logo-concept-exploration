let pinnedConcepts = [];
let currentSeed = 42;
let activeImageUrl = "";

const brandInput = document.getElementById("brandName");
const taglineInput = document.getElementById("tagline");
const userPromptInput = document.getElementById("userPrompt");
const singleChangeInput = document.getElementById("singleChange");
const usageSelect = document.getElementById("usageContext");
const wordmarkPosSelect = document.getElementById("wordmarkPos");
const hfTokenInput = document.getElementById("hfToken");

const logoStage = document.getElementById("logoStage");
const displayBrand = document.getElementById("displayBrand");
const displayTagline = document.getElementById("displayTagline");
const aiLogoImg = document.getElementById("aiLogoImg");
const scale64Img = document.getElementById("scale64Img");
const scale24Img = document.getElementById("scale24Img");
const scaleMonoImg = document.getElementById("scaleMonoImg");
const finalPromptBox = document.getElementById("finalPromptBox");
const statusBadge = document.getElementById("statusBadge");

function updateTypographyAndSurface() {
  const brand = brandInput.value.trim() || "Brand";
  const tagline = taglineInput.value.trim();

  displayBrand.textContent = brand;
  displayTagline.textContent = tagline ? tagline.toUpperCase() : "";
  displayTagline.style.display = tagline ? "block" : "none";

  logoStage.className = `preview-stage surface-${usageSelect.value} layout-${wordmarkPosSelect.value}`;
}

function buildEngineeredPrompt() {
  const baseDesc = userPromptInput.value.trim();
  const singleMod = singleChangeInput.value.trim();
  const variationClause = singleMod ? ` Single variation change: ${singleMod}.` : "";

  const engineered =
    `Flat 2D minimalist vector logo icon of ${baseDesc}.${variationClause} ` +
    `Centered single symbol on a pure solid white background, bold geometric shapes, ` +
    `clean edges, scalable to 24px favicon, no text, no letters, no words, no 3D gradients, no mockup.`;

  finalPromptBox.value = engineered;
  return engineered;
}

function applyImageToStage(url) {
  activeImageUrl = url;
  aiLogoImg.src = url;
  scale64Img.src = url;
  scale24Img.src = url;
  scaleMonoImg.src = url;
}

function extractPaletteFromText(text) {
  const lower = text.toLowerCase();
  if (lower.includes("monochrome") || lower.includes("black and white") || lower.includes("pure black")) {
    return ["#111827", "#6B7280"];
  }
  if (lower.includes("green") || lower.includes("emerald") || lower.includes("eco") || lower.includes("forest") || lower.includes("tree") || lower.includes("leaf")) {
    return ["#059669", "#064E3B"];
  }
  if (lower.includes("orange") || lower.includes("amber") || lower.includes("coffee") || lower.includes("warm") || lower.includes("fox") || lower.includes("flame")) {
    return ["#D97706", "#1E293B"];
  }
  if (lower.includes("red") || lower.includes("crimson") || lower.includes("ruby") || lower.includes("heart")) {
    return ["#DC2626", "#111827"];
  }
  if (lower.includes("purple") || lower.includes("violet") || lower.includes("indigo")) {
    return ["#6366F1", "#1E1B4B"];
  }
  if (lower.includes("gold") || lower.includes("yellow") || lower.includes("luxury") || lower.includes("crown") || lower.includes("star")) {
    return ["#CA8A04", "#18181B"];
  }
  return ["#2563EB", "#0F172A"];
}

function buildSemanticSvgFallback(fullText) {
  const lower = fullText.toLowerCase();
  const [c1, c2] = extractPaletteFromText(lower);
  const isCircleBadge = lower.includes("circle") || lower.includes("circular") || lower.includes("badge") || lower.includes("ring");
  const isThick = lower.includes("thick") || lower.includes("bold");
  const strokeW = isThick ? 16 : 10;

  let innerShapes = "";

  if (lower.includes("tree") || lower.includes("pine") || lower.includes("forest") || lower.includes("wood")) {
    innerShapes = `
      <polygon points="128,48 76,122 180,122" fill="${c1}" />
      <polygon points="128,88 64,168 192,168" fill="${c2}" />
      <rect x="114" y="168" width="28" height="36" rx="4" fill="${c1}" />
    `;
  } else if (lower.includes("fox") || lower.includes("origami") || lower.includes("wolf") || lower.includes("cat")) {
    innerShapes = `
      <polygon points="75,65 105,115 65,130" fill="${c1}" />
      <polygon points="181,65 151,115 191,130" fill="${c1}" />
      <polygon points="65,130 128,110 128,195" fill="${c2}" />
      <polygon points="191,130 128,110 128,195" fill="${c1}" />
      <polygon points="105,115 151,115 128,150" fill="#FFFFFF" opacity="0.25" />
    `;
  } else if (lower.includes("coffee") || lower.includes("cup") || lower.includes("cafe") || lower.includes("roast")) {
    innerShapes = `
      <path d="M72 115 H172 V155 C172 182 150 198 122 198 C94 198 72 182 72 155 Z" fill="${c2}" />
      <path d="M172 125 H190 C202 125 208 134 208 145 C208 156 202 165 190 165 H172" fill="none" stroke="${c1}" stroke-width="${strokeW}" stroke-linecap="round" />
      <path d="M105 95 C95 80 115 70 105 55" fill="none" stroke="${c1}" stroke-width="${strokeW}" stroke-linecap="round" />
      <path d="M138 95 C128 80 148 70 138 55" fill="none" stroke="${c1}" stroke-width="${strokeW}" stroke-linecap="round" />
    `;
  } else if (lower.includes("mountain") || lower.includes("peak") || lower.includes("hill") || lower.includes("summit")) {
    innerShapes = `
      <polygon points="110,64 46,184 174,184" fill="${c2}" />
      <polygon points="158,92 106,184 210,184" fill="${c1}" />
      <polygon points="110,64 92,98 110,90 128,98" fill="#FFFFFF" />
    `;
  } else if (lower.includes("rocket") || lower.includes("space") || lower.includes("launch") || lower.includes("shuttle")) {
    innerShapes = `
      <path d="M128 48 C156 80 164 124 156 164 H100 C92 124 100 80 128 48 Z" fill="${c1}" />
      <polygon points="100,136 72,172 100,164" fill="${c2}" />
      <polygon points="156,136 184,172 156,164" fill="${c2}" />
      <circle cx="128" cy="112" r="16" fill="#FFFFFF" />
      <polygon points="114,168 128,204 142,168" fill="${c2}" />
    `;
  } else if (lower.includes("house") || lower.includes("home") || lower.includes("real estate") || lower.includes("roof")) {
    innerShapes = `
      <polygon points="128,56 54,122 202,122" fill="${c1}" />
      <rect x="76" y="122" width="104" height="76" rx="6" fill="${c2}" />
      <rect x="114" y="150" width="28" height="48" fill="#FFFFFF" />
    `;
  } else if (lower.includes("wing") || lower.includes("bird") || lower.includes("fly") || lower.includes("speed") || lower.includes("scooter")) {
    innerShapes = `
      <path d="M55 155 Q115 65 205 75 Q155 120 55 155 Z" fill="${c1}" />
      <path d="M75 180 Q125 120 190 125 Q150 160 75 180 Z" fill="${c2}" />
    `;
  } else if (lower.includes("leaf") || lower.includes("plant") || lower.includes("nature") || lower.includes("organic")) {
    innerShapes = `
      <path d="M68 168 C68 95 130 68 188 68 C188 128 160 188 88 188 Z" fill="${c1}" />
      <path d="M84 172 L156 100" stroke="#FFFFFF" stroke-width="${strokeW}" stroke-linecap="round" />
    `;
  } else if (lower.includes("bolt") || lower.includes("lightning") || lower.includes("electric") || lower.includes("power")) {
    innerShapes = `
      <polygon points="142,52 78,136 124,136 112,204 178,118 132,118" fill="${c1}" />
    `;
  } else if (lower.includes("shield") || lower.includes("secure") || lower.includes("trust") || lower.includes("guard")) {
    innerShapes = `
      <path d="M128 54 L188 78 V130 C188 168 160 192 128 206 C96 192 68 168 68 130 V78 Z" fill="${c2}" />
      <circle cx="128" cy="126" r="26" fill="${c1}" />
    `;
  } else if (lower.includes("globe") || lower.includes("world") || lower.includes("earth") || lower.includes("planet")) {
    innerShapes = `
      <circle cx="128" cy="128" r="68" fill="none" stroke="${c1}" stroke-width="${strokeW}" />
      <ellipse cx="128" cy="128" rx="32" ry="68" fill="none" stroke="${c2}" stroke-width="${strokeW * 0.8}" />
      <line x1="60" y1="128" x2="196" y2="128" stroke="${c2}" stroke-width="${strokeW * 0.8}" />
    `;
  } else if (lower.includes("crown") || lower.includes("royal") || lower.includes("king") || lower.includes("queen")) {
    innerShapes = `
      <polygon points="58,174 58,92 98,132 128,76 158,132 198,92 198,174" fill="${c1}" />
      <rect x="58" y="182" width="140" height="14" rx="4" fill="${c2}" />
    `;
  } else if (lower.includes("heart") || lower.includes("love") || lower.includes("care") || lower.includes("health")) {
    innerShapes = `
      <path d="M128 196 C128 196 56 148 56 98 C56 74 74 58 96 58 C112 58 122 68 128 78 C134 68 144 58 160 58 C182 58 200 74 200 98 C200 148 128 196 128 196 Z" fill="${c1}" />
    `;
  } else if (lower.includes("wave") || lower.includes("water") || lower.includes("ocean") || lower.includes("sea") || lower.includes("aqua")) {
    innerShapes = `
      <path d="M52 115 Q90 75 128 115 T204 115" fill="none" stroke="${c1}" stroke-width="${strokeW + 4}" stroke-linecap="round" />
      <path d="M52 155 Q90 115 128 155 T204 155" fill="none" stroke="${c2}" stroke-width="${strokeW + 4}" stroke-linecap="round" />
    `;
  } else if (lower.includes("diamond") || lower.includes("gem") || lower.includes("jewel") || lower.includes("crystal")) {
    innerShapes = `
      <polygon points="88,68 168,68 204,112 128,198 52,112" fill="${c1}" />
      <polygon points="88,68 168,68 128,112" fill="${c2}" />
    `;
  } else {
    let hash = 0;
    for (let i = 0; i < lower.length; i++) {
      hash = (hash * 31 + lower.charCodeAt(i)) % 360;
    }
    const rot1 = hash % 90;
    const rot2 = (hash * 2) % 90;
    innerShapes = `
      <rect x="78" y="78" width="100" height="100" rx="18" fill="${c1}" transform="rotate(${rot1} 128 128)" />
      <polygon points="128,68 182,168 74,168" fill="${c2}" opacity="0.88" transform="rotate(${rot2} 128 128)" />
      <circle cx="128" cy="128" r="20" fill="#FFFFFF" />
    `;
  }

  const badgeRing = isCircleBadge
    ? `<circle cx="128" cy="128" r="112" fill="none" stroke="${c2}" stroke-width="${strokeW}" />`
    : "";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
    <rect width="256" height="256" fill="#FFFFFF" />
    ${badgeRing}
    ${innerShapes}
  </svg>`;

  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

async function generateLogoFromPrompt() {
  const baseDesc = userPromptInput.value.trim();
  if (!baseDesc) {
    alert("Please enter a description of the logo you want to generate.");
    return;
  }

  updateTypographyAndSurface();
  const fullPrompt = buildEngineeredPrompt();
  const combinedText = `${baseDesc} ${singleChangeInput.value.trim()}`;
  const hfToken = hfTokenInput.value.trim();

  statusBadge.className = "badge badge-warn";
  statusBadge.textContent = "Generating AI Image...";

  if (hfToken) {
    try {
      const response = await fetch(
        "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${hfToken}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ inputs: fullPrompt })
        }
      );

      if (!response.ok) throw new Error("HF Error");
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      applyImageToStage(objectUrl);
      statusBadge.className = "badge badge-pass";
      statusBadge.textContent = "FLUX.1-schnell Generated";
      return;
    } catch (err) {
      statusBadge.textContent = "HF Limit -> Trying Pollinations...";
    }
  }

  const encodedPrompt = encodeURIComponent(fullPrompt);
  const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&nologo=true&seed=${currentSeed}`;

  const loaderImg = new Image();
  let settled = false;

  const fallbackTimer = setTimeout(() => {
    if (!settled) {
      settled = true;
      const fallbackSvgUrl = buildSemanticSvgFallback(combinedText);
      applyImageToStage(fallbackSvgUrl);
      statusBadge.className = "badge badge-pass";
      statusBadge.textContent = "Semantic Vector Generated";
    }
  }, 22000);

  loaderImg.onload = () => {
    if (settled) return;
    settled = true;
    clearTimeout(fallbackTimer);
    applyImageToStage(pollinationsUrl);
    statusBadge.className = "badge badge-pass";
    statusBadge.textContent = "AI Image Generated";
  };

  loaderImg.onerror = () => {
    if (settled) return;
    settled = true;
    clearTimeout(fallbackTimer);
    const fallbackSvgUrl = buildSemanticSvgFallback(combinedText);
    applyImageToStage(fallbackSvgUrl);
    statusBadge.className = "badge badge-pass";
    statusBadge.textContent = "Semantic Vector Generated";
  };

  loaderImg.src = pollinationsUrl;
}

function pinConcept() {
  if (pinnedConcepts.length >= 6) {
    alert("Concept Board holds up to 6 ideas. Remove one card or clear the board first.");
    return;
  }

  const sInput = document.getElementById("noteStrength");
  const wInput = document.getElementById("noteWeakness");
  const nInput = document.getElementById("noteNext");

  pinnedConcepts.push({
    imageUrl: activeImageUrl,
    brand: brandInput.value.trim() || "Brand",
    description: userPromptInput.value.trim(),
    variation: singleChangeInput.value.trim() || "Base concept",
    strength: sInput.value.trim() || "Matches description; clean silhouette",
    weakness: wInput.value.trim() || "Needs vector tracing for print",
    nextStep: nInput.value.trim() || "Test single-dimension color or stroke adjustment"
  });

  sInput.value = "";
  wInput.value = "";
  nInput.value = "";
  renderConceptBoard();
}

function removeConcept(index) {
  pinnedConcepts.splice(index, 1);
  renderConceptBoard();
}

function renderConceptBoard() {
  const board = document.getElementById("conceptBoard");
  const pinBtn = document.getElementById("pinBtn");
  pinBtn.textContent = `Pin Concept to 6-Idea Board (${pinnedConcepts.length}/6)`;

  if (pinnedConcepts.length === 0) {
    board.innerHTML = `<p class="empty-msg">Write your logo description above, click "Generate From Description", and pin up to 6 ideas here.</p>`;
    return;
  }

  board.innerHTML = pinnedConcepts
    .map(
      (item, idx) => `
      <div class="board-item">
        <div>
          <div class="board-item-top">
            <strong>Concept #${idx + 1}</strong>
            <button class="btn-danger" onclick="removeConcept(${idx})">Remove</button>
          </div>
          <div class="board-thumb-wrap">
            <img src="${item.imageUrl}" alt="Concept ${idx + 1}" />
            <div class="board-brand-label">${item.brand}</div>
          </div>
          <div class="board-meta">
            <strong>Description:</strong> ${item.description}<br/>
            <strong>Single Change:</strong> ${item.variation}
          </div>
        </div>
        <div class="board-tags">
          <div><strong>Strength:</strong> ${item.strength}</div>
          <div><strong>Weakness:</strong> ${item.weakness}</div>
          <div><strong>Next Step:</strong> ${item.nextStep}</div>
        </div>
      </div>
    `
    )
    .join("");
}

const premiumModal = document.getElementById("premiumModal");
const upgradeBtn = document.getElementById("upgradeBtn");

upgradeBtn.addEventListener("click", () => {
  premiumModal.classList.add("open");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  premiumModal.classList.remove("open");
});

premiumModal.addEventListener("click", (e) => {
  if (e.target === premiumModal) {
    premiumModal.classList.remove("open");
  }
});

document.querySelectorAll(".select-plan-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const chosen = btn.getAttribute("data-plan");
    upgradeBtn.textContent = "Pro Active";
    premiumModal.classList.remove("open");
    alert(`Demo activated: ${chosen}. Priority queue & unlimited variations unlocked!`);
  });
});

document.getElementById("savePresetBtn").addEventListener("click", () => {
  const profile = {
    brand: brandInput.value,
    tagline: taglineInput.value,
    prompt: userPromptInput.value
  };
  localStorage.setItem("promptLogoBrandProfile", JSON.stringify(profile));
  alert("Brand profile saved to local browser memory!");
});

document.getElementById("copyPromptBtn").addEventListener("click", () => {
  navigator.clipboard.writeText(finalPromptBox.value);
  alert("Engineered prompt copied to clipboard!");
});

document.getElementById("generateBtn").addEventListener("click", generateLogoFromPrompt);
document.getElementById("newSeedBtn").addEventListener("click", () => {
  currentSeed += 37;
  generateLogoFromPrompt();
});
document.getElementById("pinBtn").addEventListener("click", pinConcept);
document.getElementById("clearBoardBtn").addEventListener("click", () => {
  pinnedConcepts = [];
  renderConceptBoard();
});

document.getElementById("openImageBtn").addEventListener("click", () => {
  if (activeImageUrl) window.open(activeImageUrl, "_blank");
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  document.getElementById("themeToggle").textContent = isDark ? "Light Mode" : "Dark Mode";
});

[brandInput, taglineInput, usageSelect, wordmarkPosSelect].forEach((el) =>
  el.addEventListener("input", updateTypographyAndSurface)
);

const savedProfile = localStorage.getItem("promptLogoBrandProfile");
if (savedProfile) {
  const parsed = JSON.parse(savedProfile);
  if (parsed.brand) brandInput.value = parsed.brand;
  if (parsed.tagline) taglineInput.value = parsed.tagline;
  if (parsed.prompt) userPromptInput.value = parsed.prompt;
}

generateLogoFromPrompt();