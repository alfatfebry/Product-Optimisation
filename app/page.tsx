import ProductList from '@/components/ProductList';

async function getProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=100', {
    next: { revalidate: 60 }, // cache 1 min
  });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export default async function Home() {
  const data = await getProducts();

  return (
    <main className='p-6 max-w-6xl mx-auto'>
      <h2 className='text-2xl font-bold'>Products List</h2>
      <ProductList products={data.products} />
    </main>
  );
}
