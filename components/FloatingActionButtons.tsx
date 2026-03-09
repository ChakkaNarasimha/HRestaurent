'use client'

import { motion } from 'framer-motion'
import { Phone, MessageCircle, MapPin } from 'lucide-react'

export default function FloatingActionButtons() {
  const buttons = [
    {
      icon: Phone,
      label: 'Call',
      color: 'bg-green-500 hover:bg-green-600',
      link: 'tel:+919876543210',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      color: 'bg-green-400 hover:bg-green-500',
      link: 'https://wa.me/919876543210?text=Hello%20Sri%20Lakshmi%20Sai%20Haritha',
    },
    {
      icon: MapPin,
      label: 'Directions',
      color: 'bg-primary-700 hover:bg-primary-800',
      link: 'https://maps.google.com',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="fixed bottom-8 right-8 z-40 flex flex-col gap-4 md:gap-6"
    >
      {buttons.map((button) => {
        const Icon = button.icon
        return (
          <motion.a
            key={button.label}
            href={button.link}
            target={button.link.startsWith('http') ? '_blank' : undefined}
            rel={button.link.startsWith('http') ? 'noopener noreferrer' : undefined}
            variants={itemVariants}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`${button.color} text-white rounded-full p-4 shadow-lg transition-all duration-300 flex items-center justify-center group`}
            title={button.label}
          >
            <Icon size={24} />
            <span className="absolute right-16 bg-neutral-900 text-white px-3 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {button.label}
            </span>
          </motion.a>
        )
      })}
    </motion.div>
  )
}
