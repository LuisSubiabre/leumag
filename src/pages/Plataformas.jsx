import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Plataformas.css";

// Para agregar una plataforma basta con sumar un acceso a su grupo.
// `externo: true` marca los sitios que no son del liceo y los abre en otra pestaña.
const GRUPOS = [
  {
    id: "estudiantes",
    titulo: "Estudiantes",
    accesos: [
      {
        nombre: "Talleres y electivos",
        detalle: "Inscríbete en talleres ACLE y elige tus electivos FD",
        href: "https://app.liceoexperimental.cl/portal/login",
        icono: "lista",
      },
    ],
    nota: "¿Necesitas un certificado de alumno regular? Tu apoderado lo obtiene en Kimche Familia.",
  },
  {
    id: "apoderados",
    titulo: "Apoderados",
    accesos: [
      {
        nombre: "Kimche Familia",
        detalle: "Notas, asistencia y certificado de alumno regular",
        href: "https://www.kimche.co/kimche-familia-ingreso-apoderados/",
        icono: "personas",
        externo: true,
      },
    ],
  },
  {
    id: "funcionarios",
    titulo: "Funcionarios",
    accesos: [
      {
        nombre: "Kimche",
        detalle: "Gestión escolar",
        href: "https://app.kimche.cl",
        icono: "libro",
        externo: true,
      },
      {
        nombre: "Solicitar un evento",
        detalle: "Entra con tu correo institucional",
        href: "https://eventos.liceoexperimental.cl",
        icono: "calendario",
      },
      {
        nombre: "Mi LEUMAG",
        detalle: "Talleres Acles y gestión de contenido",
        href: "https://app.liceoexperimental.cl/admin/login",
        icono: "credencial",
      },
    ],
  },
];

const REDES = [
  {
    nombre: "Facebook",
    href: "https://www.facebook.com/leumagoficial",
    icono: "facebook",
  },
  {
    nombre: "Instagram",
    href: "https://www.instagram.com/leumagoficial/",
    icono: "instagram",
  },
  {
    nombre: "YouTube",
    href: "https://www.youtube.com/leumagtv",
    icono: "youtube",
  },
];

// Mismos trazos que usa la app de talleres y electivos
const TRAZOS = {
  lista:
    "M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M12 6h8M12 12h8M12 18h8",
  personas:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  libro:
    "M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2ZM12 6v14",
  calendario:
    "M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM4 10h16M8 3v4M16 3v4",
  credencial:
    "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM11 10.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM5.5 16a3.5 3.5 0 0 1 7 0M15 10h3M15 14h3",
  volver: "M19 12H5M11 6l-6 6 6 6",
  entrar: "M9 6l6 6-6 6",
  salir:
    "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  facebook:
    "M17 3h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2Z",
  instagram:
    "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM17 7h.01",
  youtube:
    "M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4ZM10 9l5 3-5 3Z",
};

const trazo = (nombre, tamano = 20) => (
  <svg
    viewBox="0 0 24 24"
    width={tamano}
    height={tamano}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={TRAZOS[nombre]} />
  </svg>
);

const Plataformas = () => {
  useEffect(() => {
    const anterior = document.title;
    document.title = "Plataformas · Liceo Experimental Umag";
    return () => {
      document.title = anterior;
    };
  }, []);

  return (
    <div className="plataformas">
      <svg
        className="plataformas__montanas"
        viewBox="0 0 240 130"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#12405f"
          d="M0 130V74l26-22 18 12 30-44 16 22 12-10 26 40 22-24 18 14 28-36 20 26 24-12v90Z"
        />
        <path
          fill="#0f3650"
          d="M0 130v-26l40-18 36 14 44-26 38 24 34-12 48 22v22Z"
        />
      </svg>

      <div className="plataformas__contenido">
        <header>
          <Link className="plataformas__volver" to="/">
            {trazo("volver")}
            Volver al sitio del Liceo
          </Link>
          <h1>Plataformas Liceo Experimental</h1>
          <p className="plataformas__bajada">
            Busca tu grupo y entra directo a lo que necesitas.
          </p>
        </header>

        <main className="plataformas__panel">
          {GRUPOS.map((grupo) => (
            <section
              key={grupo.id}
              className="plataformas__grupo"
              aria-labelledby={grupo.id}
            >
              <h2 id={grupo.id}>{grupo.titulo}</h2>
              <div className="plataformas__accesos">
                {grupo.accesos.map((acceso) => (
                  <a
                    key={acceso.href}
                    className="plataformas__acceso"
                    href={acceso.href}
                    {...(acceso.externo && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <span className="plataformas__icono">
                      {trazo(acceso.icono, 22)}
                    </span>
                    <span className="plataformas__texto">
                      <span className="plataformas__nombre">
                        <strong>{acceso.nombre}</strong>
                        {acceso.externo && <span>Sitio externo</span>}
                      </span>
                      <span className="plataformas__detalle">
                        {acceso.detalle}
                      </span>
                    </span>
                    {trazo(acceso.externo ? "salir" : "entrar")}
                  </a>
                ))}
                {grupo.nota && (
                  <p className="plataformas__detalle">{grupo.nota}</p>
                )}
              </div>
            </section>
          ))}
        </main>

        <footer>
          <nav className="plataformas__redes" aria-label="Redes sociales">
            {REDES.map((red) => (
              <a
                key={red.href}
                href={red.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {trazo(red.icono)}
                {red.nombre}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </div>
  );
};

export default Plataformas;
