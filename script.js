/* ===================================================
   PRISM Gallery — script.js
   Vanilla JS: filter, search, sort, lightbox,
   infinite scroll, CSS filters, drag-drop upload
   =================================================== */

/* ── 1. Data ─────────────────────────────────────── */

const CATEGORIES = ['Nature', 'Animals', 'Tech', 'People', 'Architecture', 'Abstract'];

// Fallback placeholder generator (used for user uploads)
function placeImg(w, h, seed, text = '') {
  const PALETTES = [
    ['2d4a3e','a8d5b5'],['1a2744','7fa8d4'],['3d2b1f','c4956a'],
    ['2c1f3d','a07cc5'],['3a2e1a','c9a84c'],['1e3a3a','6fcfcf'],
  ];
  const [bg, fg] = PALETTES[seed % PALETTES.length];
  const label = text ? encodeURIComponent(text.slice(0, 20)) : `${w}x${h}`;
  return `https://placehold.co/${w}x${h}/${bg}/${fg}?text=${label}`;
}

// Real photos from Unsplash (free, no API key needed via source.unsplash.com)
// Each image has a curated Unsplash photo ID matched to its title/category
const IMAGES = [
  // ── Nature ──────────────────────────────────────────────────────────────
  {
    id: 1, title: 'Golden Hour Valley',
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    category: 'Nature', tags: ['landscape','sunset','golden'],
    dateAdded: '2025-03-10', popularity: 248, views: 248,
  },
  {
    id: 2, title: 'Misty Mountain Range',
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    category: 'Nature', tags: ['mountain','mist','morning'],
    dateAdded: '2025-02-28', popularity: 196, views: 196,
  },
  {
    id: 3, title: 'Forest Canopy Light',
    src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
    category: 'Nature', tags: ['forest','light','trees'],
    dateAdded: '2025-01-14', popularity: 310, views: 310,
  },
  {
    id: 4, title: 'Desert Dunes at Dawn',
    src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
    category: 'Nature', tags: ['desert','dunes','sunrise'],
    dateAdded: '2025-04-02', popularity: 175, views: 175,
  },
  {
    id: 5, title: 'Turquoise Coastline',
    src: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80',
    category: 'Nature', tags: ['ocean','coast','water'],
    dateAdded: '2025-03-22', popularity: 402, views: 402,
  },
  {
    id: 6, title: 'Autumn Reflection',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    category: 'Nature', tags: ['autumn','lake','reflection'],
    dateAdded: '2024-11-05', popularity: 289, views: 289,
  },
  {
    id: 37, title: 'Rainforest Canopy',
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
    category: 'Nature', tags: ['rainforest','green','lush'],
    dateAdded: '2025-03-25', popularity: 143, views: 143,
  },
  // ── Animals ─────────────────────────────────────────────────────────────
  {
    id: 7, title: 'Lone Arctic Fox',
    src: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&q=80',
    category: 'Animals', tags: ['fox','arctic','wildlife'],
    dateAdded: '2025-02-18', popularity: 341, views: 341,
  },
  {
    id: 8, title: 'Eagle in Flight',
    src: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80',
    category: 'Animals', tags: ['eagle','bird','flight'],
    dateAdded: '2025-01-30', popularity: 278, views: 278,
  },
  {
    id: 9, title: 'Tiger Close-Up',
    src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80',
    category: 'Animals', tags: ['tiger','portrait','wild'],
    dateAdded: '2025-03-05', popularity: 519, views: 519,
  },
  {
    id: 10, title: 'Whale Beneath Waves',
    src: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800&q=80',
    category: 'Animals', tags: ['whale','ocean','underwater'],
    dateAdded: '2025-04-01', popularity: 463, views: 463,
  },
  {
    id: 11, title: 'Butterfly Garden',
    src: 'https://images.unsplash.com/photo-1444927714506-8492d94b4e3d?w=800&q=80',
    category: 'Animals', tags: ['butterfly','garden','macro'],
    dateAdded: '2024-12-12', popularity: 188, views: 188,
  },
  {
    id: 12, title: 'Wolves at Dusk',
    src: 'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?w=800&q=80',
    category: 'Animals', tags: ['wolf','pack','dusk'],
    dateAdded: '2025-02-08', popularity: 376, views: 376,
  },
  {
    id: 38, title: 'Polar Bear Cub',
    src: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=800&q=80',
    category: 'Animals', tags: ['polar','bear','cute'],
    dateAdded: '2025-02-11', popularity: 503, views: 503,
  },
  // ── Tech ────────────────────────────────────────────────────────────────
  {
    id: 13, title: 'Circuit Board Macro',
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    category: 'Tech', tags: ['circuit','hardware','green'],
    dateAdded: '2025-01-20', popularity: 221, views: 221,
  },
  {
    id: 14, title: 'Neon Server Room',
    src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    category: 'Tech', tags: ['server','neon','data'],
    dateAdded: '2025-03-14', popularity: 307, views: 307,
  },
  {
    id: 15, title: 'Holographic UI',
    src: 'https://images.unsplash.com/photo-1592659762303-90081d34b277?w=800&q=80',
    category: 'Tech', tags: ['hologram','ui','futuristic'],
    dateAdded: '2025-04-05', popularity: 498, views: 498,
  },
  {
    id: 16, title: 'Drone Aerial Shot',
    src: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
    category: 'Tech', tags: ['drone','aerial','swarm'],
    dateAdded: '2025-02-25', popularity: 261, views: 261,
  },
  {
    id: 17, title: 'Fiber Optic Network',
    src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
    category: 'Tech', tags: ['fiber','network','light'],
    dateAdded: '2024-11-20', popularity: 183, views: 183,
  },
  {
    id: 18, title: 'Robot Assembly Line',
    src: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
    category: 'Tech', tags: ['robot','automation','factory'],
    dateAdded: '2025-01-07', popularity: 345, views: 345,
  },
  {
    id: 39, title: 'AI Neural Render',
    src: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    category: 'Tech', tags: ['ai','neural','render'],
    dateAdded: '2025-04-07', popularity: 561, views: 561,
  },
  // ── People ──────────────────────────────────────────────────────────────
  {
    id: 19, title: 'Street Photographer',
    src: 'https://images.unsplash.com/photo-1501436513145-30f24e19fcc8?w=800&q=80',
    category: 'People', tags: ['street','photography','urban'],
    dateAdded: '2025-03-18', popularity: 412, views: 412,
  },
  {
    id: 20, title: 'Chef in Motion',
    src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    category: 'People', tags: ['chef','kitchen','food'],
    dateAdded: '2025-02-14', popularity: 294, views: 294,
  },
  {
    id: 21, title: 'Dancer Silhouette',
    src: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=800&q=80',
    category: 'People', tags: ['dance','silhouette','art'],
    dateAdded: '2025-01-25', popularity: 367, views: 367,
  },
  {
    id: 22, title: 'Market Vendor',
    src: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=800&q=80',
    category: 'People', tags: ['market','vendor','culture'],
    dateAdded: '2025-04-08', popularity: 155, views: 155,
  },
  {
    id: 23, title: 'Climber at Summit',
    src: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&q=80',
    category: 'People', tags: ['climbing','summit','adventure'],
    dateAdded: '2025-03-01', popularity: 524, views: 524,
  },
  {
    id: 24, title: 'Musician on Stage',
    src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80',
    category: 'People', tags: ['music','stage','concert'],
    dateAdded: '2024-12-31', popularity: 439, views: 439,
  },
  {
    id: 40, title: 'Midnight Busker',
    src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    category: 'People', tags: ['busker','midnight','urban'],
    dateAdded: '2025-03-30', popularity: 299, views: 299,
  },
  // ── Architecture ────────────────────────────────────────────────────────
  {
    id: 25, title: 'Glass Tower Facade',
    src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    category: 'Architecture', tags: ['glass','tower','modern'],
    dateAdded: '2025-02-20', popularity: 267, views: 267,
  },
  {
    id: 26, title: 'Roman Arches',
    src: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
    category: 'Architecture', tags: ['roman','arch','historic'],
    dateAdded: '2025-01-12', popularity: 313, views: 313,
  },
  {
    id: 27, title: 'Brutalist Interior',
    src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
    category: 'Architecture', tags: ['brutalist','concrete','bold'],
    dateAdded: '2025-03-28', popularity: 390, views: 390,
  },
  {
    id: 28, title: 'Wooden Bridge Trail',
    src: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=800&q=80',
    category: 'Architecture', tags: ['bridge','wood','nature'],
    dateAdded: '2024-10-14', popularity: 192, views: 192,
  },
  {
    id: 29, title: 'Spiral Staircase',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    category: 'Architecture', tags: ['spiral','stairs','geometry'],
    dateAdded: '2025-04-04', popularity: 541, views: 541,
  },
  {
    id: 30, title: 'Abandoned Warehouse',
    src: 'https://images.unsplash.com/photo-1509460913899-515f1df34fea?w=800&q=80',
    category: 'Architecture', tags: ['abandoned','urban','decay'],
    dateAdded: '2025-02-03', popularity: 235, views: 235,
  },
  // ── Abstract ────────────────────────────────────────────────────────────
  {
    id: 31, title: 'Ink Drop Bloom',
    src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&q=80',
    category: 'Abstract', tags: ['ink','water','macro'],
    dateAdded: '2025-01-18', popularity: 388, views: 388,
  },
  {
    id: 32, title: 'Fractal Geometry',
    src: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=800&q=80',
    category: 'Abstract', tags: ['fractal','math','pattern'],
    dateAdded: '2025-03-07', popularity: 302, views: 302,
  },
  {
    id: 33, title: 'Smoke Portrait',
    src: 'https://images.unsplash.com/photo-1534103362078-d07e750bd0c4?w=800&q=80',
    category: 'Abstract', tags: ['smoke','portrait','dark'],
    dateAdded: '2025-02-22', popularity: 457, views: 457,
  },
  {
    id: 34, title: 'Light Prism Scatter',
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    category: 'Abstract', tags: ['light','prism','rainbow'],
    dateAdded: '2025-04-06', popularity: 211, views: 211,
  },
  {
    id: 35, title: 'Oil Slick Surface',
    src: 'https://images.unsplash.com/photo-1520121401995-928cd50d4e27?w=800&q=80',
    category: 'Abstract', tags: ['oil','texture','color'],
    dateAdded: '2024-12-18', popularity: 169, views: 169,
  },
  {
    id: 36, title: 'Aurora Borealis',
    src: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    category: 'Abstract', tags: ['aurora','northern','lights'],
    dateAdded: '2025-01-02', popularity: 486, views: 486,
  },
];

// Constant for "trending" threshold
const TRENDING_THRESHOLD = 400;

/* ── 2. State ─────────────────────────────────────── */
const state = {
  search:       '',
  category:     'All',
  activeTags:   [],        // multi-select tags
  sort:         'default',
  cssFilters: {
    grayscale:  false,
    sepia:      false,
    brightness: 100,
    contrast:   100,
  },
  displayedCount: 12,       // for infinite scroll simulation
  PAGE_SIZE:      8,
  lightboxIndex:  -1,       // index in currentFiltered
};

let currentFiltered = [];   // always the current derived list

/* ── 3. DOM refs ──────────────────────────────────── */
const searchInput      = document.getElementById('searchInput');
const searchClear      = document.getElementById('searchClear');
const categoryFilters  = document.getElementById('categoryFilters');
const sortSelect       = document.getElementById('sortSelect');
const galleryGrid      = document.getElementById('galleryGrid');
const resultsText      = document.getElementById('resultsText');
const activeFiltersEl  = document.getElementById('activeFilters');
const emptyState       = document.getElementById('emptyState');
const tagCloud         = document.getElementById('tagCloud');
const scrollSentinel   = document.getElementById('scrollSentinel');
const themeToggle      = document.getElementById('themeToggle');
const uploadBtn        = document.getElementById('uploadBtn');
const sidebarToggle    = document.getElementById('sidebarToggle');
const sidebar          = document.getElementById('sidebar');
const statTotal        = document.getElementById('statTotal');
const statShown        = document.getElementById('statShown');
const statViews        = document.getElementById('statViews');
// Lightbox
const lightbox         = document.getElementById('lightbox');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');
const lbClose          = document.getElementById('lbClose');
const lbPrev           = document.getElementById('lbPrev');
const lbNext           = document.getElementById('lbNext');
const lbImage          = document.getElementById('lbImage');
const lbTitle          = document.getElementById('lbTitle');
const lbCat            = document.getElementById('lbCat');
const lbDate           = document.getElementById('lbDate');
const lbViews          = document.getElementById('lbViews');
const lbTags           = document.getElementById('lbTags');
const lbTrending       = document.getElementById('lbTrending');
// CSS filter controls
const filterGrayscale  = document.getElementById('filterGrayscale');
const filterSepia      = document.getElementById('filterSepia');
const filterBrightness = document.getElementById('filterBrightness');
const filterContrast   = document.getElementById('filterContrast');
const brightnessVal    = document.getElementById('brightnessVal');
const contrastVal      = document.getElementById('contrastVal');
const resetFiltersBtn  = document.getElementById('resetFilters');
// Upload
const uploadModal      = document.getElementById('uploadModal');
const uploadBackdrop   = document.getElementById('uploadBackdrop');
const uploadClose      = document.getElementById('uploadClose');
const dropzone         = document.getElementById('dropzone');
const fileInput        = document.getElementById('fileInput');
const browseBtnTrigger = document.getElementById('browseBtnTrigger');
const newTitle         = document.getElementById('newTitle');
const newCategory      = document.getElementById('newCategory');
const newTags          = document.getElementById('newTags');
const confirmUpload    = document.getElementById('confirmUpload');
const resetAll         = document.getElementById('resetAll');

// Sidebar overlay (create programmatically)
const sidebarOverlay   = document.createElement('div');
sidebarOverlay.className = 'sidebar-overlay';
document.body.appendChild(sidebarOverlay);

/* ── 4. Filter & Sort ─────────────────────────────── */

function getFiltered() {
  let results = [...IMAGES];

  // Category
  if (state.category !== 'All') {
    results = results.filter(img => img.category === state.category);
  }

  // Search (title + tags)
  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    results = results.filter(img =>
      img.title.toLowerCase().includes(q) ||
      img.tags.some(t => t.includes(q))
    );
  }

  // Active tags (all must match)
  if (state.activeTags.length > 0) {
    results = results.filter(img =>
      state.activeTags.every(tag => img.tags.includes(tag))
    );
  }

  // Sort
  if (state.sort === 'name') {
    results.sort((a, b) => a.title.localeCompare(b.title));
  } else if (state.sort === 'date') {
    results.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
  } else if (state.sort === 'popularity') {
    results.sort((a, b) => b.views - a.views);
  }

  return results;
}

/* ── 5. Build CSS filter string ──────────────────── */
function buildCSSFilter() {
  const { grayscale, sepia, brightness, contrast } = state.cssFilters;
  const parts = [];
  if (grayscale)    parts.push('grayscale(1)');
  if (sepia)        parts.push('sepia(0.8)');
  if (brightness !== 100) parts.push(`brightness(${brightness / 100})`);
  if (contrast !== 100)   parts.push(`contrast(${contrast / 100})`);
  return parts.join(' ') || 'none';
}

/* ── 6. Render Gallery ────────────────────────────── */

function renderGallery(images, append = false) {
  const cssFilter = buildCSSFilter();

  if (!append) {
    galleryGrid.innerHTML = '';
  }

  const start = append ? galleryGrid.querySelectorAll('.gallery-card').length : 0;
  const slice = images.slice(start, start + state.PAGE_SIZE + (append ? state.PAGE_SIZE : state.displayedCount - start));

  const sliceActual = append
    ? images.slice(galleryGrid.querySelectorAll('.gallery-card').length,
                   galleryGrid.querySelectorAll('.gallery-card').length + state.PAGE_SIZE)
    : images.slice(0, state.displayedCount);

  sliceActual.forEach((img, idx) => {
    const card = createCard(img, cssFilter);
    // Stagger animation
    card.style.animationDelay = `${idx * 0.04}s`;
    galleryGrid.appendChild(card);
  });
}

function createCard(img, cssFilter) {
  const card = document.createElement('div');
  card.className = 'gallery-card' + (img.views >= TRENDING_THRESHOLD ? ' trending' : '');
  card.dataset.id = img.id;

  const isTrending = img.views >= TRENDING_THRESHOLD;

  card.innerHTML = `
    <div class="card-img-wrap">
      <img src="${img.src}" alt="${img.title}" loading="lazy" style="filter:${cssFilter}"/>
      <div class="card-overlay">
        <div class="overlay-title">${img.title}</div>
        <div class="overlay-desc">${img.tags.map(t => '#' + t).join(' ')}</div>
      </div>
      <div class="views-badge">👁 ${formatNum(img.views)}</div>
    </div>
    <div class="card-info">
      <div class="card-title">${img.title}</div>
      <div class="card-meta">
        <span class="card-cat">${img.category}</span>
        <span class="card-date">${formatDate(img.dateAdded)}</span>
      </div>
    </div>
  `;

  card.addEventListener('click', () => openLightbox(img.id));
  return card;
}

/* ── 7. Full Render (recalculate everything) ─────── */
function render() {
  currentFiltered = getFiltered();
  state.displayedCount = Math.min(12, currentFiltered.length);
  renderGallery(currentFiltered);
  updateResultsBar();
  updateStats();
  updateActiveFiltersBar();
  emptyState.style.display = currentFiltered.length === 0 ? 'block' : 'none';
}

/* ── 8. Results bar ──────────────────────────────── */
function updateResultsBar() {
  const shown = Math.min(state.displayedCount, currentFiltered.length);
  const total = currentFiltered.length;
  resultsText.textContent = `${total} image${total !== 1 ? 's' : ''} found · showing ${shown}`;
}

function updateActiveFiltersBar() {
  activeFiltersEl.innerHTML = '';

  if (state.category !== 'All') {
    activeFiltersEl.appendChild(makeBadge(state.category, () => {
      state.category = 'All';
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      document.querySelector('.cat-btn[data-cat="All"]').classList.add('active');
      render();
    }));
  }

  state.activeTags.forEach(tag => {
    activeFiltersEl.appendChild(makeBadge(`#${tag}`, () => {
      state.activeTags = state.activeTags.filter(t => t !== tag);
      document.querySelectorAll('.tag-pill').forEach(p => {
        if (p.dataset.tag === tag) p.classList.remove('active');
      });
      render();
    }));
  });
}

function makeBadge(label, onRemove) {
  const span = document.createElement('span');
  span.className = 'active-tag-badge';
  span.innerHTML = `${label} <button>✕</button>`;
  span.querySelector('button').addEventListener('click', onRemove);
  return span;
}

/* ── 9. Stats ────────────────────────────────────── */
function updateStats() {
  statTotal.textContent = IMAGES.length;
  statShown.textContent = Math.min(state.displayedCount, currentFiltered.length);
  statViews.textContent = formatNum(IMAGES.reduce((s, i) => s + i.views, 0));
}

/* ── 10. Tag Cloud ───────────────────────────────── */
function buildTagCloud() {
  // Collect all tags with frequency
  const tagCount = {};
  IMAGES.forEach(img => img.tags.forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  // Sort by frequency
  const sorted = Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 28);

  tagCloud.innerHTML = '';
  sorted.forEach(([tag]) => {
    const pill = document.createElement('button');
    pill.className = 'tag-pill';
    pill.dataset.tag = tag;
    pill.textContent = tag;
    pill.addEventListener('click', () => toggleTag(tag, pill));
    tagCloud.appendChild(pill);
  });
}

function toggleTag(tag, pill) {
  if (state.activeTags.includes(tag)) {
    state.activeTags = state.activeTags.filter(t => t !== tag);
    pill.classList.remove('active');
  } else {
    state.activeTags.push(tag);
    pill.classList.add('active');
  }
  render();
}

/* ── 11. Lightbox ────────────────────────────────── */
function openLightbox(id) {
  const idx = currentFiltered.findIndex(img => img.id === id);
  if (idx < 0) return;

  // Increment view count
  const imgObj = IMAGES.find(i => i.id === id);
  if (imgObj) {
    imgObj.views += 1;
    // Update card badge if visible
    const card = galleryGrid.querySelector(`[data-id="${id}"]`);
    if (card) {
      const badge = card.querySelector('.views-badge');
      if (badge) badge.innerHTML = `👁 ${formatNum(imgObj.views)}`;
      if (imgObj.views >= TRENDING_THRESHOLD) card.classList.add('trending');
    }
  }

  state.lightboxIndex = idx;
  populateLightbox(idx);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function populateLightbox(idx) {
  const img = currentFiltered[idx];
  if (!img) return;

  lbImage.src  = img.src;
  lbImage.alt  = img.title;
  lbTitle.textContent = img.title;
  lbCat.textContent   = img.category;
  lbDate.textContent  = formatDate(img.dateAdded);
  lbViews.textContent = `👁 ${formatNum(img.views)} views`;
  lbTags.innerHTML    = img.tags.map(t => `<span class="lb-tag">#${t}</span>`).join('');
  lbTrending.style.display = img.views >= TRENDING_THRESHOLD ? 'block' : 'none';

  // Prev/Next visibility
  lbPrev.style.opacity = idx === 0 ? '0.3' : '1';
  lbNext.style.opacity = idx === currentFiltered.length - 1 ? '0.3' : '1';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function lightboxNav(dir) {
  const newIdx = state.lightboxIndex + dir;
  if (newIdx < 0 || newIdx >= currentFiltered.length) return;
  state.lightboxIndex = newIdx;
  populateLightbox(newIdx);
}

lbClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => lightboxNav(-1));
lbNext.addEventListener('click', () => lightboxNav(1));

/* ── 12. Keyboard navigation ─────────────────────── */
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('open')) {
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   lightboxNav(-1);
    if (e.key === 'ArrowRight')  lightboxNav(1);
  }
});

/* ── 13. Search ──────────────────────────────────── */
searchInput.addEventListener('input', () => {
  state.search = searchInput.value;
  searchClear.classList.toggle('visible', state.search.length > 0);
  render();
});

searchClear.addEventListener('click', () => {
  searchInput.value = '';
  state.search = '';
  searchClear.classList.remove('visible');
  render();
  searchInput.focus();
});

/* ── 14. Category filters ────────────────────────── */
categoryFilters.addEventListener('click', e => {
  const btn = e.target.closest('.cat-btn');
  if (!btn) return;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.category = btn.dataset.cat;
  render();
});

/* ── 15. Sort ────────────────────────────────────── */
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  render();
});

/* ── 16. CSS Filters ─────────────────────────────── */
function applyCSSFilters() {
  const f = buildCSSFilter();
  galleryGrid.querySelectorAll('.card-img-wrap img').forEach(img => {
    img.style.filter = f;
  });
}

filterGrayscale.addEventListener('change', () => {
  state.cssFilters.grayscale = filterGrayscale.checked;
  applyCSSFilters();
});
filterSepia.addEventListener('change', () => {
  state.cssFilters.sepia = filterSepia.checked;
  applyCSSFilters();
});
filterBrightness.addEventListener('input', () => {
  state.cssFilters.brightness = +filterBrightness.value;
  brightnessVal.textContent = filterBrightness.value + '%';
  applyCSSFilters();
});
filterContrast.addEventListener('input', () => {
  state.cssFilters.contrast = +filterContrast.value;
  contrastVal.textContent = filterContrast.value + '%';
  applyCSSFilters();
});
resetFiltersBtn.addEventListener('click', () => {
  state.cssFilters = { grayscale: false, sepia: false, brightness: 100, contrast: 100 };
  filterGrayscale.checked    = false;
  filterSepia.checked        = false;
  filterBrightness.value     = 100;
  filterContrast.value       = 100;
  brightnessVal.textContent  = '100%';
  contrastVal.textContent    = '100%';
  applyCSSFilters();
});

/* ── 17. Theme toggle ────────────────────────────── */
themeToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.dataset.theme === 'dark';
  html.dataset.theme = isDark ? 'light' : 'dark';
});

/* ── 18. Reset All ───────────────────────────────── */
function doResetAll() {
  state.search       = '';
  state.category     = 'All';
  state.activeTags   = [];
  state.sort         = 'default';
  searchInput.value  = '';
  searchClear.classList.remove('visible');
  sortSelect.value   = 'default';
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.cat-btn[data-cat="All"]').classList.add('active');
  document.querySelectorAll('.tag-pill').forEach(p => p.classList.remove('active'));
  render();
}
resetAll.addEventListener('click', doResetAll);

/* ── 19. Infinite Scroll ─────────────────────────── */
const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    const shown = galleryGrid.querySelectorAll('.gallery-card').length;
    if (shown < currentFiltered.length) {
      state.displayedCount = shown + state.PAGE_SIZE;
      // Append next batch
      const cssFilter = buildCSSFilter();
      const nextBatch = currentFiltered.slice(shown, shown + state.PAGE_SIZE);
      nextBatch.forEach((img, idx) => {
        const card = createCard(img, cssFilter);
        card.style.animationDelay = `${idx * 0.05}s`;
        galleryGrid.appendChild(card);
      });
      updateResultsBar();
      updateStats();
    }
  }
}, { threshold: 0.1 });

observer.observe(scrollSentinel);

/* ── 20. Sidebar toggle (mobile) ─────────────────── */
sidebarToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  sidebarOverlay.classList.toggle('open');
});
sidebarOverlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('open');
});

/* ── 21. Upload Modal ────────────────────────────── */
let pendingUploadSrc = null;

uploadBtn.addEventListener('click', () => {
  uploadModal.classList.add('open');
  document.body.style.overflow = 'hidden';
});
uploadClose.addEventListener('click', closeUploadModal);
uploadBackdrop.addEventListener('click', closeUploadModal);

function closeUploadModal() {
  uploadModal.classList.remove('open');
  document.body.style.overflow = '';
  pendingUploadSrc = null;
  dropzone.querySelector('p').textContent = 'Drag & drop an image here';
  newTitle.value    = '';
  newTags.value     = '';
}

browseBtnTrigger.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (file) handleDroppedFile(file);
});

// Drag-and-drop on dropzone
dropzone.addEventListener('dragover', e => {
  e.preventDefault();
  dropzone.classList.add('drag-over');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
dropzone.addEventListener('drop', e => {
  e.preventDefault();
  dropzone.classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) handleDroppedFile(file);
});

function handleDroppedFile(file) {
  const reader = new FileReader();
  reader.onload = ev => {
    pendingUploadSrc = ev.target.result;
    dropzone.querySelector('p').textContent = `✓ ${file.name}`;
    if (!newTitle.value) newTitle.value = file.name.replace(/\.[^.]+$/, '');
  };
  reader.readAsDataURL(file);
}

confirmUpload.addEventListener('click', () => {
  const title  = newTitle.value.trim() || 'Untitled';
  const cat    = newCategory.value;
  const tags   = newTags.value.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
  const today  = new Date().toISOString().slice(0, 10);
  const newId  = Date.now();

  // Use uploaded image or a random placehold.co URL
  const src = pendingUploadSrc || placeImg(400, 300, IMAGES.length, title);

  const newImg = {
    id: newId,
    src,
    title,
    category:  cat,
    tags:      tags.length ? tags : ['user-upload'],
    dateAdded: today,
    popularity: 0,
    views: 0,
  };

  IMAGES.unshift(newImg);
  closeUploadModal();
  buildTagCloud();
  render();
});

/* ── 22. Helpers ─────────────────────────────────── */
function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return String(n);
}
function formatDate(str) {
  const d = new Date(str);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
}

/* ── 23. Init ────────────────────────────────────── */
buildTagCloud();
render();
