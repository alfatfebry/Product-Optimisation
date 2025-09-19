'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductCarousel({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  if (!images || images.length === 0) {
    return <p>No images available</p>;
  }

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = () => {
    setDirection(1);
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className='relative w-full max-w-lg mx-auto overflow-hidden rounded'>
      <div className='relative h-[400px]'>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className='absolute w-full h-full'
          >
            <Image
              src={images[index]}
              alt={`Product image ${index + 1}`}
              fill
              className='object-cover rounded'
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={prev}
        className='absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 px-3 py-2 rounded z-10 shadow'
      >
        ◀
      </button>

      <button
        onClick={next}
        className='absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 px-3 py-2 rounded z-10 shadow'
      >
        ▶
      </button>

      <div className='relative mt-5 flex gap-2 justify-center'>
        {images.map((_, i) => (
          <span
            key={i}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              i === index ? 'bg-blue-500' : 'bg-gray-300'
            }`}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
