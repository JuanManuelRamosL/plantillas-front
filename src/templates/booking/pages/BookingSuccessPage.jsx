import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  MessageCircle,
  Map,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { useBookingStore } from "../../../store/useBookingStore";
import { useBusinessStore } from "../../../store/useBusinessStore";
import AnimateOnScroll from "../components/AnimateOnScroll";

export default function BookingSuccessPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { business } = useBusinessStore();
  const { service, expert, date, time, clearBooking } = useBookingStore();

  // Si no hay datos en el store, o alguien entra a mano a la ruta, lo mandamos al inicio
  useEffect(() => {
    if (!service || !date || !time) {
      navigate(`/${slug}`, { replace: true });
    }
  }, [service, date, time, navigate, slug]);

  if (!business || !service) return null;

  // Formatear la fecha (ej: "Hoy a las 18:00" o "Viernes 4 a las 15:30")
  const getFormattedDate = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const bookingDate = new Date(date);
    bookingDate.setHours(0, 0, 0, 0);

    const isToday = today.getTime() === bookingDate.getTime();

    if (isToday) {
      return `Hoy a las ${time}`;
    }

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    if (tomorrow.getTime() === bookingDate.getTime()) {
      return `Mañana a las ${time}`;
    }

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
    return `${days[bookingDate.getDay()]} ${bookingDate.getDate()} de ${months[bookingDate.getMonth()]} a las ${time}`;
  };

  // Al hacer clic en la "X" o en el logo para salir, limpiamos el estado
  const handleFinish = () => {
    clearBooking();
    navigate(`/${slug}`);
  };

  // Generar el enlace de Google Calendar
  const handleAddToCalendar = () => {
    const startDateTime = new Date(`${date}T${time}:00`);
    const endDateTime = new Date(
      startDateTime.getTime() + (service.duration || 60) * 60000,
    );

    const formatGoogleDate = (d) =>
      d.toISOString().replace(/-|:|\.\d\d\d/g, "");

    const dates = `${formatGoogleDate(startDateTime)}/${formatGoogleDate(endDateTime)}`;

    const title = encodeURIComponent(`${service.name} en ${business.name}`);
    const details = encodeURIComponent(
      `Reserva con ${expert?.name || "el profesional"}`,
    );
    const location = encodeURIComponent(business.address || "");

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
    window.open(googleCalendarUrl, "_blank");
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 py-12">
      <AnimateOnScroll
        delay={0}
        className="w-full max-w-sm bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
      >
        <div className="p-6 sm:p-8">
          {/* Etiqueta de Confirmada */}
          <AnimateOnScroll delay={100}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand text-on-brand text-xs font-bold uppercase tracking-wider mb-6">
              <CheckCircle2 size={14} />
              Confirmada
            </div>
          </AnimateOnScroll>

          {/* Fecha y Hora */}
          <AnimateOnScroll delay={200}>
            <h1 className="text-3xl font-black text-slate-900 leading-tight mb-2">
              {getFormattedDate()}
            </h1>
            <p className="text-slate-500 font-medium mb-8">
              {service.duration || 60} min de duración
            </p>
          </AnimateOnScroll>

          {/* Lista de opciones */}
          <AnimateOnScroll delay={300}>
            <div className="bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden">
              {/* Botón Añadir al calendario */}
              <button
                onClick={handleAddToCalendar}
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition border-b border-slate-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <Calendar size={18} />
                  </div>
                  <span className="font-semibold text-slate-800 text-sm">
                    Añadir al calendario
                  </span>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-400 group-hover:text-brand transition"
                />
              </button>

              {/* Botón Cómo llegar */}
              <a
                href={
                  business.mapsUrl ||
                  `https://maps.google.com/?q=${encodeURIComponent(business.address || "")}`
                }
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition border-b border-slate-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <span className="font-semibold text-slate-800 text-sm">
                    Cómo llegar
                  </span>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-400 group-hover:text-brand transition"
                />
              </a>

              {/* Botón Escribe un mensaje */}
              <a
                href={business.visual?.whatsappUrl || "#"}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition border-b border-slate-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <MessageCircle size={18} />
                  </div>
                  <span className="font-semibold text-slate-800 text-sm">
                    Escribe un mensaje
                  </span>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-400 group-hover:text-brand transition"
                />
              </a>

              {/* Botón Ver lugar */}
              <a
                href={
                  business.mapsUrl ||
                  `https://maps.google.com/?q=${encodeURIComponent(business.address || "")}`
                }
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <Map size={18} />
                  </div>
                  <span className="font-semibold text-slate-800 text-sm">
                    Ver lugar
                  </span>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-400 group-hover:text-brand transition"
                />
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </AnimateOnScroll>

      {/* Botón para volver al inicio */}
      <AnimateOnScroll delay={500}>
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
