import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, hideHeader = false }) => {
  return (
    <div className="flex flex-col min-h-screen bg-pharmacy-light text-pharmacy-dark">
      {!hideHeader && <Header />}
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
