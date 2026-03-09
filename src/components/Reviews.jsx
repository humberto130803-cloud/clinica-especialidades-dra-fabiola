import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section className="py-20 bg-warm-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold text-sm tracking-wider uppercase">
            Testimonios
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-dark mt-3">
            Lo que dicen nuestros{' '}
            <span className="text-primary italic">pacientes</span>
          </h2>
        </motion.div>

        {/* Rating highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto mb-12 bg-white rounded-3xl p-8 shadow-lg border border-primary-light/50 text-center"
        >
          <FaGoogle className="text-4xl text-primary mx-auto mb-4" />
          <div className="flex justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400 text-2xl" />
            ))}
          </div>
          <p className="font-heading text-4xl font-bold text-text-dark">5.0</p>
          <p className="text-text-medium mt-1">Calificación perfecta en Google</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-primary-light/30 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <FaStar key={j} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-text-dark italic mb-4 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center">
                  <span className="font-heading font-bold text-primary text-sm">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <p className="font-semibold text-text-dark text-sm">{review.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
