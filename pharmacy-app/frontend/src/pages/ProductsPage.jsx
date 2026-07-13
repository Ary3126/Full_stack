import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { useStore } from '../store';
import toast from 'react-hot-toast';

const categories = [
  'Medicines',
  'Vitamins',
  'Diabetes',
  'Personal Care',
  'Ayurveda',
  'Baby Care',
];

const ProductCard = ({ product, addToCart }) => {
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-[2rem] p-5 shadow-sm transition hover:shadow-md">
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative h-44 mb-5 rounded-3xl bg-slate-100 overflow-hidden flex items-center justify-center">
          <img src={product.image} alt={product.name} className="h-32 object-contain" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-4">{product.category}</p>
        <div className="flex items-center justify-between gap-4">
          <span className="text-xl font-bold text-pharmacy-green">${product.price.toFixed(2)}</span>
          <span className="text-xs text-gray-500">{product.countInStock ? 'In stock' : 'Out of stock'}</span>
        </div>
      </Link>
      <button
        onClick={handleAddToCart}
        disabled={!product.countInStock}
        className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-pharmacy-green text-white py-3 font-semibold hover:bg-emerald-600 transition disabled:opacity-50"
      >
        <Plus size={16} /> Add to Cart
      </button>
    </div>
  );
};

const ProductsPage = () => {
  const location = useLocation();
  const { products, fetchProducts, productLoading, addToCart } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get('search') || '');
  }, [location.search]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="rounded-[2rem] bg-white border border-gray-200 shadow-sm p-8 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-pharmacy-green font-semibold mb-3">Product Catalog</p>
              <h1 className="text-4xl font-bold text-gray-900">Browse our full product range</h1>
              <p className="mt-4 text-gray-600 max-w-2xl">
                Search medicines, healthcare essentials, and trusted pharmacy products in one clean shopping experience.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              Back to Dashboard
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-gray-200 bg-slate-50 p-5">
              <p className="text-sm text-gray-500">Total products</p>
              <p className="mt-3 text-3xl font-bold text-gray-900">{products.length}</p>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-slate-50 p-5">
              <p className="text-sm text-gray-500">Active category</p>
              <p className="mt-3 text-3xl font-bold text-gray-900">{selectedCategory || 'All'}</p>
            </div>
            <div className="rounded-3xl border border-gray-200 bg-slate-50 p-5">
              <p className="text-sm text-gray-500">Search keyword</p>
              <p className="mt-3 text-3xl font-bold text-gray-900">{searchTerm || 'None'}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white border border-gray-200 p-6 shadow-sm">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Search products</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Type a product name or keyword"
                  className="w-full rounded-full border border-gray-200 bg-white py-3 pl-12 pr-5 text-gray-800 focus:border-pharmacy-green focus:ring-2 focus:ring-pharmacy-green/20 outline-none"
                />
              </div>
            </div>

            <div className="rounded-[2rem] bg-white border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-gray-900">Categories</p>
                <button
                  onClick={() => setSelectedCategory('')}
                  className="text-sm text-pharmacy-green hover:underline"
                >
                  Clear
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-3xl border px-4 py-3 text-left text-sm font-medium transition ${selectedCategory === category ? 'border-pharmacy-green bg-pharmacy-green/10 text-pharmacy-green' : 'border-gray-200 bg-white text-gray-700 hover:border-pharmacy-green'}`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white border border-gray-200 p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-900 mb-4">Selected filters</p>
            <div className="space-y-4 text-gray-600">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Category</p>
                <p className="mt-2 text-base font-medium">{selectedCategory || 'All categories'}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Search</p>
                <p className="mt-2 text-base font-medium">{searchTerm || 'No keyword'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10">
          {productLoading ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="h-80 rounded-[2rem] bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-[2rem] bg-white border border-gray-200 p-10 text-center text-gray-600 shadow-sm">
              <p className="text-lg font-semibold">No products match your search.</p>
              <p className="mt-3">Try another keyword or select a different category.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} addToCart={addToCart} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
