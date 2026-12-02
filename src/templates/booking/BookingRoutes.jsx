import { Route, Routes, useSearchParams } from "react-router-dom";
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

// 👇 Ya no importamos RequireCustomerAuth si vamos a quitar la protección por ahora
// import RequireCustomerAuth from "./auth/RequireCustomerAuth";
import EsteticaHomePage from "./pages/EsteticaHomePage";

function DynamicHomePage() {
  const { business } = useBusinessStore();
  const [searchParams] = useSearchParams();

  const isPreviewEstetica = searchParams.get("preview") === "estetica";

  // Lógica para leer category y normalizar el texto
  const categoryStr = (business?.category || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const isEstetica =
    categoryStr === "estetica" ||
    categoryStr === "salon" ||
    categoryStr === "belleza" ||
    categoryStr === "spa";

  if (isEstetica || isPreviewEstetica) {
    return <EsteticaHomePage />;
  }

  return <ServicesPage />;
}

export default function BookingRoutes() {
  return (
    <Routes>
      <Route path="/:slug" element={<BookingLayout />}>
        <Route index element={<DynamicHomePage />} />

        <Route path="servicios" element={<ServicesPage />} />
        <Route path="experto" element={<ExpertPage />} />
        <Route path="fecha" element={<DateTimePage />} />
        <Route path="pago" element={<PaymentPage />} />

        {/* 👇 QUITAMOS RequireCustomerAuth DE ACÁ TEMPORALMENTE */}
        <Route path="perfil" element={<ProfilePage />} />

        <Route path="productos" element={<ProductsPage />} />
        <Route path="ingresar" element={<CustomerLoginPage />} />
        <Route path="donde-estamos" element={<LocationPage />} />
        <Route path="cursos" element={<CoursesPage />} />
        <Route path="nuestra-app" element={<AppPage />} />
        <Route path="contacto" element={<ContactPage />} />
      </Route>
    </Routes>
  );
}
