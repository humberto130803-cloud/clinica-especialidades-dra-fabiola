import { motion } from 'framer-motion'

const images = [
  { src: '/post_1.jpg', alt: 'Servicios dentales' },
  { src: '/post_2.jpg', alt: 'Ortodoncia' },
  { src: '/post_5.jpg', alt: 'Dra. Fabiola Fernández' },
  { src: '/post_7.jpg', alt: 'Clínica de Especialidades' },
]

export default function Gallery() {
  return (
    <section className="py-20 bg-primary-lighter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-bold text-sm tracking-wider uppercase">
            Galería
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-dark mt-3">
            Nuestra{' '}
            <span className="text-primary italic">clínica</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.03] ${
                i === 0 ? 'md:row-span-2 aspect-[3/4] md:aspect-auto' : 'aspect-square'
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
