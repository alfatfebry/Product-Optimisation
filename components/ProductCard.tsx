import Link from 'next/link';
import Image from 'next/image';

interface ProductProps {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

export default function ProductCard({
  id,
  title,
  description,
  price,
  thumbnail,
}: ProductProps) {
  return (
    <Link href={`/products/${id}`}>
      <div className='border rounded-lg shadow hover:shadow-lg transition p-4 bg-white'>
        <Image
          src={thumbnail}
          alt={title}
          width={300}
          height={200}
          className='rounded mb-2 object-cover'
        />
        <h2 className='font-semibold text-lg'>{title}</h2>
        <p className='text-sm text-gray-600 line-clamp-2'>{description}</p>
        <p className='font-bold mt-2'>${price}</p>
      </div>
    </Link>
  );
}
