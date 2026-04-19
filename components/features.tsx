'use client';

import { motion } from 'framer-motion';
import { QrCode, Globe, Users, Zap, Clock, Shield } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: QrCode,
      title: 'PromptPay QR',
      description: 'รองรับทุกธนาคารไทย สแกนจ่ายง่าย ปลอดภัย',
    },
    {
      icon: Globe,
      title: 'Multi-country',
      description: 'รองรับ ASEAN 5 ประเทศ ขยายตลาดไปทั่วภูมิภาค',
    },
    {
      icon: Users,
      title: 'Commission Engine',
      description: 'แบ่ง commission อัตโนมัติ 4 ระดับ คำนวณทันที',
    },
    {
      icon: Zap,
      title: 'Real-time',
      description: 'รู้ผลทันทีผ่าน Mobile App ติดตาม transaction ได้ตลอด',
    },
    {
      icon: Clock,
      title: 'Settlement T+1',
      description: 'ได้เงินวันถัดไป ไม่ต้องรอนาน จัดการเงินลื่นไหล',
    },
    {
      icon: Shield,
      title: 'Secure',
      description: 'LianLian Global Standard ระบบรักษาความปลอดภัยมาตรฐานสากล',
    },
  ];

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            คุณสมบัติเด่น
          </h2>
          <p className="text-lg text-gray-500">
            ระบบที่ครบครัน ตอบโจทย์ทุกความต้องการของธุรกิจคุณ
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-lg p-8 hover:border-gray-300 transition-colors"
            >
              <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-500">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
