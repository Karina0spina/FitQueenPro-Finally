import { useState } from 'react';
import { Footer } from './Footer';
import { Calendar, Clock, User, MapPin, CheckCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ReservationsProps {
  selectedClass?: string;
  selectedClassName?: string;
  onNavigate: (view: string) => void;
}

export function Reservations({ selectedClass, selectedClassName, onNavigate }: ReservationsProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [currentWeek, setCurrentWeek] = useState(0);

  // Generar fechas de la semana
  const getWeekDates = (offset: number) => {
    const dates = [];
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1 + offset * 7); // Lunes

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates(currentWeek);
  const dayNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  // Horarios de ejemplo para cada clase
  const schedules = {
    yoga: [
      { day: 1, time: '09:00', instructor: 'Laura Pérez', spots: 3, location: 'Sala A' },
      { day: 3, time: '09:00', instructor: 'Laura Pérez', spots: 5, location: 'Sala A' },
      { day: 5, time: '18:00', instructor: 'Ana García', spots: 2, location: 'Sala B' },
    ],
    spinning: [
      { day: 0, time: '19:00', instructor: 'Carmen López', spots: 0, location: 'Sala Spinning' },
      { day: 2, time: '19:00', instructor: 'Carmen López', spots: 4, location: 'Sala Spinning' },
      { day: 4, time: '19:00', instructor: 'Carmen López', spots: 1, location: 'Sala Spinning' },
    ],
    boxeo: [
      { day: 1, time: '17:00', instructor: 'Sofia Ruiz', spots: 6, location: 'Sala Boxeo' },
      { day: 3, time: '17:00', instructor: 'Sofia Ruiz', spots: 4, location: 'Sala Boxeo' },
      { day: 5, time: '20:00', instructor: 'Maria Torres', spots: 8, location: 'Sala Boxeo' },
    ],
    hiit: [
      { day: 0, time: '18:00', instructor: 'Ana García', spots: 2, location: 'Sala C' },
      { day: 1, time: '18:00', instructor: 'Ana García', spots: 5, location: 'Sala C' },
      { day: 2, time: '18:00', instructor: 'Ana García', spots: 3, location: 'Sala C' },
      { day: 3, time: '18:00', instructor: 'Ana García', spots: 4, location: 'Sala C' },
      { day: 4, time: '18:00', instructor: 'Ana García', spots: 2, location: 'Sala C' },
    ],
    pilates: [
      { day: 1, time: '10:00', instructor: 'Laura Martínez', spots: 7, location: 'Sala A' },
      { day: 3, time: '10:00', instructor: 'Laura Martínez', spots: 5, location: 'Sala A' },
    ],
    zumba: [
      { day: 2, time: '19:30', instructor: 'Patricia Gómez', spots: 10, location: 'Sala Grande' },
      { day: 5, time: '19:30', instructor: 'Patricia Gómez', spots: 8, location: 'Sala Grande' },
    ],
  };

  const currentSchedule = selectedClass ? schedules[selectedClass as keyof typeof schedules] || [] : [];

  const myReservations = [
    {
      id: 1,
      class: 'HIIT',
      date: '2024-12-04',
      time: '18:00',
      instructor: 'Ana García',
      location: 'Sala C',
      status: 'confirmada',
    },
    {
      id: 2,
      class: 'Yoga',
      date: '2024-12-05',
      time: '09:00',
      instructor: 'Laura Pérez',
      location: 'Sala A',
      status: 'confirmada',
    },
  ];

  const handleReserve = (day: number, schedule: any) => {
    const date = weekDates[day];
    setSelectedSlot({
      class: selectedClassName,
      date: date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
      time: schedule.time,
      instructor: schedule.instructor,
      location: schedule.location,
    });
    setShowConfirmation(true);
  };

  const confirmReservation = () => {
    setShowConfirmation(false);
    // Aquí se simularía el guardado en la base de datos
    alert('¡Reserva confirmada! Tu clase ha sido agendada.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2a2a2a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-4">
            {selectedClass ? `Reservar ${selectedClassName}` : 'Mis Reservas'}
          </h1>
          <p className="text-white/80 text-xl">
            {selectedClass
              ? 'Selecciona el horario que mejor se adapte a ti'
              : 'Gestiona tus clases reservadas'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedClass ? (
          <>
            {/* Calendar Navigation */}
            <div className="bg-white rounded-2xl shadow-xl mb-8 p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-[#181818] text-2xl font-bold">Selecciona una Fecha</h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentWeek(currentWeek - 1)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-gray-600 min-w-[120px] text-center">
                    {weekDates[0].toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                  </span>
                  <button
                    onClick={() => setCurrentWeek(currentWeek + 1)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Week Calendar */}
              <div className="grid grid-cols-7 gap-2">
                {weekDates.map((date, index) => {
                  const daySchedules = currentSchedule.filter((s) => s.day === index);
                  const isToday = date.toDateString() === new Date().toDateString();

                  return (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        isToday ? 'border-[#FF3366] bg-[#FF3366]/5' : 'border-gray-200'
                      }`}
                    >
                      <div className="text-center mb-3">
                        <p className="text-xs text-gray-500">{dayNames[index]}</p>
                        <p className={`text-lg ${isToday ? 'text-[#FF3366]' : 'text-[#181818]'}`}>
                          {date.getDate()}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {daySchedules.length > 0 ? (
                          daySchedules.map((schedule, scheduleIndex) => (
                            <button
                              key={scheduleIndex}
                              onClick={() => handleReserve(index, schedule)}
                              disabled={schedule.spots === 0}
                              className={`w-full p-2 rounded-lg text-xs transition-all ${
                                schedule.spots === 0
                                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                  : schedule.spots <= 3
                                  ? 'bg-orange-50 text-orange-700 hover:bg-orange-100'
                                  : 'bg-green-50 text-green-700 hover:bg-green-100'
                              }`}
                            >
                              <div className="flex items-center justify-center space-x-1 mb-1">
                                <Clock className="w-3 h-3" />
                                <span>{schedule.time}</span>
                              </div>
                              <div className="text-[10px]">
                                {schedule.spots === 0 ? 'Lleno' : `${schedule.spots} cupos`}
                              </div>
                            </button>
                          ))
                        ) : (
                          <div className="text-xs text-gray-400 text-center py-2">Sin clases</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-100 rounded"></div>
                  <span className="text-sm text-gray-600">Disponible</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-orange-100 rounded"></div>
                  <span className="text-sm text-gray-600">Pocos cupos</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-gray-100 rounded"></div>
                  <span className="text-sm text-gray-600">Lleno</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('classes')}
              className="text-[#FF3366] hover:text-[#FF3366]/80 flex items-center space-x-2"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Volver a Clases</span>
            </button>
          </>
        ) : (
          <>
            {/* My Reservations List */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-[#181818]">Mis Próximas Clases</h2>
                <button
                  onClick={() => onNavigate('classes')}
                  className="px-6 py-3 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white rounded-xl hover:shadow-lg transition-all font-semibold"
                >
                  Nueva Reserva
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myReservations.map((reservation) => (
                  <div key={reservation.id} className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-[#181818] mb-2">{reservation.class}</h3>
                        <div className="space-y-2">
                          <div className="flex items-center text-gray-600">
                            <Calendar className="w-4 h-4 text-[#FF3366] mr-2" />
                            <span className="text-sm">{reservation.date}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Clock className="w-4 h-4 text-[#FF3366] mr-2" />
                            <span className="text-sm">{reservation.time}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <User className="w-4 h-4 text-[#FF3366] mr-2" />
                            <span className="text-sm">{reservation.instructor}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <MapPin className="w-4 h-4 text-[#FF3366] mr-2" />
                            <span className="text-sm">{reservation.location}</span>
                          </div>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                        {reservation.status}
                      </span>
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-gray-100">
                      <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        Ver Detalles
                      </button>
                      <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        Cancelar
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {myReservations.length === 0 && (
                <div className="bg-white rounded-xl shadow-md p-12 text-center">
                  <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-[#181818] mb-2">No tienes reservas</h3>
                  <p className="text-gray-600 mb-6">
                    ¡Comienza tu viaje fitness reservando tu primera clase!
                  </p>
                  <button
                    onClick={() => onNavigate('classes')}
                    className="px-6 py-3 bg-[#FF3366] text-white rounded-lg hover:bg-[#FF3366]/90 transition-colors"
                  >
                    Explorar Clases
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && selectedSlot && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#FF3366]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-[#FF3366]" />
              </div>
              <h2 className="text-[#181818] mb-2">Confirmar Reserva</h2>
              <p className="text-gray-600">¿Deseas reservar esta clase?</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Clase:</span>
                <span className="text-[#181818] font-semibold">{selectedSlot.class}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Fecha:</span>
                <span className="text-[#181818]">{selectedSlot.date}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Hora:</span>
                <span className="text-[#181818]">{selectedSlot.time}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Instructor:</span>
                <span className="text-[#181818]">{selectedSlot.instructor}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Ubicación:</span>
                <span className="text-[#181818]">{selectedSlot.location}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmation(false)}
                className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
              >
                <X className="w-5 h-5" />
                <span>Cancelar</span>
              </button>
              <button
                onClick={confirmReservation}
                className="flex-1 px-6 py-3 bg-[#FF3366] text-white rounded-lg hover:bg-[#FF3366]/90 transition-colors flex items-center justify-center space-x-2"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Confirmar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}