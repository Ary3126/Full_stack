import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Search, Menu, LogOut, LayoutDashboard } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../store';

const Header = () => {
  const { userInfo, logout, cartItems } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchQuery(params.get('search') || '');
  }, [location.search]);

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-[0_4px_30px_rgb(0,0,0,0.03)] transition-all duration-300 py-3">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold text-pharmacy-dark flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-pharmacy-green to-pharmacy-green-light text-white rounded-xl flex items-center justify-center font-bold text-2xl shadow-md group-hover:shadow-pharmacy-green/40 group-hover:scale-105 transition-all">
            +
          </div>
          <span className="bg-gradient-to-r from-pharmacy-dark to-pharmacy-green-dark bg-clip-text text-transparent">Patel</span>
        </Link>
        
        <form onSubmit={(e) => {
            e.preventDefault();
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
          }}
          className="hidden md:flex flex-1 max-w-xl mx-8 relative"
        >
          <input 
            type="text" 
            placeholder="Search for medicines, health products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50/50 backdrop-blur-sm border border-gray-200/50 rounded-full py-2.5 pl-6 pr-12 focus:outline-none focus:ring-2 focus:ring-pharmacy-green/50 focus:bg-white transition-all text-gray-800 shadow-inner font-medium placeholder:text-gray-400"
          />
          <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pharmacy-green transition-colors">
            <Search size={20} />
          </button>
        </form>

        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-500">
          <Link to="/" className="hover:text-pharmacy-green transition-colors">Dashboard</Link>
          <Link to="/products" className="hover:text-pharmacy-green transition-colors">Products</Link>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/cart" className="relative text-gray-500 hover:text-pharmacy-green transition-colors p-2 rounded-full hover:bg-pharmacy-green/5">
            <ShoppingCart size={22} strokeWidth={2.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                {cartCount}
              </span>
            )}
          </Link>
          
          {userInfo ? (
            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-pharmacy-green transition-colors font-medium focus:outline-none"
              >
                <User size={24} />
                <span className="hidden sm:block">{userInfo.name}</span>
              </button>
              
              {showDropdown && (
                <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl shadow-lg py-2 z-50">
                  {userInfo.isAdmin && (
                    <Link 
                      to="/admin" 
                      onClick={() => setShowDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      <LayoutDashboard size={16} /> Admin Panel
                    </Link>
                  )}
                  <Link 
                    to="/profile" 
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    <User size={16} /> Profile
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-50 dark:hover:bg-slate-700 text-left transition-colors"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-pharmacy-green transition-colors font-medium">
              <User size={24} />
              <span className="hidden sm:block">Login</span>
            </Link>
          )}
          
          <button className="md:hidden text-gray-600 dark:text-gray-300">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
