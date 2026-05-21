/**
 * admin.js — localStorage-powered admin panel
 *
 * Manages products (add, edit, delete, drag-to-reorder) and the WhatsApp number.
 * All changes are saved to localStorage and picked up by index.html immediately.
 */

/* ============================================================
   Auth — Login / Logout
   ============================================================ */

const DEFAULT_PASSWORD = 'loveguru123';
const LS_PASSWORD      = 'lg_admin_pass';
const SS_AUTH          = 'lg_admin_auth';

function getPassword() {
  return localStorage.getItem(LS_PASSWORD) || DEFAULT_PASSWORD;
}

function initAuth() {
  // Already logged in this browser tab → show dashboard immediately
  if (sessionStorage.getItem(SS_AUTH) === '1') {
    showDashboard(false); // no animation on page load
    return;
  }
  // Show login screen (it's visible by default in HTML)
  const form = document.getElementById('login-form');
  if (form) form.addEventListener('submit', handleLogin);
}

function handleLogin(e) {
  e.preventDefault();
  const pw      = document.getElementById('login-password').value;
  const errEl   = document.getElementById('login-error');
  const card    = document.getElementById('login-card');

  if (pw === getPassword()) {
    sessionStorage.setItem(SS_AUTH, '1');
    errEl.textContent = '';
    showDashboard(true);
  } else {
    errEl.textContent = 'Incorrect password. Please try again.';
    // Shake animation
    card.classList.remove('shake');
    void card.offsetWidth; // force reflow to restart animation
    card.classList.add('shake');
    document.getElementById('login-password').value = '';
    document.getElementById('login-password').focus();
  }
}

function showDashboard(animate) {
  const loginScreen = document.getElementById('login-screen');
  const layout      = document.getElementById('admin-layout');
  if (!loginScreen || !layout) return;

  layout.style.display = 'grid';

  if (animate) {
    loginScreen.classList.add('fade-out');
    setTimeout(() => { loginScreen.style.display = 'none'; }, 370);
  } else {
    loginScreen.style.display = 'none';
  }
}

function logout() {
  sessionStorage.removeItem(SS_AUTH);
  window.location.reload();
}

function saveNewPassword() {
  const input = document.getElementById('new-password');
  if (!input) return;
  const val = input.value.trim();
  if (val.length < 4) {
    showToast('Password must be at least 4 characters');
    return;
  }
  localStorage.setItem(LS_PASSWORD, val);
  input.value = '';
  showToast('Password updated! Use it next time you log in.');
}

/* ============================================================
   Storage helpers
   ============================================================ */

const LS_PRODUCTS  = 'lg_products';
const LS_WHATSAPP  = 'lg_whatsapp';

function loadProducts() {
  try {
    const raw = localStorage.getItem(LS_PRODUCTS);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(PRODUCTS_DEFAULT));
  } catch (_) {
    return JSON.parse(JSON.stringify(PRODUCTS_DEFAULT));
  }
}

function saveProducts(arr) {
  localStorage.setItem(LS_PRODUCTS, JSON.stringify(arr));
}

function loadWANumber() {
  return localStorage.getItem(LS_WHATSAPP) || WHATSAPP_NUMBER_DEFAULT;
}

/* ============================================================
   Toast notification
   ============================================================ */

function showToast(msg) {
  msg = msg || 'Saved!';
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ============================================================
   WhatsApp number
   ============================================================ */

function initWANumber() {
  const input = document.getElementById('wa-number');
  if (!input) return;
  input.value = loadWANumber();
}

function saveWANumber() {
  const input = document.getElementById('wa-number');
  if (!input) return;
  const val = input.value.replace(/\D/g, ''); // digits only
  if (!val) { showToast('Enter a valid number'); return; }
  localStorage.setItem(LS_WHATSAPP, val);
  showToast('WhatsApp number saved!');
}

/* ============================================================
   Tag & category options
   ============================================================ */

const TAGS = ['NEW', 'BESTSELLER', 'SALE', 'LIMITED', 'EXCLUSIVE'];

const DEFAULT_CATEGORIES = ['Dresses', 'Co-ords', 'Kaftans', 'Tops', 'Trousers', 'Jackets'];

function categoriesFromProducts(products) {
  const cats = [...new Set(products.map(p => p.category).filter(Boolean))];
  // Merge with defaults, preserve order
  DEFAULT_CATEGORIES.forEach(c => { if (!cats.includes(c)) cats.push(c); });
  return cats;
}

function tagOptions(selected) {
  return TAGS.map(t =>
    `<option value="${t}"${selected === t ? ' selected' : ''}>${t}</option>`
  ).join('');
}

function categoryOptions(categories, selected) {
  return categories.map(c =>
    `<option value="${c}"${selected === c ? ' selected' : ''}>${c}</option>`
  ).join('');
}

/* ============================================================
   Colour swatch helper
   ============================================================ */

function swatchStyle(colors) {
  if (!colors || colors.length < 2) return 'background: #E8E0D4';
  return `background: linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
}

/* ============================================================
   Drag-and-Drop state
   ============================================================ */

let dragSrcId = null; // product id being dragged

/* ============================================================
   Render product list
   ============================================================ */

function renderProductList() {
  const ul       = document.getElementById('product-list');
  const countEl  = document.getElementById('product-count');
  if (!ul) return;

  const products = loadProducts();
  const cats     = categoriesFromProducts(products);

  if (countEl) countEl.textContent = `${products.length} product${products.length !== 1 ? 's' : ''}`;

  ul.innerHTML = '';

  products.forEach(product => {
    const li = document.createElement('li');
    li.className = 'product-admin-card';
    li.dataset.id = product.id;
    li.draggable = true;

    li.innerHTML = `
      <span class="drag-handle" title="Drag to reorder">⠿</span>
      <div class="color-swatch" style="${swatchStyle(product.colors)}"></div>
      <div class="card-info">
        <div class="card-info-name">${escHtml(product.name)}</div>
        <div class="card-info-meta">
          <span class="card-info-price">₹${Number(product.price).toLocaleString('en-IN')}</span>
          <span class="card-info-category">${escHtml(product.category || '')}</span>
          ${product.tag ? `<span class="card-info-tag">${escHtml(product.tag)}</span>` : ''}
        </div>
      </div>
      <div class="card-actions">
        <button class="btn btn-secondary btn-sm btn-edit" data-id="${product.id}">Edit</button>
        <button class="btn btn-danger btn-sm btn-delete" data-id="${product.id}">Delete</button>
      </div>
    `;

    // ---- Drag events ----
    li.addEventListener('dragstart', e => {
      dragSrcId = String(product.id);
      li.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', dragSrcId);
    });

    li.addEventListener('dragend', () => {
      li.classList.remove('dragging');
      ul.querySelectorAll('.product-admin-card').forEach(c => c.classList.remove('drag-over'));
    });

    li.addEventListener('dragover', e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      ul.querySelectorAll('.product-admin-card').forEach(c => c.classList.remove('drag-over'));
      if (String(product.id) !== dragSrcId) li.classList.add('drag-over');
    });

    li.addEventListener('dragleave', () => li.classList.remove('drag-over'));

    li.addEventListener('drop', e => {
      e.preventDefault();
      li.classList.remove('drag-over');
      if (!dragSrcId || String(product.id) === dragSrcId) return;

      const prods  = loadProducts();
      const srcIdx = prods.findIndex(p => String(p.id) === dragSrcId);
      const dstIdx = prods.findIndex(p => String(p.id) === String(product.id));
      if (srcIdx < 0 || dstIdx < 0) return;

      // Reorder: move src to dst position
      const [moved] = prods.splice(srcIdx, 1);
      prods.splice(dstIdx, 0, moved);
      saveProducts(prods);
      renderProductList();
      showToast('Order saved!');
    });

    // ---- Edit button ----
    li.querySelector('.btn-edit').addEventListener('click', () => activateInlineEdit(li, product, cats));

    // ---- Delete button ----
    li.querySelector('.btn-delete').addEventListener('click', () => {
      if (!confirm(`Delete "${product.name}"?`)) return;
      const prods = loadProducts().filter(p => String(p.id) !== String(product.id));
      saveProducts(prods);
      renderProductList();
      showToast('Product deleted');
    });

    ul.appendChild(li);
  });
}

/* ============================================================
   Inline edit
   ============================================================ */

function activateInlineEdit(li, product, cats) {
  // Replace .card-info and .card-actions with editable fields + save/cancel
  const info    = li.querySelector('.card-info');
  const actions = li.querySelector('.card-actions');

  info.innerHTML = `
    <div class="inline-edit-row">
      <input class="edit-name"  type="text"   value="${escAttr(product.name)}"     placeholder="Name">
      <input class="edit-price" type="number"  value="${product.price}"            placeholder="Price">
      <select class="edit-cat">
        ${categoryOptions(cats, product.category)}
        <option value="__custom">+ Custom…</option>
      </select>
      <select class="edit-tag">${tagOptions(product.tag || '')}</select>
      <input class="edit-image" type="url" value="${escAttr(product.image || '')}" placeholder="Image URL (optional)" style="flex:2;min-width:140px">
    </div>
  `;

  actions.innerHTML = `
    <button class="btn btn-primary btn-sm btn-save-edit">Save</button>
    <button class="btn btn-secondary btn-sm btn-cancel-edit">Cancel</button>
  `;

  // Custom category input
  const catSel = info.querySelector('.edit-cat');
  catSel.addEventListener('change', () => {
    if (catSel.value === '__custom') {
      const custom = prompt('Enter new category name:');
      if (custom && custom.trim()) {
        const opt = document.createElement('option');
        opt.value = custom.trim();
        opt.textContent = custom.trim();
        opt.selected = true;
        catSel.insertBefore(opt, catSel.querySelector('option[value="__custom"]'));
      } else {
        catSel.value = product.category || cats[0];
      }
    }
  });

  // Save
  actions.querySelector('.btn-save-edit').addEventListener('click', () => {
    const name  = info.querySelector('.edit-name').value.trim();
    const price = Number(info.querySelector('.edit-price').value);
    const cat   = catSel.value === '__custom' ? product.category : catSel.value;
    const tag   = info.querySelector('.edit-tag').value;
    const image = info.querySelector('.edit-image').value.trim();

    if (!name || isNaN(price) || price <= 0) {
      showToast('Name and valid price required');
      return;
    }

    const prods = loadProducts();
    const idx   = prods.findIndex(p => String(p.id) === String(product.id));
    if (idx < 0) return;

    prods[idx] = { ...prods[idx], name, price, category: cat, tag, image };
    saveProducts(prods);
    renderProductList();
    showToast('Product updated!');
  });

  // Cancel
  actions.querySelector('.btn-cancel-edit').addEventListener('click', () => renderProductList());
}

/* ============================================================
   Add new product form
   ============================================================ */

function initAddForm() {
  const form = document.getElementById('add-product-form');
  if (!form) return;

  // Populate tag & category selects
  const tagSel = form.querySelector('#new-tag');
  const catSel = form.querySelector('#new-category');
  if (tagSel) tagSel.innerHTML = TAGS.map(t => `<option value="${t}">${t}</option>`).join('');
  if (catSel) {
    catSel.innerHTML = categoriesFromProducts(loadProducts())
      .map(c => `<option value="${c}">${c}</option>`)
      .join('') + '<option value="__custom">+ Custom…</option>';

    catSel.addEventListener('change', () => {
      if (catSel.value === '__custom') {
        const custom = prompt('Enter new category name:');
        if (custom && custom.trim()) {
          const opt = document.createElement('option');
          opt.value = custom.trim();
          opt.textContent = custom.trim();
          opt.selected = true;
          catSel.insertBefore(opt, catSel.querySelector('option[value="__custom"]'));
        } else {
          catSel.value = catSel.options[0].value;
        }
      }
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = form.querySelector('#new-name').value.trim();
    const price = Number(form.querySelector('#new-price').value);
    const cat   = catSel ? (catSel.value === '__custom' ? '' : catSel.value) : '';
    const tag   = tagSel ? tagSel.value : '';
    const image = (form.querySelector('#new-image')?.value || '').trim();

    if (!name || isNaN(price) || price <= 0) {
      showToast('Name and valid price are required');
      return;
    }

    const prods = loadProducts();
    // Generate next id (max existing + 1)
    const maxId = prods.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0);
    const newProduct = {
      id:       maxId + 1,
      name,
      price,
      category: cat,
      tag,
      image,
      colors:   ['#E8E0D4', '#C8BFB4'] // default neutral gradient
    };

    prods.push(newProduct);
    saveProducts(prods);
    renderProductList();
    form.reset();
    // Re-populate tag select after reset
    if (tagSel) tagSel.value = TAGS[0];
    showToast('Product added!');
  });
}

/* ============================================================
   Reset to defaults
   ============================================================ */

function resetToDefaults() {
  if (!confirm('Reset all products to defaults? This will remove any custom changes.')) return;
  localStorage.removeItem(LS_PRODUCTS);
  renderProductList();
  showToast('Reset to defaults');
}

/* ============================================================
   Escape helpers
   ============================================================ */

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escAttr(str) {
  return String(str).replace(/"/g, '&quot;');
}

/* ============================================================
   Init
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Auth gate — must run first
  initAuth();

  initWANumber();
  initAddForm();
  renderProductList();

  // Expose globals for inline onclick attributes
  window.saveWANumber    = saveWANumber;
  window.saveNewPassword = saveNewPassword;
  window.resetToDefaults = resetToDefaults;
  window.logout          = logout;
});
