import { Link } from "react-router";
import { Calendar, Clock, Shield, Trophy } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const courts = [
  {
    id: "futbol",
    name: "Fútbol",
    image: "https://images.unsplash.com/photo-1517747614396-d21a78b850e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmaWVsZCUyMHNwb3J0cyUyMGNvdXJ0JTIwYWVyaWFsfGVufDF8fHx8MTc4MTQ3NjM0NXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Canchas de fútbol 5 y 11 con césped sintético de última generación",
  },
  {
    id: "padel",
    name: "Pádel",
    image: "https://images.unsplash.com/photo-1657704358775-ed705c7388d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBwYWRkbGUlMjBjb3VydHxlbnwxfHx8fDE3ODE0NzYzNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Canchas profesionales de pádel con iluminación LED",
  },
  {
    id: "voley",
    name: "Vóley",
    image: "https://images.unsplash.com/photo-1562552052-c72ceddf93dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwY291cnQlMjBvdXRkb29yfGVufDF8fHx8MTc4MTQ3NjM0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Canchas de vóley playa y piso con equipamiento completo",
  },
  {
    id: "basquet",
    name: "Básquet",
    image: "https://images.unsplash.com/photo-1559369064-c4d65141e408?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBzcG9ydHMlMjBjb3VydCUyMGJhc2tldGJhbGx8ZW58MXx8fHwxNzgxNDc2MzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Canchas cubiertas de básquet con piso profesional",
  },
];

const features = [
  {
    icon: Calendar,
    title: "Reserva Fácil",
    description: "Sistema intuitivo de reservas en tiempo real",
  },
  {
    icon: Clock,
    title: "Disponibilidad 24/7",
    description: "Consulta horarios disponibles en cualquier momento",
  },
  {
    icon: Shield,
    title: "Confirmación Inmediata",
    description: "Recibe confirmación instantánea de tu reserva",
  },
  {
    icon: Trophy,
    title: "Canchas Premium",
    description: "Instalaciones deportivas de primera calidad",
  },
];

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1517747614396-d21a78b850e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmaWVsZCUyMHNwb3J0cyUyMGNvdXJ0JTIwYWVyaWFsfGVufDF8fHx8MTc4MTQ3NjM0NXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Canchas deportivas"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Reserva tu Cancha Deportiva
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Evita conflictos de horarios. Sistema profesional de reservas en línea.
          </p>
          <Link
            to="/reserva"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#22C55E] text-white rounded-xl hover:bg-green-600 transition-colors text-lg font-medium shadow-xl shadow-green-500/30"
          >
            <Calendar className="h-6 w-6" />
            Reservar Ahora
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="bg-green-50 rounded-lg p-3 w-fit mb-4">
                  <feature.icon className="h-8 w-8 text-[#22C55E]" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courts Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Canchas Disponibles
            </h2>
            <p className="text-xl text-gray-600">
              Encuentra la cancha perfecta para tu deporte favorito
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courts.map((court) => (
              <div
                key={court.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:scale-105"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={court.image}
                    alt={court.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
                    {court.name}
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-gray-600 text-sm mb-4">{court.description}</p>
                  <Link
                    to="/reserva"
                    className="block w-full text-center py-2 bg-[#22C55E] text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Reservar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#22C55E] to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            ¿Listo para jugar?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Reserva tu cancha en menos de 2 minutos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/horarios"
              className="px-8 py-4 bg-white text-[#22C55E] rounded-xl hover:bg-gray-100 transition-colors text-lg font-medium shadow-xl"
            >
              Ver Horarios
            </Link>
            <Link
              to="/reserva"
              className="px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-lg font-medium shadow-xl"
            >
              Hacer Reserva
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
