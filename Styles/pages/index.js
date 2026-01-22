import Link from 'next/link';
import products from '../data/products.json';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  const featured = products.slice(0, 6);
  return (
    <div>
      <Navbar />
      <main className="container mx-auto px-4">
        <Hero />
        <section className="my-8">
          <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        <section className="my-12 bg-blue-50 p-6 rounded">
          <h3 className="text-xl font-semibold">Why choose Marvorel Store</h3>
          <ul className="mt-4 list-disc ml-6">
            <li>Affordable & genuine gadgets</li>
            <li>Fast delivery in Aba & nationwide</li>
            <li>Secure payment options (Paystack, Bank transfer)</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}