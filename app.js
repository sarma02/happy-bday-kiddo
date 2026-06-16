// ============================================================
//  app.js — Happy Birthday Kiddo 🎀
//  Application logic, tab switching, and clean interactive components.
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

// ── GLOBAL STATE ──────────────────────────────────────────
let currentTab = 'home';
let previousTab = 'home';
let chatTimer = null;
let gameMatchedPairs = 0;
let gameMoves = 0;
let gameFlippedCards = [];
let gameLock = false;

// ── INITIALIZER ───────────────────────────────────────────
function initApp() {
  checkBirthdayCountdown();
  setupNavigation();
  setupModals();
  renderHomeCollage();
  
  // Set up welcome CTA
  document.getElementById('cta-start-story')?.addEventListener('click', () => {
    switchTab('story');
  });

  document.getElementById('cta-open-apology')?.addEventListener('click', () => {
    switchTab('story');
    const apologyBottle = BOTTLES.find(b => b.highlight);
    if (apologyBottle) {
      setTimeout(() => {
        openLetterModal(apologyBottle.title, apologyBottle.message);
      }, 350);
    }
  });

  // Pre-initialize tabs when loaded
  initStoryTab();
  initGalleryTab();
  initFunTab();
  initVaultTab();
}

// ── NAVIGATION CONTROLLER ─────────────────────────────────
function setupNavigation() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      if (target === 'wishes') {
        openWishesOverlay();
      } else {
        switchTab(target);
      }
    });
  });

  // Wishes back button
  document.getElementById('btn-close-wishes')?.addEventListener('click', () => {
    closeWishesOverlay();
  });
}

function switchTab(tabId) {
  if (tabId === currentTab) return;
  
  // Update nav-tab classes
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.tab === tabId);
  });

  // Update page classes
  document.querySelectorAll('.section-page').forEach(page => {
    page.classList.remove('active');
  });
  
  const activePage = document.getElementById(`page-${tabId}`);
  if (activePage) {
    activePage.classList.add('active');
  }

  previousTab = currentTab;
  currentTab = tabId;

  // Tab change triggers
  if (tabId === 'fun') {
    startChatAnimation();
  } else {
    stopChatAnimation();
  }

  if (tabId === 'gallery') {
    startCarouselAutoplay();
  } else {
    stopCarouselAutoplay();
  }
}

// ── MODALS MANAGER ────────────────────────────────────────
function setupModals() {
  const closeButtons = document.querySelectorAll('.modal-close-btn');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.modal-overlay').classList.remove('open');
    });
  });

  // Close when clicking overlay backdrop
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
      }
    });
  });
}

function openLetterModal(title, text) {
  const modal = document.getElementById('modal-letter');
  if (!modal) return;
  document.getElementById('modal-letter-title').textContent = title;
  document.getElementById('modal-letter-body').textContent = text;
  modal.classList.add('open');
}

function openImageModal(imgSrc, caption, backupColor, backupEmoji) {
  const modal = document.getElementById('modal-lightbox');
  if (!modal) return;
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');

  if (imgSrc) {
    imgEl.src = `assests/${imgSrc}`;
    imgEl.style.display = 'block';
  } else {
    // If no real image src, clear src and simulate beautiful pastel placeholder
    imgEl.style.display = 'none';
    captionEl.innerHTML = `<div style="width:100%;height:320px;background:${backupColor};display:flex;align-items:center;justify-content:center;font-size:72px;border-radius:4px;margin-bottom:12px;box-shadow:inset 0 4px 20px rgba(0,0,0,0.05);">${backupEmoji || '📸'}</div>` + caption;
    modal.classList.add('open');
    return;
  }

  captionEl.textContent = caption;
  modal.classList.add('open');
}

// ── TAB: HOME ─────────────────────────────────────────────
function renderHomeCollage() {
  const container = document.getElementById('welcome-collage');
  if (!container) return;
  container.innerHTML = '';

  // Render first 3 photos from config
  const collageItems = PHOTOS.slice(0, 3);
  collageItems.forEach((photo, idx) => {
    const el = document.createElement('div');
    el.className = 'collage-polaroid';
    
    let imgBlock = '';
    if (photo.src) {
      imgBlock = `<img src="assests/${photo.src}" alt="${photo.caption}" />`;
    } else {
      imgBlock = `<div class="placeholder-image" style="background: ${photo.color || '#fdf2f8'}">🌸</div>`;
    }

    el.innerHTML = `
      ${imgBlock}
      <div class="caption">${photo.caption}</div>
    `;

    el.addEventListener('click', () => {
      openImageModal(photo.src, photo.caption, photo.color, '🌸');
    });

    container.appendChild(el);
  });
}

// ── TAB: OUR STORY & LETTERS ──────────────────────────────
function initStoryTab() {
  // 1. Memories Grid
  const storyGrid = document.getElementById('story-grid');
  if (!storyGrid) return;
  storyGrid.innerHTML = '';

  const colors = [
    'linear-gradient(135deg, #e0f2fe, #bae6fd)',
    'linear-gradient(135deg, #e0f7fa, #ade8f4)',
    'linear-gradient(135deg, #e0f2fe, #7dd3fc)',
    'linear-gradient(135deg, #c7d2fe, #a5b4fc)',
    'linear-gradient(135deg, #ecfeff, #a5f3fc)',
  ];

  MEMORIES.forEach((mem, idx) => {
    const card = document.createElement('div');
    card.className = 'washi-card';
    card.innerHTML = `
      <div class="washi-tape"></div>
      <div class="washi-card-inner">
        <div class="card-face card-face-front">
          <div class="card-circle-emoji" style="background: ${colors[idx % colors.length]}">
            ${mem.emoji}
          </div>
          <div class="card-title">${mem.title}</div>
          <span style="font-size: 11px; color: var(--text-muted); opacity: 0.8;">Tap to flip 💫</span>
        </div>
        <div class="card-face card-face-back">
          <div class="card-story-title">
            <span>${mem.title}</span>
            <span style="font-size: 12px; font-weight: normal; color: var(--text-muted);">${mem.date}</span>
          </div>
          <div class="card-story-text">${mem.story}</div>
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });

    storyGrid.appendChild(card);
  });

  // 2. Letters Grid
  const lettersGrid = document.getElementById('letters-grid');
  if (!lettersGrid) return;
  lettersGrid.innerHTML = '';

  BOTTLES.forEach((bottle, idx) => {
    const el = document.createElement('div');
    el.className = 'envelope-card';
    if (bottle.highlight) {
      el.classList.add('highlighted-envelope');
    }
    el.innerHTML = `
      <span class="envelope-icon">✉️</span>
      <div class="envelope-label">${bottle.label}</div>
      <div class="envelope-title">${bottle.title}</div>
    `;
    
    el.addEventListener('click', () => {
      openLetterModal(bottle.title, bottle.message);
    });

    lettersGrid.appendChild(el);
  });
}

// ── TAB: PHOTO GALLERY ────────────────────────────────────
// ── TAB: PHOTO GALLERY ────────────────────────────────────
let carouselRotation = 0;
let carouselAutoplayTimer = null;

function initGalleryTab() {
  const grid = document.getElementById('carousel-grid-3d');
  if (!grid) return;
  grid.innerHTML = '';

  const totalPhotos = PHOTOS.length;
  const angleStep = 360 / totalPhotos;
  
  const isMobile = window.innerWidth <= 768;
  const itemWidth = isMobile ? 180 : 230;
  const radius = Math.round((itemWidth / 2) / Math.tan(Math.PI / totalPhotos)) + 30;

  PHOTOS.forEach((photo, idx) => {
    const el = document.createElement('div');
    el.className = 'carousel-item-3d';
    
    const angle = idx * angleStep;
    el.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
    
    let imageContent = '';
    if (photo.src) {
      imageContent = `<img src="assests/${photo.src}" alt="${photo.caption}" />`;
    } else {
      imageContent = `<div class="polaroid-placeholder" style="background: ${photo.color}">📸</div>`;
    }

    el.innerHTML = `
      <div class="polaroid-img-wrapper">
        ${imageContent}
      </div>
      <div class="polaroid-caption">${photo.caption}</div>
    `;

    el.addEventListener('click', () => {
      openImageModal(photo.src, photo.caption, photo.color, '📸');
    });

    grid.appendChild(el);
  });

  const btnPrev = document.getElementById('btn-carousel-prev');
  const btnNext = document.getElementById('btn-carousel-next');

  // Avoid multiple listener bindings
  const newBtnPrev = btnPrev.cloneNode(true);
  const newBtnNext = btnNext.cloneNode(true);
  btnPrev.parentNode.replaceChild(newBtnPrev, btnPrev);
  btnNext.parentNode.replaceChild(newBtnNext, btnNext);

  newBtnPrev.addEventListener('click', () => {
    rotateCarousel(1);
    resetCarouselAutoplay();
  });

  newBtnNext.addEventListener('click', () => {
    rotateCarousel(-1);
    resetCarouselAutoplay();
  });

  carouselRotation = 0;
  grid.style.transform = `rotateY(0deg)`;
  startCarouselAutoplay();
}

function rotateCarousel(direction) {
  const grid = document.getElementById('carousel-grid-3d');
  if (!grid) return;
  const angleStep = 360 / PHOTOS.length;
  carouselRotation += direction * angleStep;
  grid.style.transform = `rotateY(${carouselRotation}deg)`;
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  carouselAutoplayTimer = setInterval(() => {
    rotateCarousel(-1);
  }, 4000);
}

function stopCarouselAutoplay() {
  if (carouselAutoplayTimer) {
    clearInterval(carouselAutoplayTimer);
    carouselAutoplayTimer = null;
  }
}

function resetCarouselAutoplay() {
  startCarouselAutoplay();
}

// ── TAB: FUN ZONE ─────────────────────────────────────────
function initFunTab() {
  // Start memory game
  resetMemoryGame();
  
  // Set up chat replay
  document.getElementById('btn-replay-chat')?.addEventListener('click', () => {
    startChatAnimation();
  });
}

// Memory Match Game Logic
function resetMemoryGame() {
  const grid = document.getElementById('game-grid');
  if (!grid) return;
  grid.innerHTML = '';

  gameMatchedPairs = 0;
  gameMoves = 0;
  gameFlippedCards = [];
  gameLock = false;
  
  document.getElementById('game-moves').textContent = '0';
  document.getElementById('game-matches').textContent = '0';

  const emojis = [...MEMORY_MATCH_EMOJIS, ...MEMORY_MATCH_EMOJIS];
  // Shuffle cards
  const shuffled = emojis.sort(() => Math.random() - 0.5);

  shuffled.forEach((emoji, idx) => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.dataset.emoji = emoji;
    card.dataset.index = idx;
    
    card.innerHTML = `
      <div class="game-card-inner">
        <div class="game-card-front">🎀</div>
        <div class="game-card-back">${emoji}</div>
      </div>
    `;

    card.addEventListener('click', () => {
      handleCardClick(card);
    });

    grid.appendChild(card);
  });
}

function handleCardClick(card) {
  if (gameLock) return;
  if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

  card.classList.add('flipped');
  gameFlippedCards.push(card);

  if (gameFlippedCards.length === 2) {
    gameMoves++;
    document.getElementById('game-moves').textContent = gameMoves;
    gameLock = true;

    const [card1, card2] = gameFlippedCards;
    
    if (card1.dataset.emoji === card2.dataset.emoji) {
      // Match found
      setTimeout(() => {
        card1.classList.add('matched');
        card2.classList.add('matched');
        gameMatchedPairs++;
        document.getElementById('game-matches').textContent = gameMatchedPairs;
        gameFlippedCards = [];
        gameLock = false;

        // Check for Win
        if (gameMatchedPairs === 8) {
          launchConfetti(document.getElementById('game-grid'));
        }
      }, 500);
    } else {
      // No match - Flip back
      setTimeout(() => {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        gameFlippedCards = [];
        gameLock = false;
      }, 1000);
    }
  }
}

// AI Chat Animation
function startChatAnimation() {
  stopChatAnimation();
  const container = document.getElementById('chat-scroller');
  if (!container) return;
  container.innerHTML = '';

  let msgIdx = 0;

  function printNextMessage() {
    if (msgIdx >= AI_CONVERSATION.length) return;
    
    const msg = AI_CONVERSATION[msgIdx];
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble bubble-${msg.speaker}`;
    bubble.innerHTML = `<strong>${msg.speaker === 'kiddo' ? 'Kiddo 🧁' : 'AI 🤖'}</strong><br>${msg.text}`;
    
    container.appendChild(bubble);
    
    // Trigger slide-in animation
    setTimeout(() => {
      bubble.classList.add('visible');
      container.scrollTop = container.scrollHeight;
    }, 50);

    msgIdx++;
    
    // Stagger delay based on message length
    const delay = Math.max(1000, msg.text.length * 30 + 600);
    chatTimer = setTimeout(printNextMessage, delay);
  }

  printNextMessage();
}

function stopChatAnimation() {
  if (chatTimer) {
    clearTimeout(chatTimer);
    chatTimer = null;
  }
}

// ── TAB: MEMORY VAULT ──────────────────────────────────────
function initVaultTab() {
  const chest = document.getElementById('chest-box');
  const itemsWrapper = document.getElementById('vault-items-wrapper');
  const triggerBtn = document.getElementById('vault-letter-btn');
  const hint = document.getElementById('chest-hint');

  // Vault Items render
  const grid = document.getElementById('vault-items-grid');
  if (grid) {
    grid.innerHTML = '';
    VAULT_ITEMS.forEach((item, idx) => {
      const el = document.createElement('div');
      el.className = 'vault-item-card';
      el.innerHTML = `
        <span class="vault-item-icon">${item.icon}</span>
        <div class="vault-item-name">${item.name}</div>
        <span style="font-size:10px;color:var(--text-muted);">Tap description</span>
      `;
      el.addEventListener('click', () => {
        openLetterModal(item.name, item.memory);
      });
      grid.appendChild(el);
    });
  }

  // Chest click to open
  chest?.addEventListener('click', () => {
    if (!chest.classList.contains('open')) {
      chest.classList.add('open');
      hint.textContent = 'Unlocked! 🔓 Click items to inspect.';
      hint.style.color = 'var(--mint-primary)';
      itemsWrapper.classList.add('visible');
      triggerBtn.classList.add('visible');
      launchConfetti(chest);
    }
  });

  // Final Letter Modal button
  triggerBtn?.addEventListener('click', () => {
    openLetterModal('A Letter From Oldy 💌', VAULT_LETTER);
  });

  // Easter Egg Drawer toggle
  const drawerHeader = document.getElementById('drawer-header');
  const drawerContent = document.getElementById('drawer-content');
  const drawerArrow = document.getElementById('drawer-arrow');
  
  drawerHeader?.addEventListener('click', () => {
    drawerContent.classList.toggle('open');
    drawerArrow.textContent = drawerContent.classList.contains('open') ? '▲' : '▼';
  });

  // Fill drawer with Jokes
  const jokesContainer = document.getElementById('jokes-container');
  if (jokesContainer) {
    jokesContainer.innerHTML = '';
    EASTER_JOKES.forEach(joke => {
      const el = document.createElement('div');
      el.className = 'joke-card';
      el.innerHTML = `
        <div class="joke-setup">❓ ${joke.setup}</div>
        <div class="joke-punchline">${joke.punchline}</div>
      `;
      el.addEventListener('click', () => {
        const p = el.querySelector('.joke-punchline');
        p.style.display = p.style.display === 'block' ? 'none' : 'block';
      });
      jokesContainer.appendChild(el);
    });
  }

  // Fill drawer with Secrets
  const secretsContainer = document.getElementById('secrets-container');
  if (secretsContainer) {
    secretsContainer.innerHTML = '';
    EASTER_SECRETS.forEach(sec => {
      const el = document.createElement('div');
      el.className = 'secret-bullet';
      el.textContent = sec;
      secretsContainer.appendChild(el);
    });
  }
}

// ── OVERLAY: BIRTHDAY WISHES (FINAL PAGE) ─────────────────
function openWishesOverlay() {
  const overlay = document.getElementById('page-wishes');
  if (!overlay) return;

  overlay.classList.add('active');
  
  // 1. Generate Twinkling Stars
  generateTwinkleStars();
  
  // 2. Play sequential fade-in lines
  playWishesTextLines();
}

function closeWishesOverlay() {
  const overlay = document.getElementById('page-wishes');
  if (overlay) {
    overlay.classList.remove('active');
  }
  // Reset text stage
  const stage = document.getElementById('wish-lines-stage');
  if (stage) stage.innerHTML = '';
  const flowerRow = document.getElementById('wish-blooming-row');
  if (flowerRow) flowerRow.innerHTML = '';
}

function generateTwinkleStars() {
  const overlay = document.getElementById('page-wishes');
  // Remove existing stars to avoid building up on repeat visits
  overlay.querySelectorAll('.twinkle-star').forEach(s => s.remove());

  for (let i = 0; i < 60; i++) {
    const star = document.createElement('div');
    star.className = 'twinkle-star';
    const size = Math.random() * 3 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 85}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    
    overlay.appendChild(star);
  }
}

function playWishesTextLines() {
  const stage = document.getElementById('wish-lines-stage');
  if (!stage) return;
  stage.innerHTML = '';

  const flowerRow = document.getElementById('wish-blooming-row');
  if (flowerRow) flowerRow.innerHTML = '';

  // Add line nodes
  FINAL_TEXT_LINES.forEach((line, idx) => {
    const span = document.createElement('span');
    span.className = 'wish-line';
    
    // Highlight styling check
    if (line.includes('permanent') || line.includes('Connection')) {
      span.classList.add('emphasis');
    }
    if (idx === FINAL_TEXT_LINES.length - 1) {
      span.classList.add('final-connection');
    }
    
    span.textContent = line;
    stage.appendChild(span);
  });

  // Stagger reveal of each line
  const lines = stage.querySelectorAll('.wish-line');
  lines.forEach((line, idx) => {
    setTimeout(() => {
      line.classList.add('visible');
      
      // Auto-scroll text stage on mobile if lines wrap
      stage.scrollTop = stage.scrollHeight;

      // On final line, trigger flowers blooming
      if (idx === lines.length - 1) {
        triggerFlowersBlooming();
      }
    }, idx * 1200 + 500);
  });
}

function triggerFlowersBlooming() {
  const row = document.getElementById('wish-blooming-row');
  if (!row) return;
  row.innerHTML = '';

  const oceanEmojis = ['🌊', '🐚', '🐬', '💙', '🐳', '🌟', '🌊', '🐚', '🐬', '💙'];
  
  oceanEmojis.forEach((emoji, idx) => {
    const container = document.createElement('div');
    container.className = 'bloom-flower';
    container.textContent = emoji;
    
    row.appendChild(container);
    
    // Trigger stagger slide-up
    setTimeout(() => {
      container.classList.add('visible');
    }, idx * 150 + 400);
  });
}

// ── PARTICLE: CONFETTI LAUNCHER ───────────────────────────
function launchConfetti(sourceEl) {
  const colors = ['#f472b6', '#60a5fa', '#f59e0b', '#10b981', '#a78bfa', '#f43f5e'];
  const rect = sourceEl.getBoundingClientRect();
  const cx = window.scrollX + rect.left + rect.width / 2;
  const cy = window.scrollY + rect.top + rect.height / 2;

  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const angle = (i / 50) * 360;
    const distance = 90 + Math.random() * 150;
    const dx = Math.cos((angle * Math.PI) / 180) * distance;
    const dy = Math.sin((angle * Math.PI) / 180) * distance - 60;
    
    piece.style.left = `${cx}px`;
    piece.style.top = `${cy}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.width = `${Math.random() * 8 + 6}px`;
    piece.style.height = `${Math.random() * 8 + 6}px`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '3px';
    piece.style.transform = 'translate(-50%, -50%)';
    piece.style.animation = `confetti-fall ${0.9 + Math.random() * 0.9}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`;
    piece.style.animationDelay = `${Math.random() * 0.15}s`;
    
    piece.style.setProperty('--dx', `${dx}px`);
    piece.style.setProperty('--dy', `${dy}px`);
    
    document.body.appendChild(piece);
    
    // Remove from DOM
    setTimeout(() => {
      piece.remove();
    }, 2000);
  }
}

// ── TAP PARTICLE EFFECT ───────────────────────────────────
document.addEventListener('click', (e) => {
  createTapParticle(e.clientX, e.clientY);
});

function createTapParticle(x, y) {
  const words = ['Kiddo 💙', 'Kiddo 🌊', 'Kiddo ✨', 'Kiddo 🐚', 'Kiddo 🐬', 'Kiddo 🧁'];
  const randomWord = words[Math.floor(Math.random() * words.length)];
  
  const span = document.createElement('span');
  span.className = 'tap-particle';
  span.textContent = randomWord;
  
  const scrollX = window.scrollX || window.pageXOffset;
  const scrollY = window.scrollY || window.pageYOffset;
  
  span.style.left = `${x + scrollX}px`;
  span.style.top = `${y + scrollY}px`;
  
  const angle = Math.round((Math.random() - 0.5) * 40);
  span.style.setProperty('--angle', `${angle}deg`);
  
  document.body.appendChild(span);
  
  setTimeout(() => {
    span.remove();
  }, 1000);
}

function checkBirthdayCountdown() {
  const overlay = document.getElementById('birthday-countdown-overlay');
  if (!overlay) return;

  // Check URL query parameters for dev/preview bypass
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('dev') === 'true' || urlParams.get('preview') === 'true') {
    overlay.remove();
    return;
  }

  const targetDate = new Date(BIRTHDAY_DATE).getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      unlockOverlay();
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('countdown-days').textContent = String(days).padStart(2, '0');
    document.getElementById('countdown-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('countdown-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('countdown-seconds').textContent = String(seconds).padStart(2, '0');
  }

  function unlockOverlay() {
    overlay.classList.add('unlocked');
    clearInterval(timerInterval);
    setTimeout(() => {
      overlay.remove();
    }, 1000);
  }

  // Playful message: Click title 5 times to show a tease message
  let titleClicks = 0;
  const titleEl = overlay.querySelector('.countdown-title');
  const descEl = overlay.querySelector('.countdown-desc');
  titleEl?.addEventListener('click', () => {
    titleClicks++;
    if (titleClicks >= 5) {
      descEl.innerHTML = `<span style="color: #38bdf8; font-weight: 700; display: block; margin: 12px 0; font-size: 15px; animation: pageEnter 0.5s ease; line-height: 1.5;">dont waste your energy you can only see the site on your bday , anyways advance happy birthday kidddooo 💙🎂</span>`;
      titleClicks = 0; // Reset count
    }
  });

  updateTimer();
  const timerInterval = setInterval(updateTimer, 1000);
}
