import { FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpg"
                alt={siteConfig.businessName}
                className="h-14 w-14 rounded-full object-cover border-2 border-white/20"
              />
              <div>
                <p className="font-heading font-bold text-lg">{siteConfig.businessName}</p>
                <p className="text-white/60 text-sm">{siteConfig.doctorName}</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Cuidamos la salud bucal de toda su familia con profesionalismo,
              calidez y tecnología de punta.
            </p>
          </div>

          {/* Sedes */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Nuestras Sedes</h3>
            {siteConfig.locations.map((loc) => (
              <div key={loc.name} className="mb-4">
                <div className="flex items-start gap-2 mb-1">
                  <FaMapMarkerAlt className="text-primary-light mt-1 flex-shrink-0 text-sm" />
                  <div>
                    <p className="font-semibold text-sm">{loc.name}</p>
                    <p className="text-white/60 text-xs">{loc.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-5">
                  <FaPhone className="text-primary-light text-xs" />
                  <p className="text-white/60 text-xs">{loc.phones.join(' / ')}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contáctenos</h3>
            <div className="space-y-3">
              <a
                href={siteConfig.whatsappMain}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <FaWhatsapp className="text-lg" />
                <span className="text-sm">WhatsApp: {siteConfig.whatsappNumber}</span>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <FaInstagram className="text-lg" />
                <span className="text-sm">{siteConfig.instagram}</span>
              </a>
            </div>

            <a
              href={siteConfig.whatsappMain}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all"
            >
              <FaWhatsapp />
              Agendar Cita
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} {siteConfig.businessName}. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
