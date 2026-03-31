import React from 'react';
import { MapPin, Clock, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Info: React.FC = () => {
  const businessHours = [
    { day: 'Lunes - Viernes', hours: '9:00 AM - 8:00 PM' },
    { day: 'Sábado', hours: '9:00 AM - 6:00 PM' },
    { day: 'Domingo', hours: '10:00 AM - 4:00 PM' }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Información de <span className="text-orange-400">Contacto</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Visítanos y vive la experiencia Bartur
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Location */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-900/20 hover:border-orange-400/40 transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="text-orange-400 mt-1">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-2">Ubicación</h3>
                  <p className="text-gray-400">
                    Carrera 30 #25-75<br />
                    Carmen de Viboral, Antioquia<br />
                    Colombia
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-900/20 hover:border-orange-400/40 transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="text-orange-400 mt-1">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-2">Horarios</h3>
                  <div className="space-y-2">
                    {businessHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between text-gray-400">
                        <span>{schedule.day}</span>
                        <span>{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-900/20 hover:border-orange-400/40 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="text-orange-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-white">+57 555 123 4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-orange-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-white">info@bartur.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-900/20 hover:border-orange-400/40 transition-all duration-300">
              <h3 className="text-white font-semibold text-lg mb-4">Síguenos</h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="bg-orange-600 hover:bg-orange-700 p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-5 w-5 text-white" />
                </a>
                <a
                  href="#"
                  className="bg-orange-600 hover:bg-orange-700 p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="h-5 w-5 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-900/20 min-h-[500px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-orange-400 mx-auto mb-4" />
              <h3 className="text-white text-xl font-semibold mb-2">Encuéntranos</h3>
              <p className="text-gray-400">
                Integración de mapa disponible<br />
                con Google Maps o similar
              </p>
              <button className="mt-4 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105">
                Ver en Maps
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Info;