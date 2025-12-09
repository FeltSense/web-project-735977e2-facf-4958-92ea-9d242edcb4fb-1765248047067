'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Emily Chen',
    role: 'Patient - Recovery Success',
    quote: 'The care I received at MediCare Clinic exceeded my expectations. The entire team was compassionate, professional, and truly invested in my recovery.',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    name: 'James Mitchell',
    role: 'Patient - Preventive Care',
    quote: 'Finally found a clinic that listens. The doctors took time to understand my health concerns and created a personalized treatment plan that actually works.',
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
  {
    name: 'Lisa Rodriguez',
    role: 'Patient - Chronic Management',
    quote: 'Managing my chronic condition has never been easier. The staff at MediCare is responsive, knowledgeable, and genuinely cares about my wellbeing.',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Trusted by Thousands of Patients
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Real stories from patients who've experienced our commitment to exceptional healthcare
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute -top-3 left-8 bg-teal-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                Verified Patient
              </div>

              <div className="flex gap-1 mb-4 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="text-slate-600 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-slate-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
