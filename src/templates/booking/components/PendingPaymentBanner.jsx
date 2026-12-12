import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Clock, Loader2 } from "lucide-react";
import { apiFetch } from "../../../api/client";
import { useBookings } from "../context/BookingsContext";
import Button from "./ui/Button";

// Si el cliente salió de MercadoPago sin pagar, el horario queda bloqueado hasta
// que vence la reserva. Este aviso le deja retomar el pago o liberar el horario
// (por ejemplo para volver a sacarlo enseguida).
export default function PendingPaymentBanner() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const { bookings, updateBookingStatus } = useBookings();
  const [now, setNow] = useState(() => Date.now());
  const [releasing, setReleasing] = useState(false);
  const [error, setError] = useState(null);

  // Re-evalúa cada 30 s para que el aviso desaparezca solo al vencer.
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);

  const pending = bookings.find(
    (b) =>
      b.businessSlug === slug &&
      b.status === "pending" &&
      b.checkoutUrl &&
      b.expiresAt &&
      new Date(b.expiresAt).getTime() > now,
  );

  // En la vuelta de MP la página de resultado ya informa el estado.
  if (!pending || pathname.includes("/reserva/")) return null;

  const minutesLeft = Math.max(
    1,
    Math.ceil((new Date(pending.expiresAt).getTime() - now) / 60000),
  );

  const release = async () => {
    setReleasing(true);
    setError(null);
    try {
      await apiFetch(`/b/${slug}/appointments/${pending.id}/cancel`, {
        method: "POST",
        body: JSON.stringify({ email: pending.clientEmail }),
      });
      updateBookingStatus(pending.id, "expired");
      // Recarga para que la disponibilidad muestre el horario libre.
      window.location.reload();
    } catch (err) {
      setError(err.message || "No se pudo liberar el horario");
      setReleasing(false);
    }
  };

  return (
    <div className="bg-amber-50 border-b border-amber-200">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-start gap-2 flex-1 text-sm text-amber-900">
          <Clock size={18} className="mt-0.5 shrink-0" />
          <p>
            Tenés un turno de <strong>{pending.serviceName}</strong> esperando el
            pago de la seña. Lo guardamos {minutesLeft} min más.
            {error && <span className="block text-red-600 mt-1">{error}</span>}
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => (window.location.href = pending.checkoutUrl)}>
            Ir a pagar
          </Button>
          <Button size="sm" variant="outline" onClick={release} disabled={releasing}>
            {releasing && <Loader2 size={14} className="animate-spin" />}
            Liberar horario
          </Button>
        </div>
      </div>
    </div>
  );
}
