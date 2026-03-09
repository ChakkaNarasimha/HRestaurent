'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'Excellent food quality and authentic taste! The tandoori chicken is absolutely delicious. Highly recommended!',
    role: 'Regular Customer',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    rating: 5,
    text: 'Amazing dining experience with friendly staff. The biryani is out of this world. Worth every rupee!',
    role: 'Food Blogger',
  },
  {
    id: 3,
    name: 'Amit Patel',
    rating: 4,
    text: 'Great atmosphere and tasty food. The paneer tikka masala is a must-try. Will visit again soon.',
    role: 'Business Owner',
  },
]

export default function Reviews() {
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
            Customer <span className="text-primary-700">Reviews</span>
          </h2>
          <p className="text-neutral-700 text-lg max-w-2xl mx-auto">
            See what our happy customers have to say about us
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-md border border-neutral-200 hover:shadow-lg hover:border-primary-700 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={`${
                      i < review.rating
                        ? 'fill-accent-400 text-accent-400'
                        : 'text-neutral-300'
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-neutral-700 mb-6 leading-relaxed italic">
                "{review.text}"
              </p>

              {/* Author Info */}
              <div className="pt-4 border-t border-neutral-200">
                <p className="font-semibold text-neutral-900">{review.name}</p>
                <p className="text-sm text-neutral-600">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
