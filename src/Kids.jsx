import React, { useState } from "react";
import { Link } from "react-router-dom";
import kid1 from "./assets/kid1.jpg";
import kid2 from "./assets/kid2.jpg";
import kid3 from "./assets/kid3.jpg";

const Kids = () => {
  const products = [
    { id: 1, img: kid1, name: "Nike Air Kids", price: "₹8999.00" },
    { id: 2, img: kid2, name: "Nike Zoom Kids", price: "₹7999.00" },
    { id: 3, img: kid3, name: "Nike Flex Kids", price: "₹6999.00" },
  ];

  const [counts, setCounts] = useState({ 1: 0, 2: 0, 3: 0 });

  const increment = (id) =>
    setCounts((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));

  const decrement = (id) =>
    setCounts((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));

  return (
    <div className="max-w-6xl mx-auto text-center px-4 py-10">
      <h1 className="text-3xl font-bold font-sans mb-10">Kids New Arrivals</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-md rounded-2xl overflow-hidden transition-transform hover:scale-105"
          >
            <Link to={`/products/${item.id}`}>
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-64 object-cover"
              />
            </Link>

            <div className="p-5">
              <p className="text-lg font-semibold">{item.name}</p>
              <p className="text-gray-600 mt-1 mb-3">MRP: {item.price}</p>

              <button className="bg-black text-white px-8 py-2 rounded-full hover:bg-gray-800 transition">
                BUY NOW
              </button>

              <div className="flex items-center justify-center mt-4 space-x-4">
                <button
                  onClick={() => decrement(item.id)}
                  className="w-10 h-10 rounded-full bg-black text-white text-lg hover:bg-gray-800"
                >
                  -
                </button>

                <h4 className="text-xl font-medium">{counts[item.id]}</h4>

                <button
                  onClick={() => increment(item.id)}
                  className="w-10 h-10 rounded-full bg-black text-white text-lg hover:bg-gray-800"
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

export default Kids;

