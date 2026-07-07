import { Link, useNavigate, useLocation } from "react-router";
import { Calendar, Trophy, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-[#22C55E] rounded-lg p-2">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">ReservaCanchas</span>
          </Link>

          {/* Navigation Links */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive("/")
                    ? "text-[#22C55E] bg-green-50"
                    : "text-gray-600 hover:text-[#22C55E] hover:bg-green-50"
                }`}
              >
                Inicio
              </Link>
              <Link
                to="/horarios"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive("/horarios")
                    ? "text-[#22C55E] bg-green-50"
                    : "text-gray-600 hover:text-[#22C55E] hover:bg-green-50"
                }`}
              >
                <Calendar className="h-4 w-4" />
                Horarios
              </Link>
              <Link
                to="/reserva"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive("/reserva")
                    ? "text-[#22C55E] bg-green-50"
                    : "text-gray-600 hover:text-[#22C55E] hover:bg-green-50"
                }`}
              >
                Reservar
              </Link>
              <Link
                to="/mis-reservas"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive("/mis-reservas")
                    ? "text-[#22C55E] bg-green-50"
                    : "text-gray-600 hover:text-[#22C55E] hover:bg-green-50"
                }`}
              >
                Mis Reservas
              </Link>
              {user?.isAdmin && (
                <Link
                  to="/admin"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive("/admin")
                      ? "text-[#22C55E] bg-green-50"
                      : "text-gray-600 hover:text-[#22C55E] hover:bg-green-50"
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Admin
                </Link>
              )}
            </div>
          )}

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
                  <User className="h-4 w-4" />
                  <span>{user?.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Salir</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-[#22C55E] text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Iniciar Sesión
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
