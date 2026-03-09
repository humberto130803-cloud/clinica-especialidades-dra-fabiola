import { motion } from 'framer-motion'
import { FaHeart, FaSmile, FaShieldAlt, FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const features = [
  { icon: FaHeart, title: 'Ambiente cálido', desc: 'Espacios diseñados para que los niños se sientan cómodos y seguros.' },
  { icon: FaSmile, title: 'Trato cariñoso', desc: 'Nos especializamos en hacer la visita al dentista una experiencia positiva.' },
  { icon: FaShieldAlt, title: 'Prevención', desc: 'Educamos a padres y niños sobre hábitos de higiene bucal desde temprana edad.' },
]

export default function KidsSection() {
  return (
    <section className="py-20 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1920&q=80"
          alt="Odontopediatría"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/85 to-primary-dark/70" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-40 h-40 border-4 border-white/10 rounded-full" />
      <div className="absolute bottom-10 left-10 w-24 h-24 border-4 border-accent/20 rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-accent/20 text-accent-light px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Odontopediatría
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">
              Cuidamos la sonrisa de los{' '}
              <span className="text-accent-light italic">más pequeños</span>
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Sabemos que llevar a los niños al dentista puede ser un desafío.
              Por eso, creamos un ambiente especial donde los más pequeños se sienten
              seguros y disfrutan de su visita dental.
            </p>

            <div className="space-y-6 mb-8">
              {features.map((feat, i) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10">
                    <feat.icon className="text-accent-light text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">{feat.title}</h3>
                    <p className="text-white/70 text-sm">{feat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href={siteConfig.whatsappMain}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-full font-bold transition-all hover:scale-105"
            >
              <FaWhatsapp size={20} />
              Agendar cita para su hijo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden md:block"
          >
            <div className="relative">
              <img
                src="/post_7.jpg"
                alt="Dra. Fabiola Fernández"
                className="rounded-3xl shadow-2xl w-full aspect-[3/4] object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl">
                <p className="font-heading font-bold text-primary text-lg">Bebés & Niños</p>
                <p className="text-text-medium text-sm">Atención desde el primer diente</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
