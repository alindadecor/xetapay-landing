'use client';

import { IosPicker } from './ui/ios-picker';
import { useState } from 'react';

const COUNTRIES: Array<{ label: string; value: string; sublabel?: string }> = [
  { label: '🇹🇭 Thailand',  value: 'TH', sublabel: 'PromptPay' },
  { label: '🇲🇲 Myanmar',   value: 'MM', sublabel: 'KBZPay' },
  { label: '🇱🇦 Laos',      value: 'LA', sublabel: 'BCEL One' },
  { label: '🇰🇭 Cambodia',  value: 'KH', sublabel: 'ABA Bank' },
  { label: '🇻🇳 Vietnam',   value: 'VN', sublabel: 'VietQR' },
];

const AMOUNTS = [
  { label: '฿1,000',   value: '1000' },
  { label: '฿5,000',   value: '5000' },
  { label: '฿10,000',  value: '10000' },
  { label: '฿50,000',  value: '50000' },
  { label: '฿100,000', value: '100000' },
];

export function CommissionCalculator() {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [amount,  setAmount]  = useState(AMOUNTS[2]);

  const fee        = parseFloat(amount.value) * 0.015;
  const agentComm  = parseFloat(amount.value) * 0.004;
  const masterComm = parseFloat(amount.value) * 0.003;

  return (
    <section className="py-32 bg-gray-50">
      <div className="max-w-4xl mx-auto px-8">
        <h2 className="text-5xl font-black tracking-tighter mb-4">
          คำนวณ Commission
        </h2>
        <p className="text-gray-500 mb-16">
          เลือกประเทศและจำนวนเงิน
        </p>

        {/* Pickers Row */}
        <div className="flex gap-16 justify-center mb-16">
          <IosPicker
            title="ประเทศ"
            items={COUNTRIES}
            onChange={setCountry}
          />
          <IosPicker
            title="จำนวนเงิน"
            items={AMOUNTS}
            onChange={setAmount}
          />
        </div>

        {/* Result */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Fee รวม',        value: `฿${fee.toFixed(2)}`,        sub: '1.5%' },
            { label: 'Agent ได้รับ',   value: `฿${agentComm.toFixed(2)}`,  sub: '0.4% spread' },
            { label: 'Master ได้รับ',  value: `฿${masterComm.toFixed(2)}`, sub: '0.3% spread' },
          ].map((item, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-6">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                {item.label}
              </p>
              <p className="text-3xl font-black tracking-tighter">
                {item.value}
              </p>
              <p className="text-xs text-gray-400 mt-1">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
