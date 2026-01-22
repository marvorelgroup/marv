import Link from 'next/link';
export default function ProductCard({ product }) {
  return (
    <div className="border rounded p-4 hover:shadow">
      <Link href={`/product/${product.slug}`}>
        <a>
          <img src={product.images[0]} alt={product.name} className="w-full h-48 object-cover rounded" />
          <h3 className="mt-3 font-semibold">{product.name}</h3>
          <p className="text-marvBlue font-bold">₦{product.price.toLocaleString()}</p>
          <p className="text-sm text-gray-500">{product.stock > 0 ? 'In stock' : 'Out of stock'}</p>
        </a>
      </Link>
    </div>
  );
}