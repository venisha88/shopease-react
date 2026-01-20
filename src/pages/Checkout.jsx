import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const { cartItems, setCartItems } = useCart();
  const navigate = useNavigate();

  const [showRazorpay, setShowRazorpay] = useState(false);
  const [processing, setProcessing] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity * 83,
    0
  );

  const handlePayment = () => {
    setProcessing(true);

    // simulate payment delay
    setTimeout(() => {
      setProcessing(false);
      setShowRazorpay(false);
      setCartItems([]);
      navigate("/success");
    }, 2000);
  };

  return (
    <div className="mt-20 max-w-4xl mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-3xl font-bold mb-6">Checkout</h2>

      {/* ORDER SUMMARY */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Order Summary</h3>
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between text-sm mb-2">
            <span>{item.title} × {item.quantity}</span>
            <span>₹{Math.round(item.price * item.quantity * 83)}</span>
          </div>
        ))}
        <div className="font-bold mt-3">
          Total: ₹{Math.round(total)}
        </div>
      </div>

      {/* PAY BUTTON */}
      <button
        onClick={() => setShowRazorpay(true)}
        className="w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700"
      >
        Pay with Razorpay
      </button>

      {/* RAZORPAY */}
      {showRazorpay && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-sm rounded-xl shadow-lg p-6 relative">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-indigo-600">
                Razorpay
              </h3>
              <button
                onClick={() => setShowRazorpay(false)}
                className="text-gray-500"
              >
                ✕
              </button>
            </div>

            {/* AMOUNT */}
            <p className="text-center font-semibold mb-4">
              Pay ₹{Math.round(total)}
            </p>

            {/* PAYMENT OPTIONS */}
            <div className="space-y-3">
              <button className="w-full border py-2 rounded hover:bg-gray-100">
                UPI (Google Pay / PhonePe)
              </button>
              <button className="w-full border py-2 rounded hover:bg-gray-100">
                Credit / Debit Card
              </button>
              <button className="w-full border py-2 rounded hover:bg-gray-100">
                Net Banking
              </button>
            </div>

            {/* PAY NOW */}
            <button
              onClick={handlePayment}
              disabled={processing}
              className="w-full mt-5 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
            >
              {processing ? "Processing..." : "Pay Now"}
            </button>

            <p className="text-xs text-center text-gray-400 mt-3">
               No real payment
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
