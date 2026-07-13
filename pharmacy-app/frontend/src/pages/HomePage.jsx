import React from 'react';
import { Shield, Truck, Clock, PhoneCall, HeartPulse, Upload, Brain, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const featureCards = [
  {
    title: 'Trusted Pharmacy',
    description: 'Verified medicines delivered with care.',
    icon: <Shield size={24} className="text-pharmacy-green" />,
  },
  {
    title: 'Fast Delivery',
    description: 'Same-day dispatch for urgent orders.',
    icon: <Truck size={24} className="text-pharmacy-green" />,
  },
  {
    title: 'Expert Support',
    description: 'Pharmacists available to answer questions.',
    icon: <PhoneCall size={24} className="text-pharmacy-green" />,
  },
  {
    title: 'Prescription Service',
    description: 'Upload your prescription and we handle the rest.',
    icon: <Upload size={24} className="text-pharmacy-green" />,
  },
];

const HomePage = () => {
  return (
    <div className="bg-slate-50 min-h-screen text-gray-800">
      <section className="bg-white border border-gray-200 rounded-[2rem] shadow-sm overflow-hidden mt-10 mx-4 md:mx-8 mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-10 xl:p-16">
            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 text-pharmacy-green px-4 py-2 text-sm font-semibold mb-6">
              <Sparkles size={16} /> Patel Company Dashboard
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-xl mb-6">
              We make healthcare simple, fast, and reliable.
            </h1>
            <p className="max-w-xl text-gray-600 text-lg leading-8 mb-8">
              Patel Company is a modern online pharmacy that delivers genuine medicines, trusted health products, and expert consultation with a clean, friendly shopping experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="inline-flex items-center gap-2 bg-pharmacy-green text-white font-semibold px-6 py-3 rounded-full shadow-sm hover:bg-emerald-600 transition-colors">
                Explore Products <ArrowRight size={18} />
              </Link>
              <a href="#services" className="inline-flex items-center gap-2 text-pharmacy-green font-semibold px-6 py-3 rounded-full border border-pharmacy-green/20 hover:bg-pharmacy-green/10 transition-colors">
                Our Services
              </a>
            </div>
          </div>
          <div className="relative p-10 xl:p-16 bg-gradient-to-br from-pharmacy-green/10 to-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_35%)]"></div>
            <div className="relative rounded-[1.75rem] bg-white shadow-xl border border-gray-200 p-10 h-full flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-pharmacy-green/10 text-pharmacy-green mb-6">
                  <HeartPulse size={26} />
                </div>
                <h2 className="text-2xl font-semibold mb-4">Trusted by patients nationwide</h2>
                <p className="text-gray-600 leading-7">
                  We combine medicine delivery, prescription handling, and customer support in one seamless platform designed for busy lives.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-10">
                <div className="rounded-3xl bg-slate-50 p-5 border border-gray-200">
                  <p className="text-3xl font-bold text-pharmacy-green">4.9/5</p>
                  <p className="mt-2 text-sm text-gray-500">Customer satisfaction</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 border border-gray-200">
                  <p className="text-3xl font-bold text-pharmacy-green">1000+</p>
                  <p className="mt-2 text-sm text-gray-500">Products available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="container mx-auto px-4 md:px-8 py-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-pharmacy-green font-semibold mb-3">What we do</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">A light, modern pharmacy experience for every customer.</h2>
          <p className="mt-4 text-gray-600 leading-8">
            Patel Company helps customers get the right medicines, order healthcare supplies, and access expert advice — all from a trusted online platform.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((item) => (
            <div key={item.title} className="rounded-[2rem] bg-white border border-gray-200 p-8 shadow-sm">
              <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-3xl bg-pharmacy-green/10">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">{item.title}</h3>
              <p className="text-gray-600 leading-7">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 pb-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] bg-white border border-gray-200 p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-pharmacy-green font-semibold mb-4">How it works</p>
            <div className="space-y-6">
              <div>
                <p className="text-4xl font-bold text-gray-900">1.</p>
                <p className="mt-3 text-gray-600 leading-7">Browse products, search for your medicine, and review trusted brands.</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-900">2.</p>
                <p className="mt-3 text-gray-600 leading-7">Upload prescriptions or choose over-the-counter items and add them to your cart.</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-900">3.</p>
                <p className="mt-3 text-gray-600 leading-7">Place your order and receive fast delivery from our trusted pharmacy network.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] bg-white border border-gray-200 p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-pharmacy-green font-semibold mb-4">Our mission</p>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Healthcare made easier for everyone.</h3>
            <p className="text-gray-600 leading-7">
              We believe every customer deserves access to safe prescription delivery, expert guidance, and a fast online experience with transparent pricing.
            </p>
          </div>
          <div className="rounded-[2rem] bg-white border border-gray-200 p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-pharmacy-green font-semibold mb-4">Reach out</p>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to serve your health needs.</h3>
            <p className="text-gray-600 leading-7 mb-6">
              Need support with your order or prescription? Our team is available to help you choose the right products.
            </p>
            <a href="mailto:support@patelcompany.com" className="inline-flex items-center gap-2 text-pharmacy-green font-semibold">
              Email support@patelcompany.com <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
