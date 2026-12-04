import { useParams } from "react-router-dom";
import { useBusinessStore } from "../../../store/useBusinessStore";
import { MapPin, Phone } from "lucide-react";
import AnimateOnScroll from "../components/AnimateOnScroll";

export default function EsteticaContactPage() {
  const { business } = useBusinessStore();

  if (!business) return null;

  const bgCream = "#FCF9F7";
  const textDark = "#2D2A26";
  const greenBg = "#D9E4D5";

  const socialNetworks = [
    { name: "Instagram", url: business.visual?.instagramUrl },
    { name: "Facebook", url: business.visual?.facebookUrl },
    { name: "TikTok", url: business.visual?.tiktokUrl },
  ].filter((network) => network.url);

  const getMapEmbedUrl = () => {
    const locationQuery =
      business.lat && business.lng
        ? `${business.lat},${business.lng}`
        : business.address;

    if (!locationQuery) return null;

    return `https://maps.google.com/maps?q=${encodeURIComponent(locationQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  const mapEmbedUrl = getMapEmbedUrl();

  return (
    <div
      className="w-full min-h-screen font-serif"
      style={{ backgroundColor: bgCream, color: textDark }}
    >
      <section className="py-20" style={{ backgroundColor: greenBg }}>
        <div className="max-w-5xl mx-auto px-6">
          <AnimateOnScroll delay={0}>
            <div className="text-center mb-12">
              <AnimateOnScroll delay={100}>
                <p className="text-sm tracking-[0.2em] uppercase text-slate-600 mb-2 font-sans">
                  Te esperamos
                </p>
              </AnimateOnScroll>
              <AnimateOnScroll delay={250}>
                <h2 className="text-4xl md:text-5xl text-slate-800">
                  Contacto
                </h2>
              </AnimateOnScroll>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
            <AnimateOnScroll delay={200}>
              <div className="space-y-4">
                <AnimateOnScroll delay={350}>
                  <div className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                    <MapPin className="text-slate-400 mt-1" size={20} />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Dirección
                      </p>
                      <p className="text-slate-800 font-medium">
                        {business.address || "Dirección no especificada"}
                      </p>
                    </div>
                  </div>
                </AnimateOnScroll>

                <AnimateOnScroll delay={500}>
                  <div className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-sm">
                    <Phone className="text-slate-400 mt-1" size={20} />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Teléfono y WhatsApp
                      </p>
                      <p className="text-slate-800 font-medium">
                        {business.supportPhone || "Consultar por WhatsApp"}
                      </p>
                    </div>
                  </div>
                </AnimateOnScroll>

                {socialNetworks.length > 0 && (
                  <AnimateOnScroll delay={650}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Redes
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {socialNetworks.map((net) => (
                          <a
                            key={net.name}
                            href={net.url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-1.5 rounded-full border border-slate-200 text-sm text-slate-600 hover:bg-brand hover:text-on-brand hover:border-brand transition-colors cursor-pointer"
                          >
                            {net.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </AnimateOnScroll>
                )}

                {/* 👇 BOTÓN DE WHATSAPP DINÁMICO 👇 */}
                <AnimateOnScroll delay={800}>
                  <a
                    href={business.visual?.whatsappUrl || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-4 rounded-2xl font-medium mt-4 hover:opacity-90 transition flex justify-center items-center bg-brand text-on-brand"
                  >
                    Escribinos por WhatsApp
                  </a>
                </AnimateOnScroll>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={400}>
              <div className="bg-white/50 rounded-3xl border border-white/60 overflow-hidden min-h-[350px] h-full backdrop-blur-sm relative">
                {mapEmbedUrl ? (
                  <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, position: "absolute", inset: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mapa de ubicación"
                  ></iframe>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-slate-500 text-sm font-medium tracking-widest uppercase">
                      Mapa no disponible
                    </p>
                  </div>
                )}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
