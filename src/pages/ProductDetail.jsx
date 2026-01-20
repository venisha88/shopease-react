import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {

  const {addToCart} = useCart();
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectColor, setSelectColor] = useState('black');

  const colors=['black', 'blue', 'red', 'green', 'yellow'];
  useEffect (() => {
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  },[productId]);

  if(loading) {
    return(
      <div className="mt-16 text-center text-xl">
        Loading product details...
      </div>
    )
  }
   if(!product) {
    return(
      <div className="mt-16 text-center text-xl">
        Product not found.
      </div>
    )
   }
  return (
      
    <div className="mt-16 max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="flex flex-col md:flex-row gap-6">
        <img    
            src={product.image}
            alt={product.title}
            className="w-full md:w-1/2 h-auto object-cover rounded-lg"
        /> 
        <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-4">{product.title}</h2>    
            <p className="text-gray-600 mb-4">{product.category}</p>
            <p className="text-gray-800 mb-6">{product.description}</p>
            <div className="text-blue-600 font-bold text-2xl">
            ₹{product.price}
            </div>

            <div className="mb-6">
              <p className="font-semibold mb-2">Choose Color</p>
            <div className="flex gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectColor(color)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    selectColor === color
                      ? "border-black scale-110"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            <button onClick={() => addToCart({...product, color:selectColor})}
             className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">   
                Add to Cart
            </button>
            
            </div>  

        </div>
      </div>
    </div>
  );
}