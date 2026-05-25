// 星塵奧秘 · 互動塔羅牌占卜 - 核心應用程式邏輯

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. 初始化與全域變數 ---
  let selectedCategory = "綜合";
  let selectedSpread = "single"; // "single" 或 "three"
  let currentQuestion = "";
  let drawnCards = []; // 儲存當前抽取的卡牌與正逆位 {card, isReversed, slotIndex}
  let activeTab = "divination-tab";
  let historyData = JSON.parse(localStorage.getItem("tarot_history")) || [];

  // 觸覺震動回饋輔助函數 (支援 Android Chrome/PWA 震動，iOS Safari 靜默失效不報錯)
  function triggerHaptic(pattern) {
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch (e) {
        console.warn('Vibration API error:', e);
      }
    }
  }

  // DOM 元素選取
  const questionInput = document.getElementById("question-input");
  const categoryBox = document.getElementById("category-box");
  const spreadBox = document.getElementById("spread-box");
  const startRitualBtn = document.getElementById("start-ritual-btn");
  
  const setupView = document.getElementById("setup-view");
  const tableView = document.getElementById("table-view");
  const resultView = document.getElementById("result-view");
  
  const deckPile = document.getElementById("deck-pile");
  const slotsContainer = document.getElementById("slots-container");
  const displayQuestion = document.getElementById("display-question");
  const ritualStatus = document.getElementById("ritual-status");
  const tableActions = document.getElementById("table-actions");
  
  const cardsDetailGrid = document.getElementById("cards-detail-grid");
  const aiSummaryText = document.getElementById("ai-summary-text");
  
  const saveReadingBtn = document.getElementById("save-reading-btn");
  const newReadingBtn = document.getElementById("new-reading-btn");
  const restartSetupBtn = document.getElementById("restart-setup-btn");
  
  // 導覽標籤與分頁
  const navTabs = document.querySelectorAll(".nav-tab");
  const tabContents = document.querySelectorAll(".tab-content");
  
  // 百科全書元素
  const librarySearch = document.getElementById("library-search");
  const libraryFilterTags = document.getElementById("library-filter-tags");
  const libraryGrid = document.getElementById("library-grid");
  
  // 歷史紀錄元素
  const historyList = document.getElementById("history-list");
  const clearHistoryBtn = document.getElementById("clear-history-btn");
  
  // 彈出視窗 Modal
  const cardModal = document.getElementById("card-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const cardStyleSelect = document.getElementById("card-style-select");

  // 使用說明 Modal 元素
  const instructionsModal = document.getElementById("instructions-modal");
  const showInstructionsBtn = document.getElementById("show-instructions-btn");
  const instructionsCloseBtn = document.getElementById("instructions-close-btn");

  // SVG 範本定義 (用於動態渲染牌背與牌面插畫)
  const SVG_TEMPLATES = {
    back: `
      <svg viewBox="0 0 100 130" width="100%" height="100%" class="svg-back-pattern">
        <rect width="100" height="130" fill="#0b0c16" rx="8"/>
        <rect x="4" y="4" width="92" height="122" fill="none" stroke="rgba(212,175,55,0.4)" stroke-width="1.2" rx="6"/>
        <rect x="7" y="7" width="86" height="116" fill="none" stroke="rgba(212,175,55,0.2)" stroke-width="0.5" rx="5" stroke-dasharray="2 2"/>
        <circle cx="50" cy="65" r="28" fill="none" stroke="rgba(212,175,55,0.25)" stroke-width="1"/>
        <circle cx="50" cy="65" r="22" fill="none" stroke="rgba(212,175,55,0.4)" stroke-width="0.8" stroke-dasharray="4 3"/>
        <line x1="15" y1="30" x2="85" y2="100" stroke="rgba(212,175,55,0.25)" stroke-width="0.8"/>
        <line x1="85" y1="30" x2="15" y2="100" stroke="rgba(212,175,55,0.25)" stroke-width="0.8"/>
        <line x1="50" y1="12" x2="50" y2="118" stroke="rgba(212,175,55,0.2)" stroke-width="0.8"/>
        <line x1="12" y1="65" x2="88" y2="65" stroke="rgba(212,175,55,0.2)" stroke-width="0.8"/>
        <!-- 核心星盤圖騰 -->
        <circle cx="50" cy="65" r="14" fill="#080911" stroke="var(--gold-primary)" stroke-width="1"/>
        <polygon points="50,47 53,57 63,54 56,61 62,69 52,67 50,77 48,67 38,69 44,61 37,54 47,57" fill="var(--gold-primary)"/>
        <circle cx="50" cy="65" r="4" fill="#0b0c16"/>
        <!-- 四角星點 -->
        <circle cx="20" cy="20" r="1.5" fill="var(--gold-glow)"/>
        <circle cx="80" cy="20" r="1.5" fill="var(--gold-glow)"/>
        <circle cx="20" cy="110" r="1.5" fill="var(--gold-glow)"/>
        <circle cx="80" cy="110" r="1.5" fill="var(--gold-glow)"/>
      </svg>
    `,
    major: `
      <svg viewBox="0 0 100 130" width="100%" height="100%" class="svg-element-art">
        <circle cx="50" cy="65" r="28" fill="none" stroke="rgba(212,175,55,0.15)" stroke-width="1"/>
        <circle cx="50" cy="65" r="20" fill="none" stroke="rgba(212,175,55,0.3)" stroke-width="1" stroke-dasharray="3 3"/>
        <path d="M 40,48 A 20,20 0 0,0 60,82 A 16,16 0 0,1 40,48 Z" fill="var(--gold-primary)" opacity="0.8"/>
        <!-- 神秘之眼 -->
        <path d="M 32,65 Q 50,48 68,65 Q 50,82 32,65 Z" fill="none" stroke="var(--gold-glow)" stroke-width="1.5"/>
        <circle cx="50" cy="65" r="6" fill="var(--gold-glow)"/>
        <circle cx="50" cy="65" r="2.5" fill="#000"/>
        <!-- 點綴小星 -->
        <polygon points="50,22 52,28 58,28 53,31 55,37 50,34 45,37 47,31 42,28 48,28" fill="#fff"/>
        <polygon points="26,88 27,91 30,91 28,93 29,96 26,94 23,96 24,93 22,91 25,91" fill="#fff" opacity="0.6"/>
        <polygon points="74,88 75,91 78,91 76,93 77,96 74,94 71,96 72,93 70,91 73,91" fill="#fff" opacity="0.6"/>
      </svg>
    `,
    wands: `
      <svg viewBox="0 0 100 130" width="100%" height="100%" class="svg-element-art">
        <circle cx="50" cy="65" r="25" fill="none" stroke="rgba(249,115,22,0.2)" stroke-width="1"/>
        <!-- 權杖主體 -->
        <line x1="30" y1="100" x2="70" y2="30" stroke="var(--gold-primary)" stroke-width="3" stroke-linecap="round"/>
        <line x1="70" y1="100" x2="30" y2="30" stroke="rgba(212,175,55,0.4)" stroke-width="2" stroke-linecap="round"/>
        <!-- 火焰效果 -->
        <path d="M 50,30 C 58,45 50,65 50,65 C 50,65 42,45 50,30 Z" fill="#ef4444" opacity="0.8"/>
        <path d="M 50,38 C 55,48 50,60 50,60 C 50,60 45,48 50,38 Z" fill="#f97316"/>
        <path d="M 50,46 C 52,53 50,60 50,60 C 50,60 48,53 50,46 Z" fill="#eab308"/>
        <!-- 火花粒子 -->
        <circle cx="28" cy="40" r="1.5" fill="#f97316"/>
        <circle cx="72" cy="90" r="2" fill="#ef4444"/>
        <circle cx="75" cy="45" r="1.5" fill="#eab308"/>
        <circle cx="25" cy="85" r="2" fill="#f97316"/>
      </svg>
    `,
    cups: `
      <svg viewBox="0 0 100 130" width="100%" height="100%" class="svg-element-art">
        <circle cx="50" cy="65" r="25" fill="none" stroke="rgba(16,185,129,0.2)" stroke-width="1"/>
        <!-- 聖杯 -->
        <path d="M 33,45 C 33,65 67,65 67,45 Z" fill="none" stroke="var(--gold-primary)" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="50" y1="57" x2="50" y2="85" stroke="var(--gold-primary)" stroke-width="3"/>
        <path d="M 38,85 L 62,85" stroke="var(--gold-primary)" stroke-width="3" stroke-linecap="round"/>
        <!-- 溢出的泉水 -->
        <path d="M 50,22 Q 54,34 50,42 Q 46,34 50,22 Z" fill="#38bdf8" opacity="0.8"/>
        <path d="M 38,45 C 44,50 56,50 62,45" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
        <path d="M 30,38 C 35,42 42,32 50,38 C 58,32 65,42 70,38" fill="none" stroke="rgba(56,189,248,0.4)" stroke-width="1"/>
      </svg>
    `,
    swords: `
      <svg viewBox="0 0 100 130" width="100%" height="100%" class="svg-element-art">
        <circle cx="50" cy="65" r="25" fill="none" stroke="rgba(59,130,246,0.2)" stroke-width="1"/>
        <!-- 寶劍 -->
        <line x1="50" y1="20" x2="50" y2="88" stroke="#f4f4f7" stroke-width="3.5" stroke-linecap="round"/>
        <!-- 劍格與劍柄 -->
        <line x1="36" y1="84" x2="64" y2="84" stroke="var(--gold-primary)" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="50" y1="84" x2="50" y2="102" stroke="var(--gold-primary)" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="105" r="3.5" fill="var(--gold-primary)"/>
        <!-- 氣流線條 -->
        <path d="M 28,45 C 38,35 44,55 50,55 C 56,55 62,35 72,45" fill="none" stroke="rgba(212,175,55,0.4)" stroke-width="1.2"/>
        <path d="M 24,65 C 36,55 42,75 50,75 C 58,75 64,55 76,65" fill="none" stroke="rgba(212,175,55,0.25)" stroke-width="1.2"/>
      </svg>
    `,
    pentacles: `
      <svg viewBox="0 0 100 130" width="100%" height="100%" class="svg-element-art">
        <circle cx="50" cy="65" r="25" fill="none" stroke="rgba(20,184,166,0.2)" stroke-width="1"/>
        <!-- 金幣星盤 -->
        <circle cx="50" cy="65" r="22" fill="#0f172a" stroke="var(--gold-primary)" stroke-width="2.5"/>
        <polygon points="50,47 54,58 66,58 57,65 61,76 50,70 39,76 43,65 34,58 46,58" fill="none" stroke="var(--gold-primary)" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="50" cy="65" r="4" fill="none" stroke="var(--gold-primary)" stroke-width="1"/>
        <!-- 綠葉與蔓藤（象徵物質豐饒的土元素） -->
        <path d="M 20,95 Q 32,88 38,98" fill="none" stroke="rgba(212,175,55,0.4)" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M 80,95 Q 68,88 62,98" fill="none" stroke="rgba(212,175,55,0.4)" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
    `
  };

  // --- 2. 互動式 Canvas 星空粒子系統 ---
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");

  let stars = [];
  let mouseParticles = [];
  const maxStars = 120;
  
  let mouse = { x: null, y: null };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // 初始化靜態星空粒子
  for (let i = 0; i < maxStars; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.2,
      opacity: Math.random(),
      speed: Math.random() * 0.05 + 0.01,
      fadeDir: Math.random() > 0.5 ? 1 : -1,
      color: Math.random() > 0.7 ? "#f3e5ab" : "#f4f4f7" // 金色或白光
    });
  }

  // 監聽滑鼠移動以產生金粉特效 (Magic Stardust)
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    
    // 每滑動一次，低機率產生多個粒子
    if (Math.random() < 0.3) {
      mouseParticles.push({
        x: mouse.x,
        y: mouse.y,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5 - Math.random() * 0.5, // 輕微向上飄飄
        radius: Math.random() * 2 + 0.5,
        color: Math.random() > 0.4 ? "rgba(243, 229, 171, " : "rgba(139, 92, 246, ", // 金色或紫色
        alpha: 1.0,
        decay: Math.random() * 0.015 + 0.008
      });
    }
  });

  // 畫粒子動畫循環
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. 繪製背景繁星
    stars.forEach(star => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      
      // 星星微光閃爍
      star.opacity += star.speed * star.fadeDir;
      if (star.opacity >= 1.0) {
        star.opacity = 1.0;
        star.fadeDir = -1;
      } else if (star.opacity <= 0.1) {
        star.opacity = 0.1;
        star.fadeDir = 1;
      }
      
      ctx.globalAlpha = star.opacity;
      ctx.fill();
    });

    // 2. 繪製滑鼠金粉粒子
    ctx.globalAlpha = 1.0;
    for (let i = mouseParticles.length - 1; i >= 0; i--) {
      const p = mouseParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        mouseParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ")";
      ctx.fill();
    }

    requestAnimationFrame(animateParticles);
  }
  
  // 啟動 Canvas 粒子系統
  animateParticles();

  // --- 3. 導覽標籤切換邏輯 ---
  navTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetTab = tab.getAttribute("data-tab");
      switchTab(targetTab);
    });
  });

  function switchTab(tabId) {
    activeTab = tabId;
    navTabs.forEach(t => {
      if (t.getAttribute("data-tab") === tabId) {
        t.classList.add("active");
      } else {
        t.classList.remove("active");
      }
    });

    tabContents.forEach(content => {
      if (content.getAttribute("id") === tabId) {
        content.classList.add("active");
      } else {
        content.classList.remove("active");
      }
    });

    // 若切換到百科，初始化或渲染
    if (tabId === "library-tab") {
      renderLibrary();
    }
    // 若切換到歷史，渲染歷史清單
    if (tabId === "history-tab") {
      renderHistory();
    }

  }

  // --- 4. 占卜前設定互動 (Category & Spread selectors) ---
  // 問題類別按鈕切換
  const tags = categoryBox.querySelectorAll(".category-tag");
  tags.forEach(tag => {
    tag.addEventListener("click", () => {
      tags.forEach(t => t.classList.remove("active"));
      tag.classList.add("active");
      selectedCategory = tag.getAttribute("data-category");
    });
  });

  // 牌陣按鈕切換
  const options = spreadBox.querySelectorAll(".spread-option");
  options.forEach(opt => {
    opt.addEventListener("click", () => {
      options.forEach(o => o.classList.remove("active"));
      opt.classList.add("active");
      selectedSpread = opt.getAttribute("data-spread");
    });
  });

  // --- 5. 占卜儀式核心流程 ---

  // 開啟占卜儀式按鈕
  startRitualBtn.addEventListener("click", () => {
    currentQuestion = questionInput.value.trim();
    if (!currentQuestion) {
      alert("請輸入您心中想問的問題，以便獲得精確的心靈指引。");
      questionInput.focus();
      return;
    }

    // 初始化狀態
    drawnCards = [];
    setupView.style.display = "none";
    tableView.style.display = "flex";
    resultView.style.display = "none";
    slotsContainer.style.display = "none";
    tableActions.style.display = "none";



    displayQuestion.textContent = `問題範疇：【${selectedCategory}】 · 「${currentQuestion}」`;
    ritualStatus.textContent = "請點擊中央牌堆進行「洗牌」仪式，讓您的心靈與牌堆產生連結";
    
    // 初始化洗牌牌堆
    initDeckPile();
  });

  // 放棄占卜，返回設定頁
  restartSetupBtn.addEventListener("click", resetToSetup);
  newReadingBtn.addEventListener("click", resetToSetup);

  function resetToSetup() {
    setupView.style.display = "block";
    tableView.style.display = "none";
    resultView.style.display = "none";
    questionInput.value = "";
    drawnCards = [];

  }

  // 初始化牌堆 (堆疊 7 張牌建立視覺牌堆)
  function initDeckPile() {
    deckPile.innerHTML = "";
    deckPile.style.display = "block";
    deckPile.className = "deck-pile"; // 清除任何剩餘動畫類
    
    for (let i = 0; i < 7; i++) {
      const card = document.createElement("div");
      card.className = "deck-card";
      card.style.transform = `translate(${-i * 1.5}px, ${-i * 1.5}px)`;
      card.style.zIndex = i;
      card.innerHTML = SVG_TEMPLATES.back;
      deckPile.appendChild(card);
    }

    // 點擊牌堆觸發洗牌
    deckPile.onclick = startShuffling;
  }

  // 洗牌動畫
  function startShuffling() {
    deckPile.onclick = null; // 防重複點擊
    deckPile.classList.add("shuffling");
    ritualStatus.textContent = "星辰能量洗牌中，請在心中持續默念您的問題...";

    // 觸發洗牌觸覺震動回饋 (約 2.5 秒明暗起伏脈衝)
    triggerHaptic([60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60, 120, 60]);

    setTimeout(() => {
      deckPile.classList.remove("shuffling");
      deckPile.style.display = "none"; // 隱藏牌堆
      ritualStatus.textContent = "洗牌完成！請點選下方牌陣的虛線方框，依序進行發牌與解牌";
      
      // 顯示牌陣插槽
      setupSlots();
    }, 2500); // 洗牌動畫持續 2.5 秒
  }

  // 設定並渲染牌陣插槽
  function setupSlots() {
    slotsContainer.innerHTML = "";
    slotsContainer.style.display = "flex";
    tableActions.style.display = "flex";

    const slotLabels = {
      single: [{ label: "啟示與答案", index: 0 }],
      three: [
        { label: "過去 (前因與基礎)", index: 0 },
        { label: "現在 (現狀與挑戰)", index: 1 },
        { label: "未來 (趨勢與結果)", index: 2 }
      ]
    };

    const currentSlots = slotLabels[selectedSpread];
    
    currentSlots.forEach(slotInfo => {
      const slotElement = document.createElement("div");
      slotElement.className = "slot";
      slotElement.id = `slot-${slotInfo.index}`;
      slotElement.setAttribute("data-index", slotInfo.index);
      
      slotElement.innerHTML = `
        <span style="font-size: 1.8rem; color: rgba(212,175,55,0.25);">✨</span>
        <span class="slot-label">${slotInfo.label}</span>
      `;
      
      // 點擊插槽抽牌
      slotElement.onclick = () => drawCardToSlot(slotInfo.index);
      
      slotsContainer.appendChild(slotElement);
    });
  }

  // 點擊發牌到對應的插槽
  function drawCardToSlot(slotIndex) {
    const slotElement = document.getElementById(`slot-${slotIndex}`);
    if (!slotElement || slotElement.classList.contains("occupied")) return;

    slotElement.onclick = null; // 防重複抽
    slotElement.classList.add("occupied");

    // 觸發發牌觸覺震動 (20ms 輕微點按感)
    triggerHaptic(20);

    // 隨機選出一張未曾選取的卡牌
    let randomCard;
    do {
      const randIdx = Math.floor(Math.random() * window.tarotCards.length);
      randomCard = window.tarotCards[randIdx];
    } while (drawnCards.some(item => item.card.id === randomCard.id));

    // 50% 機率正位，50% 逆位
    const isReversed = Math.random() < 0.5;

    // 將抽到的牌計入當前狀態
    const drawItem = { card: randomCard, isReversed, slotIndex };
    drawnCards.push(drawItem);

    // 渲染卡牌 HTML 並放入插槽中
    const cardHTML = renderCardElement(randomCard, isReversed);
    slotElement.innerHTML = cardHTML;
    
    // 取得剛剛渲染出來的卡牌元件
    const cardEl = slotElement.querySelector(".tarot-card");
    
    // 先加 dealing 類使發牌初始縮小
    cardEl.classList.add("dealing");

    // 設定延遲飛入動畫
    setTimeout(() => {
      cardEl.classList.remove("dealing"); // 飛入就定位
    }, 50);

    // 點擊翻牌
    cardEl.onclick = (e) => {
      e.stopPropagation();
      flipCard(cardEl, drawItem);
    };

    // 更改提示
    const totalToDraw = selectedSpread === "single" ? 1 : 3;
    if (drawnCards.length < totalToDraw) {
      ritualStatus.textContent = "已發牌，請點選其餘虛線框抽牌，或點擊牌背翻牌...";
    } else {
      ritualStatus.textContent = "所有牌陣均已就定位！請點擊牌背將卡牌「翻開」，以顯露星宿指引";
    }
  }

  // 翻轉卡牌 (3D 翻轉)
  function flipCard(cardEl, drawItem) {
    if (cardEl.classList.contains("flipped")) {
      // 若已翻開，點選單一卡牌可直接彈出百科詳情說明
      openCardModal(drawItem.card);
      return;
    }

    cardEl.classList.add("flipped");
    
    // 觸發翻牌觸覺震動 (40ms 清脆點按反饋)
    triggerHaptic(40);
    
    // 檢查是否所有抽出的牌都已翻開
    const totalToDraw = selectedSpread === "single" ? 1 : 3;
    const flippedCount = slotsContainer.querySelectorAll(".tarot-card.flipped").length;
    
    if (flippedCount === totalToDraw) {
      ritualStatus.textContent = "所有命運之門已開啟！正在為您生成深度的星塵解牌報告...";
      
      // 延遲一段時間平滑顯露解牌報告
      setTimeout(() => {
        generateReadingReport();
      }, 1500);
    }
  }

  // 取得卡牌圖片網址的輔助函數 (100% 本地載入以支援 PWA 離線使用)
  function getCardImageUrl(card) {
    if (card.type === "major") {
      const numStr = String(card.number).padStart(2, "0");
      return `pic/maj${numStr}.jpg`;
    } else {
      const suitPrefixMap = { wands: "wands", cups: "cups", swords: "swords", pentacles: "pents" };
      const prefix = suitPrefixMap[card.suit];
      const numStr = String(card.number).padStart(2, "0");
      return `pic/${prefix}${numStr}.jpg`;
    }
  }

  // 繪製卡牌 HTML (3D 卡牌元件)
  function renderCardElement(card, isReversed) {
    const orientationClass = isReversed ? "reversed" : "";
    const currentStyle = cardStyleSelect ? cardStyleSelect.value : "classic"; // 預設經典偉特

    if (currentStyle === "classic") {
      // 經典風格：全幅原圖呈現，真實還原卡牌，無任何疊加 HTML 文字干擾
      const imgUrl = getCardImageUrl(card);
      return `
        <div class="tarot-card ${orientationClass}">
          <!-- 3D 牌背 -->
          <div class="card-face card-back">
            ${SVG_TEMPLATES.back}
          </div>
          <!-- 3D 牌面 (經典全版面原圖樣式) -->
          <div class="card-face card-front classic-card-front">
            <img src="${imgUrl}" alt="${card.name}" style="width: 100%; height: 100%; object-fit: cover; display: block;" loading="lazy">
          </div>
        </div>
      `;
    }

    // 原有極簡 SVG 風格
    let suitClass = "major-card";
    let elementText = "風元素";
    let astrologyText = card.astrology || "";

    if (card.type === "minor") {
      suitClass = `${card.suit}-card`;
      const elementsMap = { wands: "火元素", cups: "水元素", swords: "風元素", pentacles: "地元素" };
      elementText = elementsMap[card.suit];
    } else {
      const majorElements = { water: "水元素", fire: "火元素", earth: "地元素", air: "風元素" };
      elementText = majorElements[card.element] || "以太元素";
    }

    const isMajor = card.type === "major";
    const cardArtContent = SVG_TEMPLATES[isMajor ? "major" : card.suit];

    return `
      <div class="tarot-card ${orientationClass}">
        <!-- 3D 牌背 -->
        <div class="card-face card-back">
          ${SVG_TEMPLATES.back}
        </div>
        <!-- 3D 牌面 -->
        <div class="card-face card-front ${suitClass}">
          <div class="card-border-frame"></div>
          <div class="card-front-content">
            <!-- 頂部資訊 -->
            <div class="card-header-info">
              <span class="card-num">${isMajor ? `· ${card.romanNumber} ·` : card.romanNumber}</span>
              <h4 class="card-name-tw">${card.name}</h4>
              <p class="card-name-en">${card.englishName}</p>
            </div>
            
            <!-- 中央插圖或圖片 -->
            <div class="card-art-container">
              ${cardArtContent}
            </div>
            
            <!-- 底部占星標籤 -->
            <div class="card-footer-info">
              <div class="card-element-tag">✨ ${elementText}</div>
              <div>${astrologyText}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // 產生白話解牌與日常建議的輔助函數
  function generateColloquialAnalysis(card, isReversed, cat) {
    const elementsMap = { 
      fire: { name: "火元素", desc: "代表熱情、直覺、行動力與開創，像一團燃燒的火焰。" },
      wands: { name: "火元素", desc: "代表熱情、直覺、行動力與開創，像一團燃燒的火焰。" },
      water: { name: "水元素", desc: "代表情感、直覺、人際感受與療癒，像溫柔流動的水波。" },
      cups: { name: "水元素", desc: "代表情感、直覺、人際感受與療癒，像溫柔流動的水波。" },
      air: { name: "風元素", desc: "代表理性、思考、溝通與決策，像無形且敏銳的氣流。" },
      swords: { name: "風元素", desc: "代表理性、思考、溝通與決策，像無形且敏銳的氣流。" },
      earth: { name: "地元素", desc: "代表物質、金錢、工作、穩定與耕耘，像堅實沉穩的大地。" },
      pentacles: { name: "地元素", desc: "代表物質、金錢、工作、穩定與耕耘，像堅實沉穩的大地。" }
    };
    
    const el = card.type === "major" ? card.element : card.suit;
    const elInfo = elementsMap[el] || { name: "以太元素", desc: "象徵超越物質的靈性能量。" };
    
    const keywords = isReversed ? card.reversedKeywords : card.uprightKeywords;
    const kwStr = keywords.slice(0, 3).join('、');
    const name = card.name;
    const orientation = isReversed ? "逆位" : "正位";
    const title = `${name} (${orientation})`;

    let situation = "";
    let advice = "";
    let todoList = [];

    if (cat === "愛情") {
      if (!isReversed) {
        situation = `感情上，這張正位的「${name}」預示著【${kwStr}】的和諧狀態。代表你目前的感情氛圍非常溫暖，或是即將迎來充滿真誠與信任的良性互動。`;
        
        // 針對不同元素的客製建議
        if (el === "water" || el === "cups") {
          advice = `目前你和對方的感情基礎非常深厚，或是你的感性天賦正處於巔峰。請放心地把心中的溫柔展現出來，多用體貼的舉動去溫暖對方。如果是單身，多相信你的第一直覺，近期在溫馨的場所（如老友聚會、溫馨咖啡廳）很容易遇見有默契的對象。`;
          todoList = [
            "給在乎的人或伴侶送上一句窩心的問候，或者手寫一張小卡片。",
            "花10分鐘做一次心靈冥想，洗去情緒中的雜質，回歸平靜。",
            "單身者試著在社交軟體上多展現自己溫暖感性的一面，不用刻意裝高冷。"
          ];
        } else if (el === "fire" || el === "wands") {
          advice = `感情上此時充滿了火熱的動力與熱情！這代表你們的關係充滿新鮮感，或是你此時非常有勇氣去追求愛。建議你保持這種活潑大方的能量，勇敢把愛意表達出來，但也要稍微注意不要太過強勢，多給對方一些表達意見的空間。`;
          todoList = [
            "主動規劃一次充滿活力與新鮮感的戶外約會（如看夜景、爬山或去遊樂園）。",
            "向喜歡的人真誠且直白地讚美一個他平時不太被注意的優點。",
            "給彼此買杯下午茶甜點，用甜蜜的驚喜來點燃生活的火花。"
          ];
        } else if (el === "air" || el === "swords") {
          advice = `此時雙方在溝通與理性層面非常起合。這是一張鼓勵「聊得來」的牌。建議多跟對方聊聊你內心的想法、未來的規劃或是一些哲學觀點，知性的碰撞會讓感情昇華。單身者容易在知性場所（如講座、讀書會或商務合作）吸引到聊得來的聰明對象。`;
          todoList = [
            "主動找對方聊一個稍有深度的話題，比如：『你最嚮往哪種生活方式？』",
            "閱讀一本跟溝通或兩性相處有關的書，並記錄下一個有用的觀點。",
            "試著用最清晰且不帶情緒的語氣，表達一次你最近心裡微小的顧慮。"
          ];
        } else { // earth or pentacles
          advice = `你們的關係非常踏實且穩定，正朝著承諾與共同生活的方向前進。這張牌顯示此時的愛是表現在生活細節與物質保障上的。建議多做一些務實的打算，例如一起做飯、整理家裡或商討理財計畫，這會讓彼此感受到無比的安全感。`;
          todoList = [
            "今天一起吃一頓家常飯，或者親手為對方沖一杯咖啡、泡一壺茶。",
            "安排一次跟伴侶或家人的大掃除，透過整理居家環境來穩固感情風水。",
            "如果是單身，這段時間請多注重理財與個人生活品質，穩健的你會很迷人。"
          ];
        }
      } else {
        situation = `感情上，這張逆位的「${name}」暗示了【${kwStr}】的阻礙。此時感情能量有些失衡，你可能正面臨溝通上的誤會、隱藏的焦慮，或者對關係的未來方向感到迷茫。`;
        
        if (el === "water" || el === "cups") {
          advice = `你最近的情緒波動可能稍微有點大，容易因為一些小細節而胡思亂想，或者在感情中感到壓抑、受傷。占卜師建議你：**「先好好擁抱自己的脆弱，別急著跟對方討說法。」** 給彼此一點冷靜的空間，不要在情緒高漲時下決定。`;
          todoList = [
            "情緒上頭時，深呼吸三次，暫時轉移注意力 15 分鐘（如去洗個臉或喝杯熱水）。",
            "寫日記：把心裡的委屈和不安毫無保留地寫下來，寫完後深呼吸放鬆。",
            "對自己說：『他的行為不代表我不夠好，我先好好愛自己。』"
          ];
        } else if (el === "fire" || el === "wands") {
          advice = `關係中最近可能有些缺乏熱情、倦怠，或者是某一方的脾氣顯得有些急躁、控制慾太強。建議你最近在相處上收斂一下「凡事都要爭個對錯」的衝勁。退一步海闊天空，少說一句挑釁的話，感情的火花需要時間才能重新點燃。`;
          todoList = [
            "推掉一個近期讓你覺得很疲憊的約會，待在家裡好好睡一覺。",
            "如果最近跟對方有爭吵，主動遞出一杯熱茶或分享零食，作為無聲的和解暗示。",
            "今天完全不做任何可能引發爭論的指責，把注意力放在對方的優點上。"
          ];
        } else if (el === "air" || el === "swords") {
          advice = `感情上可能出現了冷戰、言詞過於犀利傷人，或是胡思亂想導致的信任危機。逆位的風元素提醒你：**「別把話說得太死，也不要過度腦補對方的動機。」** 很多時候只是誤會，請以客觀的事實為依據，找個時間溫和地把話說開。`;
          todoList = [
            "今天絕對不跟對方發酸言酸語，或是傳容易引起誤解的短訊息。",
            "如果對對方有疑慮，直接用平直且不帶指責的語氣問：『你剛剛那樣做，是發生了什麼事嗎？』",
            "晚上睡前做一次大腦放空冥想，不讓腦中的碎碎念影響睡眠。"
          ];
        } else { // earth or pentacles
          advice = `關係可能顯得有些沉悶、過於物質化，或是面臨現實生活（如財務、房租或家庭工作）的沉重壓力。逆位的地元素建議你：**「別讓生活的瑣碎壓垮了浪漫。」** 雖然現實很重要，但也要給生活來點儀式感，找回最初心動的感覺。`;
          todoList = [
            "即使預算有限，今晚也給自己或伴侶點一支蠟燭或買束花，製造一點生活情調。",
            "停止為錢的事情碎碎念或抱怨對方，改為一起寫下一個簡單的節流小計畫。",
            "今天暫時把工作或家庭雜務丟在一邊，抱抱彼此，專注陪伴 20 分鐘。"
          ];
        }
      }
    } else if (cat === "事業") {
      if (!isReversed) {
        situation = `在工作與學業上，這張正位的「${name}」象徵著【${kwStr}】的良好階段。這張牌顯示你的規劃、專業能力或執行力正在穩健發揮，是展現實力的好時機。`;
        
        if (el === "fire" || el === "wands") {
          advice = `此時你正處於能量飽滿、衝勁十足的時期。這是一個非常適合開創、提案、主動爭取新專案的黃金時刻。占卜師給你的建議是：**「相信你的直覺，大膽主動出擊！」** 你的熱情和說服力會感染周圍所有人。`;
          todoList = [
            "在今天結束前，把你想做的新計畫列出最簡單的『第一步行動』，並在明天執行。",
            "在會議或群組中，主動提出一個你的實用建議或新想法。",
            "把工作或學習環境整理乾淨，尤其是雜亂的書桌，這會讓你的行動力更敏捷。"
          ];
        } else if (el === "air" || el === "swords") {
          advice = `你在專業領域的理性思維與分析能力此時非常清晰。這張牌非常有利於考試、寫作、分析與決策。建議你用清晰的邏輯和條理來規劃你的工作進度，把雜亂的事務分類處理，你的理智會幫你排除一切干擾。`;
          todoList = [
            "用 10 分鐘列出一份今日工作清單（Todo List），並嚴格按照優先順序執行。",
            "寫一封郵件或報告時，先列出結構大綱，確保文字言之物、簡潔有力。",
            "主動找一位思維敏捷的同事或前輩討論工作難點，往往能碰撞出新靈感。"
          ];
        } else if (el === "earth" || el === "pentacles") {
          advice = `這是一個腳踏實地、默默耕耘的好時機。代表你的付出正在轉化為實質的回報。建議你保持匠人精神，專注於打磨技能與細節。不要心急去走捷徑，扎實的基本功才是你最大的武器。`;
          todoList = [
            "專注於一項你覺得有點枯燥但很職務的工作，重複練習或仔細核對細節。",
            "制定一個簡單的專業學習計畫，每天抽出 15 分鐘閱讀產業資訊或學習新技能。",
            "主動檢查手頭專案的合約或財務報表，確保沒有任何遺漏的細節。"
          ];
        } else { // water or cups
          advice = `你在團隊中的人際溝通、同理心與協調能力此時大受歡迎。這是一個適合「合作與建立共識」的時期。多用溫和、傾聽的態度去對待合作夥伴與同事，良善的職場風氣會為你的事業大大加分。`;
          todoList = [
            "主動對工作上幫助過你的人說聲謝謝，或者送上一份小點心表達謝意。",
            "在工作溝通中，先花時間聆聽對方的需求與難處，再表達你的想法。",
            "今天中午跟同事或同學一起吃個飯，聊聊工作以外的生活話題，建立情誼。"
          ];
        }
      } else {
        situation = `工作或學業上，逆位的「${name}」暗示了【${kwStr}】的卡關與瓶頸。你可能覺得精力分散、進度不如預期，或是感到巨大的精神壓力。`;
        
        if (el === "fire" || el === "wands") {
          advice = `你可能最近有點過度疲勞，或是做事情三分鐘熱度、方向有些凌亂。逆位的火元素提醒你：**「不要一次開太多戰場。」** 你的精力是有限的，現在需要收縮防線，把焦點集中在最核心的任務上，避免能量枯竭。`;
          todoList = [
            "列出目前所有的工作，果斷挑出最關鍵的 2 件事，今天只做這兩件事，其餘推後。",
            "今天給自己設定每工作 45 分鐘、強制休息 5 分鐘的鬧鐘，給身體充電。",
            "拒絕一個非必要的額外工作要求，保護好你目前的時間與精力。"
          ];
        } else if (el === "air" || el === "swords") {
          advice = `你最近可能思慮過度，陷入了嚴重的精神焦慮、失眠，或是與同事/主管之間出現溝通誤會。逆位的風元素提醒你：**「別在腦袋裡打轉，把混亂寫下來。」** 釐清事實，把不切實際的擔憂丟掉，以客觀事實來做決策。`;
          todoList = [
            "花 10 分鐘進行『大腦垃圾傾倒』：在一張紙上寫下所有讓你焦慮的事情，寫完撕掉它。",
            "如果在工作溝通上有誤會，主動約對方用電話或面對面說明，不要只用文字傳訊息。",
            "睡前 1 小時強制關閉所有工作郵件與 3C 螢幕，不把焦慮帶到床上。"
          ];
        } else if (el === "earth" || el === "pentacles") {
          advice = `在執行層面你可能遇到了延遲、財務問題、或是基本功不扎實導致的失誤。逆位的地元素提醒你：**「不要投機取巧，重新檢查你的基本步驟。」** 穩下心來，把之前粗心忽略的細節補齊，磨刀不誤砍柴工。`;
          todoList = [
            "今天主動抽空把電腦桌面的文件、暫存檔好好分類整理一次，清空垃圾桶。",
            "重新核對一次近期的報表、合約或代辦事項，看看有沒有粗心算錯或漏掉的數字。",
            "如果目前進度落後，坦誠向團隊說明並提出調整後的新時程，不要硬撐隱瞞。"
          ];
        } else { // water or cups
          advice = `職場上的人際關係可能讓你覺得心累，或者是你在工作上過度感性、容易受周圍環境情緒影響。占卜師給你的建議是：**「工作是工作，情感是情感。」** 試著建立清晰的心理界線，不要把別人的壞脾氣當成自己的責任。`;
          todoList = [
            "今天工作時戴上耳機，專注在自己的事務上，不參與辦公室的八卦與碎碎念。",
            "當被批評或指責時，對自己說：『這只是對事的建議，不代表我這個人沒有價值。』",
            "給自己買一杯喜愛的飲料，放在桌上，每當覺得累了就喝一口，當作自我安撫。"
          ];
        }
      }
    } else if (cat === "金錢") {
      if (!isReversed) {
        situation = `在財務方面，這張正位的「${name}」代表著【${kwStr}】的平穩與收穫。你的理財觀念正在步入軌道，生活資源也正朝著豐盛的方向流動。`;
        
        if (el === "earth" || el === "pentacles") {
          advice = `此時你的財務運勢相當優秀且穩健。這是一個非常適合做長遠財務規劃、理財投資或儲蓄的時期。建議你採取務實的記帳策略，看清每一筆金錢的流向，穩健耕耘會帶來厚實的財富。`;
          todoList = [
            "下載一個記帳軟體，並從今天開始記錄每一筆開銷，掌握資金流動。",
            "檢視一下你目前的儲蓄與資產，規劃一個每月的固定存錢小目標。",
            "主動去了解一個穩健的理財觀念或工具（如定期定額），為未來做打算。"
          ];
        } else {
          advice = `你的財富目前正隨著你的專業能力與好人緣而流動。這張牌鼓勵你提升自己的自我價值，主動在工作上表現，或者透過合作來創造收益。多保持樂觀與分享的心態，錢財自然會被你吸引。`;
          todoList = [
            "清理你的皮夾，把發票收據整理乾淨，鈔票方向放整齊，這會提升你的財氣。",
            "今天可以大方地請同事或朋友一杯飲料，分享財富的流動與喜悅。",
            "寫下你目前最引以為傲的 3 個專業技能，思考如何用它們創造額外價值。"
          ];
        }
      } else {
        situation = `在財務上，這張逆位的「${name}」帶來了【${kwStr}】的警訊。你目前可能存在財務規劃失衡、衝動消費或意外破財的危機。`;
        
        if (el === "earth" || el === "pentacles") {
          advice = `你可能最近在財務上有些過度揮豪，或是投資項目出現了虧損。逆位的地元素警告你：**「立刻停止任何高風險的投資行為！」** 管住荷包，暫停不必要的奢侈性支出，重新回歸記帳與守財的狀態。`;
          todoList = [
            "接下來的 3 天內，只用現金消費，克制刷卡與線上購物的衝動。",
            "檢查你所有的自動扣款項目（如沒在用的健身房會員或APP訂閱），今天就取消它。",
            "列出你目前所有的負債與固定開銷，重新做一個嚴格的家庭預算表。"
          ];
        } else {
          advice = `你可能因為一時的心情不好而衝動購物，或者是因為愛面子而在社交聚會中過度買單。逆位的元素建議你：**「不要用花錢來買快樂，也不要為面子買單。」** 學會對無謂的請客說不，踏實管好自己的錢包。`;
          todoList = [
            "清空你的網路購物購物車，將商品放進願望清單靜置 3 天，冷靜後再決定。",
            "婉拒一個近期非必要的聚餐，待在家裡自己做飯，既省錢又滋養身體。",
            "算一下你今天本來想買的某件非必需品，把這筆錢直接轉入你的儲蓄帳戶。"
          ];
        }
      }
    } else { // 綜合運勢
      if (!isReversed) {
        situation = `整體生命能量上，正位的「${name}」為你帶來了【${kwStr}】的和諧共鳴。你的整體氣場非常穩定，身心處於良性整合的階段。`;
        
        advice = `此時你的生活節奏非常舒服。占卜師給你的建議是：**「順應當下的流動，好好享受生活中的小確幸。」** 這段時間很適合去親近大自然、做些放鬆的伸展運動，或是重拾你熱愛的興趣。多把注意力放在身邊的美好事物上，你的正能量會為你帶來更多好運。`;
        todoList = [
          "睡前在筆記本上寫下今天讓你感到快樂或感恩的 3 件小事（哪怕只是吃到美食）。",
          "主動去公園散步 15 分鐘，踩踩草地，曬曬太陽，補充大自然的能量。",
          "做一次全身深層伸展運動（如瑜珈），釋放關節與肌肉中累積的緊繃感。"
        ];
      } else {
        situation = `你最近的整體狀態可能顯得有些浮躁、焦慮，或者是生活有些失去重心。逆位的「${name}」點出了【${kwStr}】的失衡狀態。`;
        
        advice = `你最近被太多瑣事給淹沒了，或是因為生活作息不正常而感到疲憊。占卜師給你的建議是：**「果斷進行生活排毒（Detox），找回心中的錨。」** 這時候適合進行實體房間的整理、人際關係的斷捨離，並且讓大腦得到充分的休息。學會拒絕，保護好自己的能量。`;
        todoList = [
          "花 15 分鐘整理你的書桌、化妝台或床頭櫃，把垃圾丟掉，騰出清爽的空間。",
          "今晚睡前 1 小時把手機放到拿不到的地方，看書、寫字或放空，好好睡一覺。",
          "對鏡子裡的自己說聲：『辛苦了，你已經很努力了，今天就放鬆吧。』"
        ];
      }
    }

    return { title, keywords, elInfo, situation, advice, todoList, meaning: isReversed ? card.reversedMeaning : card.uprightMeaning };
  }

  // --- 6. 占卜大師智慧解析引擎 ---
  function generateReadingReport() {
    try {
      // 隱藏牌桌設定與按鈕，顯示解析頁面
      tableView.style.display = "none";
      resultView.style.display = "block";
      resultView.classList.add("show");

      // 重設儲存按鈕狀態並重新綁定點擊事件
      saveReadingBtn.style.display = "block";
      saveReadingBtn.style.opacity = "1";
      saveReadingBtn.textContent = "記錄此結果";
      saveReadingBtn.onclick = saveReadingHandler;

      // 1. 渲染每張卡牌詳細解析
      cardsDetailGrid.innerHTML = "";
      
      // 依 slot 排序，確保 過去->現在->未來 順序一致
      drawnCards.sort((a, b) => a.slotIndex - b.slotIndex);

      drawnCards.forEach(item => {
        const { card, isReversed, slotIndex } = item;
        const detailItem = document.createElement("div");
        detailItem.className = "card-detail-item";

        const spreadLabel = selectedSpread === "single" 
          ? "答案啟示" 
          : ["過去位 (前因)", "現在位 (現狀)", "未來位 (趨勢)"][slotIndex];

        const nameWithState = `${card.name} (${isReversed ? "逆位" : "正位"})`;
        const keywords = isReversed ? card.reversedKeywords : card.uprightKeywords;
        const meaning = isReversed ? card.reversedMeaning : card.uprightMeaning;

        // 產生白話建議與日常行動
        const analysis = generateColloquialAnalysis(card, isReversed, selectedCategory);

        // 產生靜態迷你卡片圖示
        const miniCardHTML = renderCardElement(card, isReversed);

        detailItem.innerHTML = `
          <div class="card-visual">
            ${miniCardHTML}
          </div>
          <div class="card-detail-info">
            <div class="detail-card-name">
              <span>${spreadLabel}：${nameWithState}</span>
              <span class="orientation-badge ${isReversed ? 'reversed' : 'upright'}">${isReversed ? '逆位' : '正位'}</span>
            </div>
            
            <div class="detail-keywords">
              <span class="element-badge" style="background: rgba(212, 175, 55, 0.1); border: 1px solid rgba(212, 175, 55, 0.4); color: var(--gold-glow); font-size: 0.75rem; padding: 0.15rem 0.5rem; border-radius: 4px;">✨ ${analysis.elInfo.name}</span>
              ${keywords.map(kw => `<span class="keyword-tag"># ${kw}</span>`).join("")}
            </div>
            
            <div class="meaning-section" style="margin-bottom: 0.8rem;">
              <h4 class="section-sub-header" style="color: var(--text-light); font-size: 0.95rem; margin-bottom: 0.3rem;">📜 牌面核心含意</h4>
              <p class="detail-meaning">${meaning}</p>
            </div>
            
            <div class="colloquial-section" style="margin-bottom: 0.8rem; padding: 0.8rem 1rem; background: rgba(139, 92, 246, 0.06); border-left: 3px solid var(--purple-magic); border-radius: 4px;">
              <h4 class="section-sub-header" style="color: var(--gold-glow); font-size: 0.95rem; margin-bottom: 0.3rem; margin-top: 0;">🔮 占卜師大白話建議</h4>
              <p class="detail-meaning" style="font-style: italic; color: var(--text-light);">${analysis.advice}</p>
            </div>
            
            <div class="todo-section">
              <h4 class="section-sub-header" style="color: var(--gold-primary); font-size: 0.95rem; margin-bottom: 0.4rem; margin-top: 0;">📋 今日星塵行動指南</h4>
              <ul class="colloquial-todo-list" style="list-style: none; padding-left: 0; margin-bottom: 0;">
                ${analysis.todoList.map(todo => `
                  <li style="display: flex; align-items: flex-start; gap: 0.4rem; font-size: 0.9rem; line-height: 1.5; color: var(--text-muted); margin-bottom: 0.25rem;">
                    <span style="color: var(--gold-primary); margin-top: 0.1rem;">◽</span>
                    <span>${todo}</span>
                  </li>
                `).join("")}
              </ul>
            </div>
          </div>
        `;

        // 點擊迷你牌面打開大百科 modal
        const cardVisual = detailItem.querySelector(".tarot-card");
        cardVisual.classList.add("flipped"); // 詳細頁中預設就是翻開狀態
        cardVisual.onclick = () => openCardModal(card);

        cardsDetailGrid.appendChild(detailItem);
      });

      // 2. 智慧綜合解析生成
      const synthesis = generateAILogicSummary(currentQuestion, selectedCategory, drawnCards, selectedSpread);
      aiSummaryText.innerHTML = synthesis;

      // 自動滾動到報告頂端
      window.scrollTo({
        top: resultView.offsetTop - 80,
        behavior: "smooth"
      });
    } catch (err) {
      console.error("Error in generateReadingReport:", err);
      alert("🔮 占卜解牌時發生能量衝突（錯誤）：\n\n錯誤原因：" + err.message + "\n堆疊追蹤：" + err.stack);
    }
  }

  // 綜合牌意解析核心算法
  function generateAILogicSummary(question, category, drawnItems, spreadType) {
    const elementsMap = { 
      fire: { name: "火元素", desc: "主導著行動力、熱情與直覺衝勁" },
      wands: { name: "火元素", desc: "主導著行動力、熱情與直覺衝勁" },
      water: { name: "水元素", desc: "主導著情感交流、內在直覺與心靈感知" },
      cups: { name: "水元素", desc: "主導著情感交流、內在直覺與心靈感知" },
      air: { name: "風元素", desc: "主導著理性思維、溝通分析與果斷抉擇" },
      swords: { name: "風元素", desc: "主導著理性思維、溝通分析與果斷抉擇" },
      earth: { name: "地元素", desc: "主導著物質財富、現實安全感與踏實累積" },
      pentacles: { name: "地元素", desc: "主導著物質財富、現實安全感與踏實累積" }
    };

    const getElementCode = (card) => {
      return card.type === "major" ? card.element : card.suit;
    };

    let text = "";
    
    // 導言
    text += `<p style="margin-bottom: 1rem;">親愛的問卜者，針對你今天所關心的<strong>【${category}】</strong>話題：『<strong>${question}</strong>』，宇宙已經透過星塵顯現了清晰的命運指引。接下來占卜師將為你梳理這股能量流動：</p>`;

    if (spreadType === "single") {
      const { card, isReversed } = drawnItems[0];
      const elCode = getElementCode(card);
      const elInfo = elementsMap[elCode] || { name: "以太元素", desc: "超越物質的靈性能量" };
      const name = `${card.name}（${isReversed ? '逆位' : '正位'}）`;
      
      text += `<h4 style="color: var(--gold-primary); margin-top: 1.2rem; margin-bottom: 0.4rem; font-size: 1.05rem;">🌟 【核心能量引導】</h4>`;
      text += `<p style="margin-bottom: 1rem; line-height: 1.6;">你抽到的核心牌是<strong>「${name}」</strong>。這張牌強烈呼應著<strong>【${elInfo.name}】</strong>的氣場，這股能量${elInfo.desc}。這說明在當前局勢下，你需要多加關注該元素所對應的生活態度。</p>`;
      
      text += `<h4 style="color: var(--gold-primary); margin-top: 1.2rem; margin-bottom: 0.4rem; font-size: 1.05rem;">🔮 【占卜師心靈密語】</h4>`;
      if (category === "愛情") {
        text += isReversed 
          ? `<p style="margin-bottom: 1rem; line-height: 1.6;">感情上，逆位牌提醒你有些事情不能操之過急。你最近可能感覺關係中有些溝通失調，或是心中的小劇場太多。這不是壞事，是宇宙在提醒你，該停下來好好擁抱自己，理清真實的需求，而不是在迷茫中盲目索求安全感。試著做一些能讓自己心情開朗的日常活動吧！</p>`
          : `<p style="margin-bottom: 1rem; line-height: 1.6;">感情上，正位牌是一道和諧的光芒！代表你目前的溝通非常順暢，或是有一股純粹且真誠的吸引力正在靠近。不管是單身還是已有對象，請保持你的真誠與自信，多去接觸讓你感到放鬆的環境，好運和甜蜜將自然在細節中綻放。</p>`;
      } else if (category === "事業") {
        text += isReversed 
          ? `<p style="margin-bottom: 1rem; line-height: 1.6;">工作或學業上，你最近可能覺得有點卡關或提不起勁。逆位牌是來提醒你「該整理工作順序了」。別把精力一次分散到太多不重要的事情上，這會讓你感到筋疲力竭。先管好手頭最核心的兩件事，其餘的暫時排後，穩紮穩打才是不敗之道。</p>`
          : `<p style="margin-bottom: 1rem; line-height: 1.6;">工作或學業上，你目前正處於能量充沛的上升期！這張正位牌顯示你的想法具有很高的可行性，周圍也可能有潛在的貴人。不要再猶豫不決了，大膽邁出第一步，向你的主管、同事或前輩提出你的想法，你會獲得意想不到的正面回饋！</p>`;
      } else if (category === "金錢") {
        text += isReversed 
          ? `<p style="margin-bottom: 1rem; line-height: 1.6;">金錢方面，你最近可能面臨一些非預期開銷或過度消費的壓力。逆位牌是一個強烈的「省錢警訊」。請立刻暫停任何高風險投資，並在買東西前問自己是『想要』還是『需要』。管住錢包，重新記帳，會幫你找回財務安全感。</p>`
          : `<p style="margin-bottom: 1rem; line-height: 1.6;">金錢方面，目前運勢十分穩健！這張正位牌代表耕耘帶來回報，也代表理財觀念的開花結果。此時適合採取穩健理財、定存或做長遠的資產配置。相信自己的自我價值，主動爭取你應得的收益！</p>`;
      } else {
        text += isReversed
          ? `<p style="margin-bottom: 1rem; line-height: 1.6;">生活整體上，你最近可能感到有些浮躁或失去平衡。逆位牌建議你最近做個『生活大掃除』：清理房間、推掉無謂的社交應酬，把時間留給自己。多吃好睡飽，你的能量很快就會回升。</p>`
          : `<p style="margin-bottom: 1rem; line-height: 1.6;">生活整體上，正位牌帶來了美好的氣場！這段時間很適合安排滋養身心的活動，例如散步、閱讀或重拾一個熱愛的興趣。多對生活中的小確幸保持感恩，宇宙會吸引源源不絕的幸運到你身邊。</p>`;
      }

      text += `<p style="margin-top: 1.5rem; line-height: 1.6; color: var(--gold-glow); font-style: italic;">「命運的輪盤從不曾停止。這張牌是一面反射你潛意識的鏡子。請帶著輕鬆而自信的心，將大白話的建議融入日常，它將化為指引你生活迷津的北極星。」</p>`;

    } else {
      // 三牌時間流分析
      const past = drawnItems[0];
      const present = drawnItems[1];
      const future = drawnItems[2];

      // 1. 元素佔比統計
      const elementCounts = { fire: 0, water: 0, air: 0, earth: 0 };
      drawnItems.forEach(item => {
        const el = getElementCode(item.card);
        const mappedEl = (el === "wands" ? "fire" : el === "cups" ? "water" : el === "swords" ? "air" : el === "pentacles" ? "earth" : el);
        if (elementCounts[mappedEl] !== undefined) {
          elementCounts[mappedEl]++;
        }
      });

      // 找出最大數量的元素
      let dominantElement = "";
      let maxCount = 0;
      for (const [el, count] of Object.entries(elementCounts)) {
        if (count > maxCount) {
          maxCount = count;
          dominantElement = el;
        }
      }

      text += `<h4 style="color: var(--gold-primary); margin-top: 1.2rem; margin-bottom: 0.4rem; font-size: 1.05rem;">📊 【牌陣四元素能量佔比】</h4>`;
      if (maxCount >= 2 && dominantElement) {
        const domInfo = elementsMap[dominantElement];
        text += `<p style="margin-bottom: 1rem; line-height: 1.6;">在你的牌陣中，<strong>【${domInfo.name}】</strong>的能量佔了主導地位（${maxCount}/3）。這代表在面對這個問題時，你的<strong>${domInfo.desc}</strong>是目前的關鍵。你需要善用該元素的優勢，同時注意過猶不及的盲點。</p>`;
      } else {
        text += `<p style="margin-bottom: 1rem; line-height: 1.6;">在你的牌陣中，各元素分佈均勻（火、水、風、地皆有呼應）。這說明你目前的生命能量處於多方整合的協調階段，能同時調動行動力、情感直覺、理性思考與現實執行力，這是非常平衡的格局。</p>`;
      }

      text += `<h4 style="color: var(--gold-primary); margin-top: 1.2rem; margin-bottom: 0.4rem; font-size: 1.05rem;">⏳ 【時間流沙：過去 ➜ 現在 ➜ 未來】</h4>`;
      text += `<p style="margin-bottom: 1.2rem; line-height: 1.7;">這是一個結構完整的三牌牌陣，清晰描繪了你關心話題的發展脈絡：`;
      text += `<br>• <strong>過去因果</strong>（${past.card.name} · ${past.isReversed ? '逆位' : '正位'}）：說明之前你所經歷的【${past.card.uprightKeywords.slice(0,2).join('、')}】經歷或心結，奠定了現狀的根基。`;
      text += `<br>• <strong>現在挑戰</strong>（${present.card.name} · ${present.isReversed ? '逆位' : '正位'}）：代表你目前正處於關鍵的調整期，面臨【${(present.isReversed ? present.card.reversedKeywords : present.card.uprightKeywords).slice(0, 2).join('、')}】的考驗，這是你此時需要克服或學習的課題。`;
      text += `<br>• <strong>未來趨勢</strong>（${future.card.name} · ${future.isReversed ? '逆位' : '正位'}）：若你能妥善採取目前的行動指南，未來能量將朝向【${(future.isReversed ? future.card.reversedKeywords : future.card.uprightKeywords).slice(0, 2).join('、')}】的軌道演變，這是一條指引你迎接解答的明亮路徑。</p>`;

      text += `<h4 style="color: var(--gold-primary); margin-top: 1.2rem; margin-bottom: 0.4rem; font-size: 1.05rem;">🔮 【占卜師綜合心靈對策】</h4>`;
      
      const hasReversed = drawnItems.some(i => i.isReversed);
      text += `<p style="margin-bottom: 1rem; line-height: 1.6;">綜合來看，這是一段<strong>「從內省到重組、逐步實踐」</strong>的轉變旅程。`;
      
      if (hasReversed) {
        text += `牌陣中出現的逆位卡牌，是在溫柔地提醒你：在往前走的路上，你可能有一些舊有的盲點、焦慮或習慣需要清理（例如過度壓抑或做事太急躁）。不要害怕，把上面給你的【今日星塵行動任務】落實到生活中，這會非常有效地幫助你疏通卡點。`;
      } else {
        text += `牌陣呈現出非常流暢且正向的能量流動！這代表只要你堅持初衷，保持高度的自信與熱情，事情將會以非常和諧、圓滿的方式在未來開花結果。`;
      }

      text += `<br><br><strong>占卜師給你的真心話：</strong>勇敢釋放過去的包袱，誠實面對現在的挑戰，並以充滿信心與大愛的姿態迎接未來的圓滿。星辰一直都在你的頭頂閃爍，指引著你前行的每一步。✨</p>`;
    }

    return text;
  }

  // 儲存占卜結果到 LocalStorage 的處理器
  function saveReadingHandler() {
    const readingRecord = {
      id: Date.now().toString(),
      date: new Date().toLocaleString("zh-TW", { hour12: false }),
      question: currentQuestion,
      category: selectedCategory,
      spread: selectedSpread,
      cards: drawnCards.map(item => ({
        id: item.card.id,
        isReversed: item.isReversed,
        slotIndex: item.slotIndex
      })),
      synthesis: aiSummaryText.innerHTML
    };

    historyData.unshift(readingRecord); // 最新的排在最前面
    localStorage.setItem("tarot_history", JSON.stringify(historyData));
    
    alert("占卜紀錄已成功銘刻於星塵歷史中，您可隨時至「占卜歷史」分頁查閱回顧！");
    saveReadingBtn.onclick = null; // 防重複存
    saveReadingBtn.style.opacity = "0.5";
    saveReadingBtn.textContent = "已記錄";
  }

  // 綁定儲存按鈕點擊事件
  saveReadingBtn.onclick = saveReadingHandler;

  // --- 7. 百科全書 (Encyclopedia) 搜尋與分類篩選 ---
  let currentFilter = "all";
  let searchQuery = "";

  function renderLibrary() {
    libraryGrid.innerHTML = "";
    
    // 篩選與搜尋
    const filtered = window.tarotCards.filter(card => {
      // 類別過濾
      if (currentFilter === "major" && card.type !== "major") return false;
      if (currentFilter !== "all" && currentFilter !== "major") {
        if (card.type !== "minor" || card.suit !== currentFilter) return false;
      }

      // 搜尋字串過濾 (支援中文名、英文名、關鍵字)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchName = card.name.toLowerCase().includes(query) || card.englishName.toLowerCase().includes(query);
        const matchKeywords = card.uprightKeywords.some(k => k.toLowerCase().includes(query)) ||
                             card.reversedKeywords.some(k => k.toLowerCase().includes(query));
        return matchName || matchKeywords;
      }
      return true;
    });

    if (filtered.length === 0) {
      libraryGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 4rem;">找不到符合條件的卡牌</div>`;
      return;
    }

    filtered.forEach(card => {
      const cardItem = document.createElement("div");
      cardItem.className = "library-card-item";
      
      // 渲染為正面朝上的百科卡牌
      const cardHTML = renderCardElement(card, false);
      cardItem.innerHTML = cardHTML;
      
      const cardEl = cardItem.querySelector(".tarot-card");
      cardEl.classList.add("flipped"); // 百科預設即翻面

      // 點擊打開 Modal
      cardItem.addEventListener("click", () => openCardModal(card));
      
      libraryGrid.appendChild(cardItem);
    });
  }

  // 百科篩選按鈕點擊
  const filterButtons = libraryFilterTags.querySelectorAll(".filter-tag");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderLibrary();
    });
  });

  // 百科搜尋框輸入
  librarySearch.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderLibrary();
  });

  // --- 8. 彈出對話框 (Modal Detail View) 邏輯 ---
  function openCardModal(card) {
    // 渲染 Modal 內的卡牌大圖
    const modalPlaceholder = document.getElementById("modal-card-placeholder");
    const cardHTML = renderCardElement(card, false);
    modalPlaceholder.innerHTML = cardHTML;
    
    // 翻轉卡片
    const innerCard = modalPlaceholder.querySelector(".tarot-card");
    innerCard.classList.add("flipped");
    innerCard.onclick = () => {
      // 在對話框中點選卡片可以切換展示正逆位
      innerCard.classList.toggle("reversed");
    };

    // 填充細節文字
    document.getElementById("modal-title").textContent = card.name;
    document.getElementById("modal-subtitle").textContent = `${card.englishName} · ${card.romanNumber}`;
    
    const elementsMap = { fire: "火元素", water: "水元素", air: "風元素", earth: "地元素", wands: "火元素", cups: "水元素", swords: "風元素", pentacles: "地元素" };
    document.getElementById("modal-meta-type").textContent = card.type === "major" ? "大阿爾克那" : "小阿爾克那";
    document.getElementById("modal-meta-element").textContent = elementsMap[card.element] || elementsMap[card.suit] || "以太元素";
    document.getElementById("modal-meta-astrology").textContent = card.astrology || "無對應";

    // 關鍵字標籤
    const uprightBox = document.getElementById("modal-upright-keywords");
    uprightBox.innerHTML = card.uprightKeywords.map(k => `<span class="keyword-tag"># ${k}</span>`).join("");
    document.getElementById("modal-upright-meaning").textContent = card.uprightMeaning;

    const reversedBox = document.getElementById("modal-reversed-keywords");
    reversedBox.innerHTML = card.reversedKeywords.map(k => `<span class="keyword-tag"># ${k}</span>`).join("");
    document.getElementById("modal-reversed-meaning").textContent = card.reversedMeaning;

    // 顯示 Modal
    cardModal.classList.add("active");
  }

  // 關閉 Modal
  modalCloseBtn.addEventListener("click", closeCardModal);
  cardModal.addEventListener("click", (e) => {
    if (e.target === cardModal) closeCardModal();
  });

  function closeCardModal() {
    cardModal.classList.remove("active");
  }

  // --- 8.1 使用說明 Modal 邏輯 ---
  if (showInstructionsBtn) {
    showInstructionsBtn.addEventListener("click", () => {
      if (instructionsModal) instructionsModal.classList.add("active");
    });
  }

  if (instructionsCloseBtn) {
    instructionsCloseBtn.addEventListener("click", closeInstructionsModal);
  }
  if (instructionsModal) {
    instructionsModal.addEventListener("click", (e) => {
      if (e.target === instructionsModal) closeInstructionsModal();
    });
  }

  function closeInstructionsModal() {
    if (instructionsModal) instructionsModal.classList.remove("active");
  }



  // --- 9. 占卜歷史紀錄儲存與讀取 ---
  function renderHistory() {
    historyList.innerHTML = "";
    
    if (historyData.length === 0) {
      historyList.innerHTML = `
        <div class="no-history">
          <p style="font-size: 2rem; margin-bottom: 1rem;">🌌</p>
          <p>星空目前一片寂靜。您尚未儲存任何占卜紀錄。</p>
        </div>
      `;
      return;
    }

    historyData.forEach(record => {
      const item = document.createElement("div");
      item.className = "glass-panel history-item";
      
      const spreadLabelText = record.spread === "single" ? "單牌啟示" : "時間流沙 (三牌)";
      
      item.innerHTML = `
        <div class="history-info">
          <div class="history-question">【${record.category}】${record.question}</div>
          <div class="history-meta">占卜時間：${record.date} · 牌陣：${spreadLabelText}</div>
        </div>
        <div class="history-actions">
          <button class="btn-secondary btn-sm btn-view-history" data-id="${record.id}">回顧啟示</button>
          <button class="btn-secondary btn-sm btn-delete-history" style="border-color: rgba(239, 68, 68, 0.4); color: #ef4444;" data-id="${record.id}">刪除</button>
        </div>
      `;
      
      historyList.appendChild(item);
    });

    // 綁定歷史事件：回顧
    const viewButtons = historyList.querySelectorAll(".btn-view-history");
    viewButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const recordId = btn.getAttribute("data-id");
        loadHistoryToResult(recordId);
      });
    });

    // 綁定歷史事件：刪除單條
    const deleteButtons = historyList.querySelectorAll(".btn-delete-history");
    deleteButtons.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const recordId = btn.getAttribute("data-id");
        if (confirm("您確定要將這條命運痕跡從歷史中抹去嗎？")) {
          historyData = historyData.filter(r => r.id !== recordId);
          localStorage.setItem("tarot_history", JSON.stringify(historyData));
          renderHistory();
        }
      });
    });
  }

  // 回顧歷史結果，將其渲染回結果面版
  function loadHistoryToResult(recordId) {
    const record = historyData.find(r => r.id === recordId);
    if (!record) return;

    currentQuestion = record.question;
    selectedCategory = record.category;
    selectedSpread = record.spread;
    
    // 重建當前的 drawnCards
    drawnCards = record.cards.map(c => {
      const cardObj = window.tarotCards.find(item => item.id === c.id);
      return {
        card: cardObj,
        isReversed: c.isReversed,
        slotIndex: c.slotIndex
      };
    });

    // 切換分頁到占卜儀式，並跳過占卜流程直接顯示結果
    switchTab("divination-tab");
    setupView.style.display = "none";
    tableView.style.display = "none";
    resultView.style.display = "block";
    resultView.classList.add("show");



    // 渲染已儲存的卡面明細
    cardsDetailGrid.innerHTML = "";
    drawnCards.forEach(item => {
      const { card, isReversed, slotIndex } = item;
      const detailItem = document.createElement("div");
      detailItem.className = "card-detail-item";

      const spreadLabel = selectedSpread === "single" 
        ? "答案啟示" 
        : ["過去位 (前因)", "現在位 (現狀)", "未來位 (趨勢)"][slotIndex];

      const nameWithState = `${card.name} (${isReversed ? "逆位" : "正位"})`;
      const keywords = isReversed ? card.reversedKeywords : card.uprightKeywords;
      const meaning = isReversed ? card.reversedMeaning : card.uprightMeaning;

      // 產生白話建議與日常行動
      const analysis = generateColloquialAnalysis(card, isReversed, selectedCategory);

      // 產生靜態迷你卡片圖示
      const miniCardHTML = renderCardElement(card, isReversed);

      detailItem.innerHTML = `
        <div class="card-visual">
          ${miniCardHTML}
        </div>
        <div class="card-detail-info">
          <div class="detail-card-name">
            <span>${spreadLabel}：${nameWithState}</span>
            <span class="orientation-badge ${isReversed ? 'reversed' : 'upright'}">${isReversed ? '逆位' : '正位'}</span>
          </div>
          
          <div class="detail-keywords">
            <span class="element-badge" style="background: rgba(212, 175, 55, 0.1); border: 1px solid rgba(212, 175, 55, 0.4); color: var(--gold-glow); font-size: 0.75rem; padding: 0.15rem 0.5rem; border-radius: 4px;">✨ ${analysis.elInfo.name}</span>
            ${keywords.map(kw => `<span class="keyword-tag"># ${kw}</span>`).join("")}
          </div>
          
          <div class="meaning-section" style="margin-bottom: 0.8rem;">
            <h4 class="section-sub-header" style="color: var(--text-light); font-size: 0.95rem; margin-bottom: 0.3rem;">📜 牌面核心含意</h4>
            <p class="detail-meaning">${meaning}</p>
          </div>
          
          <div class="colloquial-section" style="margin-bottom: 0.8rem; padding: 0.8rem 1rem; background: rgba(139, 92, 246, 0.06); border-left: 3px solid var(--purple-magic); border-radius: 4px;">
            <h4 class="section-sub-header" style="color: var(--gold-glow); font-size: 0.95rem; margin-bottom: 0.3rem; margin-top: 0;">🔮 占卜師大白話建議</h4>
            <p class="detail-meaning" style="font-style: italic; color: var(--text-light);">${analysis.advice}</p>
          </div>
          
          <div class="todo-section">
            <h4 class="section-sub-header" style="color: var(--gold-primary); font-size: 0.95rem; margin-bottom: 0.4rem; margin-top: 0;">📋 今日星塵行動指南</h4>
            <ul class="colloquial-todo-list" style="list-style: none; padding-left: 0; margin-bottom: 0;">
              ${analysis.todoList.map(todo => `
                <li style="display: flex; align-items: flex-start; gap: 0.4rem; font-size: 0.9rem; line-height: 1.5; color: var(--text-muted); margin-bottom: 0.25rem;">
                  <span style="color: var(--gold-primary); margin-top: 0.1rem;">◽</span>
                  <span>${todo}</span>
                </li>
              `).join("")}
            </ul>
          </div>
        </div>
      `;
      
      const cardVisual = detailItem.querySelector(".tarot-card");
      cardVisual.classList.add("flipped");
      cardVisual.onclick = () => openCardModal(card);
      
      cardsDetailGrid.appendChild(detailItem);
    });

    // 載入儲存的總結
    aiSummaryText.innerHTML = record.synthesis;

    // 歷史紀錄中的結果，隱藏儲存按鈕 (因為已儲存過)
    saveReadingBtn.style.display = "none";

    window.scrollTo({
      top: resultView.offsetTop - 80,
      behavior: "smooth"
    });
  }

  // 清空歷史紀錄
  clearHistoryBtn.addEventListener("click", () => {
    if (historyData.length === 0) return;
    if (confirm("這將會清除您所有已儲存的占卜紀錄！清除後將無法復原，您確定要清空嗎？")) {
      historyData = [];
      localStorage.removeItem("tarot_history");
      renderHistory();
    }
  });

  // 百科全書 Modal 點擊關閉事件的掛載
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCardModal();
      closeInstructionsModal();
    }
  });

  // 監聽卡牌風格切換，進行即時渲染更新
  if (cardStyleSelect) {
    cardStyleSelect.addEventListener("change", () => {
      // 1. 若當前在百科頁，重新渲染百科
      if (activeTab === "library-tab") {
        renderLibrary();
      }
      // 2. 若當前已翻開占卜結果，重新渲染解牌報告
      if (resultView.style.display === "block" && drawnCards.length > 0) {
        generateReadingReport();
      }
      // 3. 若當前正在牌桌抽牌階段，更新已抽出的牌面
      if (tableView.style.display === "flex") {
        drawnCards.forEach(item => {
          const slotElement = document.getElementById(`slot-${item.slotIndex}`);
          if (slotElement) {
            const cardEl = slotElement.querySelector(".tarot-card");
            const isFlipped = cardEl ? cardEl.classList.contains("flipped") : false;
            
            // 重新繪製該插槽的卡片
            const cardHTML = renderCardElement(item.card, item.isReversed);
            slotElement.innerHTML = cardHTML;
            
            const newCardEl = slotElement.querySelector(".tarot-card");
            // 保留翻開狀態
            if (isFlipped) {
              newCardEl.classList.add("flipped");
            }
            // 重新綁定點擊翻牌事件
            newCardEl.onclick = (e) => {
              e.stopPropagation();
              flipCard(newCardEl, item);
            };
          }
        });
      }
    });
  }
});
