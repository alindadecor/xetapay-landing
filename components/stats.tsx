'use client';

import { motion } from 'framer-motion';
import { Globe, Clock, Activity, Users } from 'lucide-react';

export default function Stats() {
  const stats = [
    { icon: Globe, label: 'ประเทศที่รองรับ', value: '5' },
    { icon: Clock, label: 'Settlement', value: 'T+1' },
    { icon: Activity, label: 'Uptime', value: '99.5%' },
    { icon: Users, label: 'Commission levels', value: '4' },
  ];

  return (
    <section className="py-32 bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-black" />
              <div className="text-3xl md:text-4xl font-black text-black mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
