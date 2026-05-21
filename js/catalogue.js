/**
 * catalogue.js — Product grid renderer and category filter
 *
 * Reads products from localStorage ('lg_products') on every page load,
 * falling back to PRODUCTS_DEFAULT from data/products.js.
 * Renders gradient placeholders when product.image is empty.
 */

/* ---- Data helpers ---- */

function getProducts() {
  try {
    const saved = localStorage.getItem('lg_products');
    return saved ? JSON.parse(saved) : PRODUCTS_DEFAULT;
  } catch (_) {
    return PRODUCTS_DEFAULT;
  }
}

/* ---- WhatsApp SVG icon (inline) ---- */
const WA_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15
           -.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075
           -.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059
           -.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52
           .149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52
           -.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51
           -.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372
           -.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074
           .149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625
           .712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413
           .248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
  <path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.046 22l4.932-1.363A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.952 7.952 0 0 1-4.031-1.094l-.289-.172-2.928.81.782-2.86-.189-.295A7.96 7.96 0 0 1 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/>
</svg>`;

/* ---- Heart SVG icon ---- */
const HEART_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
</svg>`;

/* ---- Tag → CSS class map ---- */
const TAG_CLASS = {
  SALE:       'tag-sale',
  NEW:        'tag-new',
  BESTSELLER: 'tag-bestseller',
  LIMITED:    'tag-limited',
  EXCLUSIVE:  'tag-exclusive',
};

/* ---- Build a single product card element ---- */
function buildCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';

  // ---- Thumbnail ----
  const thumb = document.createElement('div');
  thumb.className = 'product-thumb';

  if (product.image && product.image.trim() !== '') {
    const img = document.createElement('img');
    img.src   = product.image.trim();
    img.alt   = product.name;
    img.loading = 'lazy';
    // Fallback to gradient if image fails to load
    img.onerror = function () {
      this.remove();
      applyGradient(thumb, product.colors);
    };
    thumb.appendChild(img);
  } else {
    // Gradient placeholder using product colour palette
    applyGradient(thumb, product.colors);
  }

  // Tag badge
  if (product.tag) {
    const tagEl = document.createElement('span');
    tagEl.className = `product-tag ${TAG_CLASS[product.tag.toUpperCase()] || ''}`;
    tagEl.textContent = product.tag;
    thumb.appendChild(tagEl);
  }

  // Wishlist heart
  const wish = document.createElement('button');
  wish.className  = 'product-wish';
  wish.innerHTML  = HEART_SVG;
  wish.setAttribute('aria-label', 'Add to wishlist');
  wish.addEventListener('click', () => wish.classList.toggle('active'));
  thumb.appendChild(wish);

  card.appendChild(thumb);

  // ---- Info block ----
  const info = document.createElement('div');
  info.className = 'product-info';

  info.innerHTML = `
    <p class="product-category">${escHtml(product.category || '')}</p>
    <h3 class="product-name">${escHtml(product.name)}</h3>
    <p class="product-price">₹${Number(product.price).toLocaleString('en-IN')}</p>
  `;

  // WhatsApp button
  const waBtn = document.createElement('button');
  waBtn.className = 'whatsapp-btn';
  waBtn.innerHTML = `${WA_SVG} Order on WhatsApp`;
  waBtn.addEventListener('click', () => orderOnWhatsApp(product.name, product.price));
  info.appendChild(waBtn);

  card.appendChild(info);
  return card;
}

/* ---- Apply gradient background ---- */
function applyGradient(el, colors) {
  if (!colors || colors.length < 2) {
    el.style.background = 'linear-gradient(135deg, #E8E0D4, #C8BFB4)';
    return;
  }
  el.style.background = `linear-gradient(135deg, ${colors[0]}, ${colors[1] || colors[0]})`;
}

/* ---- Escape HTML for safe text insertion ---- */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ---- Build filter buttons ---- */
function buildFilters(products, filterBar, onFilter) {
  filterBar.innerHTML = '';

  // "All" button
  const allBtn = document.createElement('button');
  allBtn.className = 'filter-btn active';
  allBtn.textContent = 'All';
  allBtn.dataset.cat = '';
  filterBar.appendChild(allBtn);

  // Unique categories
  const cats = [...new Set(products.map(p => p.category).filter(Boolean))];
  cats.forEach(cat => {
    const btn = document.createElement('button');
    btn.className   = 'filter-btn';
    btn.textContent = cat;
    btn.dataset.cat = cat;
    filterBar.appendChild(btn);
  });

  // Click handler
  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    onFilter(btn.dataset.cat);
  });
}

/* ---- Main render ---- */
function renderCatalogue() {
  const grid      = document.getElementById('product-grid');
  const filterBar = document.getElementById('filter-bar');
  if (!grid) return;

  const products     = getProducts();
  let activeCategory = '';

  function render(cat) {
    const list = cat ? products.filter(p => p.category === cat) : products;
    grid.innerHTML = '';

    if (list.length === 0) {
      grid.innerHTML = '<p class="catalogue-empty">No products found.</p>';
      return;
    }

    list.forEach(p => grid.appendChild(buildCard(p)));
  }

  if (filterBar) {
    buildFilters(products, filterBar, cat => {
      activeCategory = cat;
      render(cat);
    });
  }

  render(activeCategory);
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', renderCatalogue);
