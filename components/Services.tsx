'use client';

import { motion } from 'framer-motion';
import { Stethoscope, Heart, Users, Clock } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'Comprehensive Care',
    description: 'Full-spectrum medical evaluation with advanced diagnostics. Our experienced physicians provide thorough assessments tailored to your health needs.',
  },
  {
    icon: Heart,
    title: 'Preventive Medicine',
    description: 'Stay ahead of health issues with proactive screenings and wellness programs. We focus on keeping you healthy before problems start.',
  },
  {
    icon: Users,
    title: 'Specialist Network',
    description: 'Access to board-certified specialists across all major medical disciplines. Coordinated care that puts your health first.',
  },
  {
    icon: Clock,
    title: 'Same-Day Appointments',
    description: 'No long waits. Book your visit today and see a doctor within 24 hours. Your time matters to us.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900">
            World-Class Healthcare Services
          </h2>
          <p className="mt-6 text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            From routine checkups to specialized care, MediCare Clinic delivers excellence at every step of your health journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-teal-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-500">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}