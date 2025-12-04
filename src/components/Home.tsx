import { ImageWithFallback } from './figma/ImageWithFallback';
import { Footer } from './Footer';
import { Dumbbell, Heart, Users, Clock, Star, ArrowRight, CheckCircle } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: string) => void;
  isLoggedIn: boolean;
}

export function Home({ onNavigate, isLoggedIn }: HomeProps) {
  const features = [
    {
      icon: Dumbbell,
      title: 'Clases Variadas',
      description: 'Yoga, Spinning, Boxeo, HIIT y más',
    },
    {
      icon: Users,
      title: 'Comunidad Exclusiva',
      description: 'Un espacio seguro solo para mujeres',
    },
    {
      icon: Clock,
      title: 'Horarios Flexibles',
      description: 'Clases desde las 6 AM hasta las 9 PM',
    },
    {
      icon: Heart,
      title: 'Bienestar Total',
      description: 'Cuerpo y mente en armonía',
    },
  ];

  const testimonials = [
    {
      name: 'María González',
      text: 'FitQueen Pro cambió mi vida. El ambiente es increíble y las instructoras son las mejores.',
      rating: 5,
    },
    {
      name: 'Laura Pérez',
      text: 'Me encanta la comunidad. Todas nos apoyamos y motivamos mutuamente.',
      rating: 5,
    },
    {
      name: 'Ana Martínez',
      text: 'Las clases de HIIT son mi favoritas. He visto resultados increíbles en solo 3 meses.',
      rating: 5,
    },
  ];

  const plans = [
    {
      name: 'Básico',
      price: '29',
      features: ['4 clases al mes', 'Acceso a vestuarios', 'Agua purificada'],
    },
    {
      name: 'Premium',
      price: '49',
      features: ['Clases ilimitadas', 'Acceso a todas las áreas', 'Asesoría nutricional', 'Toallas incluidas'],
      popular: true,
    },
    {
      name: 'VIP',
      price: '79',
      features: ['Todo lo de Premium', 'Entrenamiento personal', 'Masajes mensuales', 'Bebidas proteicas'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[650px] md:h-[750px] bg-[#181818] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1671581081519-321ab53e0dac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGd5bSUyMGZpdG5lc3N8ZW58MXx8fHwxNzY0ODU0MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Mujeres entrenando en gimnasio moderno"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#181818] via-[#181818]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl">
            <h1 className="text-white mb-8 leading-tight">
              Transforma Tu Vida en <span className="text-[#FF3366]">FitQueen Pro</span>
            </h1>
            <p className="text-white/90 text-xl md:text-2xl mb-10 leading-relaxed">
              El gimnasio exclusivo para mujeres que quieren alcanzar sus metas fitness en un ambiente empoderador y seguro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {isLoggedIn ? (
                <button
                  onClick={() => onNavigate('classes')}
                  className="px-10 py-4 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white text-lg font-semibold rounded-xl hover:shadow-xl transition-all flex items-center justify-center space-x-2 group"
                >
                  <span>Ver Clases</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <>
                  <button
                    onClick={() => onNavigate('login')}
                    className="px-10 py-4 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white text-lg font-semibold rounded-xl hover:shadow-xl transition-all flex items-center justify-center space-x-2 group"
                  >
                    <span>Comenzar Ahora</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={() => onNavigate('classes')}
                    className="px-10 py-4 bg-white text-[#181818] text-lg font-semibold rounded-xl hover:bg-gray-50 hover:shadow-xl transition-all"
                  >
                    Explorar Clases
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-[#181818] mb-6">¿Por Qué Elegir FitQueen Pro?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Ofrecemos una experiencia única diseñada especialmente para mujeres que buscan superarse cada día.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#FF3366] to-[#FF4D7D] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-[#181818] mb-3 text-xl font-bold">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Class Preview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-[#181818] mb-6">Nuestras Clases Más Populares</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Descubre las clases que están transformando vidas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Yoga',
                image: 'https://images.unsplash.com/photo-1610562269919-86791081ad29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHlvZ2ElMjBwb3NlfGVufDF8fHx8MTc2NDgxODMzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                description: 'Encuentra tu paz interior',
              },
              {
                name: 'HIIT',
                image: 'https://images.unsplash.com/photo-1594256347468-5cd43df8fbaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMEhJSVQlMjBjbGFzc3xlbnwxfHx8fDE3NjQ4NTQwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                description: 'Quema calorías al máximo',
              },
              {
                name: 'Boxeo',
                image: 'https://images.unsplash.com/photo-1589860518300-9eac95f784d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJveGluZyUyMGZpdG5lc3N8ZW58MXx8fHwxNzY0ODU0MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                description: 'Libera tu poder interior',
              },
            ].map((classItem, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2"
                onClick={() => onNavigate('classes')}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={classItem.image}
                    alt={classItem.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="mb-3 text-2xl font-bold">{classItem.name}</h3>
                  <p className="text-white/90 text-lg">{classItem.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button
              onClick={() => onNavigate('classes')}
              className="px-10 py-4 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white text-lg font-semibold rounded-xl hover:shadow-xl transition-all inline-flex items-center space-x-2 group"
            >
              <span>Ver Todas Las Clases</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-[#181818] mb-6">Lo Que Dicen Nuestras Reinas</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Historias reales de mujeres que alcanzaron sus metas con nosotras.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-[#FF3366] fill-[#FF3366]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 text-lg italic leading-relaxed">"{testimonial.text}"</p>
                <p className="text-[#181818] font-bold text-lg">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-[#181818] mb-6">Planes y Precios</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Elige el plan perfecto para ti y comienza tu transformación hoy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-xl p-8 transition-all hover:shadow-2xl ${
                  plan.popular ? 'ring-4 ring-[#FF3366] transform md:scale-105 z-10' : 'hover:-translate-y-2'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Más Popular
                    </span>
                  </div>
                )}

                <h3 className="text-center mb-6 text-2xl font-bold">{plan.name}</h3>
                <div className="text-center mb-8">
                  <span className="text-5xl font-bold text-[#181818]">${plan.price}</span>
                  <span className="text-gray-600 text-xl">/mes</span>
                </div>

                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-[#FF3366] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onNavigate(isLoggedIn ? 'user-dashboard' : 'login')}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white hover:shadow-lg'
                      : 'bg-gray-100 text-[#181818] hover:bg-gray-200'
                  }`}
                >
                  Seleccionar Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#2a2a2a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-8">¿Lista Para Comenzar Tu Transformación?</h2>
          <p className="text-white/90 text-xl md:text-2xl mb-12 leading-relaxed">
            Únete a cientos de mujeres que ya están alcanzando sus metas fitness.
          </p>
          <button
            onClick={() => onNavigate(isLoggedIn ? 'classes' : 'login')}
            className="px-12 py-5 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white text-lg font-semibold rounded-xl hover:shadow-2xl transition-all inline-flex items-center space-x-2 group"
          >
            <span>{isLoggedIn ? 'Reservar Clase' : 'Comenzar Gratis'}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}