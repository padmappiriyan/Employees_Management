import React from 'react';
import { FaUsers, FaBars } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800  fixed top-0 left-0 z-50 w-full bg-white shadow-md ">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FaUsers className="text-white text-3xl" />
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Employee Management
            </h1>
          </div>
          
          <button className="md:hidden text-white hover:text-gray-200 transition-colors">
            <FaBars className="text-2xl" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;