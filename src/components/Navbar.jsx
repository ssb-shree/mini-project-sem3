import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-pink-600">Sweet Bliss Cakes</h1>
        <nav className="space-x-6 text-gray-700">
          <a href="#" className="hover:text-pink-500">
            Home
          </a>
          <a href="#" className="hover:text-pink-500">
            Menu
          </a>
          <a href="#" className="hover:text-pink-500">
            Orders
          </a>
          <a href="#" className="hover:text-pink-500">
            Contact
          </a>
        </nav>
      </div>
    </nav>
  );
};

export default Navbar;
