import {
  Route,
  Routes,
  useSearchParams,
  Navigate,
  useParams,
} from "react-router-dom";
import { useBusinessStore } from "../../store/useBusinessStore";

import BookingLayout from "./BookingLayout";
import ServicesPage from "./pages/ServicesPage";
import ExpertPage from "./pages/ExpertPage";
import DateTimePage from "./pages/DateTimePage";
import PaymentPage from "./pages/PaymentPage";
import ProfilePage from "./pages/ProfilePage";
import ProductsPage from "./pages/ProductsPage";
import CustomerLoginPage from "./pages/CustomerLoginPage";
import LocationPage from "./pages/LocationPage";
import CoursesPage from "./pages/CoursesPage";
import AppPage from "./pages/AppPage";
import ContactPage from "./pages/ContactPage";

// 👇 Importamos la nueva página
import TurnoDetailPage from "./pages/TurnoDetailPage";
import ReservaResultPage from "./pages/ReservaResultPage";

import EsteticaHomePage from "./pages/EsteticaHomePage";
import EsteticaContactPage from "./pages/EsteticaContactPage";

function useIsEstetica() {
  const { business } = useBusinessStore();
  const categoryStr = (business?.category || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return (
    categoryStr === "estetica" ||
    categoryStr === "salon" ||
    categoryStr === "belleza" ||
    categoryStr === "spa"
  );
}

function DynamicHomePage() {
  const isEstetica = useIsEstetica();
  const [searchParams] = useSearchParams();
  const isPreviewEstetica = searchParams.get("preview") === "estetica";

  if (isEstetica || isPreviewEstetica) {
    return <EsteticaHomePage />;
  }

  return <ServicesPage />;
}

function DynamicContactPage() {
  const isEstetica = useIsEstetica();
  if (isEstetica) return <EsteticaContactPage />;
  return <ContactPage />;
}

function DynamicServicesPage() {
  const isEstetica = useIsEstetica();
  const { slug } = useParams();

  if (isEstetica) {
    return <Navigate to={`/${slug}`} replace />;
  }

  return <ServicesPage />;
}

export default function BookingRoutes() {
  return (
    <Routes>
      <Route path="/:slug" element={<BookingLayout />}>
        <Route index element={<DynamicHomePage />} />
        <Route path="servicios" element={<DynamicServicesPage />} />
        <Route path="experto" element={<ExpertPage />} />
        <Route path="fecha" element={<DateTimePage />} />
        <Route path="pago" element={<PaymentPage />} />

        {/* 👇 NUEVA RUTA CON Y SIN ID 👇 */}
        <Route path="detalle-turno" element={<TurnoDetailPage />} />
        <Route path="detalle-turno/:id" element={<TurnoDetailPage />} />

        {/* Vuelta del checkout de MercadoPago: success | failure | pending */}
        <Route path="reserva/:result" element={<ReservaResultPage />} />

        <Route path="perfil" element={<ProfilePage />} />
        <Route path="productos" element={<ProductsPage />} />
        <Route path="ingresar" element={<CustomerLoginPage />} />
        <Route path="donde-estamos" element={<LocationPage />} />
        <Route path="cursos" element={<CoursesPage />} />
        <Route path="nuestra-app" element={<AppPage />} />
        <Route path="contacto" element={<DynamicContactPage />} />
      </Route>
    </Routes>
  );
}
