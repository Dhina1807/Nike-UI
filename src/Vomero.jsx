import React from "react";
import { useParams } from "react-router-dom";
import VOMERO from "./assets/VOMERO.avif";
import VAPORFLY from "./assets/VAPORFLY.avif";
import STREAKFLY from "./assets/STREAKFLY.avif";
import heart from "./assets/heart.png";

const products = [
  { id: 1, img: VOMERO, name: "Nike Vomero", type: "Men's Road Racing Shoes", price: "₹8999.00" },
  { id: 2, img: VAPORFLY, name: "Nike Vaporfly", type: "Men's Road Racing Shoes", price: "₹7999.00" },
  { id: 3, img: STREAKFLY, name: "Nike Streakfly", type: "Men's Road Racing Shoes", price: "₹6999.00" },
];

const Vomero = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    return <h2 className="text-center mt-10 text-xl font-semibold">Product Not Found</h2>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Product Image */}
        <img
          src={product.img}
          alt={product.name}
          className="w-full md:w-[550px] h-[450px] object-cover rounded-2xl shadow-md"
        />

        {/* Product Info */}
        <div className="flex-1 text-left">
          <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
          <p className="text-gray-700 mb-2">{product.type}</p>
          <p className="text-lg font-semibold mb-1">MRP: {product.price}</p>
          <p className="text-sm text-gray-500 mb-6">Inclusive of all taxes</p>

          <button className="w-72 py-3 rounded-full bg-black text-white text-lg font-medium hover:bg-gray-800 transition">
            Add To Bag
          </button>

          <button className="w-72 py-3 mt-4 flex items-center justify-center gap-2 rounded-full border border-gray-400 text-black hover:bg-gray-100 transition">
            Favourite
            <img src={heart} alt="heart" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Vomero;
