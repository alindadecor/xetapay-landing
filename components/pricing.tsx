'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Pricing() {
  const tiers = [
    {
      name: 'PAY AS YOU GO',
      price: '฿0/month',
      description: 'เริ่มต้นฟรี จ่ายเมื่อขายได้',
      fee: '3% per transaction',
      features: [
        'QR PromptPay',
        'Basic dashboard',
        'Email support',
      ],
      popular: false,
      cta: 'เริ่มต้นใช้งาน',
    },
    {
      name: 'STARTER',
      price: '฿990/month',
      description: 'สำหรับธุรกิจที่ขายสม่ำเสมอ',
      fee: '1% per transaction',
      features: [
        'Everything in Free',
        'Transaction history',
        'LINE notify',
        'Chat support',
      ],
      popular: true,
      cta: 'เริ่มต้นใช้งาน',
    },
    {
      name: 'PRO',
      price: '฿2,990/month',
      description: 'สำหรับธุรกิจที่ต้องการทีม',
      fee: '0.5% per transaction',
      features: [
        'Everything in Starter',
        'Commission Engine (+฿1,000/mo add-on)',
        'Manage 10 agents',
        'White-label QR',
        'Priority support',
      ],
      popular: false,
      cta: 'เริ่มต้นใช้งาน',
    },
    {
      name: 'ENTERPRISE',
      price: 'Custom',
      description: 'สำหรับองค์กรและ Platform',
      fee: 'Custom rate',
      features: [
        'Everything in Pro',
        'Unlimited agents',
        'Full API access',
        'White-label platform',
        'Dedicated support',
        'SLA 99.9%',
      ],
      popular: false,
      cta: 'ติดต่อทีมงาน',
    },
  ];

  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            ระดับสมาชิก
          </h2>
          <p className="text-lg text-gray-500">
            เลือกระดับที่เหมาะกับธุรกิจของคุณ
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-white border rounded-lg p-6 hover:border-gray-300 transition-colors ${
                tier.popular ? 'border-black' : 'border-gray-200'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-black mb-2">{tier.name}</h3>
              <div className="text-2xl font-black text-black mb-1">
                {tier.price}
              </div>
              <p className="text-sm text-gray-500 mb-4">{tier.description}</p>
              <div className="text-sm font-medium text-gray-700 mb-6 pb-4 border-b border-gray-200">
                {tier.fee}
              </div>
              <ul className="space-y-2 mb-6">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="block w-full bg-black text-white text-center py-2.5 rounded-md hover:bg-gray-800 transition-colors font-medium text-sm"
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
