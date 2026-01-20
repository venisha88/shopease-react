import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";


export default function Cart() {
    const { cartItems,
            removeFromCart,
            increase,
            decrease } = useCart();

    if(cartItems.length === 0) {
        return(
            <div className="mt-20 text-center text-xl">
                Your cart is empty 🛒
            </div>
        )
    }

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity * 83, 0
    );

    return(
        <div className="mt-20 max-w-4xl mx-auto p-4">
            <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
            <div className="space-y-4">

                {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 border-b py-4"
        >
          <img
            src={item.image}
            className="h-20 w-20 object-contain"
          />

          <div className="flex-1">
            <h2 className="font-semibold">{item.title}</h2>
            <p className="text-sm text-gray-500">
                        Color: {item.color}
            </p>

            <div className="flex gap-3 mt-2 items-center">
              <button
                onClick={() => decrease(item.id)}
                className="bg-gray-200 px-2 rounded"
              >
                -
              </button>
              {item.quantity}
              <button
                onClick={() => increase(item.id)}
                className="bg-gray-200 px-2 rounded"
              >
                +
              </button>
            </div>

          <div className="font-bold">
            ₹{Math.round(item.price * item.quantity * 83)}
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-600"
          >
            Remove
          </button>
        </div>
      </div>
    ))}

      <div className="mt-6 text-xl font-bold">
        Total: ₹{Math.round(total)}
      </div>
         <Link
          to="/checkout"
          className="block mt-6 text-center bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
          >
  Proceed to Checkout
</Link>
    </div>
 
  </div>  
        
   )
}
    