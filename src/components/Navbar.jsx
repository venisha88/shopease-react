import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  // const [open, setOpen] = useState(false);
  const {cartItems} = useCart();
  const [openCategory, setOpenCategory] = useState(false);

  const totalQty = cartItems.reduce(
    (sum, item) => sum + item.quantity, 0
  )
  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="flex justify-between items-center px-4 py-3">
          <Link to="/" className="text-2xl font-bold">
            ShopEase
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6">
            <Link to="/">Home</Link>
            <Link to="/">Product</Link>

            <div className="relative">
              <button onClick={() => setOpenCategory(!openCategory)}
              className="flex items-center gap-1">
                Categories
              </button>

              {openCategory && (
                <div className="absolute top-8 left-0 bg-white border rounded-lg shadow-md w-48">
                  <Link
                    to="/category/electronics"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenCategory(false)}
                  >
                    Electronics
                  </Link>

                  <Link
                    to="/category/men's%20clothing"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenCategory(false)}
                  >
                    Men’s Fashion
                  </Link>

                  <Link
                    to="/category/women's%20clothing"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenCategory(false)}
                  >
                    Women’s Fashion
                  </Link>

                  <Link
                    to="/category/jewelery"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenCategory(false)}
                  >
                    Jewellery
                  </Link>
                </div>
              )}
            </div>

            <Link to="/cart" className="relative">
            Cart
            {totalQty > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">{totalQty}</span>
            )}</Link>
            <Link to="/login">Login</Link>
          </div>


          {/* Mobile Button */}
          {/* <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            
          </button> */}
        </div>
      </nav>

      {/* Mobile Bottom Menu */}
      {/* {open && (
        <div className="fixed bottom-0 left-0 w-full bg-white shadow-lg md:hidden z-40">
          <div className="flex flex-col gap-4 p-4">
            <Link onClick={() => setOpen(false)} to="/">Home</Link>
            <Link onClick={() => setOpen(false)} to="/products">Products</Link>
            <Link onClick={() => setOpen(false)} to="/cart">Cart</Link>
            <Link onClick={() => setOpen(false)} to="/login">Login</Link>
          </div>
        </div>
      )} */}

      {/* Spacer */}
      {/* <div className="h-16"></div> */}
    </>
  );
};

export default Navbar;
