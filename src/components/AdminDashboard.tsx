import { Users, Calendar, Dumbbell, TrendingUp, MoreVertical, Search, Plus, Settings } from 'lucide-react';
import { Footer } from './Footer';
import { useState } from 'react';

interface AdminDashboardProps {
  userName: string;
  onNavigate: (view: string) => void;
}

export function AdminDashboard({ userName }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'reservations' | 'users' | 'classes'>('reservations');

  const stats = [
    {
      icon: Users,
      label: 'Miembros Activos',
      value: '324',
      change: '+12%',
      positive: true,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Calendar,
      label: 'Reservas Hoy',
      value: '87',
      change: '+5%',
      positive: true,
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Dumbbell,
      label: 'Clases Activas',
      value: '24',
      change: '0%',
      positive: true,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: TrendingUp,
      label: 'Ocupación',
      value: '78%',
      change: '+8%',
      positive: true,
      color: 'bg-pink-100 text-pink-600',
    },
  ];

  const recentReservations = [
    {
      id: 1,
      user: 'María González',
      class: 'HIIT',
      date: '2024-12-04',
      time: '18:00',
      status: 'confirmada',
    },
    {
      id: 2,
      user: 'Laura Pérez',
      class: 'Yoga',
      date: '2024-12-04',
      time: '09:00',
      status: 'confirmada',
    },
    {
      id: 3,
      user: 'Ana Martínez',
      class: 'Spinning',
      date: '2024-12-04',
      time: '19:00',
      status: 'pendiente',
    },
    {
      id: 4,
      user: 'Sofia Rodríguez',
      class: 'Boxeo',
      date: '2024-12-04',
      time: '17:00',
      status: 'confirmada',
    },
    {
      id: 5,
      user: 'Carmen López',
      class: 'Pilates',
      date: '2024-12-05',
      time: '10:00',
      status: 'confirmada',
    },
  ];

  const users = [
    { id: 1, name: 'María González', email: 'maria@email.com', plan: 'Premium', status: 'Activo' },
    { id: 2, name: 'Laura Pérez', email: 'laura@email.com', plan: 'Básico', status: 'Activo' },
    { id: 3, name: 'Ana Martínez', email: 'ana@email.com', plan: 'VIP', status: 'Activo' },
    { id: 4, name: 'Sofia Rodríguez', email: 'sofia@email.com', plan: 'Premium', status: 'Inactivo' },
  ];

  const classList = [
    { id: 1, name: 'HIIT', instructor: 'Ana García', schedule: 'Lun-Vie 18:00', capacity: '18/20' },
    { id: 2, name: 'Yoga', instructor: 'Laura Pérez', schedule: 'Mar-Jue 09:00', capacity: '12/15' },
    { id: 3, name: 'Spinning', instructor: 'Carmen López', schedule: 'Lun-Mie-Vie 19:00', capacity: '20/20' },
    { id: 4, name: 'Boxeo', instructor: 'Sofia Ruiz', schedule: 'Mar-Jue 17:00', capacity: '8/12' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2a2a2a] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="mb-3 text-4xl">Panel de Administración</h1>
              <p className="text-white/80 text-lg">Bienvenida, {userName}</p>
            </div>
            <div className="mt-6 md:mt-0 flex space-x-4">
              <button className="px-6 py-3 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] rounded-xl hover:shadow-xl transition-all flex items-center space-x-2 font-semibold">
                <Plus className="w-5 h-5" />
                <span>Nueva Clase</span>
              </button>
              <button className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all">
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl hover:-translate-y-1 transition-all">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-16 h-16 rounded-2xl ${stat.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full ${stat.positive ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-gray-600 text-sm font-semibold mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-[#181818]">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* Tabs */}
              <div className="border-b border-gray-200">
                <div className="flex">
                  <button
                    onClick={() => setActiveTab('reservations')}
                    className={`flex-1 px-6 py-4 text-center transition-colors ${
                      activeTab === 'reservations'
                        ? 'border-b-2 border-[#FF3366] text-[#FF3366]'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Reservas
                  </button>
                  <button
                    onClick={() => setActiveTab('users')}
                    className={`flex-1 px-6 py-4 text-center transition-colors ${
                      activeTab === 'users'
                        ? 'border-b-2 border-[#FF3366] text-[#FF3366]'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Usuarios
                  </button>
                  <button
                    onClick={() => setActiveTab('classes')}
                    className={`flex-1 px-6 py-4 text-center transition-colors ${
                      activeTab === 'classes'
                        ? 'border-b-2 border-[#FF3366] text-[#FF3366]'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Clases
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <div className="p-4 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={`Buscar ${activeTab === 'reservations' ? 'reservas' : activeTab === 'users' ? 'usuarios' : 'clases'}...`}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF3366] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="overflow-x-auto">
                {activeTab === 'reservations' && (
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Usuario
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Clase
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Fecha
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Hora
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Estado
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recentReservations.map((reservation) => (
                        <tr key={reservation.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {reservation.user}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {reservation.class}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {reservation.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {reservation.time}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 inline-flex text-xs leading-5 rounded-full ${
                                reservation.status === 'confirmada'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {reservation.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button className="text-gray-400 hover:text-gray-600">
                              <MoreVertical className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeTab === 'users' && (
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Nombre
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Plan
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Estado
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {user.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {user.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 py-1 inline-flex text-xs leading-5 rounded-full bg-purple-100 text-purple-800">
                              {user.plan}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 inline-flex text-xs leading-5 rounded-full ${
                                user.status === 'Activo'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button className="text-gray-400 hover:text-gray-600">
                              <MoreVertical className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeTab === 'classes' && (
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Clase
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Instructor
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Horario
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Ocupación
                        </th>
                        <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {classList.map((classItem) => (
                        <tr key={classItem.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {classItem.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {classItem.instructor}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {classItem.schedule}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {classItem.capacity}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button className="text-gray-400 hover:text-gray-600">
                              <MoreVertical className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-[#181818] mb-4">Estadísticas Rápidas</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Ocupación Promedio</span>
                    <span className="text-[#181818] font-semibold">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-[#FF3366] h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Satisfacción</span>
                    <span className="text-[#181818] font-semibold">95%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Popular Classes */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-[#181818] mb-4">Clases Más Populares</h3>
              <div className="space-y-3">
                {['HIIT', 'Yoga', 'Spinning'].map((className, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-700">{className}</span>
                    <span className="px-2 py-1 bg-[#FF3366]/10 text-[#FF3366] rounded text-sm">
                      {95 - index * 5}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <h4 className="text-yellow-800 font-semibold mb-2">⚠️ Alertas</h4>
              <p className="text-yellow-700 text-sm">
                La clase de Spinning está llena. Considera agregar otro horario.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}