export default function Hero() {
  return (
    <section className="py-12 bg-gradient-to-r from-white to-blue-50">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-4xl font-bold">Quality Gadgets. Affordable Prices. Delivered Fast.</h1>
          <p className="mt-4 text-gray-700">Shop authentic smartphones, accessories and smart gadgets. Fast delivery in Aba & nationwide.</p>
          <div className="mt-6">
            <a href="/shop" className="px-5 py-3 bg-marvBlue text-white rounded">Shop Now</a>
            <a href="#deals" className="ml-4 px-5 py-3 border rounded">Featured Deals</a>
          </div>
        </div>
        <div>
          <img src="https://via.placeholder.com/520x360" alt="Hero image" className="w-full rounded shadow" />
        </div>
      </div>
    </section>
  );
}