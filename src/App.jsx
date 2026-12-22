import { lazy, Suspense } from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";
import NavbarTop from "./components/NavbarTop";
import Home from "./components/Home";
import { Header } from "./components/Header";
//import { Estamentos } from "./components/Estamentos";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const Nosotros = lazy(() => import("./components/Nosotros"));
const Contacto = lazy(() => import("./components/Contacto"));
const Horarios = lazy(() => import("./pages/Horarios"));
const Materiales = lazy(() => import("./pages/Materiales"));
const Evaluaciones = lazy(() => import("./pages/Evaluaciones"));
const Noticia = lazy(() => import("./components/Noticia"));
const Noticias = lazy(() => import("./components/Noticias"));
const NoticiasScraper = lazy(() => import("./components/NoticiasScraper"));
const NotFound = lazy(() => import("./components/NotFound"));
const Comunicados = lazy(() =>
  import("./pages/Comunicados").then((m) => ({ default: m.Comunicados }))
);
const SocioeconomicForm = lazy(() => import("./pages/SocioeconomicForm"));
const MatriculaPage = lazy(() => import("./pages/MatriculaPage"));
const Reuniones = lazy(() => import("./pages/Reuniones"));
const CentroDePadres = lazy(() => import("./pages/CentroDePadres"));
const CardShowcase = lazy(() => import("./pages/CardShowcase"));
const EstamentosPage = lazy(() => import("./pages/EstamentosPage"));
const CentroDeAlumnos = lazy(() => import("./pages/CentroDeAlumnos"));
const InfoCra = lazy(() => import("./pages/InfoCra"));
const Booktuber = lazy(() => import("./pages/Booktuber"));
const Calendarios = lazy(() => import("./pages/Calendarios"));
const CalendarioOficial = lazy(() => import("./pages/CalendarioOficial"));
const Anexos = lazy(() => import("./pages/Anexos"));
const BecaVulnerabilidad = lazy(() => import("./pages/BecaVulnerabilidad"));
const DocumentosPage = lazy(() => import("./pages/DocumentosPage"));
const Acle = lazy(() => import("./pages/Acle"));
const Plataformas = lazy(() => import("./pages/Plataformas"));

const cargando = <div className="container py-5 text-center">Cargando…</div>;

// Menú, encabezado y pie comunes a todas las páginas del sitio
function Sitio() {
  return (
    <>
      <NavbarTop />
      <Header />
      <Suspense fallback={cargando}>
        <Outlet />
      </Suspense>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={cargando}>
      <Routes>
        {/* Página completa, sin el menú ni el pie del sitio */}
        <Route path="/Plataformas" element={<Plataformas />} />
        <Route element={<Sitio />}>
        <Route path="/" element={<Home />} />
        <Route path="/Nosotros" element={<Nosotros />} />
        <Route path="/Estamentos" element={<EstamentosPage />} />
        <Route path="/Contacto" element={<Contacto />} />
        <Route path="/Horarios" element={<Horarios />} />
        <Route path="/Calendarios" element={<Calendarios />} />
        <Route path="/CalendarioOficial" element={<CalendarioOficial />} />
        <Route path="/Materiales" element={<Materiales />} />
        <Route path="/Evaluaciones" element={<Evaluaciones />} />
        <Route path="/Noticia/:id" element={<Noticia />} />
        <Route path="/Noticias" element={<Noticias />} />
        <Route path="/NoticiasScraper" element={<NoticiasScraper />} />
        <Route path="/Comunicados" element={<Comunicados />} />
        <Route path="/Becas" element={<SocioeconomicForm />} />
        <Route path="/BecaVulnerabilidad" element={<BecaVulnerabilidad />} />
        <Route path="/Documentos" element={<DocumentosPage />} />
        <Route path="/Acle" element={<Acle />} />
        <Route path="/Reuniones" element={<Reuniones />} />
        <Route path="/matricula" element={<MatriculaPage />} />
        <Route path="/Matricula" element={<MatriculaPage />} />
        <Route path="/CentroDePadres" element={<CentroDePadres />} />
        <Route path="/CentroDeAlumnos" element={<CentroDeAlumnos />} />
        <Route path="/cards" element={<CardShowcase />} />
        <Route path="/InfoCra" element={<InfoCra />} />
        <Route path="/Bookuber" element={<Booktuber />} />
        <Route path="/Booktuber" element={<Booktuber />} />
        <Route path="/anexos" element={<Anexos />} />
        <Route path="*" element={<NotFound />} /> {/* Ruta para manejar 404 */}
        </Route>
      </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
