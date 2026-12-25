(function () {
  const IDEA_BANK = {
    coffee: [
      "Minimalist geometric coffee cup formed by two bold curved lines and a single rising steam wave in warm amber and charcoal",
      "Flat circular emblem combining a split coffee bean and a rising sun arc in espresso brown and gold",
      "Simple origami-style paper cup silhouette with a single clean leaf accent in forest green and black"
    ],
    tech: [
      "Minimalist hexagon core with an inner negative-space lightning bolt in cobalt blue and slate",
      "Two interlocking geometric orbit rings forming an abstract forward arrow in indigo and cyan",
      "Bold split triangle prism with clean sharp facets in monochrome black and white"
    ],
    eco: [
      "Twin overlapping minimalist geometric leaves forming a water droplet silhouette in emerald green",
      "Flat circular sun and mountain ridge emblem made of three thick continuous lines in sage green and charcoal",
      "Simple geometric sprout emerging from a clean hexagon seed in forest green and warm amber"
    ],
    fintech: [
      "Minimalist geometric shield enclosing a bold upward chevron bar in navy blue and teal",
      "Interlocking twin square links forming a secure vault lock silhouette in royal blue and slate",
      "Abstract ascending three-bar staircase inside a thick rounded square frame in charcoal and emerald"
    ],
    fox: [
      "Minimalist geometric origami fox head made of five sharp triangles in burnt orange and deep charcoal",
      "Continuous single-line fox face emblem enclosed in a clean circle in terracotta and black",
      "Bold negative-space fox tail curve inside a solid hexagonal badge in amber and slate"
    ],
    variation: [
      "Change color palette to pure monochrome black and white for 1-color print test",
      "Make all outline strokes 30% thicker so the icon stays legible at 24px favicon size",
      "Enclose the existing symbol inside a minimal circular badge frame"
    ]
  };

  const fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.textContent = "Logo Idea Assistant";
  document.body.appendChild(fab);

  const drawer = document.createElement("div");
  drawer.className = "chat-drawer";
  drawer.innerHTML = `
    <div class="chat-header">
      <span>Brand Concept Assistant</span>
      <button class="chat-close" id="chatCloseBtn">&times;</button>
    </div>
    <div class="chat-messages" id="chatMessages">
      <div class="chat-msg bot">
        Tell me your startup industry (e.g., <strong>coffee, tech, eco, fintech, fox</strong>) or ask for a <strong>variation idea</strong>, and I will give you simple, scalable logo prompts.
      </div>
    </div>
    <div class="chat-chips">
      <button class="chat-chip" data-q="Give me coffee startup logo ideas">Coffee Ideas</button>
      <button class="chat-chip" data-q="Suggest AI tech logo ideas">Tech Ideas</button>
      <button class="chat-chip" data-q="Give me eco green brand ideas">Eco Ideas</button>
      <button class="chat-chip" data-q="Suggest a single-dimension variation">1-Dimension Tip</button>
    </div>
    <div class="chat-input-row">
      <input type="text" id="chatInput" placeholder="Ask for logo ideas..." />
      <button class="btn btn-primary" id="chatSendBtn">Send</button>
    </div>
  `;
  document.body.appendChild(drawer);

  const messagesBox = document.getElementById("chatMessages");
  const chatInput = document.getElementById("chatInput");

  fab.addEventListener("click", () => {
    drawer.classList.toggle("open");
    if (drawer.classList.contains("open")) chatInput.focus();
  });

  document.getElementById("chatCloseBtn").addEventListener("click", () => {
    drawer.classList.remove("open");
  });

  function applyPromptToMainTool(promptText, isVariation) {
    const promptField = document.getElementById("userPrompt");
    const changeField = document.getElementById("singleChange");
    if (isVariation && changeField) {
      changeField.value = promptText;
    } else if (promptField) {
      promptField.value = promptText;
      if (changeField) changeField.value = "";
    }
    if (typeof generateLogoFromPrompt === "function") {
      generateLogoFromPrompt();
    }
  }

  function addMessage(sender, text, suggestedPrompt, isVariation) {
    const bubble = document.createElement("div");
    bubble.className = `chat-msg ${sender}`;
    bubble.innerHTML = text;

    if (suggestedPrompt) {
      const btn = document.createElement("button");
      btn.className = "use-prompt-btn";
      btn.textContent = isVariation ? "Apply Single Variation" : "Load Into Generator";
      btn.addEventListener("click", () => applyPromptToMainTool(suggestedPrompt, isVariation));
      bubble.appendChild(document.createElement("br"));
      bubble.appendChild(btn);
    }

    messagesBox.appendChild(bubble);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function pickIdeaFromQuery(query) {
    const lower = query.toLowerCase();
    const brand = (document.getElementById("brandName")?.value || "your startup").trim();

    if (lower.includes("var") || lower.includes("change") || lower.includes("dimension") || lower.includes("improve")) {
      const tip = IDEA_BANK.variation[Math.floor(Math.random() * IDEA_BANK.variation.length)];
      addMessage(
        "bot",
        `To run a controlled single-dimension test for <strong>${brand}</strong>, keep your base shape locked and apply this change:<br/><em>"${tip}"</em>`,
        tip,
        true
      );
      return;
    }

    let category = "tech";
    if (lower.includes("coffee") || lower.includes("cafe") || lower.includes("tea") || lower.includes("food")) category = "coffee";
    else if (lower.includes("eco") || lower.includes("green") || lower.includes("plant") || lower.includes("nature")) category = "eco";
    else if (lower.includes("fin") || lower.includes("bank") || lower.includes("pay") || lower.includes("secure")) category = "fintech";
    else if (lower.includes("fox") || lower.includes("animal") || lower.includes("origami")) category = "fox";
    else if (!lower.includes("tech") && !lower.includes("ai") && !lower.includes("app")) {
      const customIdea = `Minimalist flat 2D geometric emblem representing ${query.replace(/give me|ideas|logo|for|a|an/gi, "").trim() || brand}, using two high-contrast flat colors on a white background`;
      addMessage(
        "bot",
        `Here is a clean, scalable concept tailored to your request:<br/><em>"${customIdea}"</em>`,
        customIdea,
        false
      );
      return;
    }

    const pool = IDEA_BANK[category];
    const idea = pool[Math.floor(Math.random() * pool.length)];
    addMessage(
      "bot",
      `Here is a flat, scalable <strong>${category}</strong> logo idea for <strong>${brand}</strong>:<br/><em>"${idea}"</em>`,
      idea,
      false
    );
  }

  function handleSend(customText) {
    const text = (customText || chatInput.value).trim();
    if (!text) return;
    addMessage("user", text);
    chatInput.value = "";
    setTimeout(() => pickIdeaFromQuery(text), 220);
  }

  document.getElementById("chatSendBtn").addEventListener("click", () => handleSend());
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSend();
  });

  document.querySelectorAll(".chat-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleSend(chip.getAttribute("data-q")));
  });
})();