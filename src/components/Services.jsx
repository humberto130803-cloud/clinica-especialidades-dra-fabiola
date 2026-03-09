import { motion } from 'framer-motion'
import { FaTooth, FaTeethOpen, FaBaby, FaStar } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = {
  FaTooth: FaTooth,
  FaTeethOpen: FaTeethOpen,
  FaBaby: FaBaby,
  FaStar: FaStar,
}

const bgImages = [
  'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80',
  'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80',
  'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80',
  'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80',
]

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-primary-lighter">
      {/* Organic wave top */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold text-sm tracking-wider uppercase">
            Nuestros servicios
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-dark mt-3">
            Cuidado dental{' '}
            <span className="text-primary italic">completo</span>
          </h2>
          <p className="text-text-medium mt-4 max-w-2xl mx-auto text-lg">
            Ofrecemos una amplia gama de servicios odontológicos para toda la familia,
            con tecnología moderna y un trato humano excepcional.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Background image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={bgImages[i]}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-primary-dark/20" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                      <Icon className="text-white text-2xl" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-text-dark mb-2">
                    {service.name}
                  </h3>
                  <p className="text-text-medium text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
