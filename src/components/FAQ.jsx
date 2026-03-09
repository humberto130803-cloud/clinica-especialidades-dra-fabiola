import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left py-5 px-6 bg-white rounded-2xl shadow-sm border border-primary-light/30 hover:shadow-md transition-all mb-3"
      >
        <span className="font-heading font-bold text-text-dark text-lg pr-4">
          {faq.question}
        </span>
        <FaChevronDown
          className={`text-primary flex-shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-3"
          >
            <div className="px-6 pb-4 text-text-medium leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-warm-ivory">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-bold text-sm tracking-wider uppercase">
            Preguntas frecuentes
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-dark mt-3">
            ¿Tiene alguna{' '}
            <span className="text-primary italic">pregunta?</span>
          </h2>
        </motion.div>

        <div className="space-y-2">
          {siteConfig.faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
