import React, { useEffect, useRef, useState } from 'react';

/**
 * The hero's background video. Nobody should ever see a play button on it or be able to
 * stop it, but phones in battery-saving mode refuse to start videos on their own, and
 * Safari then puts a play button on them. So there are three layers:
 *   1. the still picture, always there
 *   2. only if the browser refuses the video: the same clip as a moving image. Safari can
 *      show an mp4 in an <img>, where it plays like a GIF: no button, no pausing
 *   3. the video, invisible until it really plays
 * Browsers that cannot do 2 keep the still, and the first tap starts the video.
 */
export default function HeroVideo({ src, poster }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [refused, setRefused] = useState(false);
  const [moving, setMoving] = useState(false); // layer 2 is running

  useEffect(() => {
    if (playing || moving) return undefined;
    const start = () => {
      videoRef.current?.play().catch((error) => {
        if (error.name === 'NotAllowedError') setRefused(true);
      });
    };
    const startWhenBack = () => { if (!document.hidden) start(); };
    startWhenBack();
    window.addEventListener('touchend', start, { passive: true });
    window.addEventListener('click', start);
    document.addEventListener('visibilitychange', startWhenBack);
    return () => {
      window.removeEventListener('touchend', start);
      window.removeEventListener('click', start);
      document.removeEventListener('visibilitychange', startWhenBack);
    };
  }, [playing, moving]);

  return (
    <>
      <img className="hero__video" src={poster} alt="Sunlit studio with reformers in front of tall curtained windows" />
      {refused && !playing && <img className="hero__video" src={src} alt="" onLoad={() => setMoving(true)} />}
      <video
        ref={videoRef}
        className={`hero__video ${playing ? '' : 'hero__video--waiting'}`}
        src={src}
        muted
        autoPlay
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </>
  );
}
