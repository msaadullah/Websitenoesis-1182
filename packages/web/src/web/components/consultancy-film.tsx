import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function ConsultancyFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function play() {
    if (!video.current) return;
    setLoading(true);
    setError("");
    try {
      await video.current.play();
      video.current.focus();
    } catch {
      setError(
        "Playback could not start. Use the video controls or download the film below.",
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <figure className="consultancy-film">
      <div className="film-player">
        <video
          ref={video}
          controls
          preload="none"
          playsInline
          tabIndex={0}
          poster="/images/noesis-storyboard.webp"
          aria-label="Noesis Consultancy introduction film"
          onPlay={() => setStarted(true)}
          onEnded={() => setStarted(false)}
        >
          <source src="/videos/noesis.mp4" type="video/mp4" />
          <track
            kind="captions"
            src="/videos/noesis-en.vtt"
            srcLang="en"
            label="English"
            default
          />
          Your browser does not support video.{" "}
          <a href="/videos/noesis.mp4">Download the film</a>.
        </video>
        {!started && (
          <button
            type="button"
            className="film-play-button"
            onClick={play}
            disabled={loading}
            aria-label="Play Noesis Consultancy film"
          >
            <span className="film-play-icon">
              <Play size={25} fill="currentColor" />
            </span>
            <span>
              {loading ? "Loading the film…" : "Watch our story"}
              <small>NOESIS CONSULTANCY · 30 SECONDS</small>
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <span>Intelligence that moves business forward.</span>
        <a href="/videos/noesis.mp4" download>
          Download film
        </a>
      </figcaption>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <details className="film-transcript">
        <summary>Read the film transcript</summary>
        <p>
          The future belongs to businesses that think beyond the ordinary. Where
          artificial intelligence meets business intelligence, transformation
          begins. We build intelligent solutions that automate operations,
          unlock insights, and solve real business problems. From intelligent
          automation to enterprise AI, we turn possibilities into practical
          solutions. Noesis Consultancy. Intelligence that moves business
          forward.
        </p>
      </details>
    </figure>
  );
}
