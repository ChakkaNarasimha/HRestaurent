'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { menuData } from '@/lib/menuData'
import MenuCard from './MenuCard'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].id)

  const currentCategory = menuData.find((cat) => cat.id === activeCategory)

  return (
    <section id="menu" className="py-20 bg-neutral-50 px-4 sm:px-6 lg:px-8">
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
            Our <span className="text-primary-700">Menu</span>
          </h2>
          <p className="text-neutral-700 text-lg max-w-2xl mx-auto">
            Explore our carefully curated selection of authentic Indian dishes
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuData.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary-700 text-white shadow-lg'
                  : 'bg-white text-neutral-700 border border-neutral-300 hover:border-primary-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {currentCategory && (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {currentCategory.items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <MenuCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
