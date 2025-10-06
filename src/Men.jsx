import React, { useState } from "react";
import VOMERO from "./assets/VOMERO.avif";
import VAPORFLY from "./assets/VAPORFLY.avif";
import STREAKFLY from "./assets/STREAKFLY.avif";
import { Link } from "react-router-dom";

const Men = () => {
  const products = [
    { id: 1, img: VOMERO, name: "Nike Vomero", type: "Men's Road Racing Shoes", price: "₹8999.00" },
    { id: 2, img: VAPORFLY, name: "Nike Vaporfly", type: "Men's Road Racing Shoes", price: "₹7999.00" },
    { id: 3, img: STREAKFLY, name: "Nike Streakfly", type: "Men's Road Racing Shoes", price: "₹6999.00" },
  ];

  const [counts, setCounts] = useState({ 1: 0, 2: 0, 3: 0 });

  const increment = (id) => {
    setCounts((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decrement = (id) => {
    setCounts((prev) => ({ ...prev, [id]: prev[id] > 0 ? prev[id] - 1 : 0 }));
  };

  return (
    <div className="max-w-[1300px] mx-auto px-6">
      <h1 className="text-3xl font-bold text-center mt-10" style={{ fontFamily: "Stencil" }}>
        Men’s New Arrivals
      </h1>

      <div className="flex flex-wrap justify-center gap-10 mt-10">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-md rounded-2xl overflow-hidden w-72 hover:shadow-xl transition duration-300"
          >
            <Link to={`/product/${item.id}`}>
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-72 object-cover cursor-pointer"
              />
            </Link>

            <div className="p-4 text-center">
              <p className="font-bold text-gray-800 text-lg">{item.name}</p>
              <p className="text-gray-500 text-sm mt-1">{item.type}</p>
              <p className="mt-2 text-gray-800 font-medium">MRP: {item.price}</p>

              <button className="bg-black text-white w-40 h-8 rounded-full mt-3 hover:bg-gray-800 transition">
                BUY NOW
              </button>

              <div className="flex items-center justify-center gap-4 mt-4">
                <button
                  onClick={() => decrement(item.id)}
                  className="w-10 h-10 bg-black text-white rounded-full text-xl hover:bg-gray-800 transition"
                >
                  −
                </button>
                <h4 className="text-lg font-semibold">{counts[item.id]}</h4>
                <button
                  onClick={() => increment(item.id)}
                  className="w-10 h-10 bg-black text-white rounded-full text-xl hover:bg-gray-800 transition"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Men;
