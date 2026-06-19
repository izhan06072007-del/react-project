

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-black via-orange-900 to-red-600 text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-8 py-5">

        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold">SneakerX</h1>
        </div>

        <ul className="hidden md:flex gap-8 text-lg">
          <li className="hover:text-orange-300 cursor-pointer">Home</li>
          <li className="hover:text-orange-300 cursor-pointer">Products</li>
          <li className="hover:text-orange-300 cursor-pointer">About</li>
          <li className="hover:text-orange-300 cursor-pointer">Contact</li>
        </ul>

        <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-orange-500 hover:text-white transition">
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;