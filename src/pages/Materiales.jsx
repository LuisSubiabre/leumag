import { FaBook, FaBookOpen, FaListUl, FaPencilRuler } from "react-icons/fa";
import { LinkCard, Page, PageHeader, PageNav, Section } from "../components/ui/Page";

const DOCS = "/docs/materiales2027";
const INGLES = `${DOCS}/Textos-de-Ingles-2027.pdf`;

const TIPOS = {
  lista: { icon: FaListUl, tone: "blue", action: "Ver lista" },
  lector: { icon: FaBookOpen, tone: "green", action: "Ver plan lector" },
  ingles: { icon: FaBook, tone: "purple", action: "Ver textos" },
};

const NIVELES = [
  {
    id: "parvularia",
    nav: "Parvularia",
    titulo: "Educación Parvularia",
    items: [
      { tipo: "lista", titulo: "Materiales NT 1", href: `${DOCS}/LM-NT1-2027.pdf` },
      { tipo: "lista", titulo: "Materiales NT 2", href: `${DOCS}/LM-NT2-2027.pdf` },
      { tipo: "ingles", titulo: "Textos de Inglés NT1 a 8vo", href: INGLES },
    ],
  },
  {
    id: "basica",
    nav: "Básica",
    titulo: "Educación Básica",
    items: [
      { tipo: "lista", titulo: "1ero Básico", href: `${DOCS}/LM-1-basico-2027.pdf` },
      { tipo: "lista", titulo: "2do Básico", href: `${DOCS}/LM-2-basico-2027.pdf` },
      { tipo: "lista", titulo: "3ero Básico", href: `${DOCS}/LM-3-basico-2027.pdf` },
      { tipo: "lista", titulo: "4to Básico", href: `${DOCS}/LM-4-basico-2027.pdf` },
      { tipo: "lista", titulo: "5to Básico", href: `${DOCS}/LM-5-basico-2027.pdf` },
      { tipo: "lista", titulo: "6to Básico", href: `${DOCS}/LM-6-basico-2027.pdf` },
      { tipo: "lista", titulo: "7mo Básico", href: `${DOCS}/LM-7-basico-2027.pdf` },
      { tipo: "lista", titulo: "8vo Básico", href: `${DOCS}/LM-8-basico-2027.pdf` },
      { tipo: "ingles", titulo: "Textos de Inglés NT1 a 8vo", href: INGLES },
      { tipo: "lector", titulo: "Plan Lector 1ero a 4to", href: `${DOCS}/PlanLector-1a4EGB-2027.pdf` },
      { tipo: "lector", titulo: "Plan Lector 5to a 8vo", href: `${DOCS}/PlanLector-5a8EGB-2027.pdf` },
    ],
  },
  {
    id: "media",
    nav: "Media",
    titulo: "Educación Media",
    items: [
      { tipo: "lista", titulo: "Materiales 1ero a 4to Medio", href: "https://docs.google.com/spreadsheets/d/1W_iw4bAgls3f5fkcLuZ1g_f10SXKJqFQcVvpxRgN4w4/edit?usp=sharing" },
      { tipo: "lector", titulo: "Plan Lector Ens. Media", href: `${DOCS}/Plan-Lector-EM-2027.pdf` },
    ],
  },
];

const formato = (href) => {
  if (href.endsWith(".pdf")) return "PDF";
  if (href.includes("spreadsheets")) return "Google Sheets";
  return "Google Drive";
};

const NAV = NIVELES.map(({ id, nav }) => ({ id, label: nav }));

const Materiales = () => {
  return (
    <Page>
      <PageHeader
        icon={FaPencilRuler}
        kicker="Información académica"
        title="Materiales y Plan Lector 2027"
        lead="Descarga las listas de útiles, textos y lecturas solicitadas para cada curso."
      />

      <PageNav items={NAV} label="Niveles" />

      {NIVELES.map((nivel) => (
        <Section key={nivel.id} id={nivel.id} kicker="Nivel" title={nivel.titulo}>
          <div className="lp-grid" data-reveal>
            {nivel.items.map(({ tipo, titulo, href }) => (
              <LinkCard
                key={`${titulo}-${href}`}
                href={href}
                title={titulo}
                meta={formato(href)}
                {...TIPOS[tipo]}
              />
            ))}
          </div>
        </Section>
      ))}
    </Page>
  );
};

export default Materiales;
