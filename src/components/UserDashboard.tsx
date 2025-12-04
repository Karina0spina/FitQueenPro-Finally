import { ImageWithFallback } from './figma/ImageWithFallback';
import { Footer } from './Footer';
import { Calendar, Clock, Dumbbell, User, TrendingUp, Award, ChevronRight } from 'lucide-react';

interface UserDashboardProps {
  userName: string;
  onNavigate: (view: string) => void;
}

export function UserDashboard({ userName, onNavigate }: UserDashboardProps) {
  const upcomingReservations = [
    {
      id: 1,
      class: 'HIIT',
      date: 'Hoy',
      time: '18:00',
      instructor: 'Ana García',
      status: 'confirmada',
    },
    {
      id: 2,
      class: 'Yoga',
      date: 'Mañana',
      time: '09:00',
      instructor: 'Laura Pérez',
      status: 'confirmada',
    },
  ];

  const stats = [
    {
      icon: Calendar,
      label: 'Clases Este Mes',
      value: '12',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: TrendingUp,
      label: 'Racha Actual',
      value: '5 días',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Award,
      label: 'Nivel',
      value: 'Intermedio',
      color: 'bg-yellow-100 text-yellow-600',
    },
  ];

  const classOfTheDay = {
    name: 'HIIT Intenso',
    time: '18:00 - 18:30',
    instructor: 'Ana García',
    description: 'Clase de alta intensidad para quemar calorías y mejorar tu resistencia.',
    image: 'https://images.unsplash.com/photo-1594256347468-5cd43df8fbaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMEhJSVQlMjBjbGFzc3xlbnwxfHx8fDE3NjQ4NTQwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2a2a2a] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#FF3366] to-[#FF4D7D] rounded-2xl flex items-center justify-center shadow-xl">
              <User className="w-10 h-10" />
            </div>
            <div>
              <h1 className="mb-2 text-4xl">¡Hola, {userName}!</h1>
              <p className="text-white/80 text-lg">Bienvenida de vuelta a FitQueen Pro</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl hover:-translate-y-1 transition-all">
                    <div className={`w-16 h-16 rounded-2xl ${stat.color} flex items-center justify-center mb-6 shadow-lg`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <p className="text-gray-600 text-sm font-semibold mb-2">{stat.label}</p>
                    <p className="text-3xl font-bold text-[#181818]">{stat.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Class of the Day Widget */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="p-8 border-b border-gray-100">
                <h2 className="text-[#181818] text-2xl font-bold">Clase del Día</h2>
              </div>
              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <div className="aspect-video rounded-lg overflow-hidden">
                      <ImageWithFallback
                        src={classOfTheDay.image}
                        alt={classOfTheDay.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <h3 className="text-[#181818] mb-2">{classOfTheDay.name}</h3>
                    <div className="flex items-center text-gray-600 mb-3 space-x-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-[#FF3366] mr-2" />
                        <span className="text-sm">{classOfTheDay.time}</span>
                      </div>
                      <div className="flex items-center">
                        <User className="w-4 h-4 text-[#FF3366] mr-2" />
                        <span className="text-sm">{classOfTheDay.instructor}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">{classOfTheDay.description}</p>
                    <button
                      onClick={() => onNavigate('classes')}
                      className="px-8 py-3 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white rounded-xl hover:shadow-lg transition-all inline-flex items-center space-x-2 font-semibold"
                    >
                      <span>Ver Detalles</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Reservations */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-[#181818] text-2xl font-bold">Próximas Clases</h2>
                <button
                  onClick={() => onNavigate('reservations')}
                  className="text-[#FF3366] hover:text-[#FF3366]/80 font-semibold flex items-center"
                >
                  Ver todas
                  <ChevronRight className="w-5 h-5 ml-1" />
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {upcomingReservations.map((reservation) => (
                  <div key={reservation.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-[#FF3366]/10 rounded-lg flex items-center justify-center">
                          <Dumbbell className="w-6 h-6 text-[#FF3366]" />
                        </div>
                        <div>
                          <h4 className="text-[#181818] mb-1">{reservation.class}</h4>
                          <p className="text-sm text-gray-600">
                            {reservation.date} • {reservation.time} • {reservation.instructor}
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        Confirmada
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-[#181818] mb-4">Acciones Rápidas</h3>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('reservations')}
                  className="w-full p-4 bg-[#FF3366] text-white rounded-lg hover:bg-[#FF3366]/90 transition-colors flex items-center justify-between group"
                >
                  <span>Mis Reservas</span>
                  <Calendar className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => onNavigate('classes')}
                  className="w-full p-4 bg-gray-100 text-[#181818] rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-between group"
                >
                  <span>Explorar Clases</span>
                  <Dumbbell className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-gradient-to-br from-[#FF3366] to-[#FF3366]/80 text-white rounded-xl shadow-md p-6">
              <h3 className="mb-3">💡 Tip del Día</h3>
              <p className="text-white/90 text-sm">
                Mantente hidratada antes, durante y después de tu entrenamiento. El agua es clave para un rendimiento óptimo.
              </p>
            </div>

            {/* Progress Card */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-[#181818] mb-4">Tu Progreso</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Meta Mensual</span>
                    <span className="text-[#181818] font-semibold">12/16 clases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-[#FF3366] h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  ¡Vas muy bien! Solo 4 clases más para alcanzar tu meta mensual.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}