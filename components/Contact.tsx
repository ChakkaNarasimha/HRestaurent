'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+91 9876 543 210',
      link: 'tel:+919876543210',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@restaurant.com',
      link: 'mailto:info@restaurant.com',
    },
    {
      icon: MapPin,
      title: 'Location',
      content: '123 Main Street, City, State 12345',
      link: 'https://maps.google.com',
    },
    {
      icon: Clock,
      title: 'Hours',
      content: 'Mon-Sun: 11 AM - 11 PM',
      link: '#',
    },
  ]

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="py-20 bg-white px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Get in <span className="text-primary-700">Touch</span>
          </h2>
          <p className="text-neutral-700 text-lg max-w-2xl mx-auto">
            We'd love to hear from you. Reach out with any questions or reservations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-8">
              Contact Information
            </h3>

            {contactInfo.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.a
                  key={index}
                  href={item.link}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                  className="flex gap-4 group cursor-pointer"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-100 group-hover:bg-primary-700 transition-colors duration-300">
                      <Icon className="h-6 w-6 text-primary-700 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-neutral-600">{item.content}</p>
                  </div>
                </motion.a>
              )
            })}

            {/* Map iframe placeholder */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-12 rounded-lg overflow-hidden h-80 bg-neutral-200"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.0851752619827!2d72.8479!3d19.0176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnAsDAxJzAzLjQiTiA3MsK4NTAnNTQuOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant Location"
              ></iframe>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-neutral-50 p-8 rounded-lg"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-neutral-900 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-neutral-900 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-neutral-900 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-neutral-900 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message..."
                required
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
              ></textarea>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-primary-700 text-white py-3 rounded-lg font-semibold hover:bg-primary-800 transition-colors flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
