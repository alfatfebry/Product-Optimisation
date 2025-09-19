import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Product Store',
  description: 'Frontend Optimization Challenge',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className='bg-gray-50 text-gray-900'>
        <header className='bg-white shadow-sm sticky top-0 z-50'>
          <div className='max-w-6xl mx-auto px-6 py-4 flex justify-between items-center'>
            <h1 className='text-xl font-bold text-blue-600'>MyStore</h1>
          </div>
        </header>

        {children}

        <footer className='bg-white border-t mt-10'>
          <div className='max-w-6xl mx-auto px-6 py-4 text-center text-gray-500 text-sm'>
            © {new Date().getFullYear()} MyStore. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
