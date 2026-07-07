import { useState } from "react";
import { Calendar as CalendarIcon, Filter } from "lucide-react";
import { useReservations } from "../contexts/ReservationContext";

const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00", "19:00",
  "20:00", "21:00", "22:00"
];

const courtTypes = [
  { id: "futbol", name: "Fútbol" },
  { id: "padel", name: "Pádel" },
  { id: "voley", name: "Vóley" },
  { id: "basquet", name: "Básquet" },
];

export function Horarios() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedCourtType, setSelectedCourtType] = useState("futbol");
  const { isTimeSlotAvailable } = useReservations();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Horarios Disponibles</h1>
          <p className="text-lg text-gray-600">
            Visualiza la disponibilidad de las canchas en tiempo real
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-[#22C55E]" />
            <h2 className="text-xl font-semibold text-gray-900">Filtros</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Date Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22C55E] focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Court Type Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Cancha
              </label>
              <select
                value={selectedCourtType}
                onChange={(e) => setSelectedCourtType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22C55E] focus:border-transparent outline-none"
              >
                {courtTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Mostrando horarios para:</span>{" "}
              {courtTypes.find((c) => c.id === selectedCourtType)?.name} - {formatDate(selectedDate)}
            </p>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Horarios del Día
          </h2>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#22C55E] rounded" />
              <span className="text-sm text-gray-700">Disponible</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded" />
              <span className="text-sm text-gray-700">Ocupado</span>
            </div>
          </div>

          {/* Time Slots */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {timeSlots.map((time) => {
              const isAvailable = isTimeSlotAvailable(selectedCourtType, selectedDate, time);
              return (
                <div
                  key={time}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isAvailable
                      ? "bg-green-50 border-[#22C55E] hover:bg-green-100 cursor-pointer"
                      : "bg-red-50 border-red-300 opacity-60 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-900">{time}</span>
                    <div
                      className={`w-3 h-3 rounded-full ${
                        isAvailable ? "bg-[#22C55E]" : "bg-red-500"
                      }`}
                    />
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    {isAvailable ? "Disponible" : "Ocupado"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            💡 Información Importante
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Cada reserva tiene una duración de 1 hora</li>
            <li>• Los horarios se actualizan en tiempo real</li>
            <li>• Puedes reservar con hasta 30 días de anticipación</li>
            <li>• Las cancelaciones deben hacerse con al menos 2 horas de anticipación</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
