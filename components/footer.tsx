'use client';

import { MessageCircle, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Tagline */}
          <div>
            <div className="text-2xl font-bold mb-2">
              <span className="text-white">XETA</span>
              <span className="text-white">PAY</span>
            </div>
            <p className="text-gray-400 text-sm">
              Payment Gateway สำหรับธุรกิจไทย
              <br />
              รองรับทั่ว ASEAN
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-zinc-900 rounded-md flex items-center justify-center hover:bg-zinc-800 transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-zinc-900 rounded-md flex items-center justify-center hover:bg-zinc-800 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 text-center text-gray-400 text-sm">
          <p>© 2026 XETA Pay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
