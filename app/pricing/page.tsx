'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: "Freedom Starter",
    price: "₹599",
    originalPrice: "₹1199",
    features: [
      "Track 1 addiction",
      "Daily streak counter",
      "Basic progress stats",
      "Motivational reminders",
      "Relapse tracking"
    ],
    popular: false
  },
  {
    name: "Total Control",
    price: "₹2999",
    originalPrice: "₹5999",
    features: [
      "Track unlimited addictions",
      "Advanced analytics & insights",
      "Accountability partner system",
      "Priority support",
      "Custom notification schedules",
      "Detailed progress reports",
      "Lifetime access"
    ],
    popular: true
  }
];

export default function PricingPage() {
  const router = useRouter();

  const handlePurchase = (planName: string) => {
    localStorage.setItem('selectedPlan', planName);
    localStorage.setItem('isPaid', 'true');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.1),transparent_50%)]"></div>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl w-full"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Freedom
            </h1>
            <p className="text-xl text-gray-400 mb-2">
              50% off for the first 100 users only
            </p>
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/50 rounded-full px-4 py-2 text-orange-400">
              <Zap size={16} />
              <span className="text-sm font-semibold">Limited Time Offer</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border ${
                  plan.popular
                    ? 'border-orange-500 shadow-lg shadow-orange-500/20'
                    : 'border-white/10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <span className="text-gray-500 line-through text-lg">
                      {plan.originalPrice}
                    </span>
                    <span className="text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-green-400 text-sm font-semibold">
                    Save 50%
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="text-orange-500 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  onClick={() => handlePurchase(plan.name)}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                    plan.popular
                      ? 'bg-orange-500 hover:bg-orange-600 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Unlock My Freedom
                </motion.button>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-gray-500 text-sm mt-8">
            Your investment in yourself. Break free today.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
