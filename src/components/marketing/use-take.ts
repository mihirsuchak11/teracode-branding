"use client";

import { useEffect, useRef, useState } from "react";

/** Counts the times a picture has played. One that starts below the screen plays again when it is reached. */
export function useTake<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [take, setTake] = useState(0);
  const play = () => setTake(count => count + 1);
  useEffect(() => {
    const picture = ref.current!;
    if (picture.getBoundingClientRect().top < innerHeight) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      play();
    }, { threshold: 0.5 });
    watcher.observe(picture);
    return () => watcher.disconnect();
  }, []);
  return { ref, take, play };
}
