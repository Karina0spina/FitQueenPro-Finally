import { useState } from 'react';
import { User, Lock, Mail, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: (role: 'user' | 'admin', name: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulación de autenticación
    // Si el email contiene 'admin', logueamos como admin
    const role = email.includes('admin') ? 'admin' : 'user';
    const userName = name || email.split('@')[0];
    onLogin(role, userName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#FF3366] to-[#FF4D7D] rounded-2xl mb-6 shadow-lg">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-white mb-3 text-4xl font-bold">FitQueen Pro</h1>
          <p className="text-white/80 text-lg">Tu gimnasio para reinas</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          {/* Toggle Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1.5 mb-8">
            <button
              onClick={() => setIsRegister(false)}
              className={`flex-1 py-3 px-6 rounded-xl transition-all font-semibold ${
                !isRegister
                  ? 'bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => setIsRegister(true)}
              className={`flex-1 py-3 px-6 rounded-xl transition-all font-semibold ${
                isRegister
                  ? 'bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Registrarse
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <div>
                <label className="block text-gray-700 font-semibold mb-3">Nombre Completo</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    required={isRegister}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF3366] focus:border-[#FF3366] transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-gray-700 font-semibold mb-3">Correo Electrónico</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  required
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF3366] focus:border-[#FF3366] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-3">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF3366] focus:border-[#FF3366] transition-all"
                />
              </div>
            </div>

            {!isRegister && (
              <div className="flex justify-end">
                <button type="button" className="text-sm text-[#FF3366] hover:underline">
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] text-white py-4 rounded-xl hover:shadow-xl transition-all font-semibold text-lg flex items-center justify-center space-x-2 group mt-8"
            >
              <span>{isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Demo Info */}
          <div className="mt-8 p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-600 text-center leading-relaxed">
              💡 <strong>Demo:</strong> Usa "admin@fitqueen.com" para acceso de administrador o cualquier otro email para usuario normal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
