'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';

const footerLinks = {
  company: [
    { name: 'About', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
  ],
  support: [
    { name: 'Contact', href: '#contact' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#' },
  ],
};

const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { name: 'Instagram', href: 'https://instagram.com', icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white">
              MediCare Clinic
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Premium healthcare services designed for your wellness journey. Expert care, compassionate service.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-800 rounded-lg text-slate-300 hover:bg-teal-600 hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-semibold text-white tracking-tight">Company</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-teal-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-semibold text-white tracking-tight">Support</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-teal-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="text-lg font-semibold text-white tracking-tight">Get in Touch</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 items-start">
                <Phone className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                <a href="tel:+1234567890" className="text-slate-400 hover:text-teal-400 transition-colors duration-300 text-sm">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <Mail className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                <a href="mailto:hello@medicare.clinic" className="text-slate-400 hover:text-teal-400 transition-colors duration-300 text-sm">
                  hello@medicare.clinic
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">
                  123 Medical Plaza<br />
                  Healthcare City, HC 12345
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} MediCare Clinic. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-slate-500 hover:text-teal-400 transition-colors duration-300 text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-slate-500 hover:text-teal-400 transition-colors duration-300 text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}