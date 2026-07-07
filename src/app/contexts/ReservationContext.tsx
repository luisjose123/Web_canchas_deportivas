import { createContext, useContext, useState, ReactNode } from "react";

export interface Reservation {
  id: string;
  userId: string;
  userName: string;
  courtType: string;
  courtName: string;
  date: string;
  time: string;
  status: "active" | "cancelled";
  createdAt: string;
}

interface ReservationContextType {
  reservations: Reservation[];
  addReservation: (reservation: Omit<Reservation, "id" | "createdAt">) => void;
  cancelReservation: (id: string) => void;
  updateReservation: (id: string, data: Partial<Reservation>) => void;
  isTimeSlotAvailable: (courtType: string, date: string, time: string) => boolean;
}

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

// Mock data inicial
const initialReservations: Reservation[] = [
  {
    id: "1",
    userId: "1",
    userName: "Juan Pérez",
    courtType: "futbol",
    courtName: "Cancha de Fútbol 1",
    date: "2026-06-15",
    time: "10:00",
    status: "active",
    createdAt: "2026-06-10T10:00:00Z",
  },
  {
    id: "2",
    userId: "2",
    userName: "María García",
    courtType: "padel",
    courtName: "Cancha de Pádel 1",
    date: "2026-06-15",
    time: "14:00",
    status: "active",
    createdAt: "2026-06-11T14:30:00Z",
  },
  {
    id: "3",
    userId: "3",
    userName: "Carlos López",
    courtType: "basquet",
    courtName: "Cancha de Básquet",
    date: "2026-06-16",
    time: "16:00",
    status: "active",
    createdAt: "2026-06-12T09:00:00Z",
  },
];

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);

  const addReservation = (reservation: Omit<Reservation, "id" | "createdAt">) => {
    const newReservation: Reservation = {
      ...reservation,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setReservations((prev) => [...prev, newReservation]);
  };

  const cancelReservation = (id: string) => {
    setReservations((prev) =>
      prev.map((res) => (res.id === id ? { ...res, status: "cancelled" as const } : res))
    );
  };

  const updateReservation = (id: string, data: Partial<Reservation>) => {
    setReservations((prev) =>
      prev.map((res) => (res.id === id ? { ...res, ...data } : res))
    );
  };

  const isTimeSlotAvailable = (courtType: string, date: string, time: string) => {
    return !reservations.some(
      (res) =>
        res.courtType === courtType &&
        res.date === date &&
        res.time === time &&
        res.status === "active"
    );
  };

  return (
    <ReservationContext.Provider
      value={{
        reservations,
        addReservation,
        cancelReservation,
        updateReservation,
        isTimeSlotAvailable,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservations() {
  const context = useContext(ReservationContext);
  if (context === undefined) {
    throw new Error("useReservations must be used within a ReservationProvider");
  }
  return context;
}
