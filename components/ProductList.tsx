'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
}

export default function ProductList({ products }: { products: Product[] }) {
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  let filtered = [...products];

  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (sort === 'asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'desc') {
    filtered.sort((a, b) => b.price - a.price);
  }

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <>
      <div className='flex gap-4 mb-6 '>
        <div className='ml-auto flex gap-4'>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className='border p-2 rounded'
          >
            <option value=''>All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className='border p-2 rounded'
          >
            <option value=''>Sort by Price</option>
            <option value='asc'>Lowest → Highest</option>
            <option value='desc'>Highest → Lowest</option>
          </select>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            title={p.title}
            description={p.description}
            price={p.price}
            thumbnail={p.thumbnail}
          />
        ))}
      </div>
    </>
  );
}
