import React from 'react';
import { Scissors, Sparkles, Clock, Star } from 'lucide-react';
import { getAllBarberServices } from '../services/BarberServiceService'; // Asegúrate de que la ruta sea correcta

const Services: React.FC = () => {
  const services = [
    {
      icon: <Scissors className="h-8 w-8" />,
      title: 'Corte de Cabello',
      description: 'Cortes modernos y clásicos adaptados a tu estilo personal',
      price: 'Desde $25',
      duration: '30 min'
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: 'Afeitado Tradicional',
      description: 'Afeitado clásico con navaja y toallas calientes',
      price: 'Desde $20',
      duration: '45 min'
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: 'Tratamiento de Exfoliación',
      description: 'Limpieza profunda facial y exfoliación profesional',
      price: 'Desde $35',
      duration: '60 min'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: 'Paquete Completo',
      description: 'Corte + Afeitado + Exfoliación - La experiencia completa',
      price: 'Desde $65',
      duration: '90 min'
    }
  ];
  
  const handleTestConnection = async () => {
    try {
      const response = await getAllBarberServices();
      console.log('Respuesta del backend:', response);
    } catch (error) {
      console.error('Error al conectar con el backend:', error);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black to-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Nuestros <span className="text-orange-400">Servicios</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ofrecemos una experiencia completa de cuidado personal con los mejores profesionales
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-900/20 hover:border-orange-400/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
            >
              <div className="text-orange-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 mb-4 text-sm">
                {service.description}
              </p>
              <div className="flex justify-between items-center text-sm">
                <span className="text-orange-400 font-semibold">
                  {service.price}
                </span>
                <span className="text-gray-500">
                  {service.duration}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          
          <button 
          onClick={handleTestConnection}
          className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105">
            Agendar Cita
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;