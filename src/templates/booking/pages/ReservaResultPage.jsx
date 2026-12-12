import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";
import { apiFetch } from "../../../api/client";
import { useBookingStore } from "../../../store/useBookingStore";
import { useBookings } from "../context/BookingsContext";
import Button from "../components/ui/Button";

// MercadoPago vuelve a /:slug/reserva/(success|failure|pending)?payment_id=...&status=...
// Le avisamos al back para que verifique el pago con MP (respaldo del webhook)
// y actualizamos el turno que quedó guardado como "pending" en PaymentPage.
export default function ReservaResultPage() {
  const { slug, result } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { clearBooking } = useBookingStore();
  const { updateBookingStatus } = useBookings();

  const paymentId = params.get("payment_id") || params.get("collection_id");
  const mpStatus = params.get("status") || params.get("collection_status");

  const [state, setState] = useState(
    result === "failure" ? "failure" : paymentId ? "loading" : "pending",
  );
  const [appointmentId, setAppointmentId] = useState(null);
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    if (result === "failure" || !paymentId || paymentId === "null") {
      if (result === "failure") clearBooking();
      return;
    }

    apiFetch(`/b/${slug}/payments/mp-return`, {
      method: "POST",
      body: JSON.stringify({ paymentId }),
    })
      .then((r) => {
        if (r.appointmentId) {
          setAppointmentId(String(r.appointmentId));
          updateBookingStatus(String(r.appointmentId), r.appointmentStatus);
        }
        if (r.appointmentStatus === "confirmed") setState("success");
        else if (r.appointmentStatus === "conflict") setState("conflict");
        else if (r.paymentStatus === "rejected" || r.paymentStatus === "cancelled") setState("failure");
        else setState("pending");
        clearBooking();
      })
      .catch(() => {
        // Si no pudimos verificar, nos guiamos por lo que dijo MP en la URL.
        setState(mpStatus === "approved" ? "success" : "pending");
        clearBooking();
      });
  }, [slug, result, paymentId, mpStatus, clearBooking, updateBookingStatus]);

  const content = {
    loading: {
      icon: <Loader2 size={48} className="animate-spin text-brand" />,
      title: "Verificando tu pago...",
      text: "Esto tarda unos segundos.",
    },
    success: {
      icon: <CheckCircle2 size={48} className="text-emerald-500" />,
      title: "¡Turno confirmado!",
      text: "Recibimos tu seña. Te esperamos.",
    },
    pending: {
      icon: <Clock size={48} className="text-amber-500" />,
      title: "Pago en proceso",
      text: "Tu pago todavía se está procesando. Cuando se acredite, el turno queda confirmado.",
    },
    conflict: {
      icon: <Clock size={48} className="text-amber-500" />,
      title: "Pago recibido",
      text: "Tu reserva había vencido y el horario se ocupó. El negocio se va a comunicar con vos para reprogramar.",
    },
    failure: {
      icon: <XCircle size={48} className="text-red-500" />,
      title: "El pago no se completó",
      text: "No se cobró la seña y el turno no quedó reservado. Podés intentarlo de nuevo.",
    },
  }[state];

  return (
    <div className="bg-main min-h-screen py-20 px-4">
      <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm flex flex-col items-center gap-4">
        {content.icon}
        <h1 className="text-2xl font-black text-slate-900">{content.title}</h1>
        <p className="text-slate-500">{content.text}</p>
        {state !== "loading" && (
          <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full justify-center">
            {state === "failure" ? (
              <Button onClick={() => navigate(`/${slug}`)}>Reservar de nuevo</Button>
            ) : (
              <>
                {appointmentId && (
                  <Button onClick={() => navigate(`/${slug}/detalle-turno/${appointmentId}`)}>
                    Ver turno
                  </Button>
                )}
                <Button variant="outline" onClick={() => navigate(`/${slug}/perfil`)}>
                  Ir a mi perfil
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
