import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail } from 'lucide-react';
import { createBooking,  } from '../services/BookingService';

const Booking: React.FC = () => {
  const [bookingData, setBookingData] = useState({
    clientId: 1,
    workerId: 1,
    atencion: '',
    date: '',
    reservationHour: '',
    name: '',
    phone: '',
    email: ''
  });

  const atencion = ['Corte de Cabello', 'Afeitado Tradicional', 'Tratamiento de Exfoliación', 'Paquete Completo'];
  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        const response = await createBooking(bookingData);
        setMessage('Reserva creada exitosamente');
        console.log(response);
        setBookingData({ clientId: 0, workerId: 0, atencion: '', date: '', reservationHour: '',name:'', phone: '', email:'' });
        setShowForm(false);
      } catch (error) {
        console.error('Error al crear la reserva:', error);
        setMessage('Error al crear la reserva');
      }
    };

  return (
    <section className="py-20 bg-gradient-to-b from-stone-900 to-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Agenda tu <span className="text-orange-400">Cita</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Reserva tu cita en segundos y vive la experiencia Bartur
          </p>
        </div>

        <div className="bg-stone-800/50 backdrop-blur-sm rounded-2xl p-8 border border-orange-900/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  <User className="h-4 w-4 inline mr-2" />
                  Servicio
                </label>
                <select
                  name="atencion"
                  value={bookingData.atencion}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                  required
                >
                  <option value="">Selecciona un servicio</option>
                  {atencion.map((atencion) => (
                    <option key={atencion} value={atencion}>
                      {atencion}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  <Calendar className="h-4 w-4 inline mr-2" />
                  Fecha
                </label>
                <input
                  type="date"
                  name="date"
                  value={bookingData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                  required
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  <Clock className="h-4 w-4 inline mr-2" />
                  Hora
                </label>
                <select
                  name="reservationHour"
                  value={bookingData.reservationHour}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                  required
                >
                  <option value="">Selecciona una hora</option>
                  {timeSlots.map((reservationHour) => (
                    <option key={reservationHour} value={reservationHour}>
                      {reservationHour}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  <User className="h-4 w-4 inline mr-2" />
                  Nombre Completo
                </label>
                <input
                  type="text"
                  name="name"
                  value={bookingData.name}
                  onChange={handleInputChange}
                  placeholder="Tu nombre completo"
                  className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                  required
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  <Phone className="h-4 w-4 inline mr-2" />
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={bookingData.phone}
                  onChange={handleInputChange}
                  placeholder="Tu número de teléfono"
                  className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                  required
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  <Mail className="h-4 w-4 inline mr-2" />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={bookingData.email}
                  onChange={handleInputChange}
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl text-lg"
            >
              Confirmar Cita
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;