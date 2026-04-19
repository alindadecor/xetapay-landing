'use client';

import { motion } from 'framer-motion';
import { QrCode, Scan, Wallet } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: QrCode,
      title: 'Agent สร้าง QR PromptPay',
      description: 'สร้าง QR Code สำหรับรับชำระเงินผ่านระบบ XETA Pay',
    },
    {
      icon: Scan,
      title: 'ลูกค้าสแกนจากแอปธนาคารประเทศตัวเอง',
      description: 'ลูกค้าสามารถชำระเงินด้วยแอปธนาคารจากทั่ว ASEAN',
    },
    {
      icon: Wallet,
      title: 'รับเงินเข้าบัญชีไทย + Commission อัตโนมัติ',
      description: 'เงินเข้าบัญชีไทยภายใน T+1 พร้อมคำนวณ commission อัตโนมัติ',
    },
  ];

  return (
    <section id="how-it-works" className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            วิธีการทำงาน
          </h2>
          <p className="text-lg text-gray-400">
            3 ขั้นตอนง่ายๆ เพื่อเริ่มรับชำระเงิน
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 hover:border-zinc-700 transition-colors">
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-black" />
                </div>
                <div className="absolute top-6 right-6 text-6xl font-black text-white opacity-20">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
