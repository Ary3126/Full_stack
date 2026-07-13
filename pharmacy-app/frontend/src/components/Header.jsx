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
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 shadow-sm transition-colors">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-pharmacy-green flex items-center gap-2">
          <div className="w-8 h-8 bg-pharmacy-green text-white rounded-lg flex items-center justify-center font-bold text-xl">
            +
          </div>
          Patel Company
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
            className="w-full bg-white border border-gray-200 rounded-full py-2.5 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-pharmacy-green/50 transition-all text-gray-800"
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pharmacy-green transition-colors">
            <Search size={20} />
          </button>
        </form>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-pharmacy-green transition-colors">Dashboard</Link>
          <Link to="/products" className="hover:text-pharmacy-green transition-colors">Products</Link>
          <Link to="/admin" className="hover:text-pharmacy-green transition-colors">Admin</Link>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/cart" className="relative text-gray-600 hover:text-pharmacy-green transition-colors">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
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
