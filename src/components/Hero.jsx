

function Hero() {
  return (
    <section className="container mx-auto px-8 py-20 flex flex-col md:flex-row items-center justify-between">

      <div className="md:w-1/2">

        <img
        />

        <h1 className="text-6xl font-bold text-white leading-tight">
          Nike Air Max
          <br />
          Revolution
        </h1>

        <p className="text-gray-300 text-lg mt-6 mb-8">
          Experience unmatched comfort and modern design with our premium
          sneaker collection. Built for performance and crafted for style.
        </p>

        <div className="flex gap-4">
          <button className="bg-gradient-to-r from-orange-500 to-red-600 px-8 py-3 rounded-full text-white font-bold hover:scale-105 transition">
            Shop Now
          </button>

          <button className="border border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition">
            Explore
          </button>
        </div>
      </div>

      <div className="md:w-1/2 flex justify-center mt-12 md:mt-0">
        <div className="bg-gradient-to-br from-red-600 via-orange-500 to-black p-8 rounded-3xl shadow-2xl">

          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
            alt="Nike Shoe"
            className="w-[500px] rounded-2xl hover:scale-110 hover:rotate-3 transition-all duration-500"
          />

        </div>
      </div>

    </section>
  );
}

export default Hero;