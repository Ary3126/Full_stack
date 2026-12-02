import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700 py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-pharmacy-green text-white rounded flex items-center justify-center text-sm">+</span>
            Patel Company
          </h3>
          <p className="text-sm text-gray-600">
            Helping customers access genuine medicines, fast delivery, and expert health guidance with a clean and simple pharmacy experience.
          </p>
        </div>
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-pharmacy-green transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-pharmacy-green transition-colors">Products</a></li>
            <li><a href="#" className="hover:text-pharmacy-green transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-pharmacy-green transition-colors">Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Categories</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-pharmacy-green transition-colors">Prescription</a></li>
            <li><a href="#" className="hover:text-pharmacy-green transition-colors">Healthcare Devices</a></li>
            <li><a href="#" className="hover:text-pharmacy-green transition-colors">Personal Care</a></li>
            <li><a href="#" className="hover:text-pharmacy-green transition-colors">Ayurveda</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Email: support@patelcompany.com</li>
            <li>Phone: +1 800 123 4567</li>
            <li>Address: 123 Health Ave, Wellness City</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Patel Company Pharmacy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
