import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Sobre FitQueen Pro */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">FitQueen Pro</h3>
            <p className="text-white/60 text-sm mb-8 leading-relaxed">
              El gimnasio exclusivo para mujeres en Medellín. Transforma tu vida en un ambiente empoderador y seguro.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#FF3366] transition-all"
                  >
                    <Icon className="w-5 h-5 text-white/70 hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#FF3366] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/80 text-sm">Calle 10 #43F-30</p>
                  <p className="text-white/80 text-sm">El Poblado, Medellín</p>
                  <p className="text-white/60 text-sm">Antioquia, Colombia</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[#FF3366] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/80 text-sm">+57 (4) 444 5678</p>
                  <p className="text-white/60 text-sm">WhatsApp: +57 300 123 4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-[#FF3366] flex-shrink-0 mt-0.5" />
                <p className="text-white/80 text-sm">info@fitqueenpro.com</p>
              </div>
            </div>
          </div>

          {/* Horarios */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Horarios</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#FF3366] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-white/80 mb-1">Lunes a Viernes</p>
                  <p className="text-white/60">6:00 AM - 10:00 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#FF3366] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-white/80 mb-1">Sábados</p>
                  <p className="text-white/60">8:00 AM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#FF3366] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-white/80 mb-1">Domingos</p>
                  <p className="text-white/60">9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enlaces Rápidos */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Enlaces Rápidos</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-white/60 hover:text-[#FF3366] transition-colors">
                  Nuestras Clases
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-[#FF3366] transition-colors">
                  Planes y Precios
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-[#FF3366] transition-colors">
                  Instructoras
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-[#FF3366] transition-colors">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-[#FF3366] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-[#FF3366] transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/50 text-sm text-center md:text-left">
              © 2024 FitQueen Pro. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="text-white/50 hover:text-[#FF3366] transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="text-white/50 hover:text-[#FF3366] transition-colors">
                Términos y Condiciones
              </a>
              <a href="#" className="text-white/50 hover:text-[#FF3366] transition-colors">
                Aviso Legal
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
