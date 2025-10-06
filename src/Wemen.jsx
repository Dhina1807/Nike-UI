import React from "react";
import { useParams } from "react-router-dom";
import women5 from "./assets/women5.jpg";
import women6 from "./assets/women6.jpg";
import women7 from "./assets/women7.jpg";
import heart from "./assets/heart.png";

const products = [
  { id: 1, img: women5, name: "Nike Vomero", type: "Women's Running Shoes", price: "₹8999.00" },
  { id: 2, img: women6, name: "Nike Vaporfly", type: "Women's Racing Shoes", price: "₹7999.00" },
  { id: 3, img: women7, name: "Nike Streakfly", type: "Women's Road Shoes", price: "₹6999.00" },
];

const Women = () => {
  const { id } = useParams();
  const item = products.find((p) => p.id.toString() === id);

  if (!item) {
    return <h2 className="text-center mt-10 text-xl font-semibold">Product Not Found</h2>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Product Image */}
        <img
          src={item.img}
          alt={item.name}
          className="w-full md:w-[550px] h-[450px] object-cover rounded-2xl shadow-md"
        />

        {/* Product Info */}
        <div className="flex-1 text-left">
          <h2 className="text-3xl font-bold mb-2">{item.name}</h2>
          <p className="text-gray-700 mb-2">{item.type}</p>
          <p className="text-lg font-semibold mb-1">MRP: {item.price}</p>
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

export default Women;
