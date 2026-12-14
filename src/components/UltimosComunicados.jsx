import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { FaArrowRight, FaRegCalendarAlt, FaRegFileAlt } from "react-icons/fa";
import { comunicados } from "../data/comunicados";

const TOTAL_HOME = 4;
const DIAS_NUEVO = 14;
const MESES = [
  "ene", "feb", "mar", "abr", "may", "jun",
  "jul", "ago", "sep", "oct", "nov", "dic",
];

// Las fechas vienen como "DD-MM-YYYY" (a veces con espacios sobrantes).
const parseFecha = (fecha) => {
  const [d, m, y] = (fecha ?? "").replace(/\s+/g, "").split("-").map(Number);
  if (!d || !m || !y) return null;
  return new Date(y, m - 1, d);
};

const formatFecha = (date, fallback) =>
  date ? `${date.getDate()} ${MESES[date.getMonth()]} ${date.getFullYear()}` : fallback;

const toISO = (date) =>
  date
    ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    : undefined;

const esNuevo = (date) =>
  date ? (Date.now() - date.getTime()) / 86400000 <= DIAS_NUEVO : false;

const getExtracto = (contenido, maxLength = 220) => {
  if (!contenido) return "";
  const textoPlano = contenido
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (textoPlano.length <= maxLength) return textoPlano;
  return `${textoPlano.slice(0, maxLength).trim()}…`;
};

const Meta = ({ date, fecha, nuevo }) => (
  <div className="home-com__meta">
    {nuevo ? <span className="home-com__badge">Nuevo</span> : null}
    <time dateTime={toISO(date)}>
      <FaRegCalendarAlt aria-hidden="true" />
      {formatFecha(date, fecha)}
    </time>
  </div>
);

const Thumb = ({ img, className }) =>
  img ? (
    <div className={className}>
      <img src={img} alt="" loading="lazy" decoding="async" />
    </div>
  ) : (
    <div className={`${className} ${className}--empty`} aria-hidden="true">
      <FaRegFileAlt />
    </div>
  );

Meta.propTypes = {
  date: PropTypes.instanceOf(Date),
  fecha: PropTypes.string,
  nuevo: PropTypes.bool,
};

Thumb.propTypes = {
  img: PropTypes.string,
  className: PropTypes.string.isRequired,
};

const UltimosComunicados = () => {
  const items = comunicados.slice(0, TOTAL_HOME).map((c) => {
    const date = parseFecha(c.fecha);
    return { ...c, date, nuevo: esNuevo(date) };
  });
  const [destacado, ...resto] = items;

  if (!destacado) return null;

  return (
    <section className="home-coms" aria-labelledby="comunicados-home-titulo">
      <div className="home-section-head">
        <div>
          <p className="home-kicker">Para apoderados</p>
          <h2 id="comunicados-home-titulo">Comunicados</h2>
        </div>
        <Link to="/Comunicados" className="home-text-link">
          Ver todos los comunicados
          <FaArrowRight size={12} aria-hidden="true" />
        </Link>
      </div>

      <div className="home-coms__layout">
        <Link
          to={`/Comunicados#comunicado-${destacado.id}`}
          className="home-com-feature"
        >
          <Thumb img={destacado.img} className="home-com-feature__media" />
          <div className="home-com-feature__body">
            <Meta {...destacado} />
            <h3>{destacado.titulo}</h3>
            {destacado.contenido ? (
              <p>{getExtracto(destacado.contenido)}</p>
            ) : null}
            <span className="home-com__cta">
              Leer comunicado
              <FaArrowRight size={12} aria-hidden="true" />
            </span>
          </div>
        </Link>

        {resto.length ? (
          <ul className="home-com-list">
            {resto.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/Comunicados#comunicado-${c.id}`}
                  className="home-com-item"
                >
                  <Thumb img={c.img} className="home-com-item__media" />
                  <div className="home-com-item__body">
                    <Meta {...c} />
                    <h3>{c.titulo}</h3>
                  </div>
                  <FaArrowRight
                    className="home-com-item__arrow"
                    size={12}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
};

export default UltimosComunicados;
