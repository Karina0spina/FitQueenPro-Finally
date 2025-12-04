import { Home, Calendar, Dumbbell, LogOut, Menu, X, User, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isLoggedIn: boolean;
  userRole: 'user' | 'admin' | null;
  onLogout: () => void;
}

export function Navbar({ currentView, onNavigate, isLoggedIn, userRole, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = isLoggedIn
    ? userRole === 'admin'
      ? [
          { id: 'admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'home', label: 'Inicio', icon: Home },
        ]
      : [
          { id: 'user-dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'home', label: 'Inicio', icon: Home },
          { id: 'classes', label: 'Clases', icon: Dumbbell },
          { id: 'reservations', label: 'Mis Reservas', icon: Calendar },
        ]
    : [
        { id: 'home', label: 'Inicio', icon: Home },
        { id: 'classes', label: 'Clases', icon: Dumbbell },
      ];

  return (
    <nav className="bg-[#181818] text-white sticky top-0 z-50 shadow-2xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => onNavigate(isLoggedIn ? (userRole === 'admin' ? 'admin-dashboard' : 'user-dashboard') : 'home')}
            className="flex items-center space-x-3 hover:opacity-90 transition-opacity group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF3366] to-[#FF4D7D] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <Dumbbell className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold">FitQueen Pro</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all ${
                    currentView === item.id
                      ? 'bg-[#FF3366] text-white shadow-lg'
                      : 'hover:bg-white/10 text-white/90 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {isLoggedIn ? (
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] rounded-xl hover:shadow-xl transition-all ml-2 font-medium"
              >
                <LogOut className="w-5 h-5" />
                <span>Salir</span>
              </button>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-[#FF3366] to-[#FF4D7D] rounded-xl hover:shadow-xl transition-all ml-2 font-medium"
              >
                <User className="w-5 h-5" />
                <span>Iniciar Sesión</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#FF3366]/20 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-white/10">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    currentView === item.id
                      ? 'bg-[#FF3366] text-white'
                      : 'hover:bg-[#FF3366]/20'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {isLoggedIn ? (
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center space-x-3 px-4 py-3 bg-[#FF3366] rounded-lg hover:bg-[#FF3366]/80 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Salir</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  onNavigate('login');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center space-x-3 px-4 py-3 bg-[#FF3366] rounded-lg hover:bg-[#FF3366]/80 transition-colors"
              >
                <User className="w-5 h-5" />
                <span>Iniciar Sesión</span>
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
