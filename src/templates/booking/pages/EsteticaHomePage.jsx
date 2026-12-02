import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBusinessStore } from "../../../store/useBusinessStore";
import { useBookingStore } from "../../../store/useBookingStore";
import { MapPin, Phone } from "lucide-react";
import Button from "../components/ui/Button";
import AnimateOnScroll from "../components/AnimateOnScroll";

export default function EsteticaHomePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { business, services } = useBusinessStore();
  const { setService } = useBookingStore();

  if (!business) return null;

  const groupedServices = services.reduce((acc, service) => {
    const cat = service.category || "Tratamientos";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(service);
    return acc;
  }, {});

  const bgCream = "#FCF9F7";
  const textDark = "#2D2A26";
  const primaryColor = "#C98B8B";
  const greenBg = "#D9E4D5";

  const handleReservar = (service) => {
    setService(service);
    navigate(`/${slug}/experto`);
  };

  // Función para bajar a la sección de horarios
  const scrollToHorarios = () => {
    document.getElementById("horarios")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="w-full font-serif overflow-hidden"
      style={{ backgroundColor: bgCream, color: textDark }}
    >
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="pt-4 md:pt-12">
          <AnimateOnScroll delay={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100/50 text-green-800 text-xs font-sans font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-600"></span>
              Hoy abierto · 09:00 — 20:00
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <h1 className="text-5xl md:text-7xl leading-tight mb-6">
              Tu piel, <span className="italic text-rose-400">en calma.</span>
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <p className="text-lg text-slate-600 font-sans mb-8 max-w-md leading-relaxed">
              Tratamientos faciales y corporales, depilación definitiva y
              cuidado de cejas y pestañas. Atención personalizada con turno
              previo.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={300}>
            <div className="flex gap-4 font-sans">
              {/* 👇 Cambiamos el texto a "Ver horarios" y la acción para que scrollee */}
              <Button
                onClick={scrollToHorarios}
                className="rounded-full px-8 py-3"
                style={{ backgroundColor: primaryColor, color: "#fff" }}
              >
                Ver horarios
              </Button>
              <Button
                onClick={() =>
                  document
                    .getElementById("tratamientos")
                    .scrollIntoView({ behavior: "smooth" })
                }
                variant="outline"
                className="rounded-full px-8 py-3 border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Ver tratamientos
              </Button>
            </div>
          </AnimateOnScroll>
        </div>

        <AnimateOnScroll
          delay={200}
          className="relative h-[400px] md:h-[600px] w-full max-w-md mx-auto mt-8 md:mt-0"
        >
          <div className="absolute inset-0 rounded-t-full overflow-hidden bg-[#F5EBEB] flex items-center justify-center shadow-sm">
            {business.visual?.coverImageUrl ? (
              <img
                src={business.visual.coverImageUrl}
                alt="Estética"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-slate-400 font-sans text-sm tracking-widest uppercase">
                Foto del Gabinete
              </span>
            )}
          </div>
        </AnimateOnScroll>
      </section>

      {/* 2. TRATAMIENTOS (Servicios) */}
      <section id="tratamientos" className="py-20 bg-[#F9F4F1]">
        <div className="max-w-5xl mx-auto px-6">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <p className="text-sm tracking-[0.2em] uppercase text-slate-500 mb-2 font-sans">
                Carta de Servicios
              </p>
              <h2 className="text-4xl md:text-5xl">Tratamientos</h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(groupedServices).map(([category, items], index) => (
              <AnimateOnScroll key={category} delay={index * 150}>
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 h-full">
                  <h3 className="text-2xl italic mb-6 text-slate-800">
                    {category}
                  </h3>
                  <div className="space-y-6 font-sans">
                    {items.map((service) => (
                      <div
                        key={service.id}
                        className="flex justify-between items-start gap-4 border-b border-slate-50 pb-4 last:border-0 last:pb-0"
                      >
                        <div>
                          <h4 className="font-semibold text-slate-900">
                            {service.name}
                          </h4>
                          <p className="text-xs text-slate-500 mt-1">
                            {service.description || "Tratamiento profesional"} ·{" "}
                            {service.duration || 60} min
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-sm font-bold text-slate-700">
                            ${service.price}
                          </span>
                          <button
                            onClick={() => handleReservar(service)}
                            className="text-xs px-4 py-1.5 rounded-full text-white transition hover:opacity-80"
                            style={{ backgroundColor: primaryColor }}
                          >
                            Reservar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HORARIOS Y AGENDA */}
      {/* 👇 Le agregamos el id="horarios" para poder scrollear desde el botón */}
      <section id="horarios" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <p className="text-sm tracking-[0.2em] uppercase text-slate-500 mb-2 font-sans">
                Agenda
              </p>
              <h2 className="text-4xl md:text-5xl">Horarios de atención</h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start font-sans">
            <AnimateOnScroll delay={100} className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl italic font-serif text-slate-800">
                    Diciembre 2026
                  </h3>
                  <div className="flex gap-4 text-xs">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#EBE2DA]"></span>{" "}
                      Abierto
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-white border border-slate-300"></span>{" "}
                      Cerrado
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center text-sm mb-2 text-slate-400 font-semibold">
                  {["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"].map(
                    (d) => (
                      <div key={d}>{d}</div>
                    ),
                  )}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {[...Array(31)].map((_, i) => {
                    const day = i + 1;
                    const isSelected = day === 2;
                    return (
                      <div
                        key={day}
                        className={`p-2 rounded-xl flex flex-col items-center justify-center min-h-[70px] border border-transparent ${isSelected ? "border-slate-800 bg-slate-50" : "bg-[#F9F4F1] hover:bg-[#EBE2DA] cursor-pointer transition"}`}
                      >
                        <span className="text-lg font-bold text-slate-700">
                          {day}
                        </span>
                        <span className="text-[10px] text-slate-500 mt-1">
                          9–20 h
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={250} className="lg:col-span-1">
              <h3 className="text-2xl italic font-serif text-slate-800 mb-6">
                Cada semana
              </h3>
              <div className="space-y-1">
                {[
                  { day: "Lunes", hours: "09:00 — 20:00" },
                  { day: "Martes", hours: "09:00 — 20:00" },
                  {
                    day: "Miércoles · hoy",
                    hours: "09:00 — 20:00",
                    active: true,
                  },
                  { day: "Jueves", hours: "09:00 — 20:00" },
                  { day: "Viernes", hours: "09:00 — 20:00" },
                  { day: "Sábado", hours: "09:00 — 14:00" },
                  { day: "Domingo", hours: "Cerrado", closed: true },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`flex justify-between items-center p-4 rounded-xl text-sm ${item.active ? "bg-[#E5E9E5]" : "bg-transparent"}`}
                  >
                    <span
                      className={
                        item.closed
                          ? "text-slate-400"
                          : "text-slate-700 font-medium"
                      }
                    >
                      {item.day}
                    </span>
                    <span
                      className={
                        item.closed ? "text-slate-400" : "text-slate-700"
                      }
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-6 leading-relaxed">
                Atención únicamente con turno. Te recomendamos llegar 10 minutos
                antes.
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* 4. CONTACTO */}
      <section className="py-20" style={{ backgroundColor: greenBg }}>
        <div className="max-w-5xl mx-auto px-6">
          <AnimateOnScroll>
            <div className="text-center mb-12">
              <p className="text-sm tracking-[0.2em] uppercase text-slate-600 mb-2 font-sans">
                Te esperamos
              </p>
              <h2 className="text-4xl md:text-5xl text-slate-800">Contacto</h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
            <AnimateOnScroll delay={100}>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                  <MapPin className="text-slate-400 mt-1" size={20} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Dirección
                    </p>
                    <p className="text-slate-800 font-medium">
                      {business.address ||
                        "Calle Ejemplo 567, 1º B · Barrio, Ciudad"}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                  <Phone className="text-slate-400 mt-1" size={20} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Teléfono y WhatsApp
                    </p>
                    <p className="text-slate-800 font-medium">
                      +54 9 11 0000 0000
                    </p>
                    <p className="text-slate-500 text-sm mt-1">
                      hola@auraestetica.com
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Redes
                  </p>
                  <div className="flex gap-2">
                    <span className="px-4 py-1.5 rounded-full border border-slate-200 text-sm text-slate-600">
                      Instagram
                    </span>
                    <span className="px-4 py-1.5 rounded-full border border-slate-200 text-sm text-slate-600">
                      Facebook
                    </span>
                    <span className="px-4 py-1.5 rounded-full border border-slate-200 text-sm text-slate-600">
                      TikTok
                    </span>
                  </div>
                </div>

                <button
                  className="w-full py-4 rounded-2xl text-white font-medium mt-4 hover:opacity-90 transition"
                  style={{ backgroundColor: primaryColor }}
                >
                  Escribinos por WhatsApp
                </button>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={250}>
              <div className="bg-white/50 rounded-3xl border border-white/60 flex items-center justify-center min-h-[350px] h-full backdrop-blur-sm">
                <p className="text-slate-500 text-sm font-medium tracking-widest uppercase">
                  Mapa de ubicación
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
