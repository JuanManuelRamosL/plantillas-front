import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  Scissors,
  LogOut,
  QrCode,
  MessageSquare,
  Award,
  AlertCircle,
  ChevronRight,
} from "lucide-react";
import { useBusinessStore } from "../../../store/useBusinessStore";
import { useBookings } from "../context/BookingsContext";
import { useCustomerAuth } from "../auth/CustomerAuthContext";
import { usePoints } from "../context/PointsContext";
import { useReviews } from "../context/ReviewsContext";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import QrScannerModal from "../components/QrScannerModal";
import StarRating from "../components/StarRating";
import AnimateOnScroll from "../components/AnimateOnScroll";

export default function ProfilePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const { business } = useBusinessStore();
  const { bookings } = useBookings();
  const { customer, logout } = useCustomerAuth();
  const { points } = usePoints();
  const { reviews, addReview } = useReviews();

  const [scannerOpen, setScannerOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  if (!business) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center">
        <p className="text-slate-500">Cargando información del negocio...</p>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <AlertCircle size={28} className="text-slate-400" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">
          Iniciá sesión para ver tu perfil
        </h2>
        <p className="text-slate-500 text-sm mb-6 max-w-xs">
          Necesitás ingresar a tu cuenta para ver tus turnos, puntos y dejar
          reseñas.
        </p>
        <Button onClick={() => navigate(`/${slug}/ingresar`)}>
          Ingresar a mi cuenta
        </Button>
      </div>
    );
  }

  const now = new Date();

  const businessBookings = bookings
    .filter((b) => b.businessSlug === business.slug)
    .map((b) => ({
      ...b,
      dateTime: new Date(b.dateTime),
      // Pendiente de pago que no se pagó a tiempo: el horario ya se liberó.
      status:
        b.status === "pending" && b.expiresAt && new Date(b.expiresAt) <= now
          ? "expired"
          : b.status,
    }));

  const isClosed = (b) =>
    b.status === "completed" || b.status === "cancelled" || b.status === "expired";

  const activeBookings = businessBookings
    .filter((b) => b.dateTime >= now && !isClosed(b))
    .sort((a, b) => a.dateTime - b.dateTime);

  const pastBookings = businessBookings
    .filter((b) => b.dateTime < now || isClosed(b))
    .sort((a, b) => b.dateTime - a.dateTime);

  const nextBooking = activeBookings[0] ?? null;

  const handleLogout = () => {
    logout();
    navigate(`/${slug}`);
  };

  const handleScan = (text) => {
    console.log("[ProfilePage] QR recibido:", text);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (reviewRating === 0 || !reviewText.trim()) return;

    try {
      await addReview({
        rating: reviewRating,
        text: reviewText.trim(),
        customerName: customer?.name ?? "Anónimo",
      });

      setReviewRating(0);
      setReviewText("");
      setReviewSubmitted(true);
      setTimeout(() => setReviewSubmitted(false), 3000);
    } catch (err) {
      console.error("Error al enviar el comentario:", err);
      // Acá podrías mostrar un mensaje de error al usuario
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-0 overflow-hidden">
      <AnimateOnScroll delay={0}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center font-semibold text-lg">
            {customer?.name?.[0]?.toUpperCase() ?? "?"}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold text-slate-900 truncate">
              {customer?.name}
            </h2>
            <p className="text-xs text-slate-500 truncate">{customer?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800"
          >
            <LogOut size={14} /> Salir
          </button>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll delay={150}>
        <div className="grid grid-cols-2 gap-3 mb-8">
          <Card className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Award size={18} />
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Puntos</p>
              <p className="text-lg font-semibold text-slate-900">{points}</p>
            </div>
          </Card>

          <button
            type="button"
            onClick={() => setScannerOpen(true)}
            className="text-left"
          >
            <Card className="p-4 flex items-center gap-3 hover:border-brand/30 hover:shadow-md transition cursor-pointer h-full">
              <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                <QrCode size={18} />
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Escanear</p>
                <p className="text-sm font-medium text-slate-900">Código QR</p>
              </div>
            </Card>
          </button>
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll delay={300}>
        <div className="mb-8">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Calendar size={16} className="text-brand" /> Turnos Activos
          </h3>

          {nextBooking ? (
            <div className="space-y-3">
              <Link
                to={`/${slug}/detalle-turno/${nextBooking.id}`}
                className="block bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition group"
              >
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        tone={
                          nextBooking.status === "confirmed"
                            ? "success"
                            : "brand"
                        }
                      >
                        {labelForStatus(nextBooking.status)}
                      </Badge>
                      <span className="text-xs text-slate-400">
                        #{nextBooking.id.split("-")[1] || nextBooking.id}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">
                      {nextBooking.serviceName}
                    </h4>
                    <p className="text-sm text-slate-500 mb-3">
                      con {nextBooking.expertName}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700 bg-slate-50 p-2 rounded-lg">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-slate-400" />
                        {nextBooking.dateTime.toLocaleDateString("es-AR", {
                          weekday: "long",
                          day: "numeric",
                          month: "long",
                        })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} className="text-slate-400" />
                        {nextBooking.dateTime.toLocaleTimeString("es-AR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}{" "}
                        hs
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center justify-between sm:justify-end gap-3 mt-4 sm:mt-0 border-t sm:border-t-0 border-slate-100 pt-4 sm:pt-0">
                    <span className="text-sm font-bold text-brand group-hover:underline">
                      Ver detalle
                    </span>
                    <div className="w-8 h-8 rounded-full bg-brand/10 text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-on-brand transition">
                      <ChevronRight size={18} />
                    </div>
                  </div>
                </div>
              </Link>

              {activeBookings.slice(1).map((b) => (
                <Link
                  key={b.id}
                  to={`/${slug}/detalle-turno/${b.id}`}
                  className="block bg-white rounded-xl shadow-sm border border-slate-200 hover:border-brand/50 hover:shadow-md transition"
                >
                  <div className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-500 flex items-center justify-center shrink-0">
                      <Scissors size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {b.serviceName}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {b.expertName} ·{" "}
                        {b.dateTime.toLocaleDateString("es-AR", {
                          day: "2-digit",
                          month: "2-digit",
                        })}{" "}
                        a las{" "}
                        {b.dateTime.toLocaleTimeString("es-AR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <Badge tone="neutral">{labelForStatus(b.status)}</Badge>
                    <ChevronRight size={16} className="text-slate-300" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No tenés turnos activos"
              description="Reservá tu primer turno para que aparezca acá."
              action={
                <Button onClick={() => navigate(`/${slug}`)}>
                  <Scissors size={14} /> Reservar turno
                </Button>
              }
            />
          )}
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll delay={activeBookings.length > 1 ? 600 : 450}>
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3 mt-8">
          Historial
        </h3>
        <div className="grid gap-2 mb-8">
          {pastBookings.length === 0 && (
            <p className="text-sm text-slate-500">
              Aún no tenés turnos anteriores.
            </p>
          )}
          {pastBookings.map((b) => (
            <Link
              key={b.id}
              to={`/${slug}/detalle-turno/${b.id}`}
              className="block bg-white rounded-xl border border-slate-200 hover:bg-slate-50 transition"
            >
              <div className="p-4 flex items-center gap-3 opacity-70">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                  <Scissors size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {b.serviceName}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {b.dateTime.toLocaleDateString("es-AR", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <Badge tone="neutral">{labelForStatus(b.status)}</Badge>
              </div>
            </Link>
          ))}
        </div>
      </AnimateOnScroll>

      <AnimateOnScroll delay={activeBookings.length > 1 ? 750 : 600}>
        <div className="border-t border-slate-100 pt-8">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
            <MessageSquare size={16} /> Dejá tu comentario
          </h3>

          {reviewSubmitted && (
            <div className="mb-3 text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2 animate-fade-in-up">
              ¡Gracias por tu comentario!
            </div>
          )}

          <Card className="p-5 mb-4 shadow-sm border-slate-200">
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <p className="text-xs text-slate-600 mb-1 font-medium">
                  ¿Cómo fue tu experiencia?
                </p>
                <StarRating
                  value={reviewRating}
                  onChange={setReviewRating}
                  size={24}
                />
              </div>
              <div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Contanos qué te pareció el servicio…"
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                />
              </div>
              <Button
                type="submit"
                disabled={reviewRating === 0 || !reviewText.trim()}
                size="sm"
                className="w-full sm:w-auto"
              >
                Enviar comentario
              </Button>
            </form>
          </Card>

          {reviews.length > 0 && (
            <div className="grid gap-2">
              {reviews.slice(0, 3).map((r) => (
                <Card key={r.id} className="p-4 border-slate-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-800">
                      {r.customerName}
                    </span>
                    <StarRating value={r.rating} size={12} readOnly />
                  </div>
                  <p className="text-xs text-slate-600">{r.text}</p>
                </Card>
              ))}
            </div>
          )}
        </div>
      </AnimateOnScroll>

      <QrScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onScan={handleScan}
      />
    </div>
  );
}

function labelForStatus(status) {
  switch (status) {
    case "confirmed":
      return "Confirmado";
    case "deposit-paid":
      return "Seña pagada";
    case "pending":
      return "Pago pendiente";
    case "expired":
      return "Vencido (sin pago)";
    case "conflict":
      return "Pagado - a reprogramar";
    case "completed":
      return "Completado";
    case "cancelled":
      return "Cancelado";
    default:
      return status;
  }
}
