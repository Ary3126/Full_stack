import { create } from 'zustand';
import axios from 'axios';

// Configure axios default headers for credentials (cookies)
axios.defaults.withCredentials = true;

export const useStore = create((set, get) => ({
  // --- Auth State ---
  userInfo: localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null,
  authLoading: false,
  authError: null,

  login: async (email, password) => {
    set({ authLoading: true, authError: null });
    try {
      const { data } = await axios.post('/api/users/login', { email, password });
      set({ userInfo: data, authLoading: false });
      localStorage.setItem('userInfo', JSON.stringify(data));
      return data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      set({ authError: message, authLoading: false });
      throw new Error(message);
    }
  },

  register: async (name, email, password) => {
    set({ authLoading: true, authError: null });
    try {
      const { data } = await axios.post('/api/users', { name, email, password });
      set({ userInfo: data, authLoading: false });
      localStorage.setItem('userInfo', JSON.stringify(data));
      return data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      set({ authError: message, authLoading: false });
      throw new Error(message);
    }
  },

  logout: async () => {
    try {
      await axios.post('/api/users/logout');
      set({ userInfo: null });
      localStorage.removeItem('userInfo');
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  updateProfile: async (user) => {
    set({ authLoading: true, authError: null });
    try {
      const { data } = await axios.put('/api/users/profile', user);
      set({ userInfo: data, authLoading: false });
      localStorage.setItem('userInfo', JSON.stringify(data));
      return data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      set({ authError: message, authLoading: false });
      throw new Error(message);
    }
  },

  // --- Product State ---
  products: [],
  productDetails: null,
  productLoading: false,
  productError: null,

  fetchProducts: async () => {
    set({ productLoading: true, productError: null });
    try {
      const { data } = await axios.get('/api/products');
      set({ products: data, productLoading: false });
    } catch (error) {
      set({ productError: error.response?.data?.message || error.message, productLoading: false });
    }
  },

  fetchProductById: async (id) => {
    set({ productLoading: true, productError: null });
    try {
      const { data } = await axios.get(`/api/products/${id}`);
      set({ productDetails: data, productLoading: false });
      return data;
    } catch (error) {
      set({ productError: error.response?.data?.message || error.message, productLoading: false });
      throw error;
    }
  },

  createReview: async (productId, review) => {
    try {
      await axios.post(`/api/products/${productId}/reviews`, review);
      // Refresh the product details
      await get().fetchProductById(productId);
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  createProduct: async (product) => {
    try {
      const { data } = await axios.post('/api/products', product);
      await get().fetchProducts();
      return data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  updateProduct: async (product) => {
    try {
      const { data } = await axios.put(`/api/products/${product._id}`, product);
      await get().fetchProducts();
      return data;
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  deleteProduct: async (id) => {
    try {
      await axios.delete(`/api/products/${id}`);
      await get().fetchProducts();
    } catch (error) {
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  // --- Cart State ---
  cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
  shippingAddress: localStorage.getItem('shippingAddress') ? JSON.parse(localStorage.getItem('shippingAddress')) : {},
  paymentMethod: 'PayPal',

  addToCart: (product, qty) => {
    const item = {
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      countInStock: product.countInStock,
      qty,
    };

    const existItem = get().cartItems.find((x) => x.product === item.product);
    let newCartItems;

    if (existItem) {
      newCartItems = get().cartItems.map((x) => (x.product === existItem.product ? item : x));
    } else {
      newCartItems = [...get().cartItems, item];
    }

    set({ cartItems: newCartItems });
    localStorage.setItem('cartItems', JSON.stringify(newCartItems));
  },

  removeFromCart: (id) => {
    const newCartItems = get().cartItems.filter((x) => x.product !== id);
    set({ cartItems: newCartItems });
    localStorage.setItem('cartItems', JSON.stringify(newCartItems));
  },

  saveShippingAddress: (data) => {
    set({ shippingAddress: data });
    localStorage.setItem('shippingAddress', JSON.stringify(data));
  },

  savePaymentMethod: (method) => {
    set({ paymentMethod: method });
  },

  clearCart: () => {
    set({ cartItems: [] });
    localStorage.removeItem('cartItems');
  },

  // --- Order State ---
  orders: [],
  orderDetails: null,
  orderLoading: false,
  orderError: null,

  createOrder: async (order) => {
    set({ orderLoading: true });
    try {
      const { data } = await axios.post('/api/orders', order);
      set({ orderLoading: false });
      return data;
    } catch (error) {
      set({ orderLoading: false });
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  fetchOrderById: async (id) => {
    set({ orderLoading: true, orderError: null });
    try {
      const { data } = await axios.get(`/api/orders/${id}`);
      set({ orderDetails: data, orderLoading: false });
      return data;
    } catch (error) {
      set({ orderError: error.response?.data?.message || error.message, orderLoading: false });
      throw error;
    }
  },

  payOrder: async (id, paymentResult) => {
    set({ orderLoading: true });
    try {
      const { data } = await axios.put(`/api/orders/${id}/pay`, paymentResult);
      set({ orderDetails: data, orderLoading: false });
    } catch (error) {
      set({ orderLoading: false });
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  deliverOrder: async (id) => {
    set({ orderLoading: true });
    try {
      const { data } = await axios.put(`/api/orders/${id}/deliver`, {});
      set({ orderDetails: data, orderLoading: false });
    } catch (error) {
      set({ orderLoading: false });
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  fetchMyOrders: async () => {
    set({ orderLoading: true, orderError: null });
    try {
      const { data } = await axios.get('/api/orders/myorders');
      set({ orders: data, orderLoading: false });
    } catch (error) {
      set({ orderError: error.response?.data?.message || error.message, orderLoading: false });
    }
  },

  fetchAllOrders: async () => {
    set({ orderLoading: true, orderError: null });
    try {
      const { data } = await axios.get('/api/orders');
      set({ orders: data, orderLoading: false });
    } catch (error) {
      set({ orderError: error.response?.data?.message || error.message, orderLoading: false });
    }
  },

  // --- Extras ---
}));
