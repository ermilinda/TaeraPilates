import React, { useEffect, useRef, useState } from 'react';

/**
 * The hero's background video with its still picture underneath.
 * Phones in battery-saving mode refuse to start videos on their own, and Safari then
 * puts a play button on them. So the video stays invisible until it really plays:
 * until then people see the still, and their first tap starts the video.
 */
export default function HeroVideo({ src, poster }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (playing) return undefined;
    const start = () => videoRef.current?.play().catch(() => {}); // still refused: keep the still
    const startWhenBack = () => { if (!document.hidden) start(); };
    window.addEventListener('touchend', start, { passive: true });
    window.addEventListener('click', start);
    document.addEventListener('visibilitychange', startWhenBack);
    return () => {
      window.removeEventListener('touchend', start);
      window.removeEventListener('click', start);
      document.removeEventListener('visibilitychange', startWhenBack);
    };
  }, [playing]);

  return (
    <>
      <img className="hero__video" src={poster} alt="Sunlit studio with reformers in front of tall curtained windows" />
      <video
        ref={videoRef}
        className={`hero__video ${playing ? '' : 'hero__video--waiting'}`}
        src={src}
        muted
        autoPlay
        loop
        playsInline
        disablePictureInPicture
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </>
  );
}
