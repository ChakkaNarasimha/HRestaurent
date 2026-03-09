'use client'

import { Phone, MapPin, Mail, Clock } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-accent-400">
              Sri Lakshmi
            </h3>
            <p className="text-neutral-400 text-sm">
              Serving authentic Indian cuisine with passion and tradition since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#menu"
                  className="text-neutral-400 hover:text-accent-400 transition-colors"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href="#gallery"
                  className="text-neutral-400 hover:text-accent-400 transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-neutral-400 hover:text-accent-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-white flex items-center gap-2">
              <Clock size={20} /> Hours
            </h4>
            <ul className="space-y-2 text-neutral-400 text-sm">
              <li>Mon-Sun: 11:00 AM - 11:00 PM</li>
              <li>Lunch: 11:00 AM - 4:00 PM</li>
              <li>Dinner: 6:00 PM - 11:00 PM</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-white">Contact Us</h4>
            <ul className="space-y-3 text-neutral-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+919876543210" className="hover:text-accent-400 transition-colors">
                  +91 9876 543 210
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@restaurant.com" className="hover:text-accent-400 transition-colors">
                  info@restaurant.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>123 Main Street, City, State 12345</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-neutral-500 text-sm">
              © 2024 Sri Lakshmi Sai Haritha Restaurant. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0 text-neutral-500 text-sm">
              <Link href="#" className="hover:text-accent-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-accent-400 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
