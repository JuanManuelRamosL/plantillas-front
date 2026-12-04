import {
  Route,
  Routes,
  useSearchParams,
  Navigate,
  useParams,
} from "react-router-dom";
import { useBusinessStore } from "../../store/useBusinessStore";

// 👇 IMPORTACIONES DE LAYOUT Y PÁGINAS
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
import RequireCustomerAuth from "./auth/RequireCustomerAuth";

// Plantillas dinámicas y páginas específicas
import EsteticaHomePage from "./pages/EsteticaHomePage";
import EsteticaContactPage from "./pages/EsteticaContactPage";
import BookingSuccessPage from "./pages/BookingSuccessPage";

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
      {/* 👇 ACÁ ESTABA EL ERROR: Faltaba esta línea */}
      <Route path="/:slug" element={<BookingLayout />}>
        <Route index element={<DynamicHomePage />} />

        <Route path="servicios" element={<DynamicServicesPage />} />
        <Route path="experto" element={<ExpertPage />} />
        <Route path="fecha" element={<DateTimePage />} />
        <Route path="pago" element={<PaymentPage />} />

        {/* Ruta para el éxito de la reserva */}
        <Route path="confirmado" element={<BookingSuccessPage />} />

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
