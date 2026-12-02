import React, { useEffect, useState } from 'react';
import { useStore } from '../store';
import { LayoutDashboard, ShoppingCart, Package, Plus, Edit, Trash2, Check, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminPage = () => {
  const {
    products,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    orders,
    fetchAllOrders,
    deliverOrder,
    userInfo,
  } = useStore();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [editingProduct, setEditingProduct] = useState(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchAllOrders();
  }, [fetchProducts, fetchAllOrders]);

  if (!userInfo?.isAdmin) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-red-500">Access Denied</h2>
        <p className="text-gray-500 mt-2">You must be logged in as an administrator to view this page.</p>
      </div>
    );
  }

  const totalSales = orders.reduce((acc, order) => (order.isPaid ? acc + order.totalPrice : acc), 0);
  const pendingOrders = orders.filter((order) => !order.isDelivered).length;
  const outOfStockItems = products.filter((product) => product.countInStock === 0).length;

  const resetForm = () => {
    setEditingProduct(null);
    setName('');
    setPrice(0);
    setImage('');
    setBrand('');
    setCategory('');
    setCountInStock(0);
    setDescription('');
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(product.price);
    setImage(product.image);
    setBrand(product.brand);
    setCategory(product.category);
    setCountInStock(product.countInStock);
    setDescription(product.description);
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateProduct({
          _id: editingProduct._id,
          name,
          price,
          image,
          brand,
          category,
          countInStock,
          description,
        });
        toast.success('Product updated successfully!');
      } else {
        await createProduct({
          name,
          price,
          image,
          brand,
          category,
          countInStock,
          description,
        });
        toast.success('Product created successfully!');
      }
      resetForm();
      fetchProducts();
    } catch (error) {
      toast.error(error.message || 'Failed to save product.');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        toast.success('Product deleted.');
      } catch (error) {
        toast.error(error.message || 'Failed to delete product.');
      }
    }
  };

  const handleDeliverOrder = async (id) => {
    try {
      await deliverOrder(id);
      toast.success('Order marked as delivered!');
      fetchAllOrders();
    } catch (error) {
      toast.error(error.message || 'Failed to update delivery.');
    }
  };

  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);

    try {
      const token = userInfo.token; // Assuming token is available
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const { data } = await import('axios').then((axios) =>
        axios.default.post('http://localhost:5000/api/upload', formData, config)
      );

      setImage(data.image);
      setUploading(false);
      toast.success('Image uploaded successfully!');
    } catch (error) {
      console.error(error);
      setUploading(false);
      toast.error('Image upload failed');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-64 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-3">
          <h3 className="font-bold text-gray-900 text-xs tracking-wider uppercase">Admin Navigation</h3>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left text-sm font-semibold transition ${activeTab === 'dashboard' ? 'bg-pharmacy-green text-white' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left text-sm font-semibold transition ${activeTab === 'products' ? 'bg-pharmacy-green text-white' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <Package size={18} /> Products
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left text-sm font-semibold transition ${activeTab === 'orders' ? 'bg-pharmacy-green text-white' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <ShoppingCart size={18} /> Orders
          </button>
        </div>

        <div className="flex-grow w-full space-y-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-pharmacy-green px-8 py-10 text-white shadow-xl">
                <h2 className="text-3xl font-bold">Patel Company Admin</h2>
                <p className="mt-2 text-sm text-white/80">Manage your pharmacy product catalog, stock, and orders from one easy dashboard.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-sm">
                  <p className="text-xs uppercase text-gray-500">Total Sales</p>
                  <p className="mt-3 text-3xl font-bold text-gray-900">₹{totalSales.toFixed(2)}</p>
                </div>
                <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-sm">
                  <p className="text-xs uppercase text-gray-500">Orders</p>
                  <p className="mt-3 text-3xl font-bold text-gray-900">{orders.length}</p>
                </div>
                <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-sm">
                  <p className="text-xs uppercase text-gray-500">Pending Delivery</p>
                  <p className="mt-3 text-3xl font-bold text-gray-900">{pendingOrders}</p>
                </div>
                <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-sm">
                  <p className="text-xs uppercase text-gray-500">Out of Stock</p>
                  <p className="mt-3 text-3xl font-bold text-gray-900">{outOfStockItems}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-pharmacy-green font-semibold">Product Catalog</p>
                  <h3 className="text-2xl font-bold text-gray-900">Product management</h3>
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 rounded-full bg-pharmacy-green px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition"
                >
                  <Plus size={16} /> Add Product
                </button>
              </div>

              <form onSubmit={handleSubmitProduct} className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-3xl bg-slate-50 border border-gray-200 p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-pharmacy-green outline-none" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Price (₹)</label>
                      <input type="number" step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} required className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-pharmacy-green outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Stock</label>
                      <input type="number" value={countInStock} onChange={(e) => setCountInStock(Number(e.target.value))} required className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-pharmacy-green outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Image</label>
                    <input type="text" value={image} onChange={(e) => setImage(e.target.value)} required className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-pharmacy-green outline-none mb-2" placeholder="Enter image URL" />
                    <input type="file" onChange={uploadFileHandler} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100" />
                    {uploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Brand</label>
                      <input value={brand} onChange={(e) => setBrand(e.target.value)} required className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-pharmacy-green outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                      <input value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-pharmacy-green outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-pharmacy-green outline-none"></textarea>
                  </div>
                  <button type="submit" className="rounded-full bg-pharmacy-green px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition">
                    {editingProduct ? 'Update Product' : 'Create Product'}
                  </button>
                </div>

                <div className="rounded-3xl bg-white border border-gray-200 p-6 space-y-4">
                  <div className="rounded-3xl bg-pharmacy-green px-4 py-4 text-white">
                    <p className="text-sm uppercase tracking-[0.24em]">Admin Quick Guide</p>
                    <p className="mt-3 text-sm leading-6 text-white/90">Use this panel to create and update product records with image preview, stock status, and full description.</p>
                  </div>
                  <div className="space-y-3">
                    <div className="rounded-3xl bg-slate-50 border border-gray-100 p-4">
                      <p className="text-xs font-semibold text-gray-500">Stock status</p>
                      <p className="mt-2 text-sm text-gray-700">Set count to 0 to mark the item out of stock and hide availability in the catalog listing.</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 border border-gray-100 p-4">
                      <p className="text-xs font-semibold text-gray-500">Image preview</p>
                      <p className="mt-2 text-sm text-gray-700">Paste a valid URL. The product image appears in the catalog table and product pages.</p>
                    </div>
                  </div>
                </div>
              </form>

              <div className="overflow-x-auto rounded-3xl border border-gray-100 bg-slate-50 p-4">
                <table className="min-w-full text-left text-sm text-gray-700">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 font-semibold">Image</th>
                      <th className="px-4 py-3 font-semibold">Product</th>
                      <th className="px-4 py-3 font-semibold">Price</th>
                      <th className="px-4 py-3 font-semibold">Stock</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {products.map((product) => (
                      <tr key={product._id} className="text-gray-700">
                        <td className="px-4 py-4">
                          <img src={product.image} alt={product.name} className="h-16 w-16 rounded-2xl object-cover border border-gray-200" />
                        </td>
                        <td className="px-4 py-4">
                          <div className="font-semibold text-gray-900">{product.name}</div>
                          <div className="text-xs text-gray-500">{product.category}</div>
                        </td>
                        <td className="px-4 py-4 font-semibold">₹{product.price.toFixed(2)}</td>
                        <td className="px-4 py-4">{product.countInStock}</td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${product.countInStock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                            {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="px-4 py-4 flex gap-2">
                          <button onClick={() => handleEditClick(product)} className="rounded-full bg-white border border-gray-200 px-3 py-2 text-sm font-semibold text-pharmacy-green hover:bg-pharmacy-green/10 transition">
                            Edit
                          </button>
                          <button onClick={() => handleDeleteProduct(product._id)} className="rounded-full bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-100 transition">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-gray-900">Order Management</h3>
              <div className="overflow-x-auto rounded-3xl border border-gray-100 bg-slate-50 p-4">
                <table className="min-w-full text-left text-sm text-gray-700">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 font-semibold">Order</th>
                      <th className="px-4 py-3 font-semibold">Customer</th>
                      <th className="px-4 py-3 font-semibold">Total</th>
                      <th className="px-4 py-3 font-semibold">Paid</th>
                      <th className="px-4 py-3 font-semibold">Delivered</th>
                      <th className="px-4 py-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {orders.map((order) => (
                      <tr key={order._id}>
                        <td className="px-4 py-4 font-mono text-xs">{order._id.substring(18)}</td>
                        <td className="px-4 py-4">{order.user?.name || 'Guest User'}</td>
                        <td className="px-4 py-4 font-semibold">₹{order.totalPrice.toFixed(2)}</td>
                        <td className="px-4 py-4">
                          {order.isPaid ? (
                            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                              <Check size={14} /> Paid
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                              <Clock size={14} /> Pending
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          {order.isDelivered ? (
                            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                              <Check size={14} /> Delivered
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                              <Clock size={14} /> Out
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          {!order.isDelivered && (
                            <button
                              onClick={() => handleDeliverOrder(order._id)}
                              className="rounded-full bg-pharmacy-green px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-600 transition"
                            >
                              Deliver
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
