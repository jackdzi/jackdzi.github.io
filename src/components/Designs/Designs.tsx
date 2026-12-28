import { PointerEvent, useEffect, useRef } from "react";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";

const designs = [
  { src: "/333final.jpg", alt: "Final essay, RELI 333" },
  { src: "/extracredit.jpg", alt: "Extra credit assignment, STAT 410" },
  { src: "/mathhw.jpg", alt: "Homework 14, MATH 354" },
  { src: "/405pres.jpg", alt: "Chicago taxi fare analysis" },
];

const Designs = () => {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; scroll: number } | null>(null);

  const glide = useRef(0);

  const stopGlide = () => cancelAnimationFrame(glide.current);
  useEffect(() => stopGlide, []);

  // Ease towards the dragged position instead of sticking to the cursor.
  const glideTo = (el: HTMLDivElement, target: number) => {
    stopGlide();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.scrollLeft = target;
      return;
    }
    const end = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, target));
    let position = el.scrollLeft;
    const frame = () => {
      position += (end - position) * 0.09;
      const done = Math.abs(end - position) < 0.5;
      el.scrollLeft = done ? end : position;
      if (!done) glide.current = requestAnimationFrame(frame);
    };
    glide.current = requestAnimationFrame(frame);
  };

  // Each card is a tall crop that pans across its image as the track moves.
  const pan = () => {
    const el = track.current;
    if (!el) return;
    const range = el.scrollWidth - el.clientWidth;
    const progress = range > 0 ? el.scrollLeft / range : 0;
    el.style.setProperty("--pan", `${Math.max(0, Math.min(1, progress)) * 100}%`);
  };

  // Touch and trackpads scroll natively; this adds click-and-drag for a mouse.
  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    stopGlide();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add("dragging");
    drag.current = { x: e.clientX, scroll: e.currentTarget.scrollLeft };
  };
  const moveDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    glideTo(e.currentTarget, drag.current.scroll - (e.clientX - drag.current.x));
  };
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    e.currentTarget.classList.remove("dragging");
  };

  const step = (direction: 1 | -1) => {
    const el = track.current;
    const slides = el?.querySelectorAll("img");
    if (!el || !slides || slides.length < 2) return;
    // Distance between slide starts, so the gap is included.
    const distance = slides[1].offsetLeft - slides[0].offsetLeft;
    stopGlide();
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section className="band designs" id="designs">
      <div className="designs-head">
        <h2>Some of my designs</h2>
        <div className="designs-buttons">
          <button type="button" className="icon-button" onClick={() => step(-1)} aria-label="Previous design">
            <IoArrowBack />
          </button>
          <button type="button" className="icon-button" onClick={() => step(1)} aria-label="Next design">
            <IoArrowForward />
          </button>
        </div>
      </div>
      <div
        className="track"
        ref={track}
        tabIndex={0}
        role="group"
        aria-label="Designs, scrolls sideways"
        onScroll={pan}
        onWheel={stopGlide}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {designs.map((design) => (
          <img key={design.src} src={design.src} alt={design.alt} width="1920" height="1200" loading="lazy" draggable="false" />
        ))}
      </div>
    </section>
  );
};

export default Designs;
