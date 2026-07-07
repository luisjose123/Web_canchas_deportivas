import { Trophy, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo y descripción */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#22C55E] rounded-lg p-2">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl">ReservaCanchas</span>
            </div>
            <p className="text-gray-400 text-sm">
              La plataforma más confiable para reservar canchas deportivas. Evita conflictos de
              horarios y reserva fácilmente.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-[#22C55E] transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/horarios" className="hover:text-[#22C55E] transition-colors">
                  Horarios
                </Link>
              </li>
              <li>
                <Link to="/reserva" className="hover:text-[#22C55E] transition-colors">
                  Reservar
                </Link>
              </li>
              <li>
                <Link to="/mis-reservas" className="hover:text-[#22C55E] transition-colors">
                  Mis Reservas
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#22C55E]" />
                <span>info@reservacanchas.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#22C55E]" />
                <span>+54 11 1234-5678</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#22C55E]" />
                <span>Buenos Aires, Argentina</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 ReservaCanchas. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
