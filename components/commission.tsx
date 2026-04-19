'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Users } from 'lucide-react';

export default function Commission() {
  const levels = ['Company', 'Super', 'Master', 'Agent'];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            โครงสร้าง Commission
          </h2>
          <p className="text-lg text-gray-500">
            แต่ละระดับได้ spread ของตัวเอง คำนวณอัตโนมัติทุก transaction
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-4 max-w-2xl mx-auto">
          {levels.map((level, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="w-full"
            >
              <div className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-gray-300 transition-colors">
                <div className="flex items-center justify-center gap-3">
                  <Users className="w-6 h-6 text-black" />
                  <span className="text-xl font-semibold text-black">{level}</span>
                </div>
              </div>
              {index < levels.length - 1 && (
                <div className="flex justify-center">
                  <ArrowDown className="w-8 h-8 text-gray-400" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gray-50 border border-gray-200 rounded-lg p-6">
            <p className="text-gray-700 font-medium">
              ระบบคำนวณ commission อัตโนมัติทุก transaction
              <br />
              ติดตามได้ทันทีผ่าน Mobile App
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
