import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, ShieldAlert, Plus, Minus } from 'lucide-react';
import { useStore } from '../store';
import toast from 'react-hot-toast';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { productDetails, fetchProductById, productLoading, productError, addToCart, createReview, userInfo } = useStore();
  
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    fetchProductById(id).catch(err => {
      toast.error('Failed to load product details.');
    });
  }, [id, fetchProductById]);

  const handleAddToCart = () => {
    addToCart(productDetails, qty);
    toast.success(`${productDetails.name} added to cart!`);
    navigate('/cart');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment) {
      toast.error('Please write a review comment.');
      return;
    }
    setSubmittingReview(true);
    try {
      await createReview(id, { rating, comment });
      toast.success('Review submitted successfully!');
      setComment('');
    } catch (error) {
      toast.error(error.message || 'Failed to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (productLoading) {
    return (
      <div className="container mx-auto px-4 py-20 animate-pulse">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2 bg-gray-200 dark:bg-slate-800 h-96 rounded-3xl"></div>
          <div className="md:w-1/2 space-y-4">
            <div className="h-8 bg-gray-200 dark:bg-slate-800 rounded w-3/4"></div>
            <div className="h-6 bg-gray-200 dark:bg-slate-800 rounded w-1/4"></div>
            <div className="h-20 bg-gray-200 dark:bg-slate-800 rounded w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  if (productError || !productDetails) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-red-500 mb-4">Error loading product</h2>
        <Link to="/" className="text-pharmacy-green hover:underline flex items-center justify-center gap-2">
          <ArrowLeft size={16} /> Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 dark:bg-slate-900 transition-colors">
      <Link to="/" className="text-gray-500 dark:text-gray-400 hover:text-pharmacy-green flex items-center gap-2 mb-8 font-medium">
        <ArrowLeft size={18} /> Back to Products
      </Link>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-12 shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col md:flex-row gap-12">
        {/* Product Image */}
        <div className="md:w-1/2 flex items-center justify-center bg-gray-50 dark:bg-slate-900 rounded-2xl p-8 relative">
          <img 
            src={productDetails.image} 
            alt={productDetails.name} 
            className="max-h-96 object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 flex flex-col justify-between">
          <div>
            <span className="text-xs bg-emerald-50 dark:bg-emerald-950/50 text-pharmacy-green font-bold px-3 py-1 rounded-full">{productDetails.category}</span>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mt-4 mb-2">{productDetails.name}</h1>
            <p className="text-sm text-gray-400 dark:text-gray-500 mb-6">Brand: {productDetails.brand}</p>
            
            {/* Reviews Summary */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < Math.round(productDetails.rating) ? "currentColor" : "none"} 
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">({productDetails.numReviews} customer reviews)</span>
            </div>

            <div className="text-3xl font-bold text-pharmacy-dark dark:text-gray-100 mb-6">
              ₹{productDetails.price.toFixed(2)}
            </div>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              {productDetails.description}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-6 mb-6">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Quantity:</span>
              <div className="flex items-center border border-gray-200 dark:border-slate-700 rounded-full overflow-hidden bg-gray-50 dark:bg-slate-900">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 font-bold text-gray-800 dark:text-gray-100">{qty}</span>
                <button 
                  onClick={() => setQty(Math.min(productDetails.countInStock, qty + 1))}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300"
                >
                  <Plus size={16} />
                </button>
              </div>
              <span className="text-xs text-gray-400">
                {productDetails.countInStock > 0 ? `${productDetails.countInStock} items in stock` : 'Out of stock'}
              </span>
            </div>

            <button 
              onClick={handleAddToCart}
              disabled={productDetails.countInStock === 0}
              className="btn-primary w-full md:w-auto px-12 py-4 flex items-center justify-center gap-3 font-bold text-lg shadow-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-12 border border-gray-100 dark:border-slate-700 shadow-sm">
        <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-gray-100">Ratings & Reviews</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Review List */}
          <div>
            {productDetails.reviews.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No reviews yet for this product. Be the first to review!</p>
            ) : (
              <div className="space-y-6">
                {productDetails.reviews.map((review) => (
                  <div key={review._id} className="border-b border-gray-100 dark:border-slate-700 pb-6">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-gray-800 dark:text-gray-200">{review.name}</h4>
                      <span className="text-xs text-gray-450">{new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex text-yellow-450 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          fill={i < review.rating ? "currentColor" : "none"} 
                        />
                      ))}
                    </div>
                    <p className="text-gray-650 dark:text-gray-300 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Review Form */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Write a Review</h3>
            {userInfo ? (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Rating</label>
                  <select 
                    value={rating} 
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-150"
                  >
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Very Good</option>
                    <option value="3">3 - Good</option>
                    <option value="2">2 - Fair</option>
                    <option value="1">1 - Poor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Comment</label>
                  <textarea 
                    rows="4" 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Describe your experience with this medicine..."
                    className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-150"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={submittingReview}
                  className="btn-primary w-full py-3 font-semibold shadow-md active:scale-95 disabled:opacity-50"
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="bg-amber-50 dark:bg-amber-950/30 text-amber-850 dark:text-amber-300 p-4 rounded-2xl flex items-center gap-3">
                <ShieldAlert />
                <span>Please <Link to="/login" className="underline font-bold">login</Link> to write a review.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
