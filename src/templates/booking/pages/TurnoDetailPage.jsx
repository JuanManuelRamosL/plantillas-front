import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  MessageCircle,
  Map,
  CheckCircle2,
  ChevronRight,
  Clock,
  Scissors,
  User,
} from "lucide-react";
import { useBookingStore } from "../../../store/useBookingStore";
import { useBusinessStore } from "../../../store/useBusinessStore";
import { useBookings } from "../context/BookingsContext";
import AnimateOnScroll from "../components/AnimateOnScroll";
import Button from "../components/ui/Button";

export default function TurnoDetailPage() {
  const { slug, id } = useParams(); // 👈 Recibimos un posible ID si viene del perfil
  const navigate = useNavigate();
  const { business } = useBusinessStore();
  const { service, expert, date, time, clearBooking } = useBookingStore();
  const { bookings } = useBookings();

  // Buscamos si el turno viene de la lista de reservas del perfil (por ID)
  const existingBooking = id ? bookings.find((b) => b.id === id) : null;

  // Determinamos qué datos mostrar (del store si es recién reservado, o del existente)
  const displayService = existingBooking?.serviceName || service?.name;
  const displayExpert = existingBooking?.expertName || expert?.name;
  const displayDate = existingBooking?.dateTime || date;
  const displayTime = existingBooking?.time || time;
  const displayDuration = service?.duration || 60;

  // Si no hay datos ni del store ni de la lista, lo mandamos al inicio
  useEffect(() => {
    if (!displayService || !displayDate) {
      navigate(`/${slug}`, { replace: true });
    }
  }, [displayService, displayDate, navigate, slug]);

  if (!business || !displayService) return null;

  // Formatear la fecha (ej: "Miércoles 16 de Dic a las 15:00")
  const getFormattedDate = () => {
    const bookingDate = new Date(displayDate);
    const days = [
      "Domingo",
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado",
    ];
    const months = [
      "Ene",
      "Feb",
      "Mar",
      "Abr",
      "May",
      "Jun",
      "Jul",
      "Ago",
      "Sep",
      "Oct",
      "Nov",
      "Dic",
    ];

    const dayName = days[bookingDate.getDay()];
    const dayNum = bookingDate.getDate();
    const monthName = months[bookingDate.getMonth()];
    const timeStr =
      displayTime ||
      bookingDate.toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
      });

    return `${dayName} ${dayNum} de ${monthName} a las ${timeStr}`;
  };

  const handleFinish = () => {
    clearBooking();
    navigate(`/${slug}`);
  };

  // Generar enlace de Google Calendar
  const handleAddToCalendar = () => {
    const startDateTime = new Date(displayDate);
    if (displayTime) {
      const [hours, minutes] = displayTime.split(":").map(Number);
      startDateTime.setHours(hours, minutes, 0, 0);
    }
    const endDateTime = new Date(
      startDateTime.getTime() + (displayDuration || 60) * 60000,
    );

    const formatGoogleDate = (d) =>
      d.toISOString().replace(/-|:|\.\d\d\d/g, "");
    const dates = `${formatGoogleDate(startDateTime)}/${formatGoogleDate(endDateTime)}`;
    const title = encodeURIComponent(`${displayService} en ${business.name}`);
    const details = encodeURIComponent(
      `Reserva con ${displayExpert || "el profesional"}`,
    );
    const location = encodeURIComponent(business.address || "");

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
    window.open(googleCalendarUrl, "_blank");
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-6 py-12">
      <AnimateOnScroll delay={0} className="w-full max-w-sm">
        {/* DISEÑO TIPO TICKET / PASE */}
        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 relative">
          {/* Encabezado con color de la marca */}
          <div className="bg-brand text-on-brand p-6 sm:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

            <CheckCircle2 size={40} className="mb-3" />
            <p className="text-sm font-bold uppercase tracking-widest opacity-90 mb-1">
              Turno Confirmado
            </p>
            <h1 className="text-3xl font-serif italic">¡Te esperamos!</h1>
          </div>

          {/* Contenido del Ticket */}
          <div className="p-6 sm:p-8">
            {/* Resumen */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-slate-900 leading-tight mb-1">
                {getFormattedDate()}
              </h2>
              <p className="text-slate-500 font-medium">
                {displayDuration} min de duración
              </p>
            </div>

            {/* Detalles del Servicio */}
            <div className="bg-slate-50 rounded-2xl p-4 mb-8 space-y-3 font-sans">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                  <Scissors size={16} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Servicio</p>
                  <p className="font-semibold text-slate-800 text-sm">
                    {displayService}
                  </p>
                </div>
              </div>

              {displayExpert && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <User size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Profesional</p>
                    <p className="font-semibold text-slate-800 text-sm">
                      {displayExpert}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Separador punteado */}
            <div className="relative h-8 flex items-center justify-center mb-4">
              <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-slate-200"></div>
              <div className="absolute -left-10 w-6 h-6 bg-slate-50 rounded-full"></div>
              <div className="absolute -right-10 w-6 h-6 bg-slate-50 rounded-full"></div>
            </div>

            {/* Acciones */}
            <div className="flex flex-col gap-2 font-sans">
              <button
                onClick={handleAddToCalendar}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200 group"
              >
                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-brand" />
                  <span className="font-medium text-slate-700 text-sm">
                    Añadir al calendario
                  </span>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-400 group-hover:text-brand transition"
                />
              </button>

              <a
                href={
                  business.mapsUrl ||
                  `https://maps.google.com/?q=${encodeURIComponent(business.address || "")}`
                }
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200 group"
              >
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-brand" />
                  <span className="font-medium text-slate-700 text-sm">
                    Cómo llegar
                  </span>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-400 group-hover:text-brand transition"
                />
              </a>

              <a
                href={business.visual?.whatsappUrl || "#"}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-200 group"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-brand" />
                  <span className="font-medium text-slate-700 text-sm">
                    Escribe un mensaje
                  </span>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-400 group-hover:text-brand transition"
                />
              </a>
            </div>
          </div>
        </div>
      </AnimateOnScroll>

      {/* Botón para volver */}
      <AnimateOnScroll delay={300}>
        <button
          onClick={handleFinish}
          className="mt-8 text-sm font-medium text-slate-500 hover:text-brand transition underline"
        >
          Volver al inicio
        </button>
      </AnimateOnScroll>
    </div>
  );
}
