import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://product-app-backend-one.vercel.app/product") // live backend URL
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <>
      <Navbar />

      <header className="text-center py-10 px-4 sm:px-8">
        <h1 className="text-5xl font-orbitron font-bold">
          Welcome to OrbiTech
        </h1>
        <p className="font-poppins text-gray-600 mt-3 text-xl">
          Explore our exclusive collection of products
        </p>
      </header>

      <main className="grid gap-6 px-4 sm:px-8 pb-10
        grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </main>
    </>
  );
};

export default Home;
