import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-20 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1920&q=80"
          alt="Sonrisa perfecta"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 via-primary-dark/85 to-primary/70" />
      </div>

      {/* Organic decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-light/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            ¿Listo para transformar{' '}
            <span className="text-accent-light italic">su sonrisa?</span>
          </h2>
          <p className="text-white/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Agende su cita hoy y descubra por qué nuestros pacientes nos califican con
            5 estrellas. La {siteConfig.doctorName} y su equipo le esperan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsappMain}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl shadow-primary/30"
            >
              <FaWhatsapp size={24} />
              Agendar por WhatsApp
            </a>
            <a
              href="tel:+50763916621"
              className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg transition-all border border-white/25"
            >
              <FaPhoneAlt size={18} />
              Llamar Ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
