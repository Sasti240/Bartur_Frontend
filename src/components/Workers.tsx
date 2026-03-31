import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, User, Phone, Mail, Scissors, Star } from 'lucide-react';
import { getAllWorkers, createWorker, updateWorker, deleteWorker } from '../services/WorkerService'

interface Worker {
  id: Number;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  experience: string;
  rating: number;
  avatar?: string;
}

const Workers: React.FC = () => {
const [workers, setWorkers] = useState<Worker[]>([]);
const [loading, setLoading] = useState<boolean>(true);

useEffect(() => {
  const fetchWorkers = async () => {
    try {
      const response = await getAllWorkers();
      setWorkers(response.responseObject);
    } catch (error) {
      console.error("Error al obtener trabajadores:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchWorkers();
}, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: '',
    experience: '',
    rating: 5,
    available: true
  });

  const specialties = [
    'Corte Clásico',
    'Corte Moderno',
    'Afeitado Tradicional',
    'Tratamiento Facial',
    'Exfoliación',
    'Paquete Completo'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingWorker) {
      const updatedWorker = await updateWorker(editingWorker.id as number, formData);
      setWorkers(prev =>
        prev.map(worker =>
          worker.id === editingWorker.id ? updatedWorker.responseObject : worker
        )
      );
    } else {
      // Add new worker
      const createdWorker = await createWorker(formData);
      setWorkers(prev => [...prev, createdWorker.responseObject]);
    }

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      specialty: '',
      experience: '',
      rating: 5,
      available: true
    });
    setEditingWorker(null);
    setIsModalOpen(false);
  };

  const handleEdit = (worker: Worker) => {
    setEditingWorker(worker);
    setFormData({
      name: worker.name,
      email: worker.email,
      phone: worker.phone,
      specialty: worker.specialty,
      experience: worker.experience,
      rating: worker.rating,
      available: true
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este trabajador?')) {
      const res = await deleteWorker(Number(id));
      if (res.message = "Worker deleted") {
        setWorkers(prev => prev.filter(worker => worker.id !== Number(id)));
      } else {
        alert('No se pudo eliminar el trabajador. Intenta de nuevo.');
      }
    }
  };

  const openAddModal = () => {
    setEditingWorker(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      specialty: '',
      experience: '',
      rating: 5,
      available: true
    });
    setIsModalOpen(true);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-stone-900 to-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Nuestros <span className="text-orange-400">Trabajadores</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Gestiona el equipo de profesionales de Bartur
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Agregar Trabajador</span>
          </button>
        </div>

        {/* Workers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workers.map((worker) => (
            <div
              key={worker.id.toString()}
              className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-900/20 hover:border-orange-400/40 transition-all duration-300 hover:scale-105"
            >
              {/* Avatar */}
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-orange-600/20 rounded-full flex items-center justify-center mr-4">
                  <User className="h-8 w-8 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{worker.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-yellow-400 text-sm">{worker.rating}</span>
                  </div>
                </div>
              </div>

              {/* Worker Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3 text-gray-400">
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">{worker.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">{worker.phone}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Scissors className="h-4 w-4" />
                  <span className="text-sm">{worker.specialty}</span>
                </div>
                <div className="text-orange-400 text-sm font-medium">
                  Experiencia: {worker.experience}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(worker)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Editar</span>
                </button>
                <button
                  onClick={() => handleDelete(worker.id.toString())}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Eliminar</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {workers.length === 0 && (
          <div className="text-center py-16">
            <User className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No hay trabajadores</h3>
            <p className="text-gray-500 mb-6">Agrega el primer trabajador al equipo</p>
            <button
              onClick={openAddModal}
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Agregar Trabajador
            </button>
          </div>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            
            <div className="relative bg-stone-900 rounded-2xl p-8 w-full max-w-md border border-orange-900/20">
              <h3 className="text-2xl font-bold text-white mb-6">
                {editingWorker ? 'Editar Trabajador' : 'Agregar Trabajador'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Nombre del trabajador"
                    className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email@bartur.com"
                    className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+52 555 123 4567"
                    className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Especialidad
                  </label>
                  <select
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                    required
                  >
                    <option value="">Selecciona una especialidad</option>
                    {specialties.map((specialty) => (
                      <option key={specialty} value={specialty}>
                        {specialty}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Experiencia
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    placeholder="5 años"
                    className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Calificación (1-5)
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    min="1"
                    max="5"
                    step="0.1"
                    className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                    required
                  />
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg transition-all duration-300"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-3 px-6 rounded-lg transition-all duration-300"
                  >
                    {editingWorker ? 'Actualizar' : 'Agregar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Workers;