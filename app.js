(function () {
  // Elementi DOM
  const categoriesListEl = document.getElementById("categories-list");
  const factCardEl = document.getElementById("fact-card");
  const factTitleEl = document.getElementById("fact-title");
  const factTextEl = document.getElementById("fact-text");
  const factBadgeEl = document.getElementById("fact-category-badge");
  const factProgressEl = document.getElementById("fact-progress");
  const factSourceLinkEl = document.getElementById("fact-source-link");
  const factImageEl = document.getElementById("fact-image");
  const fallbackEl = document.getElementById("fallback-illustration");
  const imageLoaderEl = document.getElementById("image-loader");
  const imageCreditEl = document.getElementById("image-credit");
  const totalFactsBadgeEl = document.getElementById("total-facts-badge");

  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnUppercase = document.getElementById("btn-uppercase");
  const btnTheme = document.getElementById("btn-theme");
  const btnFontUp = document.getElementById("btn-font-up");
  const btnFontDown = document.getElementById("btn-font-down");

  // Velikosti pisav (4 stopnje za otroke)
  const FONT_LEVELS = [
    { fact: "1.05rem", title: "1.45rem" },
    { fact: "1.22rem", title: "1.68rem" },
    { fact: "1.42rem", title: "1.95rem" },
    { fact: "1.62rem", title: "2.2rem" }
  ];

  // Stanje aplikacije
  let activeCategory = "mesano";
  let history = [];
  let historyIndex = -1;
  let decks = {}; // Pametno mešanje brez takojšnjega ponavljanja
  let discoveredCount = 0;
  let currentFactRequestId = 0;

  // Predpomnilnik za uspešno naložene slike
  const imageCache = new Map();

  // Uporabniške nastavitve iz localStorage
  let isDarkMode = localStorage.getItem("zanimivko_dark") === "true";
  let isUppercase = localStorage.getItem("zanimivko_upper") === "true";
  let fontLevel = parseInt(localStorage.getItem("zanimivko_font") || "1", 10);
  if (isNaN(fontLevel) || fontLevel < 0 || fontLevel >= FONT_LEVELS.length) {
    fontLevel = 1;
  }

  // --- POMOŽNE FUNKCIJE ---
  function getCategoryById(id) {
    return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function drawNextFactForCategory(catId) {
    if (!decks[catId] || decks[catId].length === 0) {
      const pool =
        catId === "mesano"
          ? FACTS
          : FACTS.filter((fact) => fact.category === catId);
      decks[catId] = shuffleArray(pool);
    }
    return decks[catId].pop();
  }

  function updateTotalFactsBadge() {
    if (!totalFactsBadgeEl) return;
    if (activeCategory === "mesano") {
      totalFactsBadgeEl.textContent = `📚 ${FACTS.length} dejstev`;
    } else {
      const catCount = FACTS.filter((f) => f.category === activeCategory).length;
      totalFactsBadgeEl.textContent = `📚 ${catCount} / ${FACTS.length} dejstev`;
    }
  }

  // --- NASTAVITVE PRIKAZA ---
  function applySettings() {
    document.body.classList.toggle("dark-mode", isDarkMode);
    btnTheme.textContent = isDarkMode ? "☀️" : "🌙";
    btnTheme.setAttribute("aria-pressed", String(isDarkMode));

    document.body.classList.toggle("uppercase-mode", isUppercase);
    btnUppercase.setAttribute("aria-pressed", String(isUppercase));

    const sizes = FONT_LEVELS[fontLevel];
    document.documentElement.style.setProperty("--fact-size", sizes.fact);
    document.documentElement.style.setProperty("--title-size", sizes.title);

    btnFontDown.disabled = fontLevel === 0;
    btnFontUp.disabled = fontLevel === FONT_LEVELS.length - 1;
  }

  // --- RISANJE KATEGORIJ ---
  function renderCategories() {
    categoriesListEl.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-pill" + (cat.id === activeCategory ? " active" : "");
      btn.style.setProperty("--pill-color", cat.color);
      btn.innerHTML = `<span class="pill-emoji" aria-hidden="true">${cat.emoji}</span><span>${cat.name}</span>`;
      btn.addEventListener("click", () => selectCategory(cat.id));
      categoriesListEl.appendChild(btn);
    });
  }

  function selectCategory(catId) {
    activeCategory = catId;
    renderCategories();
    updateTotalFactsBadge();
    goToNextFact();
  }

  // --- VARNO PRIDOBIVANJE SLIK S ČASOVNO OMEJITVIJO ---
  async function fetchWithTimeout(url, timeoutMs = 6000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchWikiCandidates(topic) {
    const candidates = [];

    // 1. Wikipedia REST v1 (preverjena standardna sličica brez 429 omejitev)
    try {
      const restUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
        topic
      )}`;
      const res = await fetchWithTimeout(restUrl, 6000);
      if (res.ok) {
        const data = await res.json();
        if (data?.thumbnail?.source) {
          candidates.push({
            url: data.thumbnail.source,
            credit: "📷 Slika: Wikipedia / Wikimedia Commons"
          });
        }
        if (data?.originalimage?.source) {
          candidates.push({
            url: data.originalimage.source,
            credit: "📷 Slika: Wikipedia / Wikimedia Commons"
          });
        }
      }
    } catch (e) {}

    // 2. Rezerva: Action API s standardno velikostjo 500 px
    if (candidates.length === 0) {
      try {
        const actionUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail&pithumbsize=500&redirects=1&format=json&origin=*&titles=${encodeURIComponent(
          topic
        )}`;
        const res = await fetchWithTimeout(actionUrl, 6000);
        if (res.ok) {
          const data = await res.json();
          const pages = data?.query?.pages;
          const firstPage = pages ? Object.values(pages)[0] : null;
          if (firstPage?.thumbnail?.source) {
            candidates.push({
              url: firstPage.thumbnail.source,
              credit: "📷 Slika: Wikipedia / Wikimedia Commons"
            });
          }
        }
      } catch (e) {}
    }

    return candidates;
  }

  async function fetchNasaCandidates(query) {
    try {
      const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(
        query
      )}&media_type=image`;
      const res = await fetchWithTimeout(url, 6000);
      if (!res.ok) return [];
      const data = await res.json();
      const items = data?.collection?.items;
      if (!items || items.length === 0) return [];
      const results = [];
      for (const item of items) {
        const link = item?.links?.find((l) => l.render === "image" && l.href);
        if (link) {
          results.push({
            url: link.href,
            credit: "📷 Slika: NASA Image Library"
          });
          if (results.length >= 2) break;
        }
      }
      return results;
    } catch (e) {
      return [];
    }
  }

  function tryImageCandidates(candidates, idx, catName, requestId, cacheKey) {
    if (requestId !== currentFactRequestId) return;

    if (!candidates || idx >= candidates.length) {
      showFallbackIllustration(catName);
      return;
    }

    const item = candidates[idx];

    factImageEl.onload = () => {
      if (requestId !== currentFactRequestId) return;
      imageCache.set(cacheKey, item);
      imageLoaderEl.classList.add("hidden");
      fallbackEl.classList.add("hidden");
      factImageEl.classList.remove("hidden");
      imageCreditEl.textContent = item.credit;
    };

    factImageEl.onerror = () => {
      if (requestId !== currentFactRequestId) return;
      tryImageCandidates(candidates, idx + 1, catName, requestId, cacheKey);
    };

    factImageEl.src = item.url;
  }

  async function loadFactImage(fact, catObj, requestId) {
    fallbackEl.innerHTML = catObj.svg;

    const cacheKey = fact.id;
    if (imageCache.has(cacheKey)) {
      const cached = imageCache.get(cacheKey);
      tryImageCandidates([cached], 0, catObj.name, requestId, cacheKey);
      return;
    }

    factImageEl.classList.add("hidden");
    fallbackEl.classList.add("hidden");
    imageLoaderEl.classList.remove("hidden");
    imageCreditEl.textContent = "Nalagam fotografijo ...";

    let candidates = [];

    if (fact.nasaQuery) {
      const nasaList = await fetchNasaCandidates(fact.nasaQuery);
      candidates = candidates.concat(nasaList);
    }

    if (fact.wikiTopic) {
      const wikiList = await fetchWikiCandidates(fact.wikiTopic);
      candidates = candidates.concat(wikiList);
    }

    if (requestId !== currentFactRequestId) return;

    tryImageCandidates(candidates, 0, catObj.name, requestId, cacheKey);
  }

  function showFallbackIllustration(catName = "Zanimivko") {
    imageLoaderEl.classList.add("hidden");
    factImageEl.classList.add("hidden");
    fallbackEl.classList.remove("hidden");
    imageCreditEl.textContent = `🎨 Ilustracija: ${catName}`;
  }

  // --- PRIKAZ DEJSTVA ---
  function renderFact(fact) {
    currentFactRequestId += 1;
    const reqId = currentFactRequestId;

    const catObj = getCategoryById(fact.category);

    document.documentElement.style.setProperty("--cat-color", catObj.color);
    document.documentElement.style.setProperty("--cat-bg", catObj.bg);

    factBadgeEl.textContent = `${catObj.emoji} ${catObj.name}`;
    factTitleEl.textContent = fact.title;
    factTextEl.textContent = fact.text;
    factImageEl.alt = fact.title;

    factSourceLinkEl.textContent = `${fact.sourceName} ↗`;
    factSourceLinkEl.href = fact.sourceUrl;

    factProgressEl.textContent = `⭐ Odkrito: ${discoveredCount}`;

    btnPrev.disabled = historyIndex <= 0;

    factCardEl.classList.remove("animating");
    void factCardEl.offsetWidth;
    factCardEl.classList.add("animating");

    loadFactImage(fact, catObj, reqId);
  }

  function goToNextFact() {
    if (historyIndex < history.length - 1) {
      historyIndex += 1;
      renderFact(history[historyIndex]);
      return;
    }

    const nextFact = drawNextFactForCategory(activeCategory);
    history.push(nextFact);
    historyIndex = history.length - 1;
    discoveredCount += 1;
    renderFact(nextFact);
  }

  function goToPrevFact() {
    if (historyIndex > 0) {
      historyIndex -= 1;
      renderFact(history[historyIndex]);
    }
  }

  // --- DOGODKI ---
  btnNext.addEventListener("click", goToNextFact);
  btnPrev.addEventListener("click", goToPrevFact);

  btnUppercase.addEventListener("click", () => {
    isUppercase = !isUppercase;
    localStorage.setItem("zanimivko_upper", String(isUppercase));
    applySettings();
  });

  btnTheme.addEventListener("click", () => {
    isDarkMode = !isDarkMode;
    localStorage.setItem("zanimivko_dark", String(isDarkMode));
    applySettings();
  });

  btnFontUp.addEventListener("click", () => {
    if (fontLevel < FONT_LEVELS.length - 1) {
      fontLevel += 1;
      localStorage.setItem("zanimivko_font", String(fontLevel));
      applySettings();
    }
  });

  btnFontDown.addEventListener("click", () => {
    if (fontLevel > 0) {
      fontLevel -= 1;
      localStorage.setItem("zanimivko_font", String(fontLevel));
      applySettings();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goToNextFact();
    if (e.key === "ArrowLeft") goToPrevFact();
  });

  // Podpora za poteg s prstom (swipe)
  let touchStartX = 0;
  let touchStartY = 0;

  factCardEl.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    },
    { passive: true }
  );

  factCardEl.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      const dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) {
          goToNextFact();
        } else {
          goToPrevFact();
        }
      }
    },
    { passive: true }
  );

  // Zagon aplikacije
  applySettings();
  renderCategories();
  updateTotalFactsBadge();
  goToNextFact();
})();
