import { useCallback, useEffect, useMemo, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";

export function useCarousel(autoplayDelay?: number, loop = true, dragFree = false) {
  const plugins = useMemo(
    () =>
      autoplayDelay
        ? [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
        : [],
    [autoplayDelay],
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop, dragFree, align: "start" }, plugins);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => {
      setSnaps(emblaApi.scrollSnapList());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  return { emblaRef, selectedIndex, snaps, scrollTo };
}
