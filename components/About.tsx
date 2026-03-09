'use client'

import { motion } from 'framer-motion'
import { Heart, Users, Clock } from 'lucide-react'

export default function About() {
  const features = [
    {
      icon: Heart,
      title: 'Authentic Recipes',
      description: 'Traditional Indian recipes prepared with passion and the finest ingredients.',
    },
    {
      icon: Users,
      title: 'Family Welcome',
      description: 'A warm, welcoming atmosphere perfect for families and gatherings.',
    },
    {
      icon: Clock,
      title: 'Fresh & Fast',
      description: 'Made to order daily with quick, friendly service for your convenience.',
    },
  ]

  return (
    <section
      id="about"
      className="py-20 bg-white px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900">
              About <span className="text-primary-700">Our Restaurant</span>
            </h2>
            <p className="text-neutral-700 text-lg leading-relaxed">
              Sri Lakshmi Sai Haritha Restaurant has been serving authentic Indian cuisine since its establishment. We believe in preserving traditional recipes while embracing modern hospitality standards.
            </p>
            <p className="text-neutral-700 text-lg leading-relaxed">
              Every dish is prepared fresh to order using premium ingredients sourced from trusted suppliers. Our experienced chefs bring decades of culinary expertise to your table.
            </p>
          </motion.div>

          {/* Right: Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-100">
                      <Icon className="h-6 w-6 text-primary-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      {feature.title}
                    </h3>
                    <p className="text-neutral-700">{feature.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
