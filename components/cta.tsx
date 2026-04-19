'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-32 bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
            พร้อมเริ่มต้นแล้วหรือยัง?
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            ติดต่อทีมงาน XETA Pay เพื่อเริ่มต้นรับชำระเงินจากทั่ว ASEAN
          </p>
          <a
            href="mailto:contact@xetapay.org"
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-md hover:bg-gray-200 transition-colors font-medium"
          >
            ติดต่อทีมงาน XETA Pay
            <ArrowRight className="w-5 h-5" />
          </a>
          <div className="mt-6 flex items-center justify-center gap-2 text-gray-400">
            <Mail className="w-4 h-4" />
            <span>contact@xetapay.org</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
