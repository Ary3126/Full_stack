import React from 'react';
import { Shield, Truck, Clock, PhoneCall, HeartPulse, Upload, Brain, Sparkles, ArrowRight, Search } from 'lucide-react';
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
    <div className="bg-gradient-to-b from-primary-50 to-pharmacy-light min-h-screen text-pharmacy-dark">
      <section className="relative glass-card overflow-hidden mt-10 mx-4 md:mx-8 mb-16 border-white/60">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pharmacy-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10">
          <div className="p-10 xl:p-16 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-pharmacy-green/10 text-pharmacy-green px-4 py-2 text-sm font-bold mb-8 w-fit border border-pharmacy-green/20 shadow-sm backdrop-blur-md">
              <Sparkles size={16} className="animate-pulse" /> Patel Pharmacy Experience
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.15] max-w-xl mb-6 bg-gradient-to-br from-pharmacy-dark to-pharmacy-green-dark bg-clip-text text-transparent">
              Healthcare, <br/> simplified for you.
            </h1>
            <p className="max-w-xl text-gray-600/90 text-lg md:text-xl leading-relaxed mb-10 font-medium">
              Experience a modern online pharmacy that delivers genuine medicines, trusted health products, and expert consultation right to your door.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary group">
                Shop Medicines <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#services" className="btn-outline">
                Our Services
              </a>
            </div>
          </div>
          <div className="relative p-10 xl:p-16 flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-[2.5rem] bg-gradient-to-br from-white/60 to-white/20 backdrop-blur-md shadow-2xl border border-white/60 p-8 flex flex-col justify-between overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-pharmacy-green/20 to-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-md text-pharmacy-green mb-8 group-hover:scale-110 transition-transform duration-500">
                  <HeartPulse size={32} />
                </div>
                <h2 className="text-2xl font-semibold mb-4">Trusted by patients nationwide</h2>
                <p className="text-gray-600 leading-7">
                  We combine medicine delivery, prescription handling, and customer support in one seamless platform designed for busy lives.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-auto relative z-10">
                <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 border border-white/50 shadow-sm">
                  <p className="text-4xl font-extrabold text-pharmacy-green bg-gradient-to-r from-pharmacy-green to-primary-500 bg-clip-text text-transparent">4.9/5</p>
                  <p className="mt-2 text-sm font-semibold text-gray-600">Customer rating</p>
                </div>
                <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-6 border border-white/50 shadow-sm">
                  <p className="text-4xl font-extrabold text-pharmacy-green bg-gradient-to-r from-pharmacy-green to-primary-500 bg-clip-text text-transparent">10k+</p>
                  <p className="mt-2 text-sm font-semibold text-gray-600">Happy patients</p>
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

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((item) => (
            <div key={item.title} className="glass-card p-8 group hover:bg-white/90">
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-pharmacy-green/10 to-primary-500/10 shadow-inner group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-pharmacy-dark">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed font-medium">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 pb-16">
        <div className="mb-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-sm uppercase tracking-[0.3em] text-pharmacy-green font-semibold mb-3">How it works</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Simple Steps to Better Health</h2>
            <p className="text-lg text-gray-600">Get your medicines delivered safely in just three easy steps</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-pharmacy-green via-pharmacy-green to-transparent"></div>

            {/* Step 1 */}
            <div className="relative group">
              <div className="bg-white rounded-[2.5rem] p-8 border-2 border-pharmacy-green/20 shadow-lg hover:shadow-2xl hover:border-pharmacy-green transition-all duration-300 h-full">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pharmacy-green to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg border-4 border-white group-hover:scale-110 transition-transform duration-300">
                    1
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Browse & Search</h3>
                  <p className="text-gray-600 leading-7 font-medium">
                    Explore our wide catalog of verified medicines, health products, and trusted brands. Use advanced search to find exactly what you need.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-pharmacy-green/10 text-pharmacy-green">
                  <Search size={20} />
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div className="bg-white rounded-[2.5rem] p-8 border-2 border-pharmacy-green/20 shadow-lg hover:shadow-2xl hover:border-pharmacy-green transition-all duration-300 h-full">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pharmacy-green to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg border-4 border-white group-hover:scale-110 transition-transform duration-300">
                    2
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Add to Cart</h3>
                  <p className="text-gray-600 leading-7 font-medium">
                    Upload your prescriptions or choose over-the-counter items. Add them to your cart and review your order before checkout.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-pharmacy-green/10 text-pharmacy-green">
                  <Upload size={20} />
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div className="bg-white rounded-[2.5rem] p-8 border-2 border-pharmacy-green/20 shadow-lg hover:shadow-2xl hover:border-pharmacy-green transition-all duration-300 h-full">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pharmacy-green to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg border-4 border-white group-hover:scale-110 transition-transform duration-300">
                    3
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Fast Delivery</h3>
                  <p className="text-gray-600 leading-7 font-medium">
                    Place your order and receive fast, secure delivery from our trusted pharmacy network. Track your package in real-time.
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-pharmacy-green/10 text-pharmacy-green">
                  <Truck size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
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
