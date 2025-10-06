import React from "react";
import nike from "./assets/nike.png";
import heart from "./assets/heart.png";
import bag from "./assets/bag.png";
import jordan from "./assets/jordan.png";
import { Link } from "react-router-dom";

const Top = () => {
  return (
    <div className="w-full">
      {/* --- Top Gray Bar --- */}
      <div className="bg-gray-400 h-6 flex justify-between items-center px-6">
        <div className="flex items-center space-x-2">
          <img src={jordan} alt="jordan" className="w-6 h-6" />
        </div>
        <ul className="flex space-x-6 text-sm text-black">
          <li className="hover:underline cursor-pointer">Store</li>
          <li className="hover:underline cursor-pointer">Help</li>
          <li className="hover:underline cursor-pointer">Join Us</li>
          <li className="hover:underline cursor-pointer">Sign In</li>
        </ul>
      </div>

      {/* --- Main Navbar --- */}
      <div className="flex items-center justify-between max-w-[1300px] mx-auto py-3 px-6">
        {/* Logo */}
        <img src={nike} alt="Nike" className="w-20 h-20" />

        {/* Nav Links */}
        <ul className="flex space-x-8 text-black font-semibold text-lg ">
          <li>
            <Link to="/" className="hover:text-gray-600 transition">
              New & Featured
            </Link>
          </li>
          <li>
            <Link to="/Men" className="hover:text-gray-600 transition">
              Men
            </Link>
          </li>
          <li>
            <Link to="/Women" className="hover:text-gray-600 transition">
              Women
            </Link>
          </li>
          <li>
            <Link to="/Kids" className="hover:text-gray-600 transition">
              Kids
            </Link>
          </li>
          <li className="hover:text-gray-600 cursor-pointer">Sale</li>
          <li className="hover:text-gray-600 cursor-pointer">SNKRS</li>
        </ul>

        {/* Search & Icons */}
        <div className="flex items-center space-x-6">
          <input
            type="text"
            placeholder="Search"
            className="w-40 h-8 rounded-md bg-gray-300 border-none text-sm px-3 focus:outline-none"
          />
          <img src={heart} alt="Heart" className="w-5 h-5 cursor-pointer" />
          <img src={bag} alt="Bag" className="w-5 h-5 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default Top;
