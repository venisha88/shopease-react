import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  const orderId = "ORD" + Math.floor(Math.random() * 1000000);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md max-w-md w-full text-center">
        
        {/* SUCCESS ICON */}
        <div className="text-green-600 text-6xl mb-4">✔</div>

        <h2 className="text-3xl font-bold mb-2">
          Payment Successful
        </h2>

        <p className="text-gray-600 mb-4">
          Thank you for your purchase!
        </p>

        <p className="text-sm text-gray-500 mb-6">
          Order ID: <span className="font-medium">{orderId}</span>
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="border border-gray-300 py-2 rounded hover:bg-gray-100"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
