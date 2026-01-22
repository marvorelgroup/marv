import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/"><a className="text-xl font-bold">Marvorel Store</a></Link>
        <nav className="flex gap-4 items-center">
          <Link href="/shop"><a>Shop</a></Link>
          <Link href="/about"><a>About</a></Link>
          <Link href="/contact"><a>Contact</a></Link>
          <a href="https://wa.me/2348030848929" className="bg-green-500 text-white px-3 py-1 rounded">WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}