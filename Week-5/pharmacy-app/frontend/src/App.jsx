import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout hideHeader={true}>
            <HomePage />
          </Layout>
        } />
        <Route path="/products" element={
          <Layout>
            <ProductsPage />
          </Layout>
        } />
        <Route path="/product/:id" element={
          <Layout>
            <ProductPage />
          </Layout>
        } />
        <Route path="/cart" element={
          <Layout>
            <CartPage />
          </Layout>
        } />
        <Route path="/login" element={
          <Layout>
            <LoginPage />
          </Layout>
        } />
        <Route path="/profile" element={
          <Layout>
            <ProfilePage />
          </Layout>
        } />
        <Route path="/admin" element={
          <Layout>
            <AdminPage />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
