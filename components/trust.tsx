'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Award } from 'lucide-react';

export default function Trust() {
  const badges = [
    { icon: ShieldCheck, label: 'SSL Secured' },
    { icon: Lock, label: 'Encrypted' },
    { icon: Award, label: 'Compliant' },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            ระบบรักษาความปลอดภัยมาตรฐานสากล
          </h2>
        </motion.div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-12 mb-12"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-black mb-2">LianLian Global</div>
            <div className="text-sm text-gray-500">Payment Partner</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black mb-2">PromptPay</div>
            <div className="text-sm text-gray-500">BOT Standard</div>
          </div>
        </motion.div>

        {/* Security Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-8"
        >
          {badges.map((badge, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-lg px-6 py-4 flex items-center gap-3"
            >
              <badge.icon className="w-6 h-6 text-black" />
              <span className="font-medium text-gray-700">{badge.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
