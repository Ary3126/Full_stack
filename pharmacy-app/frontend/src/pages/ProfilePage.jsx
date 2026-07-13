import React, { useEffect, useState } from 'react';
import { useStore } from '../store';
import { User, ShoppingBag, Eye, ShieldAlert, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { userInfo, updateProfile, orders, fetchMyOrders, orderLoading } = useStore();
  
  const [name, setName] = useState(userInfo?.name || '');
  const [email, setEmail] = useState(userInfo?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchMyOrders();
  }, [fetchMyOrders]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setUpdating(true);
    try {
      await updateProfile({ name, email, password });
      toast.success('Profile updated successfully!');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast.error(error.message || 'Failed to update profile.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 dark:bg-slate-900 transition-colors">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Profile Info/Update Form */}
        <div className="w-full lg:w-1/3 bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-slate-700 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <User className="text-pharmacy-green" /> My Profile
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Name</label>
              <input 
                type="text" 
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">New Password</label>
              <input 
                type="password" 
                placeholder="Leave blank to keep same"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Confirm New Password</label>
              <input 
                type="password" 
                placeholder="Leave blank to keep same"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pharmacy-green text-gray-800 dark:text-gray-200"
              />
            </div>
            
            <button 
              type="submit" 
              disabled={updating}
              className="w-full btn-primary py-3 font-semibold shadow-md active:scale-95 disabled:opacity-50 mt-4 cursor-pointer"
            >
              {updating ? 'Updating...' : 'Update Details'}
            </button>
          </form>
        </div>

        {/* Orders List */}
        <div className="w-full lg:w-2/3 bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-slate-700 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <ShoppingBag className="text-pharmacy-green" /> My Order History
          </h2>

          {orderLoading ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2].map(n => (
                <div key={n} className="bg-gray-100 dark:bg-slate-700 h-24 rounded-2xl"></div>
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 mb-4">You have not placed any orders yet.</p>
              <Link to="/" className="text-pharmacy-green font-bold hover:underline">Start Shopping</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-750 p-4 md:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-sm text-gray-400">Order ID: {order._id.substring(12)}</div>
                    <div className="font-bold text-gray-700 dark:text-gray-200">${order.totalPrice.toFixed(2)}</div>
                    <div className="text-xs text-gray-450">{new Date(order.createdAt).toLocaleDateString()}</div>
                  </div>
                  
                  {/* Statuses */}
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      {order.isPaid ? (
                        <span className="text-green-500 flex items-center gap-1"><CheckCircle size={14} /> Paid</span>
                      ) : (
                        <span className="text-orange-500 flex items-center gap-1"><Clock size={14} /> Pending Payment</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      {order.isDelivered ? (
                        <span className="text-green-500 flex items-center gap-1"><CheckCircle size={14} /> Delivered</span>
                      ) : (
                        <span className="text-blue-500 flex items-center gap-1"><Clock size={14} /> Out For Delivery</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Pay order button if not paid */}
                    {!order.isPaid && (
                      <button 
                        onClick={async () => {
                          try {
                            await useStore.getState().payOrder(order._id, { id: 'mock-stripe-id', status: 'COMPLETED', update_time: String(Date.now()), email_address: order.user.email });
                            toast.success('Order Marked as Paid!');
                            window.location.reload();
                          } catch (err) {
                            toast.error('Payment Simulation Failed');
                          }
                        }}
                        className="bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-amber-600 cursor-pointer"
                      >
                        Simulate Payment
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
