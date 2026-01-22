import { useRouter } from 'next/router';
import products from '../../data/products.json';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WhatsAppButton from '../../components/WhatsAppButton';

export default function ProductPage() {
  const router = useRouter();
  const { slug } = router.query;
  const product = products.find(p => p.slug === slug);

  if (!product) return <div><Navbar /><main className="container mx-auto px-4 py-8">Product not found</main><Footer /></div>;

  return (
    <div>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <img src={product.images[0]} alt={product.name} className="w-full rounded" />
            <div className="flex gap-2 mt-4">
              {product.images.map((img, i) => <img key={i} src={img} alt={`${product.name}-${i}`} className="w-20 h-20 object-cover rounded" />)}
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <p className="text-xl text-marvBlue font-semibold mt-2">₦{product.price.toLocaleString()}</p>
            <p className="mt-4 text-sm">Stock: {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</p>
            <p className="mt-4">{product.description}</p>

            <div className="mt-6 flex gap-3">
              <button className="px-4 py-2 bg-marvBlue text-white rounded">Add to cart</button>
              <button className="px-4 py-2 border rounded">Buy now</button>
              <WhatsAppButton product={product} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}