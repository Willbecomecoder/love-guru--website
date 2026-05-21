import ProductForm from '../ProductForm';

export const metadata = { title: 'Add Product — Love Guru Admin' };

export default function NewProductPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white mb-1">Add Product</h1>
        <p className="text-white/30 text-sm">Upload a new item to your catalog.</p>
      </div>
      <ProductForm />
    </div>
  );
}
