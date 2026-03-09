'use client'

import { motion } from 'framer-motion'
import { MenuItem } from '@/lib/menuData'
import { Leaf } from 'lucide-react'

interface MenuCardProps {
  item: MenuItem
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-lg shadow-md overflow-hidden border border-neutral-200 hover:shadow-lg transition-shadow duration-300"
    >
      {/* Background decoration */}
      <div className="h-32 bg-gradient-to-r from-primary-100 to-accent-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-2 right-2 text-4xl">🌶️</div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header with veg indicator */}
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-serif text-lg font-semibold text-neutral-900 flex-1">
            {item.name}
          </h3>
          {item.isVeg && (
            <div className="ml-2 flex-shrink-0">
              <span className="inline-flex items-center gap-1 text-green-700 text-sm font-semibold bg-green-50 px-2 py-1 rounded">
                <Leaf size={14} />
              </span>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
          {item.description}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
          <span className="font-serif text-2xl font-bold text-primary-700">
            ₹{item.price}
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-800 transition-colors"
          >
            Order
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
