'use client';

import { motion } from 'framer-motion';
import { QrCode, ArrowRight } from 'lucide-react';

export default function Hero() {
  const countries = [
    { flag: '🇹🇭', name: 'Thailand' },
    { flag: '🇲🇲', name: 'Myanmar' },
    { flag: '🇱🇦', name: 'Laos' },
    { flag: '🇰🇭', name: 'Cambodia' },
    { flag: '🇻🇳', name: 'Vietnam' },
  ];

  return (
    <section className="pt-24 pb-32 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-tight">
              รับเงินจากทั่ว ASEAN
              <br />
              ผ่าน PromptPay ทันที
            </h1>
            <p className="text-lg md:text-xl text-gray-500">
              Payment Gateway สำหรับธุรกิจไทย
              <br />
              รองรับ Myanmar, Laos, Cambodia, Vietnam
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors font-medium text-center flex items-center justify-center gap-2"
              >
                สมัครเป็น Agent
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#demo"
                className="bg-white text-black border border-black px-6 py-3 rounded-md hover:bg-gray-50 transition-colors font-medium text-center"
              >
                ดู Demo
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              Powered by LianLian Global
            </div>
          </motion.div>

          {/* Right Content - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Phone frame */}
              <div className="w-64 h-[500px] bg-black rounded-2xl border border-gray-200 overflow-hidden relative">
                {/* Phone screen */}
                <div className="w-full h-full bg-white flex flex-col items-center justify-center p-6">
                  <div className="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                    <QrCode className="w-24 h-24 text-black" />
                  </div>
                  <p className="text-black text-center text-sm font-medium mb-2">
                    สแกน QR เพื่อชำระเงิน
                  </p>
                  <p className="text-gray-500 text-center text-xs">
                    รองรับทุกธนาคารไทย
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Country Flags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center gap-6"
        >
          {countries.map((country, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-md"
            >
              <span className="text-2xl">{country.flag}</span>
              <span className="text-sm text-gray-600">{country.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
