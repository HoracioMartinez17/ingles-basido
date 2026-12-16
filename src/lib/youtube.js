// LIB (solo navegador): reproductor de YouTube incrustado con su API oficial (IFrame API).
// Solo se carga si la canción tiene enlace. El vídeo lo sirve YouTube: no guardamos audio.
import { useCallback, useEffect, useRef, useState } from "react";

let apiPromise = null;

function loadApi() {
  if (typeof window === "undefined") return Promise.reject(new Error("sin navegador"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      apiPromise = null;
      reject(new Error("No se pudo cargar YouTube. ¿Hay conexión?"));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
}

// Devuelve { mountRef, ready, error, playing, time, controls }.
// `onTick(time)` se llama ~5 veces por segundo mientras suena (bucles, pausas automáticas).
export function useYouTube(videoId, { onTick } = {}) {
  const mountRef = useRef(null);
  const playerRef = useRef(null);
  const tickRef = useRef(onTick);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  tickRef.current = onTick;

  useEffect(() => {
    if (!videoId || !mountRef.current) return undefined;
    let cancelled = false;
    setReady(false);
    setError(null);
    const target = document.createElement("div");
    mountRef.current.replaceChildren(target);
    loadApi()
      .then((YT) => {
        if (cancelled) return;
        playerRef.current = new YT.Player(target, {
          videoId,
          width: "100%",
          height: "100%",
          playerVars: { rel: 0, modestbranding: 1, playsinline: 1, cc_load_policy: 0 },
          events: {
            onReady: () => !cancelled && setReady(true),
            onStateChange: (event) => setPlaying(event.data === YT.PlayerState.PLAYING),
            onError: (event) =>
              setError(
                [101, 150].includes(event.data)
                  ? "El dueño de este vídeo no deja verlo fuera de YouTube. Prueba con otro enlace (por ejemplo, una versión con letra)."
                  : "YouTube no puede reproducir este vídeo.",
              ),
          },
        });
      })
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        // ya destruido
      }
      playerRef.current = null;
    };
  }, [videoId]);

  useEffect(() => {
    if (!ready || !playing) return undefined;
    const timer = window.setInterval(() => {
      const t = playerRef.current?.getCurrentTime?.() ?? 0;
      setTime(t);
      tickRef.current?.(t);
    }, 200);
    return () => window.clearInterval(timer);
  }, [ready, playing]);

  const call = useCallback((method, ...args) => {
    try {
      return playerRef.current?.[method]?.(...args);
    } catch {
      return undefined;
    }
  }, []);

  const controls = {
    play: () => call("playVideo"),
    pause: () => call("pauseVideo"),
    toggle: () => (playing ? call("pauseVideo") : call("playVideo")),
    seek: (seconds, play = true) => {
      call("seekTo", Math.max(0, seconds), true);
      setTime(seconds);
      if (play) call("playVideo");
    },
    getTime: () => call("getCurrentTime") ?? time,
    getDuration: () => call("getDuration") || null,
    setRate: (rate) => call("setPlaybackRate", rate),
  };

  return { mountRef, ready, error, playing, time, controls };
}
