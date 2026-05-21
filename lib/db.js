import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

function readFile(filename) {
  try {
    const fp = path.join(DATA_DIR, filename);
    return JSON.parse(fs.readFileSync(fp, 'utf-8'));
  } catch {
    return [];
  }
}

function writeFile(filename, data) {
  const fp = path.join(DATA_DIR, filename);
  fs.writeFileSync(fp, JSON.stringify(data, null, 2), 'utf-8');
}

/* ── Products ─────────────────────────────────── */
export function getProducts() {
  return readFile('products.json');
}

export function getProductById(id) {
  return getProducts().find((p) => p.id === id) ?? null;
}

export function saveProducts(products) {
  writeFile('products.json', products);
}

export function createProduct(data) {
  const products = getProducts();
  const product = {
    ...data,
    id: slugify(data.name),
    createdAt: new Date().toISOString(),
  };
  products.unshift(product);
  saveProducts(products);
  return product;
}

export function updateProduct(id, data) {
  const products = getProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...data };
  saveProducts(products);
  return products[idx];
}

export function deleteProduct(id) {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;
  saveProducts(filtered);
  return true;
}

/* ── Collections ──────────────────────────────── */
export function getCollections() {
  return readFile('collections.json');
}

export function getCollectionBySlug(slug) {
  return getCollections().find((c) => c.slug === slug || c.id === slug) ?? null;
}

export function saveCollections(collections) {
  writeFile('collections.json', collections);
}

/* ── Utilities ────────────────────────────────── */
export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
