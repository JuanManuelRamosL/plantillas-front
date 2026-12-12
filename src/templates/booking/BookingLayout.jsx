import { useState, useEffect } from "react";
import { NavLink, Outlet, useParams, useLocation } from "react-router-dom";
import { Menu, X, MapPin, MessageCircle } from "lucide-react";
import { useBusinessStore } from "../../store/useBusinessStore";
import { buildBrandPalette } from "../../utils/palettes";
import {
  CustomerAuthProvider,
  useCustomerAuth,
} from "./auth/CustomerAuthContext";
import { BookingProvider } from "./context/BookingContext";
import { BookingsProvider } from "./context/BookingsContext";
import { PointsProvider } from "./context/PointsContext";
import { ReviewsProvider } from "./context/ReviewsContext";
import ReviewsCarousel from "./components/ReviewsCarousel";
import SkeletonLoader from "./components/SkeletonLoader";
import EsteticaSkeletonLoader from "./components/EsteticaSkeletonLoader";
import AnimateOnScroll from "./components/AnimateOnScroll";
import SocialIcon from "./components/SocialIcon";
import PendingPaymentBanner from "./components/PendingPaymentBanner";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function LayoutInner({ business, services, palette }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const { customer } = useCustomerAuth();
  const location = useLocation();

  // 👇 ACÁ SE DEFINE SI ES ESTÉTICA O BARBERÍA 👇
  const categoryStr = (business?.category || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const isEstetica =
    categoryStr === "estetica" ||
    categoryStr === "salon" ||
    categoryStr === "belleza" ||
    categoryStr === "spa";

  const isHome =
    location.pathname === `/${business.slug}` ||
    location.pathname === `/${business.slug}/`;

  useEffect(() => {
    if (business?.visual?.logoUrl) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = business.visual.logoUrl;
    }
  }, [business?.visual?.logoUrl]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      const raf = requestAnimationFrame(() => {
        setTimeout(() => setAnimateIn(true), 20);
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setAnimateIn(false);
      const timer = setTimeout(() => setIsMounted(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const footerBg =
    business.visual?.coverImageUrl ||
    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2000&auto=format&fit=crop";

  const socialNetworks = [
    { category: "instagram", url: business.visual?.instagramUrl },
    { category: "tiktok", url: business.visual?.tiktokUrl },
    { category: "facebook", url: business.visual?.facebookUrl },
    { category: "twitter", url: business.visual?.twitterUrl },
    { category: "whatsapp", url: business.visual?.whatsappUrl },
  ].filter((network) => network.url);

  const handleServiciosClick = (e) => {
    if (isEstetica) {
      e.preventDefault();
      setIsOpen(false);

      if (isHome) {
        document
          .getElementById("tratamientos")
          ?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = `/${business.slug}#tratamientos`;
      }
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col ${isEstetica ? "font-serif" : ""}`}
      style={{
        ...palette.cssVars,
        backgroundColor: isEstetica ? "#FCF9F7" : "#f8fafc",
        color: isEstetica ? "#2D2A26" : "#0f172a",
      }}
    >
      {/* HEADER FIJO */}
      <header
        className={`w-full sticky top-0 z-50 border-b transition-all duration-300 ${
          isEstetica
            ? "bg-[#FCF9F7]/95 backdrop-blur-md border-[#EBE2DA]"
            : "bg-white/90 backdrop-blur-md border-slate-200 shadow-sm"
        }`}
      >
        <div className="px-4 sm:px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
          <NavLink
            to={`/${business.slug}`}
            className="flex items-center gap-2"
            onClick={() => setIsOpen(false)}
          >
            {business.visual?.logoUrl ? (
              <img
                src={business.visual.logoUrl}
                alt={business.name}
                className="h-10 sm:h-12 w-auto object-contain"
              />
            ) : (
              <span
                className={`text-xl sm:text-3xl uppercase ${
                  isEstetica
                    ? "font-serif italic tracking-wide text-[#2D2A26]"
                    : "font-black tracking-tighter text-slate-900"
                }`}
              >
                {business.name}
              </span>
            )}
          </NavLink>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <NavLink
              to={`/${business.slug}`}
              className={`transition ${isEstetica ? "text-slate-600 hover:text-brand" : "text-slate-800 hover:text-brand"}`}
            >
              Inicio
            </NavLink>

            <NavLink
              to={isEstetica ? "#" : `/${business.slug}/servicios`}
              onClick={handleServiciosClick}
              className={`transition cursor-pointer ${isEstetica ? "text-slate-600 hover:text-brand" : "text-slate-800 hover:text-brand"}`}
            >
              Servicios
            </NavLink>

            <NavLink
              to={`/${business.slug}/contacto`}
              className={`transition ${isEstetica ? "text-slate-600 hover:text-brand" : "text-slate-800 hover:text-brand"}`}
            >
              Contacto
            </NavLink>

            <NavLink
              to={`/${business.slug}/perfil`}
              className="px-6 py-2.5 rounded-full transition-all shadow-sm font-medium bg-brand text-on-brand hover:opacity-90 hover:scale-105"
            >
              {customer
                ? "Mi perfil"
                : isEstetica
                  ? "Reservar turno"
                  : "Reservar"}
            </NavLink>
          </nav>

          <button
            className={`md:hidden p-2 -mr-2 focus:outline-none transition-transform active:scale-95 ${isEstetica ? "text-[#2D2A26]" : "text-slate-900"}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MENÚ MOBILE */}
      {isMounted && (
        <div
          className={`fixed inset-0 z-40 md:hidden bg-slate-900/40 backdrop-blur-sm transition-opacity duration-500 ease-in-out ${
            animateIn ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsOpen(false)}
        >
          <div
            className={`absolute top-0 left-0 right-0 shadow-2xl rounded-b-[2rem] pt-20 pb-8 px-6 flex flex-col gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isEstetica ? "bg-[#FCF9F7]" : "bg-white"
            } ${
              animateIn
                ? "translate-y-0 opacity-100"
                : "-translate-y-full opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <NavLink
              to={`/${business.slug}`}
              className={`text-xl font-bold border-b py-4 ${isEstetica ? "text-[#2D2A26] border-[#EBE2DA]" : "text-slate-800 border-slate-100"}`}
            >
              Inicio
            </NavLink>

            <NavLink
              to={isEstetica ? "#" : `/${business.slug}/servicios`}
              onClick={handleServiciosClick}
              className={`text-xl font-bold border-b py-4 cursor-pointer ${isEstetica ? "text-[#2D2A26] border-[#EBE2DA]" : "text-slate-800 border-slate-100"}`}
            >
              Servicios
            </NavLink>

            <NavLink
              to={`/${business.slug}/contacto`}
              className={`text-xl font-bold border-b py-4 ${isEstetica ? "text-[#2D2A26] border-[#EBE2DA]" : "text-slate-800 border-slate-100"}`}
            >
              Contacto
            </NavLink>

            <NavLink
              to={`/${business.slug}/perfil`}
              className="mt-6 font-bold text-center px-6 py-3.5 rounded-full shadow-lg text-lg transition bg-brand text-on-brand hover:opacity-90"
            >
              {customer
                ? "Mi perfil"
                : isEstetica
                  ? "Reservar turno"
                  : "Reservar turno"}
            </NavLink>
          </div>
        </div>
      )}

      <PendingPaymentBanner />

      <main className="flex-1 w-full relative z-10">
        <Outlet />
      </main>

      {isHome && !isEstetica && (
        <AnimateOnScroll>
          <ReviewsCarousel />
        </AnimateOnScroll>
      )}

      {/* FOOTER */}
      {isEstetica ? (
        <footer className="relative w-full bg-[#E5E9E5] border-t border-[#d1d6d1] mt-auto">
          {/* 👇 ACHICAMOS EL FOOTER: py-16 a py-10 👇 */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
            <div className="flex flex-col md:grid md:grid-cols-3 gap-8 lg:gap-8 items-start mb-8">
              <AnimateOnScroll delay={0} className="w-full order-1">
                <h2 className="text-2xl font-serif italic text-[#2D2A26] mb-2">
                  {business.name}
                </h2>
                <p className="text-sm font-sans text-slate-600 leading-relaxed max-w-xs">
                  Tu bienestar es nuestra prioridad. Reservá tu turno y
                  consentite.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll delay={150} className="w-full order-2">
                <h3 className="text-[#2D2A26] font-sans font-bold uppercase tracking-widest text-xs mb-3">
                  Ubicación
                </h3>
                <div className="flex flex-row items-start gap-3">
                  <MapPin size={18} className="text-[#7A8A7A] shrink-0 mt-1" />
                  <p className="leading-relaxed text-sm font-sans text-slate-600">
                    {business.address || "Dirección no especificada"}
                  </p>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll delay={300} className="w-full order-3">
                <h3 className="text-[#2D2A26] font-sans font-bold uppercase tracking-widest text-xs mb-3">
                  Seguinos en redes
                </h3>
                <div className="flex gap-3">
                  {socialNetworks.length > 0 ? (
                    socialNetworks.map((network) => (
                      <a
                        key={network.category}
                        href={network.url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-brand hover:text-on-brand transition hover:-translate-y-1 text-[#7A8A7A] capitalize shadow-sm"
                        title={network.category}
                      >
                        <SocialIcon category={network.category} size={16} />
                      </a>
                    ))
                  ) : (
                    <p className="text-slate-500 font-sans italic text-sm">
                      No hay redes cargadas
                    </p>
                  )}
                </div>
              </AnimateOnScroll>
            </div>

            <AnimateOnScroll delay={450} className="w-full">
              <a
                href={business.visual?.whatsappUrl || "#"}
                target="_blank"
                rel="noreferrer"
                className="bg-brand text-on-brand px-6 py-3 rounded-xl font-sans font-bold flex items-center justify-center gap-2 hover:opacity-90 transition shadow-md w-full text-sm"
              >
                <MessageCircle size={18} /> Contactar por WhatsApp
              </a>
            </AnimateOnScroll>
          </div>

          <div className="border-t border-[#d1d6d1] w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 font-sans gap-2">
              <p className="font-bold text-[#2D2A26] uppercase">
                {business.name}
              </p>
              {/* 👇 CRÉDITO DE D'ART 👇 */}
              <p className="flex items-center gap-1">
                Hecho con{" "}
                <a
                  href="https://darturn.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-brand hover:underline"
                >
                  D'Art
                </a>
              </p>
              <p>
                © {new Date().getFullYear()} {business.name}. Todos los derechos
                reservados.
              </p>
            </div>
          </div>
        </footer>
      ) : (
        <footer className="relative w-full overflow-hidden border-t border-slate-800 mt-auto">
          <div className="absolute inset-0">
            <img
              src={footerBg}
              alt="Fondo contacto"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm"></div>
          </div>

          {/* 👇 ACHICAMOS EL FOOTER: py-16 a py-10 👇 */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex flex-col md:grid md:grid-cols-3 gap-8 lg:gap-8 items-start">
              <AnimateOnScroll
                delay={0}
                className="order-1 md:order-none flex flex-col items-center text-center md:items-start md:text-left w-full"
              >
                <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-3">
                  Ubicación
                </h3>
                <div className="flex flex-row items-center md:items-start gap-3">
                  <MapPin size={20} className="text-white shrink-0" />
                  <p className="leading-relaxed text-sm text-slate-300">
                    {business.address || "Dirección no especificada"}
                  </p>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll
                delay={150}
                className="order-2 md:order-none flex flex-col items-center text-center md:items-start md:text-left w-full"
              >
                <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-3">
                  Seguinos en redes
                </h3>
                <div className="flex gap-3">
                  {socialNetworks.length > 0 ? (
                    socialNetworks.map((network) => (
                      <a
                        key={network.category}
                        href={network.url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand hover:text-on-brand hover:border-brand transition hover:-translate-y-1 text-white capitalize"
                        title={network.category}
                      >
                        <SocialIcon category={network.category} size={18} />
                      </a>
                    ))
                  ) : (
                    <p className="text-slate-500 italic text-sm">
                      No hay redes cargadas
                    </p>
                  )}
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll
                delay={300}
                className="order-3 md:order-none flex flex-col items-center text-center md:items-start md:text-left w-full mt-4 md:mt-0 pt-6 md:pt-0 border-t border-white/10 md:border-0"
              >
                <h2 className="text-2xl sm:text-3xl font-black tracking-tighter uppercase text-white mb-3">
                  {business.name}
                </h2>
                <p className="text-sm text-slate-400 mb-4 leading-relaxed max-w-xs mx-auto md:mx-0">
                  Tu próximo turno te está esperando. Escribinos y coordinamos.
                </p>
                <a
                  href={business.visual?.whatsappUrl || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-brand text-on-brand px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg text-sm w-full sm:w-auto"
                >
                  <MessageCircle size={16} /> Contactar por WhatsApp
                </a>
              </AnimateOnScroll>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/10 w-full bg-black/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-2">
              <p className="font-bold text-white text-sm uppercase">
                {business.name}
              </p>
              {/* 👇 CRÉDITO DE D'ART 👇 */}
              <p className="flex items-center gap-1">
                Hecho con{" "}
                <a
                  href="https://dart.com.ar"
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-white hover:underline"
                >
                  D'Art
                </a>
              </p>
              <p className="text-center sm:text-right">
                © {new Date().getFullYear()} {business.name}. Todos los derechos
                reservados.
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default function BookingLayout() {
  const { slug } = useParams();
  const { business, services, loading, error, fetchBusinessData } =
    useBusinessStore();

  useEffect(() => {
    fetchBusinessData(slug);
  }, [slug, fetchBusinessData]);

  // 👇 CONSOLE LOG PERMANENTE 👇
  useEffect(() => {
    if (business) {
      console.log("=== DATOS COMPLETOS DEL NEGOCIO ===", business);
      console.log("=== SERVICIOS COMPLETOS ===", services);
      if (services && services.length > 0) {
        console.log("=== ESTRUCTURA DEL PRIMER SERVICIO ===", services[0]);
      }
    }
  }, [business, services]);
  // 👆 FIN DEL CONSOLE LOG 👆

  if (loading) {
    const isEsteticaLoading =
      business?.category?.toLowerCase().includes("estetica") ||
      slug.includes("estetica") ||
      slug.includes("salon") ||
      slug.includes("belleza");

    if (isEsteticaLoading) {
      return <EsteticaSkeletonLoader />;
    }
    return <SkeletonLoader />;
  }

  if (error || !business) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 text-center bg-slate-50">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Negocio no encontrado
          </h2>
          <p className="text-slate-500 mt-2">
            {error || `No existe un negocio con la URL "${slug}".`}
          </p>
        </div>
      </div>
    );
  }

  const rawBrandColor = business.visual?.brandColor || "#4f46e5";
  const palette = buildBrandPalette(rawBrandColor);

  return (
    <CustomerAuthProvider>
      <BookingsProvider>
        <PointsProvider>
          <ReviewsProvider slug={slug}>
            <BookingProvider slug={slug}>
              <ScrollToTop />
              <LayoutInner
                business={business}
                services={services}
                palette={palette}
              />
            </BookingProvider>
          </ReviewsProvider>
        </PointsProvider>
      </BookingsProvider>
    </CustomerAuthProvider>
  );
}
