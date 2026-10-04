import { useRef, useState } from "react";
import "./cardCover.css";

function CardCover({ data }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="movie-cover">

      <img
        src={data.cover}
        alt={`${data.title} cover`}
      />

      {data.theme && (
        <>
          <audio
            ref={audioRef}
            src={data.theme}
            onEnded={handleEnded}
          />

          <button
            className={`sound-button ${
              isPlaying ? "playing" : ""
            }`}
            onClick={toggleAudio}
            aria-label={
              isPlaying
                ? `Pause ${data.title} theme`
                : `Play ${data.title} theme`
            }
          >
            {isPlaying ? "◼" : "♪"}
          </button>
        </>
      )}
    </div>
  );
}

export default CardCover;