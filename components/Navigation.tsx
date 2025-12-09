'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-white">MediCare Clinic</Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#services" className="text-slate-300 hover:text-white transition">Services</Link>
            <Link href="#testimonials" className="text-slate-300 hover:text-white transition">Testimonials</Link>
            <Link href="#pricing" className="text-slate-300 hover:text-white transition">Pricing</Link>
            <Link href="#contact" className="bg-white text-slate-900 px-4 py-2 rounded-lg font-medium hover:bg-slate-100 transition">Contact</Link>
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <div className="px-4 py-3 space-y-2">
            <Link href="#services" className="block text-slate-300 hover:text-white py-2">Services</Link>
            <Link href="#testimonials" className="block text-slate-300 hover:text-white py-2">Testimonials</Link>
            <Link href="#pricing" className="block text-slate-300 hover:text-white py-2">Pricing</Link>
            <Link href="#contact" className="block bg-white text-slate-900 px-4 py-2 rounded-lg font-medium text-center">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}