import React, { useEffect, useRef } from "react";

const CanvasDots: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    const ctx = canvas!.getContext("2d");
    if (!ctx) return;

    const colorDot = "#CECECE";
    const lightGreenDot = "#90EE90";
    const color = "#CECECE";
    let animationFrameId: number;
    let timeoutId: ReturnType<typeof setTimeout>;
    let stopped = false;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const container = canvas!.parentElement ?? document.body;
    const getWidth = () => container.clientWidth;
    const getHeight = () => container.clientHeight;

    const mousePosition = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    let scrollPosition: number = 0;

    function calculateDotNumber() {
      const factor = 0.0005;
      return Math.floor(getWidth() * getHeight() * factor);
    }

    function calculateRadiusNumber() {
      const factor = getWidth() * getHeight();
      return Math.floor((230 / (1920 * 1080)) * factor);
    }

    const dots = {
      nb: calculateDotNumber(),
      distance: 60,
      d_radius: calculateRadiusNumber(),
      array: [] as Dot[],
    };

    class Dot {
      x: number = 0;
      y: number = 0;
      vx: number = 0;
      vy: number = 0;
      radius: number = 0;
      color: string = colorDot;

      constructor() {
        if (canvas) {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.vx = -0.5 + Math.random();
          this.vy = -0.5 + Math.random();
          this.color = Math.random() < 0.045 ? lightGreenDot : colorDot;
          this.radius =
            this.color == lightGreenDot ? Math.random() * 2.5 : Math.random();
        }
      }

      create() {
        if (ctx) {
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
          ctx.fill();
        }
      }

      animate() {
        if (canvas) {
          if (this.y < 0 || this.y > canvas.height) {
            this.vy = -this.vy;
          }
          if (this.x < 0 || this.x > canvas.width) {
            this.vx = -this.vx;
          }
          this.x += this.vx;
          this.y += this.vy;
        }
      }

      line() {
        if (ctx) {
          dots.array.forEach((j_dot) => {
            const dx = this.x - j_dot.x;
            const dy = this.y - j_dot.y;
            const mouse_dx = this.x - mousePosition.x;
            const mouse_dy =
              this.y - (mousePosition.y + scrollPosition - container.offsetTop);

            if (
              Math.sqrt(dx * dx + dy * dy) < dots.distance &&
              Math.sqrt(mouse_dx * mouse_dx + mouse_dy * mouse_dy) <
                dots.d_radius
            ) {
              ctx.strokeStyle =
                j_dot.color === lightGreenDot ? lightGreenDot : color;
              ctx.lineWidth = j_dot.color === lightGreenDot ? 0.8 : 0.2;
              ctx.beginPath();
              ctx.moveTo(this.x, this.y);
              ctx.lineTo(j_dot.x, j_dot.y);
              ctx.stroke();
              ctx.closePath();
            }
          });
        }
      }
    }

    const updateCanvasSize = () => {
      canvas!.width = getWidth();
      canvas!.height = getHeight();
      canvas!.style.display = "block";
      ctx.fillStyle = colorDot;
      ctx.lineWidth = 0.1;
      ctx.strokeStyle = color;
      dots.nb = calculateDotNumber();
      dots.d_radius = calculateRadiusNumber();
      dots.array = Array.from({ length: dots.nb }, () => new Dot());
    };

    const createDots = () => {
      if (stopped) return;
      // Skip the work once the hero has scrolled out of view.
      if (canvas && ctx && scrollPosition < canvas.height) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dots.array.forEach((dot) => {
          dot.create();
          dot.line();
          dot.animate();
        });
      }

      if (reducedMotion) return;
      animationFrameId = requestAnimationFrame(() => {
        timeoutId = setTimeout(createDots, 20);
      });
    };

    updateCanvasSize();
    createDots();

    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.x = event.clientX;
      mousePosition.y = event.clientY;
    };

    const handleScroll = () => {
      scrollPosition = window.scrollY;
    };

    // Only rebuild when the size really changes, so the mobile address bar
    // showing/hiding doesn't reshuffle every dot.
    const resizeObserver = new ResizeObserver(() => {
      if (canvas!.width !== getWidth() || canvas!.height !== getHeight()) {
        updateCanvasSize();
        if (reducedMotion) createDots();
      }
    });
    resizeObserver.observe(container);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      stopped = true;
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />;
};

export default CanvasDots;
