'use client'

import { motion } from 'framer-motion'
import {
  Award,
  Utensils,
  Users,
  MapPin,
  Zap,
} from 'lucide-react'

const features = [
  {
    icon: Utensils,
    title: 'Premium Quality',
    description: 'Using the finest ingredients sourced from trusted suppliers',
  },
  {
    icon: Award,
    title: 'Expert Chefs',
    description: 'Experienced chefs with decades of culinary expertise',
  },
  {
    icon: Zap,
    title: 'Quick Service',
    description: 'Fresh preparations served with excellent and prompt service',
  },
  {
    icon: Users,
    title: 'Family Friendly',
    description: 'Welcoming atmosphere perfect for families and gatherings',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Easily accessible location with ample parking',
  },
]

export default function Features() {
  return (
    <section className="py-20 bg-neutral-50 px-4 sm:px-6 lg:px-8">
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
            Why Choose <span className="text-primary-700">Us</span>
          </h2>
          <p className="text-neutral-700 text-lg max-w-2xl mx-auto">
            Discover what makes us the preferred choice for authentic Indian cuisine
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-lg shadow-md border border-neutral-200 hover:shadow-lg hover:border-primary-700 transition-all duration-300 text-center"
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="bg-primary-100 rounded-full p-4"
                  >
                    <Icon className="w-8 h-8 text-primary-700" />
                  </motion.div>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-lg text-neutral-900 mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
