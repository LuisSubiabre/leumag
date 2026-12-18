import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaClipboardList,
  FaClock,
  FaFolderOpen,
  FaHandHoldingHeart,
  FaUserGraduate,
  FaUsers,
  FaStar,
  FaChalkboardTeacher,
  FaTrophy,
} from "react-icons/fa";
import Posts from "./Posts";
import Documentos from "./Documentos";
import Externos from "./Externos";
import ComponentSae from "./sae";
import UltimosComunicados from "./UltimosComunicados";
import UltimosVideosScroll from "./UltimosVideosScroll";
import HomeBandVideo from "./HomeBandVideo";
import HomeModal from "./HomeModal";
import MapaComoLlegar from "./MapaComoLlegar";
import HomeInfoCra from "./HomeInfoCra";
import { useScrollReveal } from "./useHomeEffects";
import { Cifra } from "./ui/Page";
import hero1 from "../assets/img/hero/1.jpg";
import hero2 from "../assets/img/hero/2.jpg";
import hero3 from "../assets/img/hero/3.jpg";
import hero4 from "../assets/img/hero/4.jpg";
import "./Home.css";

// Video de fondo de la sección "Nuestra identidad".
const IDENTIDAD_VIDEO_ID = "nhaaBQ2o0zE";

const SHOW_HOME_MODAL = true;
const HOME_MODAL = {
  title: "Horarios de Atención a Apoderados · Recaudación Diciembre 2026",
  //youtubeId: "RHJzWcEYY9w",
  image: "/comunicados/horarios-recaudacion-diciembre-2026.png",
};

const FELICITACIONES_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScqYH9VJ8kfyly5BqdT8eBnpfi_o10Jc42MIEMZo-Z4GM6qow/viewform";

const ACCESOS_RAPIDOS = [
  {
    to: "/BecaVulnerabilidad",
    label: "Beca 2027",
    hint: "Postulación",
    icon: FaHandHoldingHeart,
    tone: "becas",
  },
  {
    to: "/Matricula",
    label: "Matrícula",
    hint: "Proceso 2027",
    icon: FaUserGraduate,
    tone: "matricula",
  },
  {
    to: "/Comunicados",
    label: "Comunicados",
    hint: "Avisos",
    icon: FaBullhorn,
    tone: "avisos",
  },
  {
    to: "/Horarios",
    label: "Horarios",
    hint: "Cursos",
    icon: FaClock,
    tone: "horarios",
    hidden: true,
  },
  {
    to: "/CalendarioOficial",
    label: "Calendario",
    hint: "Año escolar",
    icon: FaCalendarAlt,
    tone: "calendario",
  },
  {
    to: "/Evaluaciones",
    label: "Evaluaciones",
    hint: "Fechas",
    icon: FaClipboardList,
    tone: "evaluaciones",
    hidden: true,
  },
  {
    to: "/Materiales",
    label: "Materiales",
    hint: "y Plan Lector 2027",
    icon: FaFolderOpen,
    tone: "materiales",
  },
  {
    href: FELICITACIONES_FORM_URL,
    label: "Felicitaciones",
    hint: "Logros estudiantes",
    icon: FaTrophy,
    tone: "felicitaciones",
  },
];

const NECESITAS = [
  {
    to: "/Horarios",
    title: "Horarios de clases",
    text: "Consulta los horarios de Enseñanza Básica y Media, actualizados para el año en curso.",
    cta: "Ver horarios",
    image: hero1,
  },
  {
    to: "/CalendarioOficial",
    title: "Calendario oficial",
    text: "Revisa feriados, vacaciones, reuniones y las fechas clave del año escolar.",
    cta: "Abrir calendario",
    image: hero2,
  },
  {
    to: "/Evaluaciones",
    title: "Calendario de evaluaciones",
    text: "Encuentra las fechas de pruebas y evaluaciones de cada nivel, en un solo lugar.",
    cta: "Ver evaluaciones",
    image: hero3,
  },
  {
    to: "/Materiales",
    title: "Listas de materiales",
    text: "Descarga las listas de útiles y materiales solicitados por curso.",
    cta: "Ver materiales",
    image: hero4,
  },
];

const CIFRAS = [
  { value: 25, suffix: "+", label: "años formando en Magallanes" },
  { value: 840, suffix: "+", label: "estudiantes en nuestra comunidad" },
];

const COMUNIDAD = [
  {
    to: "/CentroDeAlumnos",
    label: "Centro de Estudiantes",
    text: "Representación y actividades de las y los estudiantes.",
    icon: FaUsers,
  },
  {
    to: "/CentroDePadres",
    label: "Centro de Padres",
    text: "Organización de apoderados y vida familiar del Liceo.",
    icon: FaUserGraduate,
  },
  {
    to: "/Acle",
    label: "ACLE / Talleres",
    text: "Deportes, arte y talleres de libre elección.",
    icon: FaStar,
  },
  {
    to: "/Estamentos",
    label: "Equipo",
    text: "Conoce a quienes hacen posible el Liceo.",
    icon: FaChalkboardTeacher,
  },
];

function Home() {
  const [modalShow, setModalShow] = useState(SHOW_HOME_MODAL);
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <div className="home-page" ref={pageRef}>
      <section className="home-block home-block--access" aria-label="Accesos frecuentes">
        <div className="home-wrap">
          <nav className="home-access" aria-label="Accesos frecuentes">
            {ACCESOS_RAPIDOS.filter((a) => !a.hidden).map(({ to, href, label, hint, icon: Icon, tone }) => {
              const className = `home-access__item home-access__item--${tone}`;
              const content = (
                <>
                  <span className="home-access__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="home-access__text">
                    <strong>{label}</strong>
                    <small>{hint}</small>
                  </span>
                </>
              );

              return href ? (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {content}
                </a>
              ) : (
                <Link key={to} to={to} className={className}>
                  {content}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="home-block">
        <div className="home-wrap" data-reveal>
          <Posts />
        </div>
      </section>

      <section className="home-block home-block--muted">
        <div className="home-wrap" data-reveal>
          <UltimosComunicados />
        </div>
      </section>

      <section className="home-block" aria-labelledby="infocra-titulo">
        <div className="home-wrap" data-reveal>
          <HomeInfoCra />
        </div>
      </section>

      <section className="home-band home-band--ink home-band--video">
        <HomeBandVideo youtubeId={IDENTIDAD_VIDEO_ID} />
        <div className="home-wrap home-band__inner" data-reveal>
          <p className="home-band__eyebrow">Nuestra identidad</p>
          <h2>La verdad, a través de la razón</h2>
          <p>
            Formamos niñas, niños y jóvenes de Magallanes con una educación
            humana y académica, para que sean un real aporte a la sociedad.
          </p>
          <div className="lp-stats home-stats">
            {CIFRAS.map((cifra) => (
              <Cifra key={cifra.label} {...cifra} />
            ))}
          </div>
          <Link to="/Nosotros" className="home-band__cta">
            Conocer el Liceo
            <FaArrowRight size={12} />
          </Link>
        </div>
      </section>

      <section className="home-block">
        <div className="home-wrap" data-reveal>
          <UltimosVideosScroll />
        </div>
      </section>

      <section className="home-band home-band--community">
        <div className="home-wrap" data-reveal>
          <p className="home-kicker">Comunidad</p>
          <h2 className="home-band__title">Somos más que la sala de clases</h2>
          <div className="home-community" data-reveal data-reveal-stagger>
            {COMUNIDAD.map(({ to, label, text, icon: Icon }, index) => (
              <Link
                key={to}
                to={to}
                className="home-community__card"
                style={{ "--i": index }}
              >
                <span className="home-community__icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{label}</h3>
                <p>{text}</p>
              </Link>
            ))}
          </div>

          <div className="home-congrats">
            <span className="home-congrats__icon" aria-hidden="true">
              <FaTrophy />
            </span>
            <div className="home-congrats__copy">
              <h3>¿Tu hijo o hija obtuvo un logro?</h3>
              <p>
                Envíanos sus felicitaciones y reconocimientos para compartirlos
                con la comunidad. Puedes adjuntar fotografías.
              </p>
            </div>
            <a
              href={FELICITACIONES_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="home-band__cta home-congrats__cta"
            >
              Enviar felicitación
              <FaArrowRight size={12} />
            </a>
          </div>
        </div>
      </section>

      <section className="home-block" aria-labelledby="necesitas-titulo">
        <div className="home-wrap">
          <div className="home-section-head home-section-head--center" data-reveal>
            <div>
              <p className="home-kicker">Información académica</p>
              <h2 id="necesitas-titulo">Todo lo que necesitas</h2>
            </div>
          </div>

          <div className="home-need">
            {NECESITAS.map((item, index) => (
              <article
                key={item.to}
                data-reveal
                className={`home-need__row${
                  index % 2 === 1 ? " home-need__row--reverse" : ""
                }`}
              >
                <div className="home-need__copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link to={item.to} className="home-text-link">
                    {item.cta}
                    <FaArrowRight size={12} />
                  </Link>
                </div>
                <Link to={item.to} className="home-need__media" tabIndex={-1}>
                  <img src={item.image} alt="" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-block home-block--muted">
        <div className="home-wrap" data-reveal>
          <Documentos showAllLink />
        </div>
      </section>

      <section className="home-block" aria-labelledby="como-llegar-titulo">
        <div className="home-wrap" data-reveal>
          <MapaComoLlegar />
        </div>
      </section>

      <section className="home-block home-block--muted">
        <div className="home-wrap home-closing" data-reveal>
          <Externos />
          <ComponentSae />
        </div>
      </section>

      <HomeModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        title={HOME_MODAL.title}
        image={HOME_MODAL.image}
        youtubeId={HOME_MODAL.youtubeId}
      />
    </div>
  );
}

export default Home;
