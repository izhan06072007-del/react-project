import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-900">
      <Navbar />
      <Hero />
      <Products />
      <Footer />
    </div>
  );
}

export default App;