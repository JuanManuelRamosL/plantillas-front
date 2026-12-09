import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Calendar,
  MapPin,
  MessageCircle,
  Scissors,
  User,
  ArrowLeft,
  Check,
} from "lucide-react";
import { useBookingStore } from "../../../store/useBookingStore";
import { useBusinessStore } from "../../../store/useBusinessStore";
import { useBookings } from "../context/BookingsContext";
import { apiFetch } from "../../../api/client";
import AnimateOnScroll from "../components/AnimateOnScroll";

export default function TurnoDetailPage() {
  const { slug, id } = useParams();
  const navigate = useNavigate();
  const { business, services } = useBusinessStore();
  const { service, expert, date, time, clearBooking } = useBookingStore();
  const { bookings } = useBookings();

  // Estado local para guardar la foto si la tenemos que buscar en el backend
  const [fetchedExpertImage, setFetchedExpertImage] = useState(null);

  const existingBooking = id ? bookings.find((b) => b.id === id) : null;

  // 1. Datos base
  const displayService = existingBooking?.serviceName || service?.name;
  const displayExpert = existingBooking?.expertName || expert?.name;
  const displayDate = existingBooking?.dateTime || date;
  const displayTime = existingBooking?.time || time;
  const displayDuration = service?.duration || 60;

  // 2. Búsqueda de imágenes
  const currentServiceData = services?.find((s) => s.name === displayService);

  const displayServiceImage =
    existingBooking?.serviceImage ||
    service?.imageUrl ||
    currentServiceData?.imageUrl;

  // Usamos la foto guardada o la que encontremos en el backend
  const displayExpertImage =
    existingBooking?.expertImage ||
    expert?.imageUrl ||
    expert?.avatarUrl ||
    fetchedExpertImage;

  // 👇 EFECTO PARA BUSCAR LA FOTO DEL PROFESIONAL SI NO LA TENEMOS 👇
  useEffect(() => {
    // Si ya tenemos la foto, no hacemos nada
    if (displayExpertImage) return;
    // Si no hay nombre de profesional, no podemos buscarlo
    if (!displayExpert) return;

    // Buscamos el servicio actual para obtener su ID
    const serviceData = services?.find((s) => s.name === displayService);
    if (!serviceData) return;

    // Hacemos la petición al backend para traer los expertos de ese servicio
    apiFetch(`/b/${slug}/experts?serviceId=${serviceData.id}`)
      .then((data) => {
        // Buscamos al profesional por nombre
        const foundExpert = data.find((e) => e.name === displayExpert);
        if (foundExpert) {
          // Guardamos la foto que venga (imageUrl, avatarUrl, photoUrl, etc)
          setFetchedExpertImage(
            foundExpert.imageUrl ||
              foundExpert.avatarUrl ||
              foundExpert.photoUrl ||
              null,
          );
        }
      })
      .catch((err) => console.error("Error buscando expertos:", err));
  }, [slug, displayExpert, displayService, services, displayExpertImage]);
  // 👆 FIN DEL EFECTO 👆

  useEffect(() => {
    if (!displayService || !displayDate) {
      navigate(`/${slug}`, { replace: true });
    }
  }, [displayService, displayDate, navigate, slug]);

  if (!business || !displayService) return null;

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
    if (id) {
      clearBooking();
      navigate(`/${slug}/perfil`);
    } else {
      clearBooking();
      navigate(`/${slug}`);
    }
  };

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
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-3xl mb-6">
        <button
          onClick={handleFinish}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand transition"
        >
          <ArrowLeft size={16} /> Volver
        </button>
      </div>

      <AnimateOnScroll delay={0} className="w-full max-w-3xl">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-brand text-on-brand p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3 opacity-90">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Check size={16} strokeWidth={3} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider">
                  {existingBooking ? "Detalle del turno" : "Turno confirmado"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black leading-tight">
                {getFormattedDate()}
              </h1>
              <p className="mt-2 font-medium opacity-90">
                {displayDuration} minutos de duración
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row">
            <div className="flex-1 p-8 border-b md:border-b-0 md:border-r border-slate-100 bg-white">
              <h3 className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-wider">
                Resumen
              </h3>

              <div className="space-y-6 font-sans">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden">
                    {displayServiceImage ? (
                      <img
                        src={displayServiceImage}
                        alt={displayService}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Scissors size={20} className="text-slate-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-1">
                      Servicio
                    </p>
                    <p className="font-semibold text-slate-900 text-lg leading-tight">
                      {displayService}
                    </p>
                  </div>
                </div>

                {displayExpert && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden">
                      {displayExpertImage ? (
                        <img
                          src={displayExpertImage}
                          alt={displayExpert}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User size={20} className="text-slate-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium mb-1">
                        Profesional
                      </p>
                      <p className="font-semibold text-slate-900 text-lg leading-tight">
                        {displayExpert}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="md:w-80 p-8 bg-slate-50/50 flex flex-col justify-center">
              <h3 className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-wider">
                Acciones
              </h3>

              <div className="flex flex-col gap-3 font-sans">
                <button
                  onClick={handleAddToCalendar}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand/40 hover:shadow-sm transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Calendar
                      size={18}
                      className="text-slate-400 group-hover:text-brand transition"
                    />
                    <span className="font-medium text-slate-700 text-sm">
                      Añadir al calendario
                    </span>
                  </div>
                </button>

                <a
                  href={
                    business.mapsUrl ||
                    `https://maps.google.com/?q=${encodeURIComponent(business.address || "")}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand/40 hover:shadow-sm transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <MapPin
                      size={18}
                      className="text-slate-400 group-hover:text-brand transition"
                    />
                    <span className="font-medium text-slate-700 text-sm">
                      Cómo llegar
                    </span>
                  </div>
                </a>

                <a
                  href={business.visual?.whatsappUrl || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand/40 hover:shadow-sm transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle
                      size={18}
                      className="text-slate-400 group-hover:text-brand transition"
                    />
                    <span className="font-medium text-slate-700 text-sm">
                      Escribir mensaje
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </div>
  );
}
