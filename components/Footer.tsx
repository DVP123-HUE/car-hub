'use client';

import React from 'react';
import Link from 'next/link';
import { Send, Globe, Smartphone, Headphones } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-6 lg:px-16">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Cột 1: Brand & Description */}
        <div className="md:col-span-1 space-y-4">
          <h3 className="font-headline text-2xl font-bold text-[#2B4CDB]">Car Hub</h3>
          <p className="text-gray-500 text-sm leading-relaxed pr-4">
            Elevating your luxury car rental experience with precision, uncompromising VIP treatment, and 24/7 concierge service.
          </p>
        </div>

        {/* Cột 2: Quick Links */}
        <div>
          <h4 className="font-bold text-gray-900 mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li><Link href="/" className="hover:text-[#2B4CDB] transition-colors">Home</Link></li>
            <li><Link href="/#inventory" className="hover:text-[#2B4CDB] transition-colors">Explore Cars</Link></li>
            <li><Link href="/services" className="hover:text-[#2B4CDB] transition-colors">Premium Services</Link></li>
            <li><Link href="/dashboard" className="hover:text-[#2B4CDB] transition-colors">My Dashboard</Link></li>
          </ul>
        </div>

        {/* Cột 3: Support */}
        <div>
          <h4 className="font-bold text-gray-900 mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-500 font-medium">
            <li><Link href="/support" className="hover:text-[#2B4CDB] transition-colors">24/7 Concierge</Link></li>
            <li><Link href="/faq" className="hover:text-[#2B4CDB] transition-colors">FAQs</Link></li>
            <li><Link href="/terms" className="hover:text-[#2B4CDB] transition-colors">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-[#2B4CDB] transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Cột 4: Newsletter */}
        <div>
          <h4 className="font-bold text-gray-900 mb-6">Newsletter</h4>
          <p className="text-gray-500 text-sm mb-4 font-medium">
            Subscribe for updates on our latest luxury fleet arrivals.
          </p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-[#f8f9fc] border border-gray-200 rounded-xl px-4 py-3 text-sm w-full font-medium focus:outline-none focus:border-[#2B4CDB] focus:ring-2 focus:ring-blue-100 transition-all"
            />
            <button className="bg-[#2B4CDB] text-white p-3 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1440px] mx-auto pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[13px] text-gray-400 font-medium">
          © {new Date().getFullYear()} Car Hub Inc. All rights reserved.
        </p>
        <div className="flex items-center gap-3 text-gray-400">
          <button className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center hover:text-[#2B4CDB] hover:bg-blue-50 transition-all">
            <Globe size={16} />
          </button>
          <button className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center hover:text-[#2B4CDB] hover:bg-blue-50 transition-all">
            <Smartphone size={16} />
          </button>
          <button className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center hover:text-[#2B4CDB] hover:bg-blue-50 transition-all">
            <Headphones size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;