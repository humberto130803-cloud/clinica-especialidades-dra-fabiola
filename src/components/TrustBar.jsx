import { motion } from 'framer-motion'
import { FaStar, FaMapMarkerAlt, FaClock, FaChild } from 'react-icons/fa'

const stats = [
  { icon: FaStar, value: '5.0', label: 'Calificación Google', color: 'text-accent' },
  { icon: FaMapMarkerAlt, value: '2', label: 'Sedes en Chiriquí', color: 'text-primary' },
  { icon: FaClock, value: '6', label: 'Días de atención', color: 'text-secondary' },
  { icon: FaChild, value: '∞', label: 'Sonrisas creadas', color: 'text-accent' },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-1 bg-warm-ivory py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center bg-white rounded-2xl p-6 shadow-sm border border-primary-light/50 hover:shadow-md transition-shadow"
            >
              <stat.icon className={`mx-auto text-3xl mb-3 ${stat.color}`} />
              <p className="font-heading text-3xl font-bold text-text-dark">{stat.value}</p>
              <p className="text-text-medium text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
