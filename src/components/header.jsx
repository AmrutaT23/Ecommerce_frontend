import React from 'react';
import logo from '../assets/logo1.png';
import { Search, Heart, ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useEcommerce } from '../contexts/EcommerceContext';
import '../index.css'

const Header = () => {
  const { cartCount, searchProduct, profile, logout, logoutLoading } = useEcommerce();
  const navigate = useNavigate();


  return (
    
    <div className="sticky top-0 z-50 bg-white w-full border-b border-gray-200 shadow-xl flex justify-between items-center px-4 py-2 sm:py-4">

      {/* Logo */}
      <Link to="/">
        <div className="flex items-center">
          <img
            src={logo}
            alt="logo"
            className="w-40 h-30 sm:w-32 sm:h-16 object-contain"
          />
        </div>
      </Link>

      {/* Search + Icons */}
      <div className="flex items-center gap-4 sm:gap-6 relative">

        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={15} />
          <input
            onChange={(e) => searchProduct(e.target.value)}
            type="text"
            placeholder="Search Here..."
            className="w-40 h-8 sm:w-80 sm:h-10 pl-8 pr-2 rounded border border-gray-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-200"
          />
        </div>


        {/* Heart Icon */}
        <Heart className="hidden sm:block hover:text-red-500 cursor-pointer transition-colors duration-200" />

        {/* Cart */}
        <div className="relative">
          <Link to="/cart">
            <ShoppingCart className="hover:text-blue-600 cursor-pointer transition-colors duration-200" />
            {cartCount > 0 && (
              <p className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </p>
            )}
          </Link>
        </div>

        <Link to="/profile">
          <div className="relative group inline-block">

            <img src={profile?.profile_image || "https://i.pinimg.com/736x/d2/9e/52/d29e52c8cfec7320b1fe09c8421c4156.jpg"}

              className=' w-10 h-10 rounded-full cursor-pointer' />

            {/* Tooltip */}
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-400 text-white text-sm px-2 py-1 rounded whitespace-nowrap">
              Profile
            </div>
          </div>
        </Link>


        <button
          onClick={logout}
          disabled={logoutLoading}
          className=" cursor-pointer flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white px-3 py-1 rounded-lg hover:bg-blue-700">
          {logoutLoading ? (
            <span className='spinner'></span>
          ) : (
            "Logout"
          )
          }
        </button>


      </div>

    </div>
  );
};

export default Header;
