import PropTypes from "prop-types";
import {
  FaArrowRight,
  FaBook,
  FaCalendarAlt,
  FaDownload,
  FaExclamationCircle,
  FaExternalLinkAlt,
  FaUserGraduate,
} from "react-icons/fa";
import { Page, PageHeader } from "../components/ui/Page";
import "./MatriculaPage.css";

/*
 * ─── Cómo editar esta página ───────────────────────────────────────────
 * MANUAL se muestra arriba, común a ambos grupos.
 * Cada grupo (nuevos / antiguos) tiene:
 *   - fecha:      dato clave que se muestra destacado arriba (opcional).
 *   - importante: aviso breve resaltado (opcional).
 *   - detalle:    texto largo del comunicado; se muestra plegado (opcional).
 *   - pasos:      lista numerada. Cada paso puede tener uno o más enlaces.
 * En un enlace, `download` fuerza la descarga del archivo en vez de abrirlo.
 * Para ocultar un paso o enlace, coméntalo.
 */

const MANUAL = { label: "Manual de instrucciones", href: "/docs/GuiaMatricula.pdf", meta: "PDF" };
const PODER = { label: "Poder notarial", href: "/docs/FORMATO-PODER-NOTARIAL-2027.pdf", meta: "PDF" };

const GRUPOS = [
  {
    id: "nuevos",
    title: "Estudiantes nuevos",
    hint: "Ingresan al liceo en 2027",
    fecha: {
      label: "Paso 1 presencial",
      value: "Martes 15 de diciembre",
      sub: "08:30 a 16:30 hrs. según tu horario de citación",
    },
    detalle: (
      <p>
        Los apoderados de estudiantes admitidos que no pudieron completar el{" "}
        <strong>Paso 1 virtual</strong> podrán realizarlo el día que les corresponde asistir
        presencialmente, de acuerdo al calendario de citaciones.
      </p>
    ),
    pasos: [
      {
        title: "Revisa tu horario de citación",
        text: "Busca el día y la hora en que debes asistir.",
        links: [{ label: "Horarios de citación", href: "/docs/CitacionesNuevos2027.pdf", meta: "PDF" }],
      },
      {
        title: "Completa el Paso 1",
        text: "Descarga los documentos, complétalos y llévalos impresos.",
        links: [
          {
            label: "Descargar Paso 1",
            href: "/download/paso1_nuevos_2027.rar",
            download: "paso1_nuevos_2027.rar",
            meta: ".rar",
          },
        ],
      },
      {
        title: "Asiste a matricular",
        text: "Revisa la circular. Si el apoderado no puede asistir, lleva un poder notarial.",
        links: [
          {
            label: "Circular",
            href: "https://docs.google.com/document/d/1W_1BB7_lEg79mvqhqGDxxwx-qrzTHF7Hx_dxEV5X9NE/edit?usp=sharing",
            meta: "Google Docs",
          },
          PODER,
        ],
      },
    ],
  },
  {
    id: "antiguos",
    title: "Estudiantes antiguos",
    hint: "Ya estudian en el liceo",
    importante: (
      <>
        Si tienes <strong>pagos pendientes del arancel 2026</strong> o aún no realizas el{" "}
        <strong>Paso 1</strong>, preséntate <strong>una hora antes</strong> de tu horario de
        citación.
      </>
    ),
    detalle: (
      <p>
        El calendario de citaciones indica la fecha, horario y módulo asignado para matricular a
        cada estudiante. Solicitamos revisar atentamente la información y respetar el horario
        asignado. Agradecemos desde ya su colaboración y puntualidad.
      </p>
    ),
    pasos: [
      {
        title: "Revisa tu horario de citación",
        text: "Encuentra la fecha, hora y módulo asignado a tu estudiante.",
        links: [{ label: "Horarios de citación", href: "/docs/CitacionesMatricula2027.pdf", meta: "PDF" }],
      },
      {
        title: "Completa el Paso 1",
        text: "Descarga los documentos, complétalos y llévalos impresos.",
        links: [
          {
            label: "Descargar Paso 1",
            href: "/download/paso1_leumag_2027.rar",
            download: "paso1_leumag_2027.rar",
            meta: ".rar",
          },
        ],
      },
      {
        title: "Asiste a matricular",
        text: "Revisa la circular. Si el apoderado no puede asistir, lleva un poder notarial.",
        links: [
          { label: "Circular", href: "/docs/CircularMatriculasAntiguos.pdf", meta: "PDF" },
          PODER,
          // { label: "Protocolo de acreditación socioeconómica", href: "/docs/ProtocoloAcreditacion.pdf", meta: "PDF" },
        ],
      },
    ],
  },
];

function DocLink({ label, href, download, meta }) {
  const Icon = download ? FaDownload : href.startsWith("http") ? FaExternalLinkAlt : FaArrowRight;
  const props = download
    ? { download: download === true ? "" : download }
    : { target: "_blank", rel: "noopener noreferrer" };

  return (
    <a href={href} className={`mt-link${download ? " mt-link--primary" : ""}`} {...props}>
      <span className="mt-link__label">{label}</span>
      {meta && <span className="mt-link__meta">{meta}</span>}
      <Icon className="mt-link__icon" aria-hidden="true" />
    </a>
  );
}

DocLink.propTypes = {
  label: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  download: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  meta: PropTypes.string,
};

function Grupo({ grupo }) {
  const headingId = `${grupo.id}-titulo`;

  return (
    <section id={grupo.id} className="mt-group" aria-labelledby={headingId} data-reveal>
      <header className="mt-group__head">
        <h2 id={headingId}>{grupo.title}</h2>
        <p className="mt-group__hint">{grupo.hint}</p>
      </header>

      {grupo.fecha && (
        <div className="mt-date">
          <FaCalendarAlt className="mt-date__icon" aria-hidden="true" />
          <div>
            <p className="mt-date__label">{grupo.fecha.label}</p>
            <p className="mt-date__value">{grupo.fecha.value}</p>
            {grupo.fecha.sub && <p className="mt-date__sub">{grupo.fecha.sub}</p>}
          </div>
        </div>
      )}

      {grupo.importante && (
        <p className="mt-alert" role="note">
          <FaExclamationCircle className="mt-alert__icon" aria-hidden="true" />
          <span>{grupo.importante}</span>
        </p>
      )}

      {grupo.detalle && (
        <details className="mt-details">
          <summary>Leer comunicado completo</summary>
          <div className="mt-details__body">{grupo.detalle}</div>
        </details>
      )}

      <ol className="mt-steps">
        {grupo.pasos.map((paso, i) => (
          <li key={paso.title} className="mt-step">
            <span className="mt-step__num" aria-hidden="true">
              {i + 1}
            </span>
            <div className="mt-step__body">
              <h3 className="mt-step__title">{paso.title}</h3>
              {paso.text && <p className="mt-step__text">{paso.text}</p>}
              {paso.links?.length > 0 && (
                <div className="mt-step__links">
                  {paso.links.map((link) => (
                    <DocLink key={link.href} {...link} />
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

Grupo.propTypes = {
  grupo: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    hint: PropTypes.string,
    fecha: PropTypes.shape({
      label: PropTypes.string,
      value: PropTypes.string,
      sub: PropTypes.string,
    }),
    importante: PropTypes.node,
    detalle: PropTypes.node,
    pasos: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        text: PropTypes.string,
        links: PropTypes.arrayOf(PropTypes.object),
      }),
    ).isRequired,
  }).isRequired,
};

const MatriculaPage = () => {
  return (
    <Page>
      <PageHeader
        icon={FaUserGraduate}
        kicker="Proceso 2027"
        title="Matrícula"
        lead="Busca tu caso y sigue los pasos para matricular a tu hijo o hija en el Liceo Experimental UMAG."
      />

      <a
        href={MANUAL.href}
        className="mt-manual"
        target="_blank"
        rel="noopener noreferrer"
        data-reveal
      >
        <FaBook className="mt-manual__icon" aria-hidden="true" />
        <span className="mt-manual__text">
          <span className="mt-manual__eyebrow">Antes de empezar</span>
          <span className="mt-manual__title">Lee el {MANUAL.label.toLowerCase()}</span>
        </span>
        <span className="mt-manual__meta">{MANUAL.meta}</span>
        <FaArrowRight className="mt-manual__arrow" aria-hidden="true" />
      </a>

      <div className="mt-groups">
        {GRUPOS.map((grupo) => (
          <Grupo key={grupo.id} grupo={grupo} />
        ))}
      </div>
    </Page>
  );
};

export default MatriculaPage;
