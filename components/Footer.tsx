'use client';

import React from 'react';
import { Send, Globe, Podcast, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#c2c6d8]/20 pt-20 pb-10 px-6 lg:px-12">
      <div className="container mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <span className="font-headline font-extrabold text-2xl tracking-tighter text-[#004fcd] mb-6 block">Car Hub</span>
            <p className="text-[#424656] text-sm leading-relaxed max-w-[240px]">
              Redefining the automotive exploration and rental experience with precision, luxury, and technology.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-[#151b29] mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-[#424656]">
              <li><a href="#" className="hover:text-[#004fcd]">Rentals</a></li>
              <li><a href="#" className="hover:text-[#004fcd]">Sales</a></li>
              <li><a href="#" className="hover:text-[#004fcd]">Regional Terms</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#151b29] mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-[#424656]">
              <li><a href="#" className="hover:text-[#004fcd]">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#004fcd]">Contact Support</a></li>
              <li><a href="#" className="hover:text-[#004fcd]">Locations</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#151b29] mb-6">Newsletter</h4>
            <p className="text-[#424656] text-sm mb-6">Stay updated with our latest fleet arrivals.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-[#f1f3ff] border-none rounded-lg px-4 py-3 text-sm flex-1 focus:ring-1 focus:ring-[#004fcd]" />
              <button className="bg-[#004fcd] text-white p-3 rounded-lg hover:bg-[#2f69eb] transition-all">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="pt-10 border-t border-[#c2c6d8]/10 flex justify-between items-center text-[#424656]">
          <span className="text-xs">© 2026 Car Hub Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <Share2 size={18} className="hover:text-[#004fcd] cursor-pointer" />
            <Globe size={18} className="hover:text-[#004fcd] cursor-pointer" />
            <Podcast size={18} className="hover:text-[#004fcd] cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;