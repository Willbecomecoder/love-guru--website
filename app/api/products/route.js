import { getProducts, createProduct } from '@/lib/db';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  let products = getProducts();

  const category   = searchParams.get('category');
  const collection = searchParams.get('collection');
  const featured   = searchParams.get('featured');
  const newArrival = searchParams.get('newArrival');

  if (category)              products = products.filter((p) => p.category === category);
  if (collection)            products = products.filter((p) => p.collectionId === collection);
  if (featured   === 'true') products = products.filter((p) => p.isFeatured);
  if (newArrival === 'true') products = products.filter((p) => p.isNewArrival);

  return Response.json(products);
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.name?.trim())     return Response.json({ error: 'Name is required' },     { status: 400 });
    if (!body.category?.trim()) return Response.json({ error: 'Category is required' }, { status: 400 });

    const product = createProduct({
      name:        body.name.trim(),
      category:    body.category.trim(),
      collectionId: body.collectionId ?? '',
      description: body.description ?? '',
      fabric:      body.fabric ?? '',
      sizes:       Array.isArray(body.sizes)  ? body.sizes  : [],
      colors:      Array.isArray(body.colors) ? body.colors : [],
      images:      Array.isArray(body.images) ? body.images : [],
      badge:       body.badge ?? null,
      isNewArrival: Boolean(body.isNewArrival),
      isFeatured:   Boolean(body.isFeatured),
    });

    return Response.json(product, { status: 201 });
  } catch (err) {
    console.error('[POST /api/products]', err);
    return Response.json({ error: 'Internal error' }, { status: 500 });
  }
}
