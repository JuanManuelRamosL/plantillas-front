import { useState, useRef, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useReviews } from "../context/ReviewsContext";

export default function ReviewsCarousel() {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const { reviews, loading } = useReviews();

  // Auto-scroll
  useEffect(() => {
    if (isHovered || reviews.length === 0) return;

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { current } = scrollRef;
        if (
          current.scrollLeft >=
          current.scrollWidth - current.clientWidth - 10
        ) {
          current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          const scrollAmount = window.innerWidth > 768 ? 400 : 300;
          current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isHovered, reviews.length]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = window.innerWidth > 768 ? 400 : 300;
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  if (loading || reviews.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-slate-50 py-20 border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10 flex items-end justify-between">
        <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Lo que dicen de nosotros
        </h2>

        <div className="hidden md:flex gap-2">
          <button
            onClick={() => scroll("left")}
            disabled={!showLeftArrow}
            className={`w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center transition
              ${showLeftArrow ? "hover:bg-brand hover:text-on-brand hover:border-brand text-slate-700" : "opacity-30 cursor-not-allowed text-slate-400"}`}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!showRightArrow}
            className={`w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center transition
              ${showRightArrow ? "hover:bg-brand hover:text-on-brand hover:border-brand text-slate-700" : "opacity-30 cursor-not-allowed text-slate-400"}`}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto pl-6 sm:pl-8 md:pl-6"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 snap-x snap-mandatory no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="snap-start shrink-0 w-[280px] sm:w-[350px] bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "fill-slate-200 text-slate-200"
                      }
                    />
                  ))}
                </div>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center font-bold text-brand">
                  {review.customerName?.charAt(0).toUpperCase() || "?"}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">
                    {review.customerName || "Anónimo"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {new Date(review.createdAt).toLocaleDateString("es-AR", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="w-6 shrink-0"></div>
        </div>
      </div>
    </div>
  );
}
