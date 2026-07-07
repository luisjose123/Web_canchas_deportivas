import { useState } from "react";
import { useNavigate } from "react-router";
import { Calendar, Clock, MapPin, Check, AlertCircle } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useReservations } from "../contexts/ReservationContext";

const courtTypes = [
  { id: "futbol", name: "Cancha de Fútbol 1", type: "futbol", price: "$5000" },
  { id: "futbol2", name: "Cancha de Fútbol 2", type: "futbol", price: "$5000" },
  { id: "padel", name: "Cancha de Pádel 1", type: "padel", price: "$3500" },
  { id: "padel2", name: "Cancha de Pádel 2", type: "padel", price: "$3500" },
  { id: "voley", name: "Cancha de Vóley", type: "voley", price: "$3000" },
  { id: "basquet", name: "Cancha de Básquet", type: "basquet", price: "$4000" },
];

const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00", "19:00",
  "20:00", "21:00", "22:00"
];

export function Reserva() {
  const [selectedCourt, setSelectedCourt] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [error, setError] = useState("");
  
  const { user } = useAuth();
  const { addReservation, isTimeSlotAvailable } = useReservations();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!selectedCourt || !selectedDate || !selectedTime) {
      setError("Por favor completa todos los campos");
      return;
    }

    const court = courtTypes.find((c) => c.id === selectedCourt);
    if (!court) return;

    const available = isTimeSlotAvailable(court.type, selectedDate, selectedTime);
    if (!available) {
      setError("Lo sentimos, este horario ya está reservado. Por favor selecciona otro.");
      return;
    }

    addReservation({
      userId: user?.id || "",
      userName: user?.name || "",
      courtType: court.type,
      courtName: court.name,
      date: selectedDate,
      time: selectedTime,
      status: "active",
    });

    setShowConfirmation(true);
  };

  const handleNewReservation = () => {
    setSelectedCourt("");
    setSelectedDate("");
    setSelectedTime("");
    setShowConfirmation(false);
    setError("");
  };

  const court = courtTypes.find((c) => c.id === selectedCourt);
  const canCheckAvailability = selectedCourt && selectedDate && selectedTime;
  const isAvailable = canCheckAvailability
    ? isTimeSlotAvailable(court?.type || "", selectedDate, selectedTime)
    : null;

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-[#22C55E]" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¡Reserva Confirmada!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Tu reserva ha sido procesada exitosamente
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-gray-900 mb-4">Detalles de la Reserva:</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-[#22C55E]" />
                  <span className="text-gray-700">{court?.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-[#22C55E]" />
                  <span className="text-gray-700">
                    {new Date(selectedDate + "T00:00:00").toLocaleDateString("es-ES", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#22C55E]" />
                  <span className="text-gray-700">{selectedTime} - Duración: 1 hora</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleNewReservation}
                className="px-6 py-3 bg-[#22C55E] text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Nueva Reserva
              </button>
              <button
                onClick={() => navigate("/mis-reservas")}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Ver Mis Reservas
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Reservar Cancha</h1>
          <p className="text-lg text-gray-600">
            Completa el formulario para reservar tu cancha deportiva
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Court Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Selecciona la Cancha
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {courtTypes.map((court) => (
                <label
                  key={court.id}
                  className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    selectedCourt === court.id
                      ? "border-[#22C55E] bg-green-50"
                      : "border-gray-200 hover:border-[#22C55E] hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="court"
                    value={court.id}
                    checked={selectedCourt === court.id}
                    onChange={(e) => setSelectedCourt(e.target.value)}
                    className="sr-only"
                  />
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{court.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">Precio: {court.price}/hora</p>
                    </div>
                    {selectedCourt === court.id && (
                      <div className="bg-[#22C55E] rounded-full p-1">
                        <Check className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Selecciona la Fecha
            </h2>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22C55E] focus:border-transparent outline-none"
              />
            </div>
          </div>

          {/* Time Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Selecciona el Horario
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {timeSlots.map((time) => {
                const slotAvailable = selectedCourt && selectedDate
                  ? isTimeSlotAvailable(court?.type || "", selectedDate, time)
                  : true;
                
                return (
                  <label
                    key={time}
                    className={`relative border-2 rounded-lg p-3 cursor-pointer transition-all text-center ${
                      !slotAvailable
                        ? "border-red-200 bg-red-50 opacity-50 cursor-not-allowed"
                        : selectedTime === time
                        ? "border-[#22C55E] bg-green-50"
                        : "border-gray-200 hover:border-[#22C55E] hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="time"
                      value={time}
                      checked={selectedTime === time}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      disabled={!slotAvailable}
                      className="sr-only"
                    />
                    <div className="font-semibold text-gray-900">{time}</div>
                    <div className="text-xs text-gray-600 mt-1">
                      {slotAvailable ? "Disponible" : "Ocupado"}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {/* Availability Check */}
          {canCheckAvailability && (
            <div
              className={`border-2 rounded-lg p-4 flex items-start gap-3 ${
                isAvailable
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}
            >
              {isAvailable ? (
                <>
                  <Check className="h-5 w-5 text-[#22C55E] mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">¡Horario Disponible!</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Puedes proceder con la reserva
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Horario No Disponible</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Este horario ya está reservado. Por favor selecciona otro.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Summary */}
          {selectedCourt && selectedDate && selectedTime && (
            <div className="bg-gradient-to-r from-[#22C55E] to-green-600 rounded-xl shadow-lg p-6 text-white">
              <h2 className="text-2xl font-semibold mb-4">Resumen de Reserva</h2>
              <div className="space-y-2">
                <p>
                  <span className="opacity-90">Cancha:</span>{" "}
                  <span className="font-semibold">{court?.name}</span>
                </p>
                <p>
                  <span className="opacity-90">Fecha:</span>{" "}
                  <span className="font-semibold">
                    {new Date(selectedDate + "T00:00:00").toLocaleDateString("es-ES", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </p>
                <p>
                  <span className="opacity-90">Horario:</span>{" "}
                  <span className="font-semibold">{selectedTime}</span>
                </p>
                <p>
                  <span className="opacity-90">Precio:</span>{" "}
                  <span className="font-semibold">{court?.price}</span>
                </p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!selectedCourt || !selectedDate || !selectedTime || !isAvailable}
            className="w-full py-4 bg-[#22C55E] text-white rounded-xl hover:bg-green-600 transition-colors font-semibold text-lg shadow-xl disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none"
          >
            Confirmar Reserva
          </button>
        </form>
      </div>
    </div>
  );
}
