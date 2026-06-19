function Products() {
  return (
    <section className="container mx-auto px-8 py-20">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        Featured Sneakers
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:scale-105 transition">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
            alt=""
            className="rounded-xl"
          />
          <h3 className="text-2xl font-bold mt-4">Nike Air Max</h3>
          <p className="text-gray-600 mt-2">
            Lightweight and stylish sneakers for everyday comfort.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:scale-105 transition">
          <img
            src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
            alt=""
            className="rounded-xl"
          />
          <h3 className="text-2xl font-bold mt-4">Nike Revolution</h3>
          <p className="text-gray-600 mt-2">
            Premium cushioning and modern sporty design.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:scale-105 transition">
          <img
            src="https://images.unsplash.com/photo-1608231387042-66d1773070a5"
            alt=""
            className="rounded-xl"
          />
          <h3 className="text-2xl font-bold mt-4">Nike Zoom</h3>
          <p className="text-gray-600 mt-2">
            Designed for speed, comfort and performance.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Products;