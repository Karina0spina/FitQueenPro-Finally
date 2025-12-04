import { ImageWithFallback } from './figma/ImageWithFallback';
import { Footer } from './Footer';
import { Clock, Users, Calendar, ArrowRight } from 'lucide-react';

interface ClassesProps {
  onNavigate: (view: string) => void;
  onSelectClass: (classId: string, className: string) => void;
  isLoggedIn: boolean;
}

export function Classes({ onNavigate, onSelectClass, isLoggedIn }: ClassesProps) {
  const classes = [
    {
      id: 'yoga',
      name: 'Yoga',
      description: 'Encuentra el equilibrio perfecto entre cuerpo y mente con nuestras sesiones de yoga para todos los niveles.',
      image: 'https://images.unsplash.com/photo-1610562269919-86791081ad29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHlvZ2ElMjBwb3NlfGVufDF8fHx8MTc2NDgxODMzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '60 min',
      capacity: '15 personas',
      level: 'Todos los niveles',
      benefits: ['Flexibilidad', 'Relajación', 'Postura', 'Respiración'],
    },
    {
      id: 'spinning',
      name: 'Spinning',
      description: 'Pedalea al ritmo de la música en nuestras intensas clases de spinning. Cardio explosivo garantizado.',
      image: 'https://images.unsplash.com/photo-1652094442876-786d95bef033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNwaW5uaW5nJTIwYmlrZXxlbnwxfHx8fDE3NjQ4NTQwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '45 min',
      capacity: '20 personas',
      level: 'Intermedio - Avanzado',
      benefits: ['Resistencia', 'Cardio', 'Tonificación', 'Quema de calorías'],
    },
    {
      id: 'boxeo',
      name: 'Boxeo',
      description: 'Libera tu poder con nuestras clases de boxeo. Técnica, fuerza y resistencia en cada sesión.',
      image: 'https://images.unsplash.com/photo-1589860518300-9eac95f784d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJveGluZyUyMGZpdG5lc3N8ZW58MXx8fHwxNzY0ODU0MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '50 min',
      capacity: '12 personas',
      level: 'Todos los niveles',
      benefits: ['Fuerza', 'Coordinación', 'Defensa personal', 'Confianza'],
    },
    {
      id: 'hiit',
      name: 'HIIT',
      description: 'Entrena con alta intensidad en intervalos. Maximiza tu quema de calorías en menos tiempo.',
      image: 'https://images.unsplash.com/photo-1594256347468-5cd43df8fbaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMEhJSVQlMjBjbGFzc3xlbnwxfHx8fDE3NjQ4NTQwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '30 min',
      capacity: '18 personas',
      level: 'Intermedio - Avanzado',
      benefits: ['Metabolismo', 'Fuerza', 'Agilidad', 'Resistencia'],
    },
    {
      id: 'pilates',
      name: 'Pilates',
      description: 'Fortalece tu core y mejora tu postura con nuestras clases de pilates enfocadas en el control y la precisión.',
      image: 'https://images.unsplash.com/photo-1671581081519-321ab53e0dac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGd5bSUyMGZpdG5lc3N8ZW58MXx8fHwxNzY0ODU0MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '55 min',
      capacity: '15 personas',
      level: 'Todos los niveles',
      benefits: ['Core', 'Postura', 'Flexibilidad', 'Control'],
    },
    {
      id: 'zumba',
      name: 'Zumba',
      description: 'Baila, diviértete y ponte en forma con nuestras energéticas clases de Zumba al ritmo de música latina.',
      image: 'https://images.unsplash.com/photo-1645081522795-231884bfcbfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQ4NDI1MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '55 min',
      capacity: '25 personas',
      level: 'Todos los niveles',
      benefits: ['Cardio', 'Coordinación', 'Diversión', 'Ritmo'],
    },
  ];

  const handleReserve = (classId: string, className: string) => {
    if (!isLoggedIn) {
      onNavigate('login');
      return;
    }
    onSelectClass(classId, className);
    onNavigate('reservations');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-[#2a2a2a] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6">Nuestras Clases</h1>
          <p className="text-white/90 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Descubre la variedad de clases diseñadas para ayudarte a alcanzar tus objetivos fitness, sin importar tu nivel.
          </p>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem) => (
            <div
              key={classItem.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={classItem.image}
                  alt={classItem.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  {classItem.level}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-[#181818] mb-3 text-2xl font-bold">{classItem.name}</h3>
                <p className="text-gray-600 mb-5 leading-relaxed">{classItem.description}</p>

                {/* Info */}
                <div className="space-y-3 mb-5">
                  <div className="flex items-center text-gray-700">
                    <Clock className="w-5 h-5 text-[#FF3366] mr-3" />
                    <span className="font-medium">{classItem.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Users className="w-5 h-5 text-[#FF3366] mr-3" />
                    <span className="font-medium">{classItem.capacity}</span>
                  </div>
                </div>

                {/* Benefits */}
                <div className="mb-6">
                  <p className="text-sm text-gray-500 font-semibold mb-3">Beneficios:</p>
                  <div className="flex flex-wrap gap-2">
                    {classItem.benefits.map((benefit, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-[#FF3366]/10 text-[#FF3366] rounded-lg text-sm font-medium"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => handleReserve(classItem.id, classItem.name)}
                    className="flex-1 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white py-3.5 rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center space-x-2 group"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Reservar</span>
                  </button>
                  <button
                    onClick={() => handleReserve(classItem.id, classItem.name)}
                    className="px-4 py-3.5 border-2 border-[#FF3366] text-[#FF3366] rounded-xl hover:bg-[#FF3366]/10 transition-all"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#2a2a2a] py-20 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white mb-6">¿No Sabes Por Dónde Empezar?</h2>
          <p className="text-white/90 text-xl mb-10 leading-relaxed">
            Nuestras instructoras certificadas te ayudarán a encontrar las clases perfectas para ti.
          </p>
          {!isLoggedIn && (
            <button
              onClick={() => onNavigate('login')}
              className="px-10 py-4 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white text-lg font-semibold rounded-xl hover:shadow-2xl transition-all inline-flex items-center space-x-2 group"
            >
              <span>Únete Ahora</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}