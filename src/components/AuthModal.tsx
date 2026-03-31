import React, { useState } from 'react';
import { X, Eye, EyeOff, Phone } from 'lucide-react';
import { createClient } from '../services/ClientService';


interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!isLogin) {
    try {
      const clientRequest = {
        name: formData.name,
        password: formData.password,
        email: formData.email,
        phone: formData.phone
      };
      const response = await createClient(clientRequest);
      console.log('Cliente creado:', response);
      onClose();
    } catch (error) {
      console.error('Error al crear cliente:', error);
    }
  } else {
    // lógica de inicio de sesión
  }
};


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-stone-900 rounded-2xl p-8 w-full max-w-md border border-orange-900/20">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-300"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            {isLogin ? 'Iniciar Sesión' : 'Crea tu cuenta'}
          </h2>
          <p className="text-gray-400 text-sm">
            {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes registrado? '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-orange-400 hover:text-orange-300 transition-colors duration-300"
            >
              {isLogin ? 'Crear cuenta' : 'Conéctate aquí'}
            </button>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                NOMBRE
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Juan Martinez"
                className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              EMAIL
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="juan@example.com"
              className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              PASSWORD
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300 pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-300"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                PHONE
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="310 000 0000"
                className="w-full px-4 py-3 bg-black/40 border border-orange-900/30 rounded-lg text-white focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
                required={!isLogin}
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            {isLogin ? 'INICIAR SESIÓN' : 'SIGN UP'}
          </button>
        </form>

        {/* Decorative elements */}
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-orange-400/20 rounded-full animate-pulse" />
        <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-orange-400/30 rounded-full animate-pulse delay-1000" />
      </div>
    </div>
  );
};

export default AuthModal;