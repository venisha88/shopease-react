import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {

  const { addToCart } = useCart();

  return (
    <Link to={`/product/${product.id}`} className="block">
    <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-cover rounded-lg"
      />

      <h3 className="mt-3 font-semibold text-lg">
        {product.title}
      </h3>

      <p className="text-gray-600 text-sm mt-1">
        {product.category}
      </p>

      <div className="flex items-center justify-between mt-4">
        <span className="text-blue-600 font-bold">
          ₹{product.price}
        </span>

        <button onClick={(e) => {
          e.preventDefault();
          addToCart(product);
        }} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
    </Link>
  );
}
