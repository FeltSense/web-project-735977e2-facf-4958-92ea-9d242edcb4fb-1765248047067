'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const features = [
  'Comprehensive health consultations',
  'Digital health records access',
  'Priority appointment scheduling',
  'Preventive care screenings',
  'Telemedicine video visits',
  'Prescription management',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900">
            Membership Plans
          </h2>
          <p className="text-lg text-slate-500 mt-6 max-w-2xl mx-auto">
            Join MediCare Clinic and get access to comprehensive healthcare at your fingertips. Pre-order your membership today.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8"
        >
          <div className="mb-8">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-slate-900">$29</span>
              <span className="text-slate-500 font-semibold">Per month</span>
            </div>
            <p className="text-teal-600 font-semibold mt-3">Early Bird Special</p>
          </div>
          
          <ul className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Pre-Order Now - $29
          </button>

          <p className="text-center text-slate-500 text-sm mt-6">
            Limited time offer. Secure your membership before price increases.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
