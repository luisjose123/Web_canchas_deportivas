import { useState } from "react";
import { Navigate } from "react-router";
import {
  Calendar,
  Clock,
  TrendingUp,
  Users,
  MapPin,
  BarChart3,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useReservations } from "../contexts/ReservationContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#22C55E", "#3B82F6", "#F59E0B", "#EF4444"];

export function AdminDashboard() {
  const { user } = useAuth();
  const { reservations } = useReservations();
  const [selectedDate] = useState(new Date().toISOString().split("T")[0]);

  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  // Statistics
  const todayReservations = reservations.filter(
    (res) => res.date === selectedDate && res.status === "active"
  );
  const activeReservations = reservations.filter((res) => res.status === "active");
  const totalReservations = reservations.length;

  // Chart data - Reservations by court type
  const courtTypeStats = reservations.reduce((acc, res) => {
    if (res.status === "active") {
      acc[res.courtType] = (acc[res.courtType] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const courtTypeData = Object.entries(courtTypeStats).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
  }));

  // Chart data - Reservations by time slot
  const timeSlotStats = reservations.reduce((acc, res) => {
    if (res.status === "active") {
      const hour = res.time.split(":")[0];
      acc[hour] = (acc[hour] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const timeSlotData = Object.entries(timeSlotStats)
    .map(([hour, count]) => ({
      hour: `${hour}:00`,
      reservas: count,
    }))
    .sort((a, b) => parseInt(a.hour) - parseInt(b.hour));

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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Panel Administrativo</h1>
          <p className="text-lg text-gray-600">
            Vista general y estadísticas del sistema de reservas
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-50 rounded-lg p-3">
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Reservas del Día</p>
            <p className="text-3xl font-bold text-gray-900">{todayReservations.length}</p>
            <p className="text-xs text-gray-500 mt-2">{formatDate(selectedDate)}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-50 rounded-lg p-3">
                <Clock className="h-8 w-8 text-[#22C55E]" />
              </div>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Reservas Activas</p>
            <p className="text-3xl font-bold text-gray-900">{activeReservations.length}</p>
            <p className="text-xs text-gray-500 mt-2">En total</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-50 rounded-lg p-3">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Total Reservas</p>
            <p className="text-3xl font-bold text-gray-900">{totalReservations}</p>
            <p className="text-xs text-gray-500 mt-2">Históricas</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-50 rounded-lg p-3">
                <MapPin className="h-8 w-8 text-orange-600" />
              </div>
              <BarChart3 className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Tasa de Ocupación</p>
            <p className="text-3xl font-bold text-gray-900">
              {totalReservations > 0 ? Math.round((activeReservations.length / totalReservations) * 100) : 0}%
            </p>
            <p className="text-xs text-gray-500 mt-2">Canchas ocupadas</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Reservations by Time Slot */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Reservas por Horario
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timeSlotData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="reservas" fill="#22C55E" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Reservations by Court Type */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Reservas por Tipo de Cancha
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={courtTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {courtTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Reservations Table */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Reservas Recientes
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Usuario</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Cancha</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Fecha</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Horario</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Estado</th>
                </tr>
              </thead>
              <tbody>
                {reservations.slice(0, 10).map((reservation) => (
                  <tr key={reservation.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#22C55E] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                          {reservation.userName.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-900">{reservation.userName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-700">{reservation.courtName}</td>
                    <td className="py-4 px-4 text-gray-700">
                      {new Date(reservation.date + "T00:00:00").toLocaleDateString("es-ES")}
                    </td>
                    <td className="py-4 px-4 text-gray-700">{reservation.time}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          reservation.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {reservation.status === "active" ? "Activa" : "Cancelada"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Management Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <MapPin className="h-10 w-10 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Gestión de Canchas</h3>
            <p className="text-blue-100 mb-4">Administra y configura las canchas disponibles</p>
            <button className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              Administrar
            </button>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <Calendar className="h-10 w-10 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Calendario General</h3>
            <p className="text-green-100 mb-4">Vista completa de todas las reservas</p>
            <button className="px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-green-50 transition-colors">
              Ver Calendario
            </button>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <Users className="h-10 w-10 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Gestión de Usuarios</h3>
            <p className="text-purple-100 mb-4">Administra los usuarios del sistema</p>
            <button className="px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
              Administrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
