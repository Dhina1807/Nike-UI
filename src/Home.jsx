import React from "react";
import red from "./assets/red.jpg";
import white from "./assets/white.jpg";
import yellow from "./assets/yellow.jpg";
import sneaker from "./assets/sneaker.jpg";
import boot from "./assets/boot.jpg";
import taylor from "./assets/taylor.jpg";
import derrick from "./assets/derrick.jpg";
import george from "./assets/george.jpg";

const Home = () => {
  return (
    <div className="bg-gray-200">
      {/* Top banner */}
      <div className="text-center py-2 text-sm">
        <p>New Styles On Sale: up to 40% off • Shop All Out</p>
        <p className="font-semibold">New Markdowns</p>
      </div>
      <hr className="border-gray-400" />

      {/* Carousel */}
      <div className="relative w-full overflow-hidden mt-5">
        <div className="flex animate-slide">
          <img src={white} alt="white" className="w-[1300px] h-[800px] object-cover" />
          
        </div>
      </div>

      {/* Cards Row 1 */}
      <div className="flex flex-wrap justify-center gap-10 mt-10">
        {[sneaker, boot, taylor].map((img, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-md overflow-hidden w-72 hover:shadow-xl transition">
            <img src={img} alt="shoe" className="w-full h-64 object-cover" />
            <div className="p-4 text-center">
              <p className="font-bold text-gray-800">Nike Gato</p>
              <p className="text-gray-600 mt-1">MRP: ₹8999.00</p>
              <button className="mt-3 bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
                BUY NOW
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cards Row 2 */}
      <div className="flex flex-wrap justify-center gap-10 mt-10 mb-20">
        {[derrick, george].map((img, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-md overflow-hidden w-72  mb-10 hover:shadow-xl transition">
            <img src={img} alt="shoe" className="w-full h-64 object-cover" />
            <div className="p-4 text-center">
              <p className="font-bold text-gray-800">Nike Gato</p>
              <p className="text-gray-600 mt-1">MRP: ₹8999.00</p>
              <button className="mt-3 bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
                BUY NOW
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
