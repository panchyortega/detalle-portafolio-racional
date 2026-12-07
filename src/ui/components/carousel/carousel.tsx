import { createContext, useContext, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useCarousel } from "./use-carousel";

type CarouselLayout = "hero" | "row" | "paged";

export interface CarouselProps {
  children: ReactNode;
  ariaLabel: string;
  autoplayDelay?: number;
  layout?: CarouselLayout;
}

const SLIDE_LAYOUT: Record<CarouselLayout, string> = {
  hero: "flex-[0_0_100%]",
  row: "flex-[0_0_35%] pl-2",
  paged: "flex-[0_0_100%] pl-2",
};

const VIEWPORT_LAYOUT: Record<CarouselLayout, string> = {
  hero: "rounded-3xl",
  row: "rounded-xl",
  paged: "rounded-2xl",
};

interface CarouselDots {
  track: string;
  dot: string;
  selected: string;
  idle: string;
}

const DOTS_LAYOUT: Record<CarouselLayout, CarouselDots | null> = {
  hero: {
    track: "absolute inset-x-0 bottom-6 flex justify-center gap-2",
    dot: "h-1.5 rounded-full transition-all",
    selected: "w-6 bg-white",
    idle: "w-3 bg-white/50",
  },
  row: null,
  paged: {
    track: "flex justify-center gap-2 pt-3",
    dot: "size-2 rounded-full transition-colors",
    selected: "bg-content-primary",
    idle: "bg-content-tertiary",
  },
};

const CarouselLayoutContext = createContext<CarouselLayout>("hero");

function CarouselRoot({ children, ariaLabel, autoplayDelay, layout = "hero" }: CarouselProps) {
  const isHero = layout === "hero";
  const dots = DOTS_LAYOUT[layout];
  const { emblaRef, selectedIndex, snaps, scrollTo } = useCarousel(
    autoplayDelay,
    isHero,
    layout === "row",
  );

  return (
    <CarouselLayoutContext.Provider value={layout}>
      <div
        className="relative"
        role="group"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
      >
        <div ref={emblaRef} className={cn("overflow-hidden", VIEWPORT_LAYOUT[layout])}>
          <div className={cn("flex", !isHero && "-ml-2")}>{children}</div>
        </div>
        {dots && snaps.length > 1 ? (
          <div className={dots.track}>
            {snaps.map((snap, index) => (
              <button
                key={snap}
                type="button"
                aria-label={`Slide ${index + 1}`}
                onClick={() => scrollTo(index)}
                className={cn(dots.dot, index === selectedIndex ? dots.selected : dots.idle)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </CarouselLayoutContext.Provider>
  );
}

function CarouselSlide({ children }: { children: ReactNode }) {
  const layout = useContext(CarouselLayoutContext);
  return (
    <div className={cn("min-w-0", SLIDE_LAYOUT[layout])}>
      {children}
    </div>
  );
}

export const Carousel = Object.assign(CarouselRoot, { Slide: CarouselSlide });
