import React, { useState } from 'react';
import { createBooking } from '../services/BookingService';
import { BookingRequestDTO } from '../models/BookingResponseDTO';

const Hero: React.FC = () => {
  const [formData, setFormData] = useState<BookingRequestDTO>({
    clientId: 1,
    workerId: 1,
    atencion: '',
    date: '',
    reservationHour: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log(formData)
      const response = await createBooking(formData);
      setMessage('Reserva creada exitosamente');
      console.log(response);
      setFormData({ clientId: 0, workerId: 0, atencion: '', date: '', reservationHour: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Error al crear la reserva:', error);
      setMessage('Error al crear la reserva');
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-amber-900/20 to-black">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-80 h-80 rounded-full border-4 border-orange-400/30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <div className="text-center">
                <div className="text-orange-400 text-lg font-semibold tracking-wider mb-2">CORTE & EXFOLIACIÓN</div>
                <div className="my-4">
                  <svg viewBox="0 0 100 20" className="w-20 h-8 mx-auto fill-orange-400">
                    <path d="M10 15c8-10 15-10 25-5s15 5 25-5 15-5 25 5 15 10 25 5c-5 8-15 8-25 3s-15-8-25-3-15 5-25-3-15-8-25-3c5-5 15-2 25 2z" />
                  </svg>
                </div>
                <div className="text-orange-300 text-6xl font-bold tracking-wider mb-2">BARTUR</div>
                <div className="text-orange-400/80 text-sm tracking-widest">www.bartur.com</div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-6 h-6 bg-orange-400/20 rounded-full animate-pulse" />
            <div className="absolute -bottom-4 -left-4 w-4 h-4 bg-orange-400/30 rounded-full animate-pulse delay-1000" />
          </div>
        </div>

        <div className="transform rotate-3 mb-8">
          <div className="text-orange-400 text-2xl font-bold tracking-wider">AGENDA TU CITA EN SEGUNDOS</div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <button
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            onClick={() => setShowForm(true)}
          >
            Agendar Cita Ahora
          </button>
          <button className="border-2 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-black px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105">
            Ver Servicios
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="mt-12 bg-black/70 p-6 rounded-lg space-y-4">
            <div>
              <input type="number" name="clientId" value={formData.clientId} onChange={handleInputChange} placeholder="ID del Cliente" className="w-full p-2 rounded" required />
            </div>
            <div>
              <input type="number" name="workerId" value={formData.workerId} onChange={handleInputChange} placeholder="ID del Trabajador" className="w-full p-2 rounded" required />
            </div>
            <div>
              <input type="text" name="atencion" value={formData.atencion} onChange={handleInputChange} placeholder="Servicio" className="w-full p-2 rounded" required />
            </div>
            <div>
              <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full p-2 rounded" required />
            </div>
            <div>
              <input type="hour" name="hour" value={formData.reservationHour} onChange={handleInputChange} className="w-full p-2 rounded" required />
            </div>
            <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 rounded-lg">Confirmar Reserva</button>
          </form>
        )}

        {message && <p className="mt-4 text-orange-300">{message}</p>}
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-orange-400/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-orange-400 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
