import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useBusinessStore } from "../../../store/useBusinessStore";
import { useBookingStore } from "../../../store/useBookingStore";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import Button from "../components/ui/Button";
import AnimateOnScroll from "../components/AnimateOnScroll";

export default function EsteticaHomePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { business, services } = useBusinessStore();
  const { setService } = useBookingStore();

  const [weekOffset, setWeekOffset] = useState(0);
  const [currentStatus, setCurrentStatus] = useState({ open: false, text: "" });

  // Lógica para calcular si está abierto o cerrado
  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Domingo, 1 = Lunes, etc.
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTimeInMinutes = hour * 60 + minute;

      let openTime = 9 * 60; // 09:00
      let closeTime = 20 * 60; // 20:00
      let isClosedDay = false;

      if (day === 0) {
        // Domingo
        isClosedDay = true;
      } else if (day === 6) {
        // Sábado
        closeTime = 14 * 60; // 14:00
      }

      if (isClosedDay) {
        setCurrentStatus({ open: false, text: "Cerrado hoy · Domingo" });
      } else if (
        currentTimeInMinutes >= openTime &&
        currentTimeInMinutes < closeTime
      ) {
        const closeHourStr = day === 6 ? "14:00" : "20:00";
        setCurrentStatus({
          open: true,
          text: `Hoy abierto · 09:00 — ${closeHourStr}`,
        });
      } else {
        setCurrentStatus({ open: false, text: "Fuera de horario laboral" });
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  if (!business) return null;

  const groupedServices = services.reduce((acc, service) => {
    const cat = service.category || "Tratamientos";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(service);
    return acc;
  }, {});

  const bgCream = "#FCF9F7";
  const textDark = "#2D2A26";

  const handleReservar = (service) => {
    setService(service);
    navigate(`/${slug}/experto`);
  };

  const scrollToHorarios = () => {
    document.getElementById("horarios")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTratamientos = () => {
    document
      .getElementById("tratamientos")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const getWeekDays = (offset) => {
    const today = new Date();
    const currentDay = today.getDay();
    const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;

    const monday = new Date(today);
    monday.setDate(today.getDate() + distanceToMonday + offset * 7);
    monday.setHours(0, 0, 0, 0);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      days.push(d);
    }
    return days;
  };

  const currentWeekDays = getWeekDays(weekOffset);

  const formatWeekTitle = (days) => {
    const start = days[0];
    const end = days[6];
    const months = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ];

    if (start.getMonth() === end.getMonth()) {
      return `Del ${start.getDate()} al ${end.getDate()} de ${months[start.getMonth()]}`;
    } else {
      return `Del ${start.getDate()} de ${months[start.getMonth()]} al ${end.getDate()} de ${months[end.getMonth()]}`;
    }
  };

  const dayNames = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo",
  ];

  const getScheduleForDay = (dayIndex) => {
    if (dayIndex === 5) return { hours: "09:00 — 14:00", closed: false };
    if (dayIndex === 6) return { hours: "Cerrado", closed: true };
    return { hours: "09:00 — 20:00", closed: false };
  };

  return (
    <div
      className="w-full font-serif overflow-hidden"
      style={{ backgroundColor: bgCream, color: textDark }}
    >
      {/* 1. HERO SECTION */}
      <section className="max-w-4xl mx-auto px-6 pt-8 pb-4 text-center md:text-left md:pt-12">
        <div>
          <AnimateOnScroll delay={0}>
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-sans font-medium mb-6 transition-colors ${
                currentStatus.open
                  ? "bg-green-100/50 text-green-800"
                  : "bg-red-100/50 text-red-800"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  currentStatus.open ? "bg-green-600" : "bg-red-600"
                }`}
              ></span>
              {currentStatus.text}
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={150}>
            <h1 className="text-5xl md:text-7xl leading-tight mb-6">
              {business.name}
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll delay={350}>
            <div className="flex justify-center md:justify-start">
              <Link
                to={`/${slug}/contacto`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100/80 border border-gray-200 rounded-full text-sm font-sans text-slate-600 mb-4 shadow-sm hover:bg-gray-200 hover:border-gray-300 transition-colors cursor-pointer"
              >
                <MapPin size={16} className="text-slate-500" />
                <span>{business.address || "Dirección no especificada"}</span>
              </Link>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={450}>
            <div className="flex justify-center md:justify-start gap-4 font-sans">
              <Button
                onClick={scrollToTratamientos}
                className="rounded-full px-8 py-3 bg-brand text-on-brand"
              >
                Reservar turno
              </Button>
              <Button
                onClick={scrollToHorarios}
                variant="outline"
                className="rounded-full px-8 py-3 border-slate-300 text-slate-700 bg-white hover:bg-slate-50"
              >
                Ver horarios
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* 2. TRATAMIENTOS (Servicios) */}
      <section id="tratamientos" className="py-20 bg-[#F9F4F1]">
        <div className="max-w-5xl mx-auto px-6">
          <AnimateOnScroll delay={0}>
            <div className="text-center mb-16">
              <AnimateOnScroll delay={100}>
                <p className="text-sm tracking-[0.2em] uppercase text-slate-500 mb-2 font-sans">
                  Carta de Servicios
                </p>
              </AnimateOnScroll>
              <AnimateOnScroll delay={250}>
                <h2 className="text-4xl md:text-5xl">Tratamientos</h2>
              </AnimateOnScroll>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(groupedServices).map(([category, items], index) => (
              <AnimateOnScroll key={category} delay={index * 200}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 h-full">
                  <AnimateOnScroll delay={150}>
                    <h3 className="text-2xl italic mb-6 text-slate-800">
                      {category}
                    </h3>
                  </AnimateOnScroll>

                  <div className="space-y-6 font-sans">
                    {items.map((service, sIndex) => (
                      <AnimateOnScroll
                        key={service.id}
                        delay={250 + sIndex * 100}
                      >
                        <div className="flex gap-4 border-b border-slate-50 pb-5 last:border-0 last:pb-0 items-start">
                          {/* 👇 IMAGEN DEL SERVICIO (Si existe) 👇 */}
                          {service.imageUrl && (
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                              <img
                                src={service.imageUrl}
                                alt={service.name}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>
                          )}

                          {/* DETALLES DEL SERVICIO */}
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start gap-2">
                              <div>
                                <h4 className="font-semibold text-slate-900 leading-tight">
                                  {service.name}
                                </h4>
                                <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                  {service.description ||
                                    "Tratamiento profesional"}{" "}
                                  · {service.duration || 60} min
                                </p>
                              </div>
                              <span className="text-sm font-bold text-slate-700 shrink-0 mt-0.5">
                                ${service.price}
                              </span>
                            </div>

                            <div className="flex justify-end mt-3">
                              <button
                                onClick={() => handleReservar(service)}
                                className="text-xs px-4 py-1.5 rounded-full text-on-brand bg-brand transition hover:opacity-80 font-medium"
                              >
                                Reservar
                              </button>
                            </div>
                          </div>
                        </div>
                      </AnimateOnScroll>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HORARIOS Y AGENDA */}
      <section id="horarios" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <AnimateOnScroll delay={0}>
            <div className="text-center mb-12">
              <AnimateOnScroll delay={150}>
                <h2 className="text-4xl md:text-5xl">Horarios de atención</h2>
              </AnimateOnScroll>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <div className="bg-[#FCF9F7] rounded-3xl p-6 sm:p-10 shadow-sm border border-[#EBE2DA]">
              <AnimateOnScroll delay={350}>
                <div className="flex justify-between items-center mb-8 pb-6 border-b border-[#EBE2DA]">
                  <button
                    onClick={() => setWeekOffset(weekOffset - 1)}
                    className="p-2 rounded-full hover:bg-brand/10 transition text-slate-600"
                    aria-label="Semana anterior"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <h3 className="text-xl sm:text-2xl italic font-serif text-slate-800 text-center">
                    {formatWeekTitle(currentWeekDays)}
                  </h3>

                  <button
                    onClick={() => setWeekOffset(weekOffset + 1)}
                    className="p-2 rounded-full hover:bg-brand/10 transition text-slate-600"
                    aria-label="Semana siguiente"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </AnimateOnScroll>

              <div className="space-y-2 font-sans">
                {currentWeekDays.map((date, i) => {
                  const schedule = getScheduleForDay(i);
                  const isToday =
                    new Date().toDateString() === date.toDateString();
                  const dateStr = date.toLocaleDateString("es-AR", {
                    day: "numeric",
                    month: "short",
                  });

                  return (
                    <AnimateOnScroll key={i} delay={450 + i * 80}>
                      <div
                        className={`flex justify-between items-center p-4 rounded-xl transition-colors ${
                          isToday ? "bg-brand/10" : "hover:bg-[#EBE2DA]/50"
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                          <span
                            className={`font-medium ${schedule.closed ? "text-slate-400" : "text-slate-700"}`}
                          >
                            {dayNames[i]}
                          </span>
                          <span className="text-sm text-slate-500 capitalize">
                            {dateStr}
                          </span>
                          {isToday && (
                            <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-brand text-on-brand w-fit mt-1 sm:mt-0">
                              Hoy
                            </span>
                          )}
                        </div>
                        <span
                          className={`text-sm font-medium ${schedule.closed ? "text-slate-400" : "text-slate-700"}`}
                        >
                          {schedule.hours}
                        </span>
                      </div>
                    </AnimateOnScroll>
                  );
                })}
              </div>

              <AnimateOnScroll delay={1100}>
                <p className="text-xs text-slate-400 mt-8 text-center leading-relaxed font-sans">
                  Atención únicamente con turno. Te recomendamos llegar 10
                  minutos antes.
                </p>
              </AnimateOnScroll>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
