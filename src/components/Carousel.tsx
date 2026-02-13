"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import gsap from "gsap";

interface CarouselItem {
  tag: string;
  title: string;
  description: string;
  cta?: string;
  href?: string;
  meta?: string;
  imageSrc?: string;
}

/* ── Physics / tuning ── */
const AUTO_SPEED = 0.5;
const FRICTION = 0.92;
const MIN_VELOCITY = 0.4;

/* ── Flip card sub-component ── */
function FlipCard({
  item,
  index,
  totalItems,
}: {
  item: CarouselItem;
  index: number;
  totalItems: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const didDrag = useRef(false);
  const downX = useRef(0);

  const handlePointerDown = (e: React.PointerEvent) => {
    downX.current = e.clientX;
    didDrag.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (Math.abs(e.clientX - downX.current) > 5) {
      didDrag.current = true;
    }
  };

  const handleClick = () => {
    if (!didDrag.current) {
      setFlipped((f) => !f);
    }
  };

  return (
    <div className="flip-card aspect-[3/2] w-full" style={{ cursor: "pointer" }}>
      <div
        className={`flip-card-inner h-full w-full${flipped ? " flipped" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
      >
        {/* ── FRONT: image + overlay title ── */}
        <div className="flip-card-front h-full w-full overflow-hidden rounded-md bg-off-white">
          {item.imageSrc ? (
            <img
              src={item.imageSrc}
              alt={item.title}
              className="h-full w-full object-cover"
              draggable={false}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-off-white">
              <span className="text-6xl text-gray-mid/10">
                {String((index % totalItems) + 1).padStart(2, "0")}
              </span>
            </div>
          )}
          {/* Title overlay at bottom */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-6 pb-5 pt-12">
            <p className="text-[11px] uppercase tracking-widest text-white/70">
              {item.tag}
            </p>
            <h3 className="mt-1 text-[1.15rem] leading-snug text-white">
              {item.title}
            </h3>
          </div>
        </div>

        {/* ── BACK: description text ── */}
        <div className="flip-card-back flex h-full w-full flex-col justify-between overflow-hidden rounded-md bg-black px-7 py-7">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-white/50">
              {item.tag}
            </p>
            <h3 className="mt-3 text-[1.15rem] leading-snug text-white">
              {item.title}
            </h3>
            <p className="mt-4 text-[14px] leading-[1.7] text-white/75">
              {item.description}
            </p>
          </div>
          <div>
            {item.cta && (
              <p className="mt-4 text-[13px] text-white/90">
                {item.cta} &rarr;
              </p>
            )}
            {item.meta && (
              <p className="mt-2 text-[11px] italic tracking-wider text-white/40">
                {item.meta}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Carousel ── */
export default function Carousel({ items }: { items: CarouselItem[] }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [doubled] = useState(() => [...items, ...items]);

  /* ── State refs ── */
  const posX = useRef(0);
  const velocity = useRef(0);
  const isDragging = useRef(false);
  const isHovering = useRef(false);
  const pointerStart = useRef(0);
  const dragStart = useRef(0);
  const prevPointerX = useRef(0);
  const rafId = useRef(0);
  const singleSetWidth = useRef(0);

  const measureSet = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    singleSetWidth.current = track.scrollWidth / 2;
  }, []);

  const setX = useCallback((x: number) => {
    if (!trackRef.current || singleSetWidth.current === 0) return;
    const w = singleSetWidth.current;
    if (x <= -w) x += w;
    if (x > 0) x -= w;
    posX.current = x;
    trackRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
  }, []);

  const autoTick = useCallback(() => {
    if (isDragging.current || isHovering.current) {
      rafId.current = requestAnimationFrame(autoTick);
      return;
    }
    setX(posX.current - AUTO_SPEED);
    rafId.current = requestAnimationFrame(autoTick);
  }, [setX]);

  const tickMomentum = useCallback(() => {
    if (isDragging.current) return;
    velocity.current *= FRICTION;
    setX(posX.current + velocity.current);
    if (Math.abs(velocity.current) < MIN_VELOCITY) {
      rafId.current = requestAnimationFrame(autoTick);
      return;
    }
    rafId.current = requestAnimationFrame(tickMomentum);
  }, [setX, autoTick]);

  const pointerIsDown = useRef(false);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (!trackRef.current) return;
    cancelAnimationFrame(rafId.current);
    gsap.killTweensOf(posX);
    pointerIsDown.current = true;
    isDragging.current = false;
    pointerStart.current = e.clientX;
    dragStart.current = posX.current;
    prevPointerX.current = e.clientX;
    velocity.current = 0;
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!pointerIsDown.current) return;
      const dx = e.clientX - pointerStart.current;
      // Only start dragging after 5px threshold
      if (!isDragging.current && Math.abs(dx) > 5) {
        isDragging.current = true;
        if (trackRef.current) trackRef.current.style.cursor = "grabbing";
      }
      if (isDragging.current) {
        setX(dragStart.current + dx);
        const frameDx = e.clientX - prevPointerX.current;
        velocity.current = velocity.current * 0.6 + frameDx * 0.4;
        prevPointerX.current = e.clientX;
      }
    },
    [setX]
  );

  const onPointerUp = useCallback(
    () => {
      if (!pointerIsDown.current) return;
      pointerIsDown.current = false;
      if (trackRef.current) trackRef.current.style.cursor = "grab";
      if (isDragging.current) {
        isDragging.current = false;
        rafId.current = requestAnimationFrame(tickMomentum);
      } else {
        // Was a tap, not a drag — resume auto-scroll
        rafId.current = requestAnimationFrame(autoTick);
      }
    },
    [tickMomentum, autoTick]
  );

  const onTrackEnter = useCallback(() => {
    isHovering.current = true;
  }, []);

  const onTrackLeave = useCallback(
    () => {
      isHovering.current = false;
      if (pointerIsDown.current || isDragging.current) {
        pointerIsDown.current = false;
        isDragging.current = false;
        if (trackRef.current) trackRef.current.style.cursor = "grab";
        rafId.current = requestAnimationFrame(tickMomentum);
      }
    },
    [tickMomentum]
  );

  useEffect(() => {
    measureSet();
    const t = setTimeout(() => {
      measureSet();
      rafId.current = requestAnimationFrame(autoTick);
    }, 100);
    window.addEventListener("resize", measureSet);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measureSet);
      cancelAnimationFrame(rafId.current);
    };
  }, [measureSet, autoTick]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll(".carousel-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.06,
        delay: 0.15,
      }
    );
  }, []);

  /* ── Card hover ── */
  const onCardEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging.current) return;
    gsap.to(e.currentTarget, {
      scale: 1.035,
      y: -5,
      duration: 0.4,
      ease: "power2.out",
    });
  }, []);

  const onCardLeave = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      y: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.45)",
    });
  }, []);

  return (
    <div>
      <div ref={wrapperRef} className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-10 py-6"
          style={{
            cursor: "grab",
            willChange: "transform",
            touchAction: "pan-y",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerEnter={onTrackEnter}
          onPointerLeave={onTrackLeave}
        >
          {doubled.map((item, i) => (
            <div
              key={i}
              className="carousel-card w-[340px] flex-shrink-0 select-none sm:w-[420px]"
              style={{ transformOrigin: "center bottom" }}
              onPointerEnter={onCardEnter}
              onPointerLeave={onCardLeave}
            >
              <FlipCard item={item} index={i} totalItems={items.length} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pl-8 sm:pl-20 md:pl-32 lg:pl-48 xl:pl-64">
        <p className="font-serif text-[12px] italic text-gray-mid">
          Click a card to flip &middot; Drag to explore
        </p>
      </div>
    </div>
  );
}
