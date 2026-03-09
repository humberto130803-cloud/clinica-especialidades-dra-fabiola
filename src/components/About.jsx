import { motion } from 'framer-motion'
import { FaInstagram, FaCheckCircle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const highlights = [
  'Especialistas en odontopediatría',
  'Horarios extendidos para su comodidad',
  'Dos sedes en Chiriquí',
  'Atención profesional y cercana',
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-warm-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/post_5.jpg"
                alt={siteConfig.doctorName}
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 sm:right-4 bg-white rounded-2xl p-4 shadow-xl border border-primary-light/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                  <FaCheckCircle className="text-primary text-xl" />
                </div>
                <div>
                  <p className="font-heading font-bold text-text-dark">5.0 Estrellas</p>
                  <p className="text-sm text-text-medium">Calificación perfecta</p>
                </div>
              </div>
            </div>
            {/* Organic blob */}
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-accent/15 rounded-full blur-2xl -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-bold text-sm tracking-wider uppercase">
              Conozca a su dentista
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-dark mt-3 mb-6">
              Compromiso con su{' '}
              <span className="text-primary italic">salud bucal</span>
            </h2>
            <p className="text-text-medium text-lg leading-relaxed mb-6">
              La <strong className="text-text-dark">{siteConfig.doctorName}</strong> lidera
              nuestra clínica con pasión y dedicación. Especializada en odontología general,
              ortodoncia y odontopediatría, brinda atención personalizada para toda la familia
              en un ambiente cálido y profesional.
            </p>
            <p className="text-text-medium leading-relaxed mb-8">
              Con dos sedes en David y San Pablo, Chiriquí, y horarios extendidos, nos
              adaptamos a su estilo de vida para que cuidar su sonrisa sea siempre conveniente.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <FaCheckCircle className="text-primary text-sm flex-shrink-0" />
                  <span className="text-text-dark text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-colors"
            >
              <FaInstagram size={20} />
              Síguenos en Instagram
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
