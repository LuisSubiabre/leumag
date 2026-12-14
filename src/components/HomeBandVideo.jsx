import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { FaPause, FaPlay } from "react-icons/fa";

const prefiereMenosMovimiento = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Video de YouTube en silencio y en bucle, usado como fondo decorativo.
function HomeBandVideo({ youtubeId }) {
  const iframeRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(() => !prefiereMenosMovimiento());
  // Con "reducir movimiento" activo, el iframe no se carga hasta que el
  // usuario pulse reproducir. Una vez montado, el src no cambia al pausar.
  const [started, setStarted] = useState(playing);

  // Carga el iframe solo cuando la sección se acerca al viewport.
  const wrapRef = useRef(null);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const next = !playing;
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: next ? "playVideo" : "pauseVideo",
        args: "",
      }),
      "*"
    );
    if (next) setStarted(true);
    setPlaying(next);
  };

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: youtubeId,
    controls: "0",
    disablekb: "1",
    fs: "0",
    iv_load_policy: "3",
    modestbranding: "1",
    playsinline: "1",
    rel: "0",
    enablejsapi: "1",
  });

  return (
    <>
      <div className="home-band__video" ref={wrapRef} aria-hidden="true">
        {visible && started ? (
          <iframe
            ref={iframeRef}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${params}`}
            title="Video de fondo"
            tabIndex={-1}
            allow="autoplay; encrypted-media; picture-in-picture"
            onLoad={(e) => e.currentTarget.classList.add("is-ready")}
          />
        ) : null}
      </div>
      <div className="home-band__overlay" aria-hidden="true" />
      <button
        type="button"
        className="home-band__video-toggle"
        onClick={toggle}
        aria-label={playing ? "Pausar video de fondo" : "Reproducir video de fondo"}
      >
        {playing ? <FaPause size={11} /> : <FaPlay size={11} />}
      </button>
    </>
  );
}

HomeBandVideo.propTypes = {
  youtubeId: PropTypes.string.isRequired,
};

export default HomeBandVideo;
