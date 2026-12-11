import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch } from "../../../api/client";

const ReviewsContext = createContext(null);

export function ReviewsProvider({ slug, children }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // 👇 1. CARGAR COMENTARIOS DESDE EL BACKEND 👇
  useEffect(() => {
    if (!slug) return;

    setLoading(true);
    console.log(
      `🔍 [ReviewsContext] Intentando cargar comentarios desde: /b/${slug}/comments`,
    );

    apiFetch(`/b/${slug}/comments`)
      .then((data) => {
        console.log(
          "✅ [ReviewsContext] Respuesta del backend (GET /comments):",
          data,
        );
        const rawComments = Array.isArray(data) ? data : data.comments || [];

        // Mapeamos la estructura exacta que devuelve tu backend
        const normalizedReviews = rawComments.map((c) => ({
          id: c.id || `rev_${Math.random()}`,
          rating: c.rating ?? 5,
          text: c.content || "",
          customerName: c.name || "Anónimo",
          createdAt: c.createdAt || new Date().toISOString(),
        }));

        setReviews(normalizedReviews);
      })
      .catch((err) => {
        console.error(
          "❌ [ReviewsContext] Error al cargar los comentarios del backend:",
          err,
        );
        setReviews([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  // 👇 2. GUARDAR UN COMENTARIO EN EL BACKEND 👇
  const addReview = async (review) => {
    // Estructura exacta que espera el backend
    const payload = {
      name: review.customerName,
      content: review.text,
      rating: review.rating,
    };

    console.log(
      `📤 [ReviewsContext] Intentando guardar comentario en: /b/${slug}/comments`,
    );
    console.log("📤 [ReviewsContext] Payload enviado:", payload);

    try {
      const savedReview = await apiFetch(`/b/${slug}/comments`, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      console.log(
        "✅ [ReviewsContext] Respuesta del backend (POST /comments):",
        savedReview,
      );

      // Mapeamos la respuesta del backend al formato del frontend
      const finalReview = {
        id: savedReview.id || `rev_${Date.now()}`,
        rating: savedReview.rating ?? review.rating,
        text: savedReview.content ?? review.text,
        customerName: savedReview.name ?? review.customerName,
        createdAt: savedReview.createdAt || new Date().toISOString(),
      };

      setReviews((prev) => [finalReview, ...prev]);
      return finalReview;
    } catch (err) {
      console.error(
        "❌ [ReviewsContext] Error al guardar el comentario en el backend:",
        err,
      );
      throw err;
    }
  };

  const api = useMemo(
    () => ({
      reviews,
      loading,
      addReview,
    }),
    [reviews, loading],
  );

  return (
    <ReviewsContext.Provider value={api}>{children}</ReviewsContext.Provider>
  );
}

export function useReviews() {
  const ctx = useContext(ReviewsContext);
  if (!ctx) throw new Error("useReviews debe usarse dentro de ReviewsProvider");
  return ctx;
}
