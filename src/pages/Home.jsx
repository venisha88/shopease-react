import {useState, useEffect} from "react";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

export default function Home() {
  
  const [products, setProducts] = useState([]);
  const [loading, setLoadings ] =useState (true);

   useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoadings(false);
      })
      .catch((err) => {
        console.error(err);
        setLoadings(false);
      });
  }, []);

    if(loading) {
        return(
            <div className="mt-16 text-center text-xl">
                Loading products...
            </div>
        )
    }

    return (
    
    <div className="mt-16">

      {/* HERO SECTION */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-gray-800">
            Welcome to <span className="text-blue-600">ShopEase</span>
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Your one-stop destination for quality products at the best prices.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Shop Now
            </button>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition">
              View Products
            </button>
          </div>
        </div>
      </section>

        {/* PRODUCTS SECTION */}
        <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center text-gray-800">
            Featured Products
          </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
      </section>
      {/* FEATURES SECTION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center text-gray-800">
            Why Choose Us
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="p-6 border rounded-xl text-center shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold">Fast Delivery</h3>
              <p className="mt-2 text-gray-600">
                Get your orders delivered quickly and safely.
              </p>
            </div>

            <div className="p-6 border rounded-xl text-center shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold">Best Quality</h3>
              <p className="mt-2 text-gray-600">
                We offer top-quality products from trusted brands.
              </p>
            </div>

            <div className="p-6 border rounded-xl text-center shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold">Secure Payment</h3>
              <p className="mt-2 text-gray-600">
                Your payments are safe with our secure system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center text-gray-800">
            Popular Categories
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {["Electronics", "Fashion", "Home", "Beauty","Jewelry"].map((cat) => (
              <Link
                to={`/category/${encodeURIComponent(cat)}`}
                key={cat}
                className="bg-white p-6 rounded-xl text-center shadow hover:shadow-md transition cursor-pointer"
              >
                <h3 className="font-semibold text-lg">{cat}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="text-center text-sm">
          © 2026 ShopEase. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
