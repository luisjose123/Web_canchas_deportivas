import {
  useState,
  useContext,
  createContext,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { Toaster, toast } from "sonner";
import {
  MapPin,
  Search,
  X,
  ChevronRight,
  ChevronLeft,
  User,
  LogOut,
  Menu,
  Phone,
  Mail,
  Lock,
  CheckCircle,
  Plus,
  Edit2,
  Trash2,
  Download,
  CreditCard,
  Building2,
  BarChart3,
  Users,
  TrendingUp,
  Filter,
  Timer,
  ArrowLeft,
  Shield,
  Settings,
  LayoutDashboard,
  AlertCircle,
  Star,
  Check,
  RefreshCw,
  Clock,
  Eye,
  EyeOff,
  ToggleLeft,
  ToggleRight,
  Layers,
  Tag,
  Home,
} from "lucide-react";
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

// ═══════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════

type Sport = "futbol" | "padel" | "voley" | "basquet" | "multideporte";
type Surface = "sintetico" | "cemento" | "cristal" | "arena" | "parquet";
type CourtStatus = "active" | "inactive" | "blocked";
type SlotStatus = "available" | "occupied" | "maintenance" | "pre-reserved";
type ResStatus = "pending" | "confirmed" | "cancelled";
type PayMethod = "online" | "establecimiento";
type Page =
  | "home"
  | "login"
  | "register"
  | "catalog"
  | "court-detail"
  | "availability"
  | "booking"
  | "confirmation"
  | "dashboard"
  | "history"
  | "profile"
  | "admin"
  | "admin-courts"
  | "admin-reservations"
  | "admin-config";

interface NavParams {
  courtId?: string;
  date?: string;
  time?: string;
  confirmedRes?: Reservation;
}

interface Court {
  id: string;
  name: string;
  sport: Sport;
  surface: Surface;
  description: string;
  dimensions: string;
  covered: boolean;
  district: string;
  address: string;
  priceRegular: number;
  priceHoliday: number;
  images: string[];
  status: CourtStatus;
}

interface AppUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  isAdmin: boolean;
}

interface Reservation {
  id: string;
  code: string;
  userId: string;
  userName: string;
  userEmail: string;
  courtId: string;
  courtName: string;
  sport: Sport;
  date: string;
  time: string;
  price: number;
  paymentMethod: PayMethod;
  status: ResStatus;
  createdAt: string;
}

interface PreRes {
  key: string;
  userId: string;
  expiresAt: number;
}

// ═══════════════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════════════

const SPORT_LABEL: Record<Sport, string> = {
  futbol: "Fútbol",
  padel: "Pádel",
  voley: "Vóley",
  basquet: "Básquet",
  multideporte: "Multideporte",
};

const SPORT_EMOJI: Record<Sport, string> = {
  futbol: "⚽",
  padel: "🎾",
  voley: "🏐",
  basquet: "🏀",
  multideporte: "🏅",
};

const SURFACE_LABEL: Record<Surface, string> = {
  sintetico: "Sintético",
  cemento: "Cemento",
  cristal: "Cristal",
  arena: "Arena",
  parquet: "Parquet",
};

const TIME_SLOTS = [
  "08:00","09:00","10:00","11:00","12:00","13:00",
  "14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00",
];

const MONTHS_ES = [
  "Enero","Febrero","Marzo","Abril","Mayo","Junio",
  "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre",
];

const DAYS_ES = ["Do","Lu","Ma","Mi","Ju","Vi","Sa"];

const MAINTENANCE_SLOTS: Record<string, string[]> = {
  c1: ["13:00"],
  c3: ["12:00"],
  c7: ["11:00"],
};

// ═══════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════

const TODAY = new Date().toISOString().split("T")[0];

const INIT_COURTS: Court[] = [
  {
    id: "c1", name: "Estadio Arena – Fútbol 11", sport: "futbol", surface: "sintetico",
    description: "Cancha profesional de césped sintético para partidos de fútbol 11. Con iluminación LED de última generación, camerinos equipados y estacionamiento gratuito.",
    dimensions: "100m × 60m", covered: true, district: "San Miguel",
    address: "Av. La Marina 2355, San Miguel",
    priceRegular: 90, priceHoliday: 110,
    images: [
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=700&h=420&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=700&h=420&fit=crop&auto=format",
    ],
    status: "active",
  },
  {
    id: "c2", name: "QuickGoal – Fútbol 7", sport: "futbol", surface: "sintetico",
    description: "Cancha de fútbol 7 techada con piso sintético profesional de alta calidad. Ideal para ligas y torneos juveniles en cualquier clima.",
    dimensions: "65m × 45m", covered: true, district: "Los Olivos",
    address: "Jr. Hermilio Valdizán 1200, Los Olivos",
    priceRegular: 60, priceHoliday: 75,
    images: [
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&h=420&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=700&h=420&fit=crop&auto=format",
    ],
    status: "active",
  },
  {
    id: "c3", name: "FutRápido – Fútbol 5", sport: "futbol", surface: "cemento",
    description: "Cancha de fútbol 5 al aire libre con piso de cemento pulido y iluminación nocturna. Perfecta para partidos rápidos entre amigos.",
    dimensions: "40m × 20m", covered: false, district: "San Martín de Porres",
    address: "Av. Universitaria 1875, San Martín de Porres",
    priceRegular: 45, priceHoliday: 55,
    images: [
      "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=700&h=420&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=700&h=420&fit=crop&auto=format",
    ],
    status: "active",
  },
  {
    id: "c4", name: "Pádel Pro – Cancha A", sport: "padel", surface: "cristal",
    description: "Cancha de pádel panorámica con paredes de vidrio templado y arena de cuarzo certificada. Iluminación profesional de alta intensidad para jugar de noche.",
    dimensions: "20m × 10m", covered: true, district: "Miraflores",
    address: "Av. Benavides 1490, Miraflores",
    priceRegular: 50, priceHoliday: 65,
    images: [
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=700&h=420&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1599474924187-334a4ae5ea3c?w=700&h=420&fit=crop&auto=format",
    ],
    status: "active",
  },
  {
    id: "c5", name: "Pádel Club – Cancha B", sport: "padel", surface: "cristal",
    description: "Cancha exterior de pádel con vistas al parque y ventilación natural privilegiada. Ambiente exclusivo y servicio premium.",
    dimensions: "20m × 10m", covered: false, district: "Surco",
    address: "Av. El Polo 670, Surco",
    priceRegular: 45, priceHoliday: 60,
    images: [
      "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=700&h=420&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=420&fit=crop&auto=format",
    ],
    status: "active",
  },
  {
    id: "c6", name: "VóleyPlaya Lima", sport: "voley", surface: "arena",
    description: "Cancha de vóley playa con arena importada de alta calidad. Ideal para entrenar técnica o disfrutar partidos recreativos al aire libre.",
    dimensions: "16m × 8m", covered: false, district: "Miraflores",
    address: "Malecón de la Reserva 610, Miraflores",
    priceRegular: 40, priceHoliday: 50,
    images: [
      "https://images.unsplash.com/photo-1592656094267-764a45160876?w=700&h=420&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=700&h=420&fit=crop&auto=format",
    ],
    status: "active",
  },
  {
    id: "c7", name: "BasketZone – Indoor", sport: "basquet", surface: "parquet",
    description: "Cancha de básquet techada con parquet profesional certificado NBA. Sistema de sonido envolvente y marcador electrónico incluidos.",
    dimensions: "28m × 15m", covered: true, district: "San Isidro",
    address: "Av. Javier Prado Oeste 845, San Isidro",
    priceRegular: 55, priceHoliday: 70,
    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700&h=420&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700&h=420&fit=crop&auto=format",
    ],
    status: "active",
  },
  {
    id: "c8", name: "MultiSports Center", sport: "multideporte", surface: "cemento",
    description: "Cancha multideportiva adaptable para fútbol sala, vóley y básquet. Ideal para colegios, corporativos y eventos deportivos.",
    dimensions: "30m × 18m", covered: false, district: "Pueblo Libre",
    address: "Av. Bolívar 1550, Pueblo Libre",
    priceRegular: 35, priceHoliday: 45,
    images: [
      "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?w=700&h=420&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&h=420&fit=crop&auto=format",
    ],
    status: "active",
  },
];

const INIT_RESERVATIONS: Reservation[] = [
  {
    id: "r1", code: "RES-000001", userId: "u2",
    userName: "Carlos Mendoza", userEmail: "carlos@demo.com",
    courtId: "c1", courtName: "Estadio Arena – Fútbol 11", sport: "futbol",
    date: TODAY, time: "10:00", price: 90,
    paymentMethod: "online", status: "confirmed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "r2", code: "RES-000002", userId: "u2",
    userName: "Carlos Mendoza", userEmail: "carlos@demo.com",
    courtId: "c4", courtName: "Pádel Pro – Cancha A", sport: "padel",
    date: TODAY, time: "14:00", price: 50,
    paymentMethod: "establecimiento", status: "pending",
    createdAt: new Date().toISOString(),
  },
  {
    id: "r3", code: "RES-000003", userId: "u3",
    userName: "Ana Torres", userEmail: "ana@demo.com",
    courtId: "c7", courtName: "BasketZone – Indoor", sport: "basquet",
    date: TODAY, time: "16:00", price: 55,
    paymentMethod: "online", status: "confirmed",
    createdAt: new Date().toISOString(),
  },
];

const INIT_USERS: AppUser[] = [
  { id: "u1", name: "Administrador", email: "admin@reservacanchas.com", phone: "999000001", password: "admin123", isAdmin: true },
  { id: "u2", name: "Carlos Mendoza", email: "carlos@demo.com", phone: "999000002", password: "demo1234", isAdmin: false },
  { id: "u3", name: "Ana Torres", email: "ana@demo.com", phone: "999000003", password: "demo1234", isAdmin: false },
];

// ═══════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════

const fmt = (n: number) => `S/ ${n.toFixed(2)}`;

function fmtDate(d: string) {
  if (!d) return "";
  const [y, m, day] = d.split("-");
  return `${day} ${MONTHS_ES[parseInt(m) - 1]} ${y}`;
}

function isWeekend(d: string) {
  const day = new Date(d + "T12:00:00").getDay();
  return day === 0 || day === 6;
}

function hoursUntil(date: string, time: string) {
  const dt = new Date(`${date}T${time}:00`);
  return (dt.getTime() - Date.now()) / 3600000;
}

let resCounter = 4;
function genCode() {
  return `RES-${String(resCounter++).padStart(6, "0")}`;
}

// ═══════════════════════════════════════════════════
// CONTEXT
// ═══════════════════════════════════════════════════

interface Ctx {
  page: Page;
  params: NavParams;
  go: (p: Page, ps?: NavParams) => void;
  me: AppUser | null;
  users: AppUser[];
  login: (email: string, pass: string) => { ok: boolean; err?: string };
  register: (name: string, email: string, phone: string, pass: string) => { ok: boolean; err?: string };
  logout: () => void;
  updateMe: (d: Partial<AppUser>) => void;
  courts: Court[];
  addCourt: (c: Omit<Court, "id">) => void;
  updateCourt: (id: string, d: Partial<Court>) => void;
  reservations: Reservation[];
  addReservation: (d: Omit<Reservation, "id" | "code" | "createdAt">) => Reservation;
  cancelReservation: (id: string) => { ok: boolean; err?: string };
  preReservations: PreRes[];
  preReserve: (courtId: string, date: string, time: string) => void;
  releasePreRes: (courtId: string, date: string, time: string) => void;
  slotStatus: (courtId: string, date: string, time: string) => SlotStatus;
}

const AppCtx = createContext<Ctx | null>(null);

function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error("AppCtx missing");
  return c;
}

function AppProvider({ children }: { children: React.ReactNode }) {
  const [page, setPage] = useState<Page>("home");
  const [params, setParams] = useState<NavParams>({});
  const [me, setMe] = useState<AppUser | null>(null);
  const [users, setUsers] = useState<AppUser[]>(INIT_USERS);
  const [courts, setCourts] = useState<Court[]>(INIT_COURTS);
  const [reservations, setReservations] = useState<Reservation[]>(INIT_RESERVATIONS);
  const [preReservations, setPreReservations] = useState<PreRes[]>([]);

  useEffect(() => {
    const iv = setInterval(() => {
      const now = Date.now();
      setPreReservations(prev => prev.filter(p => p.expiresAt > now));
    }, 5000);
    return () => clearInterval(iv);
  }, []);

  const go = useCallback((p: Page, ps: NavParams = {}) => {
    setPage(p);
    setParams(ps);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const login = useCallback((email: string, pass: string): { ok: boolean; err?: string } => {
    const u = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (!u) return { ok: false, err: "Correo no registrado." };
    if (u.password !== pass) return { ok: false, err: "Contraseña incorrecta." };
    setMe(u);
    return { ok: true };
  }, [users]);

  const register = useCallback((name: string, email: string, phone: string, pass: string): { ok: boolean; err?: string } => {
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase().trim())) {
      return { ok: false, err: "El correo ya está registrado." };
    }
    const newUser: AppUser = { id: `u${Date.now()}`, name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), password: pass, isAdmin: false };
    setUsers(prev => [...prev, newUser]);
    setMe(newUser);
    return { ok: true };
  }, [users]);

  const logout = useCallback(() => { setMe(null); setPage("home"); setParams({}); }, []);

  const updateMe = useCallback((d: Partial<AppUser>) => {
    setMe(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...d };
      setUsers(us => us.map(u => u.id === prev.id ? updated : u));
      return updated;
    });
  }, []);

  const addCourt = useCallback((c: Omit<Court, "id">) => {
    setCourts(prev => [...prev, { ...c, id: `c${Date.now()}` }]);
  }, []);

  const updateCourt = useCallback((id: string, d: Partial<Court>) => {
    setCourts(prev => prev.map(c => c.id === id ? { ...c, ...d } : c));
  }, []);

  const addReservation = useCallback((d: Omit<Reservation, "id" | "code" | "createdAt">): Reservation => {
    const r: Reservation = { ...d, id: `r${Date.now()}`, code: genCode(), createdAt: new Date().toISOString() };
    setReservations(prev => [...prev, r]);
    return r;
  }, []);

  const cancelReservation = useCallback((id: string): { ok: boolean; err?: string } => {
    const r = reservations.find(r => r.id === id);
    if (!r) return { ok: false, err: "Reserva no encontrada." };
    if (r.status === "cancelled") return { ok: false, err: "Ya fue cancelada." };
    if (hoursUntil(r.date, r.time) < 24) return { ok: false, err: "Solo puede cancelar con más de 24 horas de anticipación." };
    setReservations(prev => prev.map(res => res.id === id ? { ...res, status: "cancelled" as ResStatus } : res));
    return { ok: true };
  }, [reservations]);

  const preReserve = useCallback((courtId: string, date: string, time: string) => {
    const key = `${courtId}|${date}|${time}`;
    setPreReservations(prev => [...prev.filter(p => p.key !== key), { key, userId: me?.id ?? "", expiresAt: Date.now() + 5 * 60 * 1000 }]);
  }, [me]);

  const releasePreRes = useCallback((courtId: string, date: string, time: string) => {
    setPreReservations(prev => prev.filter(p => p.key !== `${courtId}|${date}|${time}`));
  }, []);

  const slotStatus = useCallback((courtId: string, date: string, time: string): SlotStatus => {
    if (MAINTENANCE_SLOTS[courtId]?.includes(time)) return "maintenance";
    if (preReservations.some(p => p.key === `${courtId}|${date}|${time}`)) return "pre-reserved";
    if (reservations.some(r => r.courtId === courtId && r.date === date && r.time === time && r.status !== "cancelled")) return "occupied";
    return "available";
  }, [reservations, preReservations]);

  const ctx: Ctx = {
    page, params, go,
    me, users, login, register, logout, updateMe,
    courts, addCourt, updateCourt,
    reservations, addReservation, cancelReservation,
    preReservations, preReserve, releasePreRes,
    slotStatus,
  };

  return <AppCtx.Provider value={ctx}>{children}</AppCtx.Provider>;
}

// ═══════════════════════════════════════════════════
// SHARED UI COMPONENTS
// ═══════════════════════════════════════════════════

type AnyStatus = ResStatus | SlotStatus | CourtStatus;
function StatusBadge({ status }: { status: AnyStatus }) {
  const map: Record<AnyStatus, { label: string; cls: string }> = {
    confirmed: { label: "Confirmada", cls: "bg-green-100 text-green-700" },
    pending: { label: "Pendiente", cls: "bg-yellow-100 text-yellow-700" },
    cancelled: { label: "Cancelada", cls: "bg-red-100 text-red-700" },
    available: { label: "Disponible", cls: "bg-green-100 text-green-700" },
    occupied: { label: "Ocupado", cls: "bg-red-100 text-red-700" },
    maintenance: { label: "Mantenimiento", cls: "bg-yellow-100 text-yellow-700" },
    "pre-reserved": { label: "Pre-reservado", cls: "bg-blue-100 text-blue-700" },
    active: { label: "Activa", cls: "bg-green-100 text-green-700" },
    inactive: { label: "Inactiva", cls: "bg-gray-100 text-gray-500" },
    blocked: { label: "Bloqueada", cls: "bg-red-100 text-red-700" },
  };
  const { label, cls } = map[status] ?? { label: status, cls: "bg-gray-100 text-gray-500" };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${cls}`}>{label}</span>;
}

function MiniCalendar({ value, onChange }: { value: string; onChange: (d: string) => void }) {
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];
  const initYear = value ? parseInt(value.split("-")[0]) : today.getFullYear();
  const initMonth = value ? parseInt(value.split("-")[1]) - 1 : today.getMonth();
  const [vy, setVy] = useState(initYear);
  const [vm, setVm] = useState(initMonth);

  const prevMonth = () => { if (vm === 0) { setVm(11); setVy(y => y - 1); } else setVm(m => m - 1); };
  const nextMonth = () => { if (vm === 11) { setVm(0); setVy(y => y + 1); } else setVm(m => m + 1); };

  const daysInMonth = new Date(vy, vm + 1, 0).getDate();
  const firstDay = new Date(vy, vm, 1).getDay();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 select-none shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>
        <span className="font-semibold text-gray-800 text-sm">{MONTHS_ES[vm]} {vy}</span>
        <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
          <ChevronRight className="w-4 h-4 text-gray-600" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_ES.map(d => <div key={d} className="text-center text-xs font-medium text-gray-400 py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const ds = `${vy}-${String(vm + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const sel = ds === value;
          const isToday = ds === todayStr;
          const isPast = ds < todayStr;
          return (
            <button key={ds} disabled={isPast} onClick={() => onChange(ds)}
              className={`h-8 w-full flex items-center justify-center text-xs rounded-lg transition-colors
                ${isPast ? "text-gray-300 cursor-not-allowed" : "cursor-pointer hover:bg-green-50"}
                ${sel ? "bg-green-500 text-white font-bold hover:bg-green-600" : ""}
                ${isToday && !sel ? "ring-1 ring-green-400 font-bold text-green-600" : ""}
                ${!sel && !isPast ? "text-gray-700" : ""}`}>
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CountdownTimer({ expiresAt, onExpire }: { expiresAt: number; onExpire: () => void }) {
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;
  const [remaining, setRemaining] = useState(Math.max(0, Math.floor((expiresAt - Date.now()) / 1000)));

  useEffect(() => {
    if (remaining <= 0) { onExpireRef.current(); return; }
    const t = setTimeout(() => setRemaining(r => Math.max(0, r - 1)), 1000);
    return () => clearTimeout(t);
  }, [remaining]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const urgent = remaining < 60;

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold font-mono ${urgent ? "bg-red-50 text-red-600" : "bg-orange-50 text-orange-600"}`}>
      <Timer className="w-4 h-4" />
      {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
    </div>
  );
}

function CourtCard({ court, onAvailability, onBook }: { court: Court; onAvailability: () => void; onBook: () => void }) {
  const { go } = useApp();
  const [imgIdx, setImgIdx] = useState(0);
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all hover:-translate-y-0.5 flex flex-col">
      <div className="relative h-48 bg-gray-100 overflow-hidden cursor-pointer" onClick={() => go("court-detail", { courtId: court.id })}>
        {!imgErr ? (
          <img src={court.images[imgIdx] ?? ""} alt={court.name} onError={() => setImgErr(true)} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-green-50 to-emerald-100">
            {SPORT_EMOJI[court.sport]}
          </div>
        )}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-gray-700">
          {SPORT_EMOJI[court.sport]} {SPORT_LABEL[court.sport]}
        </div>
        {court.covered && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold">Techada</div>
        )}
        {court.images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {court.images.map((_, i) => (
              <button key={i} onClick={e => { e.stopPropagation(); setImgIdx(i); setImgErr(false); }}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${i === imgIdx ? "bg-white" : "bg-white/50"}`} />
            ))}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 mb-1 leading-snug font-display">{court.name}</h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed">{court.description}</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{court.district}</span>
          <span>{court.dimensions}</span>
          <span>{SURFACE_LABEL[court.surface]}</span>
        </div>
        <div className="flex items-end justify-between mb-4 mt-auto">
          <div>
            <p className="text-xs text-gray-400">Precio regular</p>
            <p className="font-bold text-green-600 text-xl font-display">{fmt(court.priceRegular)}<span className="text-xs text-gray-400 font-normal">/hora</span></p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Festivos</p>
            <p className="font-semibold text-gray-600 text-sm">{fmt(court.priceHoliday)}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={onAvailability} className="flex-1 px-3 py-2 border border-green-500 text-green-600 text-sm font-semibold rounded-xl hover:bg-green-50 transition-colors">Disponibilidad</button>
          <button onClick={onBook} className="flex-1 px-3 py-2 bg-green-500 text-white text-sm font-semibold rounded-xl hover:bg-green-600 transition-colors shadow-sm">Reservar</button>
        </div>
      </div>
    </div>
  );
}

function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 font-display">{title}</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{msg}</p>;
}

function InputField({ label, type = "text", value, onChange, placeholder, error, hint }: {
  label: string; type?: string; value: string; onChange: (v: string) => void;
  placeholder?: string; error?: string; hint?: string;
}) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={isPass && show ? "text" : type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-3.5 py-2.5 bg-gray-50 border rounded-xl text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent
            ${error ? "border-red-300 bg-red-50" : "border-gray-200 hover:border-gray-300"}`}
        />
        {isPass && (
          <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {hint && !error && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
      <FieldError msg={error} />
    </div>
  );
}

// ═══════════════════════════════════════════════════
// NAVBAR
// ═══════════════════════════════════════════════════

function Navbar() {
  const { me, logout, go, page } = useApp();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); setOpen(false); toast.success("Sesión cerrada correctamente."); };
  const nav = (p: Page) => { go(p); setOpen(false); };

  const links = me?.isAdmin
    ? [{ l: "Dashboard", p: "admin" as Page }, { l: "Canchas", p: "admin-courts" as Page }, { l: "Reservas", p: "admin-reservations" as Page }, { l: "Config", p: "admin-config" as Page }]
    : me
    ? [{ l: "Inicio", p: "home" as Page }, { l: "Canchas", p: "catalog" as Page }, { l: "Mis Reservas", p: "dashboard" as Page }, { l: "Historial", p: "history" as Page }]
    : [{ l: "Inicio", p: "home" as Page }, { l: "Canchas", p: "catalog" as Page }];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => go("home")} className="flex items-center gap-2 font-bold text-lg font-display">
            <div className="w-8 h-8 bg-green-500 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-sm">RC</div>
            <span className="hidden sm:block text-gray-900">ReservaCanchas</span>
          </button>

          <div className="hidden md:flex items-center gap-0.5">
            {links.map(({ l, p }) => (
              <button key={p} onClick={() => go(p)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${page === p ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}>
                {l}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            {me ? (
              <>
                <button onClick={() => go("profile")} className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-xs">
                    {me.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-24 truncate font-semibold">{me.name.split(" ")[0]}</span>
                  {me.isAdmin && <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-semibold">Admin</span>}
                </button>
                <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut className="w-4 h-4" />Salir
                </button>
              </>
            ) : (
              <>
                <button onClick={() => go("login")} className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-green-600 transition-colors">Ingresar</button>
                <button onClick={() => go("register")} className="px-4 py-2 text-sm font-semibold bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors shadow-sm">Registrarse</button>
              </>
            )}
          </div>

          <button onClick={() => setOpen(o => !o)} className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-0.5">
          {links.map(({ l, p }) => (
            <button key={p} onClick={() => nav(p)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${page === p ? "bg-green-50 text-green-700" : "text-gray-700 hover:bg-gray-50"}`}>
              {l}
            </button>
          ))}
          <div className="pt-2 border-t border-gray-100">
            {me ? (
              <>
                <button onClick={() => nav("profile")} className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-gray-50">Mi Perfil</button>
                <button onClick={handleLogout} className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-red-600 hover:bg-red-50">Cerrar sesión</button>
              </>
            ) : (
              <>
                <button onClick={() => nav("login")} className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-gray-50 font-semibold">Ingresar</button>
                <button onClick={() => nav("register")} className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-green-600 hover:bg-green-50 font-semibold">Registrarse</button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

// ═══════════════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════════════

function Footer() {
  const { go } = useApp();
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-3 font-display">
              <div className="w-8 h-8 bg-green-500 rounded-xl flex items-center justify-center text-white text-xs font-bold">RC</div>
              ReservaCanchas
            </div>
            <p className="text-sm leading-relaxed">La plataforma líder en Lima para reserva de canchas deportivas. Fútbol, pádel, vóley y básquet al alcance de un clic.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 font-display">Navegación</h4>
            <ul className="space-y-2 text-sm">
              {(["home","catalog","login","register"] as Page[]).map(p => (
                <li key={p}><button onClick={() => go(p)} className="hover:text-green-400 transition-colors capitalize">{p === "home" ? "Inicio" : p === "catalog" ? "Canchas" : p === "login" ? "Ingresar" : "Registrarse"}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 font-display">Contacto</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-green-500" />+51 1 234-5678</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-green-500" />info@reservacanchas.pe</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-green-500" />Lima, Perú 🇵🇪</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
          © 2026 ReservaCanchas. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════
// HOME PAGE
// ═══════════════════════════════════════════════════

function HomePage() {
  const { courts, go } = useApp();
  const [search, setSearch] = useState("");
  const [sport, setSport] = useState("");

  const featured = courts.filter(c => c.status === "active").slice(0, 4);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    go("catalog");
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-500 to-emerald-400 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">⚽</div>
          <div className="absolute top-20 right-20 text-7xl">🎾</div>
          <div className="absolute bottom-10 left-1/3 text-8xl">🏀</div>
          <div className="absolute bottom-20 right-10 text-6xl">🏐</div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <Star className="w-4 h-4" /> La plataforma #1 en Lima
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 font-display">
              Reserva tu cancha deportiva en minutos
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Más de 8 canchas en Lima disponibles 24/7. Sin llamadas, sin esperas. Fútbol, pádel, vóley y básquet.
            </p>
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Buscar cancha o deporte..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-gray-900 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-white/50 shadow-sm"
                />
              </div>
              <select
                value={sport}
                onChange={e => setSport(e.target.value)}
                className="px-4 py-3 rounded-xl text-gray-900 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-white/50 shadow-sm"
              >
                <option value="">Todos los deportes</option>
                {(Object.keys(SPORT_LABEL) as Sport[]).map(s => <option key={s} value={s}>{SPORT_EMOJI[s]} {SPORT_LABEL[s]}</option>)}
              </select>
              <button type="submit" className="px-6 py-3 bg-white text-green-600 font-bold rounded-xl hover:bg-green-50 transition-colors shadow-sm">
                Buscar
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { v: "8+", l: "Canchas disponibles" },
              { v: "6", l: "Distritos de Lima" },
              { v: "14", l: "Horarios por día" },
              { v: "24/7", l: "Disponibilidad" },
            ].map(({ v, l }) => (
              <div key={l}>
                <p className="text-3xl font-extrabold text-green-600 font-display">{v}</p>
                <p className="text-sm text-gray-500 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports filter pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-gray-900 font-display">Canchas destacadas</h2>
          <button onClick={() => go("catalog")} className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">Ver todas <ChevronRight className="w-4 h-4" /></button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map(c => (
            <CourtCard key={c.id} court={c}
              onAvailability={() => go("availability", { courtId: c.id })}
              onBook={() => go("booking", { courtId: c.id })} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 border-y border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-gray-900 font-display text-center mb-12">¿Cómo funciona?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { n: "1", t: "Elige tu cancha", d: "Explora nuestro catálogo de canchas deportivas en Lima. Filtra por deporte, distrito y precio.", e: "🔍" },
              { n: "2", t: "Selecciona horario", d: "Consulta la disponibilidad en tiempo real y elige el horario que mejor se adapte a ti.", e: "📅" },
              { n: "3", t: "¡Listo para jugar!", d: "Confirma tu reserva y recibe tu código. Paga online o en el establecimiento.", e: "🎉" },
            ].map(({ n, t, d, e }) => (
              <div key={n} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-sm">
                  {e}
                </div>
                <div className="text-xs font-bold text-green-600 mb-2">PASO {n}</div>
                <h3 className="font-bold text-gray-900 mb-2 font-display">{t}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4 font-display">¿Listo para reservar?</h2>
        <p className="text-gray-500 mb-8">Más de 200 reservas realizadas este mes. Únete a la comunidad deportiva de Lima.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => go("catalog")} className="px-8 py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors shadow-sm">
            Ver canchas disponibles
          </button>
          <button onClick={() => go("register")} className="px-8 py-3 border border-green-500 text-green-600 font-bold rounded-xl hover:bg-green-50 transition-colors">
            Crear cuenta gratis
          </button>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// LOGIN PAGE
// ═══════════════════════════════════════════════════

function LoginPage() {
  const { login, go } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});

  function validate() {
    const e: typeof errors = {};
    if (!email.trim()) e.email = "El correo es obligatorio.";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Ingresa un correo válido.";
    if (!password) e.password = "La contraseña es obligatoria.";
    return e;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    const res = login(email, password);
    if (res.ok) {
      toast.success("¡Bienvenido de vuelta!");
      go("home");
    } else {
      setErrors({ general: res.err });
      toast.error(res.err ?? "Error al iniciar sesión.");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-green-500 rounded-2xl shadow-lg mb-4">
            <span className="text-2xl font-bold text-white font-display">RC</span>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 font-display">Ingresar a ReservaCanchas</h1>
          <p className="text-gray-500 text-sm mt-1">Accede a tu cuenta para gestionar tus reservas</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {errors.general && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />{errors.general}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <InputField label="Correo electrónico" type="email" value={email} onChange={setEmail} placeholder="tu@correo.com" error={errors.email} />
            <InputField label="Contraseña" type="password" value={password} onChange={setPassword} placeholder="••••••••" error={errors.password} />
            <button type="submit" className="w-full py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors shadow-sm mt-2">
              Ingresar
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center mb-3 font-semibold">CUENTAS DE DEMO</p>
            <div className="space-y-2">
              <div className="p-2.5 bg-gray-50 rounded-xl text-xs text-gray-600 flex justify-between items-center">
                <span>👤 Usuario: carlos@demo.com</span>
                <button onClick={() => { setEmail("carlos@demo.com"); setPassword("demo1234"); setErrors({}); }} className="text-green-600 font-semibold hover:underline">Usar</button>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-xl text-xs text-gray-600 flex justify-between items-center">
                <span>🛡️ Admin: admin@reservacanchas.com</span>
                <button onClick={() => { setEmail("admin@reservacanchas.com"); setPassword("admin123"); setErrors({}); }} className="text-green-600 font-semibold hover:underline">Usar</button>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          ¿No tienes cuenta?{" "}
          <button onClick={() => go("register")} className="text-green-600 font-bold hover:underline">Registrarse gratis</button>
        </p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// REGISTER PAGE
// ═══════════════════════════════════════════════════

function RegisterPage() {
  const { register, go } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "El nombre es obligatorio.";
    if (!email.trim()) e.email = "El correo es obligatorio.";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Correo inválido.";
    if (!phone.trim()) e.phone = "El teléfono es obligatorio.";
    if (!password) e.password = "La contraseña es obligatoria.";
    else if (password.length < 8) e.password = "Mínimo 8 caracteres.";
    if (confirm !== password) e.confirm = "Las contraseñas no coinciden.";
    return e;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    const res = register(name, email, phone, password);
    if (res.ok) {
      toast.success("¡Cuenta creada exitosamente! Bienvenido.");
      go("home");
    } else {
      setErrors({ email: res.err });
      toast.error(res.err ?? "Error al registrarse.");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-green-500 rounded-2xl shadow-lg mb-4">
            <span className="text-2xl font-bold text-white font-display">RC</span>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 font-display">Crear cuenta</h1>
          <p className="text-gray-500 text-sm mt-1">Regístrate gratis y empieza a reservar</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <InputField label="Nombre completo" value={name} onChange={setName} placeholder="Carlos Mendoza" error={errors.name} />
            <InputField label="Correo electrónico" type="email" value={email} onChange={setEmail} placeholder="tu@correo.com" error={errors.email} />
            <InputField label="Teléfono" type="tel" value={phone} onChange={setPhone} placeholder="999 888 777" error={errors.phone} />
            <InputField label="Contraseña" type="password" value={password} onChange={setPassword} placeholder="Mínimo 8 caracteres" error={errors.password} hint="Mínimo 8 caracteres." />
            <InputField label="Confirmar contraseña" type="password" value={confirm} onChange={setConfirm} placeholder="Repite tu contraseña" error={errors.confirm} />
            <button type="submit" className="w-full py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors shadow-sm">
              Crear cuenta
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          ¿Ya tienes cuenta?{" "}
          <button onClick={() => go("login")} className="text-green-600 font-bold hover:underline">Ingresar</button>
        </p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// CATALOG PAGE
// ═══════════════════════════════════════════════════

function CatalogPage() {
  const { courts, go } = useApp();
  const [search, setSearch] = useState("");
  const [sport, setSport] = useState("");
  const [district, setDistrict] = useState("");
  const [minP, setMinP] = useState("");
  const [maxP, setMaxP] = useState("");
  const [surface, setSurface] = useState("");
  const [covered, setCovered] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const districts = useMemo(() => [...new Set(courts.map(c => c.district))].sort(), [courts]);
  const surfaces = useMemo(() => [...new Set(courts.map(c => c.surface))], [courts]);

  const filtered = useMemo(() => {
    return courts.filter(c => {
      if (c.status === "inactive") return false;
      const q = search.toLowerCase();
      if (q && !c.name.toLowerCase().includes(q) && !c.district.toLowerCase().includes(q) && !c.description.toLowerCase().includes(q)) return false;
      if (sport && c.sport !== sport) return false;
      if (district && c.district !== district) return false;
      if (surface && c.surface !== surface) return false;
      if (covered === "si" && !c.covered) return false;
      if (covered === "no" && c.covered) return false;
      if (minP && c.priceRegular < parseFloat(minP)) return false;
      if (maxP && c.priceRegular > parseFloat(maxP)) return false;
      return true;
    });
  }, [courts, search, sport, district, surface, covered, minP, maxP]);

  const activeFilters = [sport, district, surface, covered, minP, maxP].filter(Boolean).length;

  function clearFilters() {
    setSport(""); setDistrict(""); setSurface(""); setCovered(""); setMinP(""); setMaxP("");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 font-display">Catálogo de canchas</h1>
          <p className="text-sm text-gray-500 mt-0.5">{filtered.length} canchas disponibles en Lima</p>
        </div>
      </div>

      {/* Search + filter bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6 shadow-sm">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por nombre, deporte o distrito..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
            />
          </div>
          <button onClick={() => setShowFilters(f => !f)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${showFilters || activeFilters > 0 ? "bg-green-50 border-green-300 text-green-700" : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"}`}>
            <Filter className="w-4 h-4" />
            Filtros
            {activeFilters > 0 && <span className="w-5 h-5 bg-green-500 text-white rounded-full text-xs flex items-center justify-center">{activeFilters}</span>}
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Deporte</label>
              <select value={sport} onChange={e => setSport(e.target.value)} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="">Todos</option>
                {(Object.keys(SPORT_LABEL) as Sport[]).map(s => <option key={s} value={s}>{SPORT_LABEL[s]}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Distrito</label>
              <select value={district} onChange={e => setDistrict(e.target.value)} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="">Todos</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Superficie</label>
              <select value={surface} onChange={e => setSurface(e.target.value)} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="">Todas</option>
                {surfaces.map(s => <option key={s} value={s}>{SURFACE_LABEL[s]}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Tipo</label>
              <select value={covered} onChange={e => setCovered(e.target.value)} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="">Todas</option>
                <option value="si">Techada</option>
                <option value="no">Abierta</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Precio mín.</label>
              <input type="number" value={minP} onChange={e => setMinP(e.target.value)} placeholder="S/ 0" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Precio máx.</label>
              <input type="number" value={maxP} onChange={e => setMaxP(e.target.value)} placeholder="S/ 999" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
            {activeFilters > 0 && (
              <div className="col-span-full flex justify-end">
                <button onClick={clearFilters} className="flex items-center gap-1.5 text-xs text-red-500 font-semibold hover:text-red-700 transition-colors">
                  <X className="w-3 h-3" />Limpiar filtros
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🏟️</p>
          <p className="text-gray-500 font-semibold">No se encontraron canchas con los filtros seleccionados.</p>
          <button onClick={clearFilters} className="mt-4 text-sm text-green-600 font-semibold hover:underline">Limpiar filtros</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(c => (
            <CourtCard key={c.id} court={c}
              onAvailability={() => go("availability", { courtId: c.id })}
              onBook={() => go("booking", { courtId: c.id })} />
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// COURT DETAIL PAGE
// ═══════════════════════════════════════════════════

function CourtDetailPage() {
  const { courts, go, params } = useApp();
  const court = courts.find(c => c.id === params.courtId);
  const [imgIdx, setImgIdx] = useState(0);
  const [imgErr, setImgErr] = useState(false);

  if (!court) return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <p className="text-5xl mb-4">🏟️</p>
      <p className="text-gray-500 font-semibold">Cancha no encontrada.</p>
      <button onClick={() => go("catalog")} className="mt-4 text-green-600 font-semibold hover:underline">Volver al catálogo</button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => go("catalog")} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />Volver al catálogo
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gallery */}
        <div>
          <div className="relative h-72 md:h-96 bg-gray-100 rounded-2xl overflow-hidden mb-3">
            {!imgErr ? (
              <img src={court.images[imgIdx]} alt={court.name} onError={() => setImgErr(true)} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-7xl bg-gradient-to-br from-green-50 to-emerald-100">
                {SPORT_EMOJI[court.sport]}
              </div>
            )}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-gray-700">
              {SPORT_EMOJI[court.sport]} {SPORT_LABEL[court.sport]}
            </div>
            {court.covered && (
              <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">Techada</div>
            )}
            <StatusBadge status={court.status} />
          </div>
          {court.images.length > 1 && (
            <div className="flex gap-2">
              {court.images.map((img, i) => (
                <button key={i} onClick={() => { setImgIdx(i); setImgErr(false); }}
                  className={`h-16 w-24 rounded-xl overflow-hidden border-2 transition-colors ${i === imgIdx ? "border-green-500" : "border-gray-200"}`}>
                  <img src={img} alt={`Vista ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2 font-display">{court.name}</h1>
          <p className="text-gray-500 mb-5 leading-relaxed">{court.description}</p>

          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { l: "Dimensiones", v: court.dimensions },
              { l: "Superficie", v: SURFACE_LABEL[court.surface] },
              { l: "Tipo", v: court.covered ? "Techada" : "Abierta" },
              { l: "Deporte", v: `${SPORT_EMOJI[court.sport]} ${SPORT_LABEL[court.sport]}` },
              { l: "Distrito", v: court.district },
              { l: "Dirección", v: court.address },
            ].map(({ l, v }) => (
              <div key={l} className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 font-semibold mb-0.5">{l}</p>
                <p className="text-sm font-semibold text-gray-700">{v}</p>
              </div>
            ))}
          </div>

          <div className="bg-green-50 rounded-2xl p-4 mb-5 border border-green-100">
            <p className="text-xs font-bold text-green-700 mb-3">PRECIOS (PEN)</p>
            <div className="flex gap-6">
              <div>
                <p className="text-xs text-gray-500">Precio regular</p>
                <p className="text-3xl font-extrabold text-green-600 font-display">{fmt(court.priceRegular)}</p>
                <p className="text-xs text-gray-400">por hora</p>
              </div>
              <div className="border-l border-green-200 pl-6">
                <p className="text-xs text-gray-500">Precio festivo</p>
                <p className="text-2xl font-bold text-gray-700 font-display">{fmt(court.priceHoliday)}</p>
                <p className="text-xs text-gray-400">fines de semana y feriados</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => go("availability", { courtId: court.id })}
              className="flex-1 py-3 border border-green-500 text-green-600 font-bold rounded-xl hover:bg-green-50 transition-colors">
              Ver disponibilidad
            </button>
            <button onClick={() => go("booking", { courtId: court.id })}
              className="flex-1 py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors shadow-sm">
              Reservar ahora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// AVAILABILITY PAGE
// ═══════════════════════════════════════════════════

function AvailabilityPage() {
  const { courts, go, params, slotStatus } = useApp();
  const court = courts.find(c => c.id === params.courtId);
  const [selectedDate, setSelectedDate] = useState(params.date ?? TODAY);

  if (!court) return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <p className="text-gray-500 font-semibold">Selecciona una cancha del catálogo.</p>
      <button onClick={() => go("catalog")} className="mt-4 text-green-600 font-semibold hover:underline">Ver catálogo</button>
    </div>
  );

  const weekend = isWeekend(selectedDate);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => go("court-detail", { courtId: court.id })} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="w-4 h-4" />Volver a la cancha
      </button>
      <div className="flex items-center gap-3 mb-6">
        <div className="text-2xl">{SPORT_EMOJI[court.sport]}</div>
        <div>
          <h1 className="text-xl font-extrabold text-gray-900 font-display">{court.name}</h1>
          <p className="text-sm text-gray-500">Disponibilidad — Precio: {fmt(weekend ? court.priceHoliday : court.priceRegular)}/hora{weekend ? " (festivo)" : ""}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Calendar */}
        <div>
          <p className="text-sm font-bold text-gray-700 mb-3">Selecciona una fecha</p>
          <MiniCalendar value={selectedDate} onChange={setSelectedDate} />
          {selectedDate && (
            <div className="mt-3 p-3 bg-green-50 rounded-xl text-sm text-green-700 font-semibold">
              📅 {fmtDate(selectedDate)}
            </div>
          )}
          {/* Legend */}
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { color: "bg-green-100 border-green-300 text-green-700", label: "Disponible" },
              { color: "bg-red-100 border-red-300 text-red-600", label: "Ocupado" },
              { color: "bg-yellow-100 border-yellow-300 text-yellow-700", label: "Mantenimiento" },
              { color: "bg-blue-100 border-blue-300 text-blue-600", label: "Pre-reservado" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className={`w-4 h-4 rounded border ${color}`} />
                <span className="text-xs text-gray-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slots */}
        <div>
          <p className="text-sm font-bold text-gray-700 mb-3">Horarios disponibles</p>
          <div className="grid grid-cols-2 gap-2">
            {TIME_SLOTS.map(time => {
              const st = selectedDate ? slotStatus(court.id, selectedDate, time) : "available";
              const colors: Record<SlotStatus, string> = {
                available: "bg-green-50 border-green-200 text-green-700 hover:bg-green-100 cursor-pointer",
                occupied: "bg-red-50 border-red-200 text-red-500 cursor-not-allowed opacity-70",
                maintenance: "bg-yellow-50 border-yellow-200 text-yellow-600 cursor-not-allowed opacity-70",
                "pre-reserved": "bg-blue-50 border-blue-200 text-blue-600 cursor-not-allowed opacity-70",
              };
              const icons: Record<SlotStatus, string> = { available: "✓", occupied: "✗", maintenance: "⚙", "pre-reserved": "⏳" };
              return (
                <button key={time} disabled={st !== "available"} onClick={() => go("booking", { courtId: court.id, date: selectedDate, time })}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${colors[st]}`}>
                  <span>{time}</span>
                  <span className="text-xs">{icons[st]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// BOOKING PAGE (3-step wizard)
// ═══════════════════════════════════════════════════

function BookingPage() {
  const { courts, me, go, params, slotStatus, preReserve, releasePreRes, addReservation } = useApp();
  const court = courts.find(c => c.id === params.courtId);

  const [step, setStep] = useState(params.date && params.time ? 2 : 1);
  const [selectedDate, setSelectedDate] = useState(params.date ?? "");
  const [selectedTime, setSelectedTime] = useState(params.time ?? "");
  const [payMethod, setPayMethod] = useState<PayMethod>("online");
  const [preResAt, setPreResAt] = useState<number | null>(null);

  if (!court) return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <p className="text-gray-500">Selecciona una cancha primero.</p>
      <button onClick={() => go("catalog")} className="mt-4 text-green-600 font-semibold hover:underline">Ver catálogo</button>
    </div>
  );

  if (!me) return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <p className="text-2xl mb-4">🔒</p>
      <p className="text-gray-700 font-semibold">Debes ingresar para hacer una reserva.</p>
      <button onClick={() => go("login")} className="mt-4 px-6 py-2.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600">Ingresar</button>
    </div>
  );

  const weekend = selectedDate ? isWeekend(selectedDate) : false;
  const price = weekend ? court.priceHoliday : court.priceRegular;

  function handleSelectSlot(date: string, time: string) {
    if (preResAt && selectedDate && selectedTime) {
      releasePreRes(court.id, selectedDate, selectedTime);
    }
    const st = slotStatus(court.id, date, time);
    if (st !== "available") {
      toast.error("Este horario no está disponible.");
      return;
    }
    setSelectedDate(date);
    setSelectedTime(time);
    preReserve(court.id, date, time);
    setPreResAt(Date.now() + 5 * 60 * 1000);
    setStep(2);
    toast.info("Horario pre-reservado. Tienes 5 minutos para confirmar.");
  }

  function handleExpire() {
    if (selectedDate && selectedTime) releasePreRes(court.id, selectedDate, selectedTime);
    setPreResAt(null);
    setSelectedDate("");
    setSelectedTime("");
    setStep(1);
    toast.warning("El tiempo se agotó. El horario fue liberado.");
  }

  function handleConfirm() {
    if (!selectedDate || !selectedTime) {
      toast.error("Selecciona fecha y horario.");
      return;
    }
    const res = addReservation({
      userId: me.id, userName: me.name, userEmail: me.email,
      courtId: court.id, courtName: court.name, sport: court.sport,
      date: selectedDate, time: selectedTime, price,
      paymentMethod: payMethod,
      status: payMethod === "online" ? "confirmed" : "pending",
    });
    releasePreRes(court.id, selectedDate, selectedTime);
    toast.success(`¡Reserva confirmada! Código: ${res.code}`);
    go("confirmation", { confirmedRes: res });
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => go("court-detail", { courtId: court.id })} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="w-4 h-4" />Volver
      </button>

      <h1 className="text-2xl font-extrabold text-gray-900 font-display mb-2">Reservar cancha</h1>

      {/* Court info bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6 shadow-sm flex items-center gap-4">
        <div className="text-3xl">{SPORT_EMOJI[court.sport]}</div>
        <div className="flex-1">
          <p className="font-bold text-gray-900">{court.name}</p>
          <p className="text-sm text-gray-500 flex items-center gap-1"><MapPin className="w-3 h-3" />{court.address}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Precio/hora</p>
          <p className="text-xl font-extrabold text-green-600 font-display">{fmt(price)}</p>
        </div>
      </div>

      {/* Steps indicator */}
      <div className="flex items-center gap-2 mb-6">
        {["Fecha y hora", "Método de pago", "Confirmar"].map((label, i) => {
          const n = i + 1;
          const active = step === n;
          const done = step > n;
          return (
            <div key={label} className="flex items-center gap-2 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${active ? "bg-green-500 text-white" : done ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"}`}>
                {done ? <Check className="w-3.5 h-3.5" /> : n}
              </div>
              <span className={`text-xs font-semibold hidden sm:block ${active ? "text-green-700" : done ? "text-green-600" : "text-gray-400"}`}>{label}</span>
              {i < 2 && <div className={`flex-1 h-0.5 ${done ? "bg-green-300" : "bg-gray-100"}`} />}
            </div>
          );
        })}
      </div>

      {/* Pre-res countdown */}
      {preResAt && step >= 2 && (
        <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-xl flex items-center justify-between">
          <p className="text-sm text-orange-700 font-semibold flex items-center gap-2">
            <Timer className="w-4 h-4" />Tiempo para confirmar tu pre-reserva
          </p>
          <CountdownTimer expiresAt={preResAt} onExpire={handleExpire} />
        </div>
      )}

      {/* Step 1 */}
      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-bold text-gray-700 mb-3">Selecciona una fecha</p>
            <MiniCalendar value={selectedDate} onChange={d => setSelectedDate(d)} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-700 mb-3">Selecciona un horario</p>
            {!selectedDate ? (
              <div className="h-40 flex items-center justify-center text-gray-400 text-sm bg-gray-50 rounded-2xl border border-gray-200">
                Primero selecciona una fecha
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {TIME_SLOTS.map(time => {
                  const st = slotStatus(court.id, selectedDate, time);
                  const colors: Record<SlotStatus, string> = {
                    available: "bg-green-50 border-green-200 text-green-700 hover:bg-green-100 cursor-pointer",
                    occupied: "bg-red-50 border-red-200 text-red-400 cursor-not-allowed opacity-60",
                    maintenance: "bg-yellow-50 border-yellow-200 text-yellow-600 cursor-not-allowed opacity-60",
                    "pre-reserved": "bg-blue-50 border-blue-200 text-blue-500 cursor-not-allowed opacity-60",
                  };
                  return (
                    <button key={time} disabled={st !== "available"} onClick={() => handleSelectSlot(selectedDate, time)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${colors[st]}`}>
                      <span>{time}</span>
                      <StatusBadge status={st} />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="max-w-md">
          <p className="text-sm font-bold text-gray-700 mb-1">Fecha y hora seleccionada</p>
          <div className="p-4 bg-green-50 rounded-2xl border border-green-100 mb-6 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div>
              <p className="font-bold text-gray-900">{fmtDate(selectedDate)} — {selectedTime}</p>
              <p className="text-sm text-green-600 font-semibold">{fmt(price)}/hora</p>
            </div>
          </div>

          <p className="text-sm font-bold text-gray-700 mb-3">Método de pago</p>
          <div className="space-y-3 mb-6">
            <label className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-colors ${payMethod === "online" ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"}`}>
              <input type="radio" name="pay" value="online" checked={payMethod === "online"} onChange={() => setPayMethod("online")} className="w-4 h-4 accent-green-500" />
              <CreditCard className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-bold text-gray-900">Pago online</p>
                <p className="text-xs text-gray-500">Tarjeta, Yape, Plin o transferencia bancaria</p>
              </div>
            </label>
            <label className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-colors ${payMethod === "establecimiento" ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"}`}>
              <input type="radio" name="pay" value="establecimiento" checked={payMethod === "establecimiento"} onChange={() => setPayMethod("establecimiento")} className="w-4 h-4 accent-green-500" />
              <Building2 className="w-5 h-5 text-gray-500" />
              <div>
                <p className="font-bold text-gray-900">Pago en establecimiento</p>
                <p className="text-xs text-gray-500">Paga el día de tu reserva directamente en la cancha</p>
              </div>
            </label>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="px-5 py-2.5 border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50">Atrás</button>
            <button onClick={() => setStep(3)} className="flex-1 py-2.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 shadow-sm">Continuar</button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="max-w-md">
          <p className="text-sm font-bold text-gray-700 mb-4">Revisa tu reserva</p>
          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5 mb-5 space-y-3">
            {[
              { l: "Cancha", v: court.name },
              { l: "Deporte", v: `${SPORT_EMOJI[court.sport]} ${SPORT_LABEL[court.sport]}` },
              { l: "Fecha", v: fmtDate(selectedDate) },
              { l: "Hora", v: selectedTime },
              { l: "Duración", v: "1 hora" },
              { l: "Método de pago", v: payMethod === "online" ? "💳 Pago online" : "🏢 En establecimiento" },
            ].map(({ l, v }) => (
              <div key={l} className="flex justify-between items-center text-sm">
                <span className="text-gray-500">{l}</span>
                <span className="font-semibold text-gray-800">{v}</span>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
              <span className="font-bold text-gray-900">Total</span>
              <span className="text-xl font-extrabold text-green-600 font-display">{fmt(price)}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="px-5 py-2.5 border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50">Atrás</button>
            <button onClick={handleConfirm} className="flex-1 py-2.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 shadow-sm">
              Confirmar reserva
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// CONFIRMATION PAGE
// ═══════════════════════════════════════════════════

function ConfirmationPage() {
  const { go, params } = useApp();
  const res = params.confirmedRes;

  if (!res) { go("home"); return null; }

  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-green-500" />
      </div>
      <h1 className="text-2xl font-extrabold text-gray-900 mb-2 font-display">¡Reserva confirmada!</h1>
      <p className="text-gray-500 mb-6">Tu reserva ha sido registrada exitosamente.</p>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 text-left mb-6">
        <div className="text-center mb-4 pb-4 border-b border-gray-100">
          <p className="text-xs text-gray-400 font-semibold mb-1">CÓDIGO DE RESERVA</p>
          <p className="text-2xl font-extrabold text-green-600 font-mono">{res.code}</p>
        </div>
        <div className="space-y-2.5 text-sm">
          {[
            { l: "Cancha", v: res.courtName },
            { l: "Fecha", v: fmtDate(res.date) },
            { l: "Hora", v: res.time },
            { l: "Total", v: fmt(res.price) },
            { l: "Estado", v: <StatusBadge status={res.status} /> },
            { l: "Pago", v: res.paymentMethod === "online" ? "Online" : "En establecimiento" },
          ].map(({ l, v }) => (
            <div key={l} className="flex justify-between items-center">
              <span className="text-gray-400">{l}</span>
              <span className="font-semibold text-gray-800">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button onClick={() => go("dashboard")} className="w-full py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 shadow-sm">
          Ver mis reservas
        </button>
        <button onClick={() => go("home")} className="w-full py-3 border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50">
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// CLIENT DASHBOARD
// ═══════════════════════════════════════════════════

function DashboardPage() {
  const { me, reservations, go, cancelReservation } = useApp();

  if (!me) return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <p className="text-gray-500">Debes ingresar para ver tu dashboard.</p>
      <button onClick={() => go("login")} className="mt-4 px-6 py-2.5 bg-green-500 text-white font-bold rounded-xl">Ingresar</button>
    </div>
  );

  const myRes = reservations.filter(r => r.userId === me.id);
  const upcoming = myRes.filter(r => r.status !== "cancelled" && r.date >= TODAY);
  const total = myRes.filter(r => r.status === "confirmed").length;
  const cancelled = myRes.filter(r => r.status === "cancelled").length;

  function handleCancel(id: string) {
    const result = cancelReservation(id);
    if (result.ok) toast.success("Reserva cancelada correctamente.");
    else toast.error(result.err ?? "No se pudo cancelar.");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-700 font-extrabold text-lg font-display">
          {me.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-gray-900 font-display">¡Hola, {me.name.split(" ")[0]}! 👋</h1>
          <p className="text-sm text-gray-500">Tu panel de reservas deportivas</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { l: "Próximas reservas", v: upcoming.length, icon: "📅", color: "bg-green-50 text-green-700" },
          { l: "Total confirmadas", v: total, icon: "✅", color: "bg-blue-50 text-blue-700" },
          { l: "Canceladas", v: cancelled, icon: "❌", color: "bg-red-50 text-red-700" },
        ].map(({ l, v, icon, color }) => (
          <div key={l} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${color}`}>{icon}</div>
            <div>
              <p className="text-2xl font-extrabold text-gray-900 font-display">{v}</p>
              <p className="text-xs text-gray-500">{l}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900 font-display">Reservas próximas</h2>
          <button onClick={() => go("history")} className="text-sm text-green-600 font-semibold hover:underline">Ver historial completo</button>
        </div>
        {upcoming.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-4xl mb-3">📅</p>
            <p className="text-gray-500 font-semibold">No tienes reservas próximas.</p>
            <button onClick={() => go("catalog")} className="mt-3 text-sm text-green-600 font-semibold hover:underline">Reservar una cancha</button>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {upcoming.map(r => (
              <div key={r.id} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="text-2xl">{SPORT_EMOJI[r.sport]}</div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{r.courtName}</p>
                  <p className="text-xs text-gray-500">{fmtDate(r.date)} — {r.time} | Código: <span className="font-mono font-semibold">{r.code}</span></p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={r.status} />
                  <span className="text-sm font-bold text-green-600">{fmt(r.price)}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => go("booking", { courtId: r.courtId })} className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Repetir">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleCancel(r.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Cancelar">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex gap-3">
        <button onClick={() => go("catalog")} className="px-6 py-2.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 shadow-sm">Nueva reserva</button>
        <button onClick={() => go("profile")} className="px-6 py-2.5 border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50">Mi perfil</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// HISTORY PAGE
// ═══════════════════════════════════════════════════

function HistoryPage() {
  const { me, reservations, cancelReservation, go } = useApp();
  const [statusFilter, setStatusFilter] = useState<ResStatus | "">("");

  if (!me) return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <button onClick={() => go("login")} className="px-6 py-2.5 bg-green-500 text-white font-bold rounded-xl">Ingresar</button>
    </div>
  );

  const myRes = reservations.filter(r => r.userId === me.id);
  const filtered = statusFilter ? myRes.filter(r => r.status === statusFilter) : myRes;
  const sorted = [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  function handleCancel(id: string) {
    const result = cancelReservation(id);
    if (result.ok) toast.success("Reserva cancelada.");
    else toast.error(result.err ?? "No se pudo cancelar.");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 font-display">Historial de reservas</h1>
        <div className="flex gap-2">
          {(["", "confirmed", "pending", "cancelled"] as (ResStatus | "")[]).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${statusFilter === s ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              {s === "" ? "Todas" : s === "confirmed" ? "Confirmadas" : s === "pending" ? "Pendientes" : "Canceladas"}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {sorted.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-gray-500 font-semibold">No hay reservas para mostrar.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Código", "Cancha", "Fecha", "Hora", "Monto", "Estado", "Pago", "Acciones"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {sorted.map(r => (
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-xs font-mono font-semibold text-green-600">{r.code}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-800 max-w-40 truncate">
                      <span className="mr-1">{SPORT_EMOJI[r.sport]}</span>{r.courtName}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{fmtDate(r.date)}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.time}</td>
                    <td className="px-4 py-3 text-sm font-bold text-green-600 font-display">{fmt(r.price)}</td>
                    <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                    <td className="px-4 py-3 text-xs text-gray-500">{r.paymentMethod === "online" ? "💳 Online" : "🏢 Local"}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => go("booking", { courtId: r.courtId })} title="Repetir" className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg">
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button title="Descargar comprobante" onClick={() => toast.info("Comprobante descargado (simulado).")} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        {r.status !== "cancelled" && (
                          <button onClick={() => handleCancel(r.id)} title="Cancelar" className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// PROFILE PAGE
// ═══════════════════════════════════════════════════

function ProfilePage() {
  const { me, updateMe, go } = useApp();
  const [name, setName] = useState(me?.name ?? "");
  const [phone, setPhone] = useState(me?.phone ?? "");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!me) { go("login"); return null; }

  function handleProfile(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!name.trim()) err.name = "El nombre es obligatorio.";
    if (!phone.trim()) err.phone = "El teléfono es obligatorio.";
    if (Object.keys(err).length > 0) { setErrors(err); return; }
    updateMe({ name: name.trim(), phone: phone.trim() });
    setErrors({});
    toast.success("Perfil actualizado correctamente.");
  }

  function handlePassword(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!newPass) err.newPass = "Ingresa la nueva contraseña.";
    else if (newPass.length < 8) err.newPass = "Mínimo 8 caracteres.";
    if (confirmPass !== newPass) err.confirmPass = "Las contraseñas no coinciden.";
    if (Object.keys(err).length > 0) { setErrors(err); return; }
    updateMe({ password: newPass });
    setNewPass(""); setConfirmPass(""); setErrors({});
    toast.success("Contraseña actualizada.");
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-extrabold text-gray-900 font-display mb-6">Mi perfil</h1>

      {/* Avatar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5 flex items-center gap-5">
        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-700 font-extrabold text-2xl font-display">
          {me.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-bold text-gray-900 text-lg">{me.name}</p>
          <p className="text-sm text-gray-500">{me.email}</p>
          {me.isAdmin && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Administrador</span>}
        </div>
      </div>

      {/* Personal info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
        <h2 className="font-bold text-gray-900 mb-4 font-display">Información personal</h2>
        <form onSubmit={handleProfile} className="space-y-4" noValidate>
          <InputField label="Nombre completo" value={name} onChange={setName} error={errors.name} />
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Correo electrónico</label>
            <input value={me.email} disabled className="w-full px-3.5 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-sm text-gray-400 cursor-not-allowed" />
            <p className="mt-1 text-xs text-gray-400">El correo no puede modificarse.</p>
          </div>
          <InputField label="Teléfono" type="tel" value={phone} onChange={setPhone} error={errors.phone} />
          <button type="submit" className="px-6 py-2.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors shadow-sm">
            Guardar cambios
          </button>
        </form>
      </div>

      {/* Change password */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-bold text-gray-900 mb-4 font-display">Cambiar contraseña</h2>
        <form onSubmit={handlePassword} className="space-y-4" noValidate>
          <InputField label="Nueva contraseña" type="password" value={newPass} onChange={setNewPass} placeholder="Mínimo 8 caracteres" error={errors.newPass} />
          <InputField label="Confirmar nueva contraseña" type="password" value={confirmPass} onChange={setConfirmPass} placeholder="Repite tu nueva contraseña" error={errors.confirmPass} />
          <button type="submit" className="px-6 py-2.5 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-900 transition-colors">
            Cambiar contraseña
          </button>
        </form>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// ADMIN DASHBOARD
// ═══════════════════════════════════════════════════

function AdminDashboardPage() {
  const { courts, reservations, users, go, me } = useApp();

  if (!me?.isAdmin) { go("home"); return null; }

  const activeCourts = courts.filter(c => c.status === "active").length;
  const todayRes = reservations.filter(r => r.date === TODAY).length;
  const totalIncome = reservations.filter(r => r.status === "confirmed").reduce((s, r) => s + r.price, 0);
  const totalUsers = users.filter(u => !u.isAdmin).length;

  const sportData = (Object.keys(SPORT_LABEL) as Sport[]).map(s => ({
    name: SPORT_LABEL[s],
    reservas: reservations.filter(r => r.sport === s).length,
    fill: ["#22c55e","#3b82f6","#f59e0b","#ef4444","#8b5cf6"][Object.keys(SPORT_LABEL).indexOf(s)],
  }));

  const recent = [...reservations].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 font-display">Panel de administración</h1>
          <p className="text-sm text-gray-500">Resumen general de ReservaCanchas</p>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-100 px-3 py-1.5 rounded-full">
          <Shield className="w-3.5 h-3.5" />Administrador
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { l: "Canchas activas", v: activeCourts, icon: <Layers className="w-5 h-5" />, color: "bg-green-50 text-green-600", action: () => go("admin-courts") },
          { l: "Reservas hoy", v: todayRes, icon: <BarChart3 className="w-5 h-5" />, color: "bg-blue-50 text-blue-600", action: () => go("admin-reservations") },
          { l: "Ingresos totales", v: fmt(totalIncome), icon: <TrendingUp className="w-5 h-5" />, color: "bg-emerald-50 text-emerald-600", action: () => {} },
          { l: "Usuarios", v: totalUsers, icon: <Users className="w-5 h-5" />, color: "bg-purple-50 text-purple-600", action: () => {} },
        ].map(({ l, v, icon, color, action }) => (
          <button key={l} onClick={action} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-left hover:shadow-md transition-shadow">
            <div className={`inline-flex p-2.5 rounded-xl ${color} mb-3`}>{icon}</div>
            <p className="text-2xl font-extrabold text-gray-900 font-display">{v}</p>
            <p className="text-xs text-gray-500 mt-0.5">{l}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-4 font-display">Reservas por deporte</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sportData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 12 }} />
              <Bar dataKey="reservas" radius={[6, 6, 0, 0]}>
                {sportData.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-4 font-display">Acciones rápidas</h2>
          <div className="space-y-2.5">
            {[
              { l: "Gestionar canchas", icon: <Layers className="w-4 h-4" />, p: "admin-courts" as Page, desc: `${courts.length} canchas en total` },
              { l: "Gestionar reservas", icon: <BarChart3 className="w-4 h-4" />, p: "admin-reservations" as Page, desc: `${reservations.length} reservas totales` },
              { l: "Configuración", icon: <Settings className="w-4 h-4" />, p: "admin-config" as Page, desc: "Precios y horarios" },
            ].map(({ l, icon, p, desc }) => (
              <button key={p} onClick={() => go(p)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100 text-left">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center text-green-600">{icon}</div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{l}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 ml-auto" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent reservations */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900 font-display">Reservas recientes</h2>
          <button onClick={() => go("admin-reservations")} className="text-sm text-green-600 font-semibold hover:underline">Ver todas</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {["Código", "Cliente", "Cancha", "Fecha", "Monto", "Estado"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recent.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-xs font-mono font-semibold text-green-600">{r.code}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{r.userName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 max-w-36 truncate">{SPORT_EMOJI[r.sport]} {r.courtName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{fmtDate(r.date)} {r.time}</td>
                  <td className="px-4 py-3 text-sm font-bold text-green-600">{fmt(r.price)}</td>
                  <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// ADMIN COURTS PAGE
// ═══════════════════════════════════════════════════

const BLANK_FORM = {
  name: "", sport: "futbol" as Sport, surface: "sintetico" as Surface,
  description: "", dimensions: "", covered: true,
  district: "", address: "", priceRegular: 50, priceHoliday: 65,
  status: "active" as CourtStatus, images: ["", ""],
};

function AdminCourtsPage() {
  const { courts, addCourt, updateCourt, go, me } = useApp();
  const [modal, setModal] = useState<"" | "add" | "edit">("");
  const [editId, setEditId] = useState("");
  const [form, setForm] = useState({ ...BLANK_FORM });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!me?.isAdmin) { go("home"); return null; }

  const setF = (k: string, v: unknown) => setForm(p => ({ ...p, [k]: v }));

  function openAdd() {
    setForm({ ...BLANK_FORM });
    setErrors({});
    setEditId("");
    setModal("add");
  }

  function openEdit(court: Court) {
    setForm({
      name: court.name, sport: court.sport, surface: court.surface,
      description: court.description, dimensions: court.dimensions, covered: court.covered,
      district: court.district, address: court.address,
      priceRegular: court.priceRegular, priceHoliday: court.priceHoliday,
      status: court.status, images: [...court.images, "", ""].slice(0, 2),
    });
    setErrors({});
    setEditId(court.id);
    setModal("edit");
  }

  function validateForm() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "El nombre es obligatorio.";
    if (!form.description.trim()) e.description = "La descripción es obligatoria.";
    if (!form.dimensions.trim()) e.dimensions = "Las dimensiones son obligatorias.";
    if (!form.district.trim()) e.district = "El distrito es obligatorio.";
    if (!form.address.trim()) e.address = "La dirección es obligatoria.";
    if (form.priceRegular <= 0) e.priceRegular = "El precio debe ser mayor a 0.";
    return e;
  }

  function handleSave() {
    const e = validateForm();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    const imgs = form.images.filter(Boolean);
    const data = { ...form, images: imgs.length > 0 ? imgs : [`https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=700&h=420&fit=crop&auto=format`] };
    if (modal === "add") {
      addCourt(data);
      toast.success("Cancha creada exitosamente.");
    } else {
      updateCourt(editId, data);
      toast.success("Cancha actualizada.");
    }
    setModal("");
  }

  function toggleStatus(id: string, current: CourtStatus) {
    const next: CourtStatus = current === "active" ? "inactive" : "active";
    updateCourt(id, { status: next });
    toast.success(`Cancha ${next === "active" ? "activada" : "desactivada"}.`);
  }

  function handleBlock(id: string, current: CourtStatus) {
    const next: CourtStatus = current === "blocked" ? "active" : "blocked";
    updateCourt(id, { status: next });
    toast.success(`Cancha ${next === "blocked" ? "bloqueada" : "desbloqueada"}.`);
  }

  function handleDelete(id: string) {
    updateCourt(id, { status: "inactive" });
    toast.info("Cancha desactivada (eliminación lógica).");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 font-display">Gestión de canchas</h1>
          <p className="text-sm text-gray-500">{courts.length} canchas en total</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 shadow-sm">
          <Plus className="w-4 h-4" />Nueva cancha
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Cancha", "Deporte", "Distrito", "Precio", "Estado", "Acciones"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {courts.map(c => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={c.images[0]} alt={c.name} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{c.name}</p>
                        <p className="text-xs text-gray-400">{c.dimensions} · {c.covered ? "Techada" : "Abierta"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{SPORT_EMOJI[c.sport]} {SPORT_LABEL[c.sport]}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.district}</td>
                  <td className="px-4 py-3 text-sm font-bold text-green-600">{fmt(c.priceRegular)}<span className="text-xs text-gray-400 font-normal">/hr</span></td>
                  <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(c)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg" title="Editar"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => toggleStatus(c.id, c.status)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg" title={c.status === "active" ? "Desactivar" : "Activar"}>
                        {c.status === "active" ? <ToggleRight className="w-3.5 h-3.5 text-green-600" /> : <ToggleLeft className="w-3.5 h-3.5" />}
                      </button>
                      <button onClick={() => handleBlock(c.id, c.status)} className="p-1.5 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg" title="Bloquear/Desbloquear">
                        <Lock className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDelete(c.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg" title="Eliminar">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Court form modal */}
      <Modal open={modal !== ""} onClose={() => setModal("")} title={modal === "add" ? "Nueva cancha" : "Editar cancha"}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre</label>
            <input value={form.name} onChange={e => setF("name", e.target.value)} placeholder="Nombre de la cancha" className={`w-full px-3.5 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 ${errors.name ? "border-red-300" : "border-gray-200"}`} />
            <FieldError msg={errors.name} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Deporte</label>
              <select value={form.sport} onChange={e => setF("sport", e.target.value as Sport)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400">
                {(Object.keys(SPORT_LABEL) as Sport[]).map(s => <option key={s} value={s}>{SPORT_LABEL[s]}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Superficie</label>
              <select value={form.surface} onChange={e => setF("surface", e.target.value as Surface)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400">
                {(Object.keys(SURFACE_LABEL) as Surface[]).map(s => <option key={s} value={s}>{SURFACE_LABEL[s]}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Descripción</label>
            <textarea value={form.description} onChange={e => setF("description", e.target.value)} rows={3} className={`w-full px-3.5 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none ${errors.description ? "border-red-300" : "border-gray-200"}`} />
            <FieldError msg={errors.description} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Dimensiones</label>
              <input value={form.dimensions} onChange={e => setF("dimensions", e.target.value)} placeholder="Ej: 40m × 20m" className={`w-full px-3.5 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 ${errors.dimensions ? "border-red-300" : "border-gray-200"}`} />
              <FieldError msg={errors.dimensions} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tipo</label>
              <select value={form.covered ? "si" : "no"} onChange={e => setF("covered", e.target.value === "si")} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="si">Techada</option>
                <option value="no">Abierta</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Distrito</label>
            <input value={form.district} onChange={e => setF("district", e.target.value)} placeholder="Ej: Miraflores" className={`w-full px-3.5 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 ${errors.district ? "border-red-300" : "border-gray-200"}`} />
            <FieldError msg={errors.district} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Dirección</label>
            <input value={form.address} onChange={e => setF("address", e.target.value)} placeholder="Av. Ejemplo 123, Distrito" className={`w-full px-3.5 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 ${errors.address ? "border-red-300" : "border-gray-200"}`} />
            <FieldError msg={errors.address} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Precio regular (S/)</label>
              <input type="number" min="1" value={form.priceRegular} onChange={e => setF("priceRegular", parseFloat(e.target.value) || 0)} className={`w-full px-3.5 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 ${errors.priceRegular ? "border-red-300" : "border-gray-200"}`} />
              <FieldError msg={errors.priceRegular} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Precio festivo (S/)</label>
              <input type="number" min="1" value={form.priceHoliday} onChange={e => setF("priceHoliday", parseFloat(e.target.value) || 0)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Estado</label>
            <select value={form.status} onChange={e => setF("status", e.target.value as CourtStatus)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400">
              <option value="active">Activa</option>
              <option value="inactive">Inactiva</option>
              <option value="blocked">Bloqueada</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">URL de imagen principal</label>
            <input value={form.images[0] ?? ""} onChange={e => { const imgs = [...form.images]; imgs[0] = e.target.value; setF("images", imgs); }} placeholder="https://..." className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModal("")} className="px-5 py-2.5 border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50">Cancelar</button>
            <button onClick={handleSave} className="flex-1 py-2.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 shadow-sm">
              {modal === "add" ? "Crear cancha" : "Guardar cambios"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// ADMIN RESERVATIONS PAGE
// ═══════════════════════════════════════════════════

function AdminReservationsPage() {
  const { reservations, cancelReservation, go, me } = useApp();
  const [statusFilter, setStatusFilter] = useState<ResStatus | "">("");
  const [search, setSearch] = useState("");

  if (!me?.isAdmin) { go("home"); return null; }

  const filtered = useMemo(() => {
    return reservations.filter(r => {
      if (statusFilter && r.status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!r.userName.toLowerCase().includes(q) && !r.courtName.toLowerCase().includes(q) && !r.code.toLowerCase().includes(q)) return false;
      }
      return true;
    }).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [reservations, statusFilter, search]);

  function handleCancel(id: string) {
    const result = cancelReservation(id);
    if (result.ok) toast.success("Reserva cancelada.");
    else toast.error(result.err ?? "No se pudo cancelar.");
  }

  const stats = {
    total: reservations.length,
    confirmed: reservations.filter(r => r.status === "confirmed").length,
    pending: reservations.filter(r => r.status === "pending").length,
    cancelled: reservations.filter(r => r.status === "cancelled").length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-extrabold text-gray-900 font-display mb-6">Gestión de reservas</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { l: "Total", v: stats.total, color: "text-gray-700" },
          { l: "Confirmadas", v: stats.confirmed, color: "text-green-600" },
          { l: "Pendientes", v: stats.pending, color: "text-yellow-600" },
          { l: "Canceladas", v: stats.cancelled, color: "text-red-500" },
        ].map(({ l, v, color }) => (
          <div key={l} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
            <p className={`text-2xl font-extrabold font-display ${color}`}>{v}</p>
            <p className="text-xs text-gray-500">{l}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-5 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por código, cliente o cancha..."
            className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>
        <div className="flex gap-2">
          {(["", "confirmed", "pending", "cancelled"] as (ResStatus | "")[]).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${statusFilter === s ? "bg-green-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              {s === "" ? "Todas" : s === "confirmed" ? "Confirmadas" : s === "pending" ? "Pendientes" : "Canceladas"}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Código", "Cliente", "Cancha", "Fecha", "Hora", "Monto", "Pago", "Estado", "Acciones"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-xs font-mono font-semibold text-green-600">{r.code}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    <p className="font-semibold">{r.userName}</p>
                    <p className="text-xs text-gray-400">{r.userEmail}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 max-w-36 truncate">{SPORT_EMOJI[r.sport]} {r.courtName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{fmtDate(r.date)}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{r.time}</td>
                  <td className="px-4 py-3 text-sm font-bold text-green-600">{fmt(r.price)}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{r.paymentMethod === "online" ? "💳" : "🏢"}</td>
                  <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                  <td className="px-4 py-3">
                    {r.status !== "cancelled" && (
                      <button onClick={() => handleCancel(r.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Cancelar">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-gray-400 text-sm">No se encontraron reservas.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// ADMIN CONFIG PAGE
// ═══════════════════════════════════════════════════

function AdminConfigPage() {
  const { go, me } = useApp();
  const [openTime, setOpenTime] = useState("08:00");
  const [closeTime, setCloseTime] = useState("21:00");
  const [holidayMult, setHolidayMult] = useState("1.25");
  const [minCancel, setMinCancel] = useState("24");
  const [preResTime, setPreResTime] = useState("5");
  const [notifEmail, setNotifEmail] = useState(true);
  const [autoConfirm, setAutoConfirm] = useState(false);

  if (!me?.isAdmin) { go("home"); return null; }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Configuración guardada correctamente.");
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-extrabold text-gray-900 font-display mb-6">Configuración</h1>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Horarios */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-4 font-display flex items-center gap-2">
            <Clock className="w-4 h-4 text-green-600" />Horarios de atención
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Hora de apertura</label>
              <input type="time" value={openTime} onChange={e => setOpenTime(e.target.value)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Hora de cierre</label>
              <input type="time" value={closeTime} onChange={e => setCloseTime(e.target.value)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
          </div>
        </div>

        {/* Precios */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-4 font-display flex items-center gap-2">
            <Tag className="w-4 h-4 text-green-600" />Precios y tarifas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Multiplicador precio festivo</label>
              <input type="number" step="0.05" min="1" max="3" value={holidayMult} onChange={e => setHolidayMult(e.target.value)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
              <p className="text-xs text-gray-400 mt-1">Ej: 1.25 = 25% más caro en festivos</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Horas mínimas para cancelar</label>
              <input type="number" min="1" value={minCancel} onChange={e => setMinCancel(e.target.value)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
              <p className="text-xs text-gray-400 mt-1">Anticipación mínima para cancelar</p>
            </div>
          </div>
        </div>

        {/* Reservas */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 mb-4 font-display flex items-center gap-2">
            <Settings className="w-4 h-4 text-green-600" />Configuración de reservas
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tiempo de pre-reserva (minutos)</label>
              <input type="number" min="1" max="60" value={preResTime} onChange={e => setPreResTime(e.target.value)} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-gray-700">Notificaciones por correo</p>
                <p className="text-xs text-gray-400">Enviar confirmación al cliente</p>
              </div>
              <button type="button" onClick={() => setNotifEmail(v => !v)} className={`w-11 h-6 rounded-full transition-colors relative ${notifEmail ? "bg-green-500" : "bg-gray-300"}`}>
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${notifEmail ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-gray-700">Auto-confirmación</p>
                <p className="text-xs text-gray-400">Confirmar reservas automáticamente al pagar online</p>
              </div>
              <button type="button" onClick={() => setAutoConfirm(v => !v)} className={`w-11 h-6 rounded-full transition-colors relative ${autoConfirm ? "bg-green-500" : "bg-gray-300"}`}>
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${autoConfirm ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </label>
          </div>
        </div>

        <button type="submit" className="w-full py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 shadow-sm transition-colors">
          Guardar configuración
        </button>
      </form>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MAIN LAYOUT + ROUTER
// ═══════════════════════════════════════════════════

function AppRouter() {
  const { page } = useApp();

  const authPages: Page[] = ["login", "register"];
  const isAuthPage = authPages.includes(page);

  if (isAuthPage) {
    return page === "login" ? <LoginPage /> : <RegisterPage />;
  }

  const pageMap: Record<Page, React.ReactNode> = {
    home: <HomePage />,
    login: <LoginPage />,
    register: <RegisterPage />,
    catalog: <CatalogPage />,
    "court-detail": <CourtDetailPage />,
    availability: <AvailabilityPage />,
    booking: <BookingPage />,
    confirmation: <ConfirmationPage />,
    dashboard: <DashboardPage />,
    history: <HistoryPage />,
    profile: <ProfilePage />,
    admin: <AdminDashboardPage />,
    "admin-courts": <AdminCourtsPage />,
    "admin-reservations": <AdminReservationsPage />,
    "admin-config": <AdminConfigPage />,
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1">{pageMap[page] ?? <HomePage />}</main>
      <Footer />
    </div>
  );
}

// ═══════════════════════════════════════════════════
// APP ENTRY
// ═══════════════════════════════════════════════════

export default function App() {
  return (
    <AppProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { borderRadius: "12px", fontSize: "14px", fontFamily: "DM Sans, sans-serif" },
          duration: 3500,
        }}
        richColors
      />
      <AppRouter />
    </AppProvider>
  );
}
