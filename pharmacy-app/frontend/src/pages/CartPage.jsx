import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowRight, ShieldCheck, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import { useStore } from '../store';
import toast from 'react-hot-toast';

const CartPage = () => {
  const { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    shippingAddress, 
    saveShippingAddress, 
    createOrder, 
    clearCart,
    userInfo 
  } = useStore();
  
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Cart, 2: Address, 3: Payment
  
  // Address State
  const [address, setAddress] = useState(shippingAddress.address || '');
  const [city, setCity] = useState(shippingAddress.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
  const [country, setCountry] = useState(shippingAddress.country || '');

  // Calculate Prices
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 50 ? 0 : 5.99;
  const taxPrice = itemsPrice * 0.15;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const handleQtyChange = (item, qty) => {
    addToCart({ _id: item.product, name: item.name, image: item.image, price: item.price, countInStock: item.countInStock }, Number(qty));
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address || !city || !postalCode || !country) {
      toast.error('Please fill in all address details.');
      return;
    }
    saveShippingAddress({ address, city, postalCode, country });
    setStep(3);
  };

  const handlePlaceOrder = async () => {
    if (!userInfo) {
      toast.error('Please login to place an order.');
      navigate('/login?redirect=/cart');
      return;
    }

    try {
      const order = await createOrder({
        orderItems: cartItems,
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: 'Stripe',
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      });
      toast.success('Order placed successfully!');
      clearCart();
      navigate(`/profile`);
    } catch (error) {
      toast.error(error.message || 'Failed to place order.');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center dark:bg-slate-900 transition-colors">
        <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/50 text-pharmacy-green rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={36} />
        </div>
        <h2 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-200">Your Cart is Empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm mx-auto">Looks like you haven't added any medicines or health products to your cart yet.</p>
        <Link to="/" className="btn-primary py-3 px-8 inline-block font-semibold">
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 dark:bg-slate-900 transition-colors">
      {/* Checkout Steps Indicator */}
      <div className="flex items-center justify-center gap-2 mb-12 max-w-lg mx-auto text-sm md:text-base font-semibold">
        <span className={`${step >= 1 ? 'text-pharmacy-green' : 'text-gray-400'}`}>1. Review Cart</span>
        <ChevronRight size={16} className="text-gray-400" />
        <span className={`${step >= 2 ? 'text-pharmacy-green' : 'text-gray-400'}`}>2. Shipping Address</span>
        <ChevronRight size={16} className="text-gray-400" />
        <span className={`${step >= 3 ? 'text-pharmacy-green' : 'text-gray-400'}`}>3. Checkout & Payment</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Side: Dynamic Forms depending on Step */}
        <div className="w-full lg:w-2/3 space-y-6">
          {step === 1 && (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700 shadow-sm">
              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Shopping Cart</h2>
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={item.product} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-slate-700 last:border-0 last:pb-0">
                    <div className="flex gap-4 items-center">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-contain bg-gray-50 dark:bg-slate-900 rounded-xl p-2" />
                      <div>
                        <h4 className="font-bold text-gray-800 dark:text-gray-250 text-sm md:text-base line-clamp-1">{item.name}</h4>
                        <span className="text-sm text-pharmacy-green font-bold">₹{item.price.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                      <select 
                        value={item.qty}
                        onChange={(e) => handleQtyChange(item, e.target.value)}
                        className="bg-gray-55 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg py-1 px-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-700 dark:text-gray-200"
                      >
                        {[...Array(item.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </select>
                      
                      <button 
                        onClick={() => removeFromCart(item.product)}
                        className="text-red-500 hover:text-red-750 transition-colors p-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg cursor-pointer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-slate-700 shadow-sm">
              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-2">
                <MapPin className="text-pharmacy-green" /> Delivery Address
              </h2>
              <form onSubmit={handleAddressSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Street Address</label>
                  <input 
                    type="text" 
                    required 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">City</label>
                    <input 
                      type="text" 
                      required 
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Postal Code</label>
                    <input 
                      type="text" 
                      required 
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Country</label>
                    <input 
                      type="text" 
                      required 
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-6">
                  <button type="button" onClick={() => setStep(1)} className="btn-outline py-3 px-6">Back</button>
                  <button type="submit" className="btn-primary py-3 px-8 flex-grow">Continue to Payment</button>
                </div>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-slate-700 shadow-sm space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-100">Delivery Summary</h3>
                <p className="text-gray-600 dark:text-gray-350 text-sm">
                  {address}, {city}, {postalCode}, {country}
                </p>
              </div>
              <hr className="border-gray-100 dark:border-slate-750" />
              <div>
                <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-100 flex items-center gap-2">
                  <CreditCard className="text-pharmacy-green" /> Payment Integration
                </h3>
                <p className="text-sm text-gray-400 mb-4">Complete your secure payment with our Stripe checkout integration.</p>
                <div className="border border-pharmacy-green/30 bg-emerald-50/20 dark:bg-emerald-950/10 p-4 rounded-2xl flex items-center gap-3">
                  <ShieldCheck className="text-pharmacy-green" />
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Stripe payment sandbox active. Credit card details will be securely mocked.</span>
                </div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(2)} className="btn-outline py-3 px-6">Back</button>
                <button onClick={handlePlaceOrder} className="btn-primary py-3 px-8 flex-grow">Pay & Place Order</button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Order Summary */}
        <div className="w-full lg:w-1/3 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-150">Order Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Items Total</span>
              <span>₹{itemsPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Estimated Tax</span>
              <span>₹{taxPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Shipping Fee</span>
              <span>{shippingPrice === 0 ? 'FREE' : `₹${shippingPrice.toFixed(2)}`}</span>
            </div>
            <hr className="border-gray-100 dark:border-slate-700" />
            <div className="flex justify-between font-bold text-lg text-gray-800 dark:text-gray-100">
              <span>Total Price</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {step === 1 && (
            <button 
              onClick={() => {
                if (!userInfo) {
                  toast.error('Please login to continue checkout.');
                  navigate('/login?redirect=/cart');
                } else {
                  setStep(2);
                }
              }}
              className="w-full btn-primary font-bold py-3.5 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          )}
          
          <div className="text-center text-[10px] text-gray-450 dark:text-gray-500">
            Secure 256-bit SSL encrypted medical delivery network.
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
