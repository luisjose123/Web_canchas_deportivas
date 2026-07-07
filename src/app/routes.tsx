import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Horarios } from "./pages/Horarios";
import { Reserva } from "./pages/Reserva";
import { MisReservas } from "./pages/MisReservas";
import { AdminDashboard } from "./pages/AdminDashboard";
import { MainLayout } from "./layouts/MainLayout";
import { AuthLayout } from "./layouts/AuthLayout";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <AuthLayout />,
    children: [{ index: true, Component: Login }],
  },
  {
    path: "/register",
    element: <AuthLayout />,
    children: [{ index: true, Component: Register }],
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, Component: Home },
      { path: "horarios", Component: Horarios },
      { path: "reserva", Component: Reserva },
      { path: "mis-reservas", Component: MisReservas },
      { path: "admin", Component: AdminDashboard },
    ],
  },
]);
