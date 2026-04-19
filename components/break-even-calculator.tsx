'use client';

import { useState } from 'react';

export function BreakEvenCalculator() {
  const [volume, setVolume] = useState(50000);

  const plans = [
    { name: 'PAY AS YOU GO', monthlyFee: 0, transactionFee: 0.03 },
    { name: 'STARTER', monthlyFee: 990, transactionFee: 0.01 },
    { name: 'PRO', monthlyFee: 2990, transactionFee: 0.005 },
  ];

  const calculateTotalCost = (plan: typeof plans[0]) => {
    return plan.monthlyFee + (volume * plan.transactionFee);
  };

  const costs = plans.map(plan => ({
    name: plan.name,
    total: calculateTotalCost(plan),
  }));

  const recommended = costs.reduce((min, cost) => cost.total < min.total ? cost : min);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-black tracking-tighter mb-8 text-center">
          Break-even Calculator
        </h3>

        {/* Slider */}
        <div className="mb-12">
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Monthly Volume: ฿{volume.toLocaleString()}
          </label>
          <input
            type="range"
            min="0"
            max="1000000"
            step="10000"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>฿0</span>
            <span>฿1,000,000</span>
          </div>
        </div>

        {/* Recommended Plan */}
        <div className="bg-black text-white rounded-lg p-6 mb-8">
          <p className="text-sm text-gray-400 mb-2">Recommended Plan</p>
          <p className="text-2xl font-black">{recommended.name}</p>
          <p className="text-lg mt-2">
            Total Cost: ฿{recommended.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        {/* Cost Comparison */}
        <div className="space-y-4">
          <p className="text-sm font-medium text-gray-700">Monthly Cost Comparison</p>
          {costs.map((cost, index) => (
            <div
              key={index}
              className={`flex justify-between items-center p-4 rounded-lg border ${
                cost.name === recommended.name
                  ? 'border-black bg-white'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <span className="font-medium">{cost.name}</span>
              <span className="font-black">
                ฿{cost.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
