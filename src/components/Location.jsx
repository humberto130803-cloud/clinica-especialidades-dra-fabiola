import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicaciones" className="py-20 bg-primary-lighter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold text-sm tracking-wider uppercase">
            Ubicaciones
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-dark mt-3">
            Dos sedes para{' '}
            <span className="text-primary italic">su comodidad</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {siteConfig.locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-primary-light/50 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <FaMapMarkerAlt className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-text-dark">
                    Sede {loc.name}
                  </h3>
                  {i === 0 && (
                    <span className="text-xs bg-primary-light text-primary font-bold px-2 py-0.5 rounded-full">
                      Principal
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
                  <p className="text-text-medium">{loc.address}</p>
                </div>
                <div className="flex items-start gap-3">
                  <FaPhone className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    {loc.phones.map((phone) => (
                      <p key={phone} className="text-text-medium">{phone}</p>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={loc.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-3 rounded-xl font-bold transition-all hover:scale-[1.02]"
              >
                <FaWhatsapp size={20} />
                WhatsApp Sede {loc.name}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Hours */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto bg-white rounded-3xl p-8 shadow-sm border border-primary-light/50"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
              <FaClock className="text-accent text-lg" />
            </div>
            <h3 className="font-heading text-xl font-bold text-text-dark">
              Horario de Atención
            </h3>
          </div>
          <div className="space-y-3">
            {siteConfig.hours.map((h) => (
              <div
                key={h.day}
                className={`flex justify-between items-center py-2 px-4 rounded-lg ${
                  h.hours === 'Cerrado'
                    ? 'bg-red-50 text-red-500'
                    : 'bg-primary-lighter'
                }`}
              >
                <span className="font-semibold text-sm">{h.day}</span>
                <span className={`text-sm ${h.hours === 'Cerrado' ? 'font-bold' : 'text-text-medium'}`}>
                  {h.hours}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
