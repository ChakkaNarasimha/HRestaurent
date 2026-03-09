'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

const galleryImages = [
  {
    id: 1,
    title: 'Tandoori Chicken',
    category: 'main-course',
  },
  {
    id: 2,
    title: 'Biryani Platter',
    category: 'main-course',
  },
  {
    id: 3,
    title: 'Restaurant Interior',
    category: 'ambiance',
  },
  {
    id: 4,
    title: 'Paneer Tikka',
    category: 'appetizers',
  },
  {
    id: 5,
    title: 'Desserts Collection',
    category: 'desserts',
  },
  {
    id: 6,
    title: 'Dining Experience',
    category: 'ambiance',
  },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-20 bg-white px-4 sm:px-6 lg:px-8">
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
            Gallery & <span className="text-primary-700">Ambiance</span>
          </h2>
          <p className="text-neutral-700 text-lg max-w-2xl mx-auto">
            Discover the warmth and authenticity of our restaurant through our gallery
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative h-64 md:h-80 rounded-lg overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(image.id)}
            >
              {/* Background placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-300 to-accent-300 opacity-30"></div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 to-transparent"></div>

              {/* Image number/content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center group-hover:bg-primary-700/20 transition-colors duration-300">
                <div className="text-white text-center">
                  <div className="text-5xl mb-2">📸</div>
                  <p className="text-xl font-semibold">{image.title}</p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary-700/0 group-hover:bg-primary-700/30 transition-all duration-300 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="bg-white rounded-full p-4 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div className="text-primary-700 font-bold">+</div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-neutral-900/90 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full"
            >
              {/* Image placeholder */}
              <div className="bg-gradient-to-br from-primary-300 to-accent-300 aspect-video rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📸</div>
                  <p className="text-white text-xl font-semibold">
                    {galleryImages.find((img) => img.id === selectedImage)?.title}
                  </p>
                </div>
              </div>

              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-accent-400 transition-colors"
                aria-label="Close gallery"
              >
                <X size={32} />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
