import Carousel from '@/components/ProductCarousel';

async function getProduct(id: string) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 60 },
  });
  return res.json();
}

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProduct(params.id);

  return (
    <main className='p-6 max-w-6xl mx-auto '>
      <h2 className='text-2xl font-bold mb-12'>Products Detail</h2>
      <div className='product-detail grid md:grid-cols-2 gap-8'>
        <div>
          <Carousel images={product.images} />
        </div>

        <div className='product-detail'>
          <span className='inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs mb-2'>
            {product.category}
          </span>
          <h1 className='text-3xl font-bold mb-2'>{product.title}</h1>
          <p className='text-gray-700 mb-4'>{product.description}</p>
          <p className='text-2xl font-bold text-green-600'>${product.price}</p>
          <span
            className={`inline-block mt-2 px-3 py-1 rounded text-sm ${
              product.stock > 0
                ? 'bg-green-200 text-green-800'
                : 'bg-red-200 text-red-800'
            }`}
          >
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>

          <button className='mt-6 ml-4 w-full md:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition'>
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}
