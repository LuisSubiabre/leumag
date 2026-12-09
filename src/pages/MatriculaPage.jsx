import { FaBook, FaCalendarAlt, FaDownload, FaFileAlt, FaFilePdf, FaUserGraduate } from "react-icons/fa";
import { LinkCard, Page, PageHeader, Section } from "../components/ui/Page";

/*
 * Para activar/desactivar documentos, comenta o descomenta entradas.
 * `download` fuerza la descarga del archivo en vez de abrirlo.
 */
const MANUAL = {
  href: "/docs/GuiaMatricula.pdf",
  title: "Manual de Instrucciones",
  description: "Lee primero esta guía: explica paso a paso cómo completar la matrícula.",
};

const SECCIONES = [
  // {
  //   id: "nuevos",
  //   kicker: "Matrícula 2026",
  //   title: "Estudiantes nuevos",
  //   items: [
  //     { title: "Circular Matrícula 2026 Estudiantes Nuevos", icon: FaBook, href: "https://docs.google.com/document/d/1DbcqYmNFg9L3UdivQwx4RSH-7uRIE_ESx9jKLIqT5zA/edit?usp=sharing", meta: "Google Docs" },
  //     { title: "Horarios de Citación", icon: FaFilePdf, href: "https://drive.google.com/drive/folders/1x0yHCDFCYt4d-w65KMy_1ZFXrHWsyMVg?usp=sharing", meta: "Google Drive" },
  //     { title: "Formato Poder Notarial", icon: FaFilePdf, href: "/docs/FORMATO-PODER-NOTARIAL-2026.pdf", meta: "PDF" },
  //   ],
  // },
  {
    id: "nuevos",
    kicker: "Matrícula 2027",
    title: "Estudiantes nuevos",
    aviso: (
      <>
        <p>
          <strong>Estimados admitidos:</strong> informamos a aquellos apoderados de estudiantes
          admitidos que se han visto imposibilitados de completar el <strong>Paso 1 virtual</strong> de
          matrícula, que podrán realizarlo el día que les corresponde asistir presencialmente, de
          acuerdo al calendario de citaciones.
        </p>
        <p className="lp-notice__important">
          <strong>Martes 15 de diciembre</strong>, de 08:30 a 16:30 hrs. (conforme al horario de
          citación de cada estudiante).
        </p>
      </>
    ),
    items: [
      {
        title: "Horarios de Citación",
        icon: FaCalendarAlt,
        tone: "orange",
        href: "/docs/CitacionesNuevos2027.pdf",
        meta: "PDF",
        action: "Ver citaciones",
      },
      {
        title: "Circular de Matrícula",
        icon: FaFileAlt,
        tone: "blue",
        href: "https://docs.google.com/document/d/1W_1BB7_lEg79mvqhqGDxxwx-qrzTHF7Hx_dxEV5X9NE/edit?usp=sharing",
        meta: "Google Docs",
        action: "Ver circular",
      },
      {
        title: "Formato Poder Notarial",
        icon: FaFilePdf,
        tone: "red",
        href: "/docs/FORMATO-PODER-NOTARIAL-2027.pdf",
        meta: "PDF",
        action: "Ver formato",
      },
      {
        title: "Descargar Paso 1",
        icon: FaDownload,
        tone: "green",
        href: "/download/paso1_nuevos_2027.rar",
        download: "paso1_nuevos_2027.rar",
        meta: "Archivo .rar",
        action: "Descargar",
      },
    ],
  },
  {
    id: "antiguos",
    kicker: "Matrícula 2027",
    title: "Estudiantes antiguos",
    aviso: (
      <>
        <p>
          Se encuentra disponible el <strong>calendario de citaciones</strong> para el proceso de
          Matrícula 2027. En el documento podrán encontrar la fecha, horario y módulo asignado para
          realizar la matrícula de su estudiante.
        </p>
        <p className="lp-notice__important">
          <strong>Importante:</strong> los apoderados que mantengan situaciones pendientes de pago
          correspondientes al arancel 2026, así como aquellos que aún no hayan realizado el Paso
          N.º 1, deberán presentarse <strong>una hora antes</strong> del horario de citación indicado.
        </p>
        <p>
          Solicitamos revisar atentamente la información y respetar el horario asignado, con el fin
          de facilitar el desarrollo y la organización del proceso. Agradecemos desde ya su
          colaboración y puntualidad.
        </p>
      </>
    ),
    items: [
      {
        title: "Horarios de Citación",
        icon: FaCalendarAlt,
        tone: "orange",
        href: "/docs/CitacionesMatricula2027.pdf",
        meta: "PDF",
        action: "Ver citaciones",
      },
      {
        title: "Circular Matrícula 2027",
        icon: FaFileAlt,
        tone: "blue",
        href: "/docs/CircularMatriculasAntiguos.pdf",
        meta: "PDF",
        action: "Ver circular",
      },
      // { title: "Protocolo de Acreditación de Cambio en la Condición Socioeconómica y la Determinación de la No Renovación de Matrícula", icon: FaFilePdf, href: "/docs/ProtocoloAcreditacion.pdf", meta: "PDF" },
      {
        title: "Formato Poder Notarial",
        icon: FaFilePdf,
        tone: "red",
        href: "/docs/FORMATO-PODER-NOTARIAL-2027.pdf",
        meta: "PDF",
        action: "Ver formato",
      },
      {
        title: "Descargar Paso 1",
        icon: FaDownload,
        tone: "green",
        href: "/download/paso1_leumag_2027.rar",
        download: "paso1_leumag_2027.rar",
        meta: "Archivo .rar",
        action: "Descargar",
      },
    ],
  },
];

const MatriculaPage = () => {
  return (
    <Page>
      <PageHeader
        icon={FaUserGraduate}
        kicker="Proceso 2027"
        title="Matrícula"
        lead="Encuentra aquí los documentos y pasos para matricular a tu hijo o hija en el Liceo Experimental UMAG."
      />

      <div className="lp-section" data-reveal>
        <LinkCard
          featured
          icon={FaBook}
          eyebrow="Empieza aquí"
          action="Abrir manual"
          meta="PDF"
          {...MANUAL}
        />
      </div>

      {SECCIONES.map((seccion) => (
        <Section key={seccion.id} id={seccion.id} kicker={seccion.kicker} title={seccion.title}>
          {seccion.aviso && (
            <div className="lp-card lp-notice" role="note" data-reveal>
              {seccion.aviso}
            </div>
          )}
          <div className="lp-grid" data-reveal>
            {seccion.items.map((item) => (
              <LinkCard key={item.href} {...item} />
            ))}
          </div>
        </Section>
      ))}
    </Page>
  );
};

export default MatriculaPage;
