import {
  Children,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

export interface CardSwapHandle {
  next: () => void;
  prev: () => void;
}

export interface CardSwapProps {
  children: ReactNode;
  width?: number;
  height?: number;
  cardDistance?: number;
  verticalDistance?: number;
  depth?: number;
  skewAmount?: number;
  visibleCards?: number;
  delay?: number;
  autoplay?: boolean;
  pauseOnHover?: boolean;
  draggable?: boolean;
  dim?: number;
  cardRadius?: number;
  onCardClick?: (index: number) => void;
  onChange?: (index: number) => void;
  className?: string;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  customClass?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ customClass, className, children, style, ...rest }, ref) => (
    <div
      ref={ref}
      {...rest}
      className={[
        "relative isolate box-border h-full w-full overflow-hidden rounded-[inherit] border border-[var(--c-border)] bg-[var(--c-bg-deep)] text-[var(--c-fg)]",
        customClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
    >
      {children}
    </div>
  ),
);
Card.displayName = "Card";

const PERSPECTIVE = 900;
const PAD = 28;

/**
 * Interactive 3D stacked card carousel inspired by React Bits CardSwap.
 * Supports autoplay with hover pause, pointer drag-to-swap, keyboard arrows,
 * clicking background cards to advance, and responsive stage scaling.
 */
const CardSwap = forwardRef<CardSwapHandle, CardSwapProps>(
  (
    {
      children,
      width = 460,
      height = 310,
      cardDistance = 44,
      verticalDistance = 48,
      depth = 85,
      skewAmount = 5,
      visibleCards = 4,
      delay = 4500,
      autoplay = true,
      pauseOnHover = true,
      draggable = true,
      dim = 0.45,
      cardRadius = 10,
      onCardClick,
      onChange,
      className = "",
    },
    ref,
  ) => {
    const cards = useMemo(
      () => Children.toArray(children).filter(isValidElement),
      [children],
    );
    const count = cards.length;
    const [order, setOrder] = useState<number[]>(() =>
      Array.from({ length: count }, (_, i) => i),
    );
    const [exitingIndex, setExitingIndex] = useState<number | null>(null);
    const [hovered, setHovered] = useState(false);
    const [dragOffset, setDragOffset] = useState<{ x: number; y: number } | null>(
      null,
    );
    const [scale, setScale] = useState(1);

    const rootRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<{
      pointerId: number;
      startX: number;
      startY: number;
      moved: boolean;
    } | null>(null);
    const orderRef = useRef(order);
    orderRef.current = order;
    // Set while the front card is animating out; other moves wait for it.
    const exitTimerRef = useRef(0);

    useEffect(
      () => () => {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = 0;
      },
      [],
    );

    useEffect(() => {
      setOrder(Array.from({ length: count }, (_, i) => i));
    }, [count]);

    const visible = Math.max(1, Math.min(visibleCards, Math.max(1, count)));

    const bounds = useMemo(() => {
      const slope = Math.tan((skewAmount * Math.PI) / 180);
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < visible; i++) {
        const s = PERSPECTIVE / (PERSPECTIVE + i * depth);
        for (const u of [-width / 2, width / 2]) {
          for (const v of [-height / 2, height / 2]) {
            const x = (i * cardDistance + u) * s;
            const y = (-i * verticalDistance + v + u * slope) * s;
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);
          }
        }
      }
      return {
        width: Math.ceil(maxX - minX + PAD * 2),
        height: Math.ceil(maxY - minY + PAD * 2),
        originX: PAD - minX,
        originY: PAD - minY,
      };
    }, [width, height, cardDistance, verticalDistance, depth, skewAmount, visible]);

    useLayoutEffect(() => {
      const el = rootRef.current;
      if (!el) return undefined;
      const updateScale = () => {
        const w = el.clientWidth;
        if (!w) return;
        setScale(Math.min(1, w / bounds.width));
      };
      updateScale();
      const ro = new ResizeObserver(updateScale);
      ro.observe(el);
      return () => ro.disconnect();
    }, [bounds.width]);

    const shiftNext = useCallback(() => {
      if (count < 2 || exitTimerRef.current) return;
      const front = orderRef.current[0];
      const nextFront = orderRef.current[1];
      setExitingIndex(front);
      exitTimerRef.current = window.setTimeout(() => {
        exitTimerRef.current = 0;
        setOrder((prev) => {
          if (prev.length < 2) return prev;
          return [...prev.slice(1), prev[0]];
        });
        setExitingIndex(null);
        onChange?.(nextFront);
      }, 220);
    }, [count, onChange]);

    const shiftPrev = useCallback(() => {
      if (count < 2 || exitTimerRef.current) return;
      const nextFront = orderRef.current[orderRef.current.length - 1];
      setExitingIndex(null);
      setOrder((prev) => {
        if (prev.length < 2) return prev;
        return [prev[prev.length - 1], ...prev.slice(0, -1)];
      });
      onChange?.(nextFront);
    }, [count, onChange]);

    const bringToFront = useCallback(
      (targetIndex: number) => {
        const pos = orderRef.current.indexOf(targetIndex);
        if (pos <= 0 || exitTimerRef.current) return;
        setExitingIndex(null);
        setOrder((prev) => {
          const idx = prev.indexOf(targetIndex);
          if (idx <= 0) return prev;
          return [...prev.slice(idx), ...prev.slice(0, idx)];
        });
        onChange?.(targetIndex);
      },
      [onChange],
    );

    useImperativeHandle(
      ref,
      () => ({
        next: shiftNext,
        prev: shiftPrev,
      }),
      [shiftNext, shiftPrev],
    );

    useEffect(() => {
      if (!autoplay || count < 2 || (pauseOnHover && hovered) || dragOffset) {
        return undefined;
      }
      const reduce =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      if (reduce) return undefined;

      const timer = window.setInterval(shiftNext, Math.max(1200, delay));
      return () => window.clearInterval(timer);
    }, [autoplay, count, pauseOnHover, hovered, dragOffset, delay, shiftNext]);

    const handlePointerDown = (
      e: PointerEvent<HTMLDivElement>,
      index: number,
    ) => {
      if (!draggable || e.button > 0 || count < 2) return;
      if (orderRef.current[0] !== index) return;
      dragRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      const dx = (e.clientX - drag.startX) / Math.max(0.2, scale);
      const dy = (e.clientY - drag.startY) / Math.max(0.2, scale);
      if (!drag.moved && Math.hypot(dx, dy) < 6) return;
      drag.moved = true;
      setDragOffset({ x: dx, y: dy });
    };

    const finishDrag = (e: PointerEvent<HTMLDivElement>, index: number) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      dragRef.current = null;
      e.currentTarget.releasePointerCapture?.(e.pointerId);

      const dx = (e.clientX - drag.startX) / Math.max(0.2, scale);
      const dy = (e.clientY - drag.startY) / Math.max(0.2, scale);
      const wasDragged = drag.moved;
      setDragOffset(null);

      if (wasDragged) {
        if (Math.hypot(dx, dy) > Math.min(width, height) * 0.25) {
          shiftNext();
        }
        return;
      }

      onCardClick?.(index);
    };

    const cancelDrag = () => {
      dragRef.current = null;
      setDragOffset(null);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        shiftNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        shiftPrev();
      }
    };

    const stageHeight = Math.round(bounds.height * scale);

    return (
      <div
        ref={rootRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project card stack"
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative w-full outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--c-emphasis)] ${className}`.trim()}
        style={{ height: stageHeight }}
      >
        <div
          className="relative mx-auto"
          style={{
            width: bounds.width,
            height: bounds.height,
            perspective: `${PERSPECTIVE}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          {cards.map((card, index) => {
            const pos = order.indexOf(index);
            const slotPos = pos === -1 ? index : pos;
            const isFront = slotPos === 0;
            const isExiting = exitingIndex === index;
            const hidden = slotPos >= visible && !isExiting;
            const q = Math.min(slotPos, visible - 1);
            const spread = hovered && !isFront ? 1.1 : 1;

            const tx =
              isFront && dragOffset
                ? dragOffset.x
                : isExiting
                  ? 0
                  : q * cardDistance * spread;
            const ty =
              isFront && dragOffset
                ? dragOffset.y
                : isExiting
                  ? height * 0.9
                  : -q * verticalDistance * spread;
            const tz = isExiting ? 0 : -q * depth;
            const rot =
              isFront && dragOffset
                ? Math.max(-10, Math.min(10, dragOffset.x * 0.04))
                : isExiting
                  ? -4
                  : 0;

            const depthRatio = visible > 1 ? q / (visible - 1) : 0;
            const shadeOpacity = isFront ? 0 : dim * 0.65 * depthRatio;

            const slotStyle: CSSProperties = {
              top: bounds.originY,
              left: bounds.originX,
              width,
              height,
              margin: `${-height / 2}px 0 0 ${-width / 2}px`,
              borderRadius: cardRadius,
              zIndex: isExiting ? count + 2 : count - slotPos,
              opacity: isExiting ? 0 : hidden ? 0 : 1,
              visibility: hidden ? "hidden" : "visible",
              transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotate(${rot}deg) skewY(${skewAmount}deg)`,
              transition:
                isFront && dragOffset
                  ? "none"
                  : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease",
              cursor:
                isFront && dragOffset
                  ? "grabbing"
                  : isFront && draggable
                    ? "grab"
                    : "pointer",
              boxShadow:
                "0 28px 56px -22px rgba(0, 0, 0, 0.75), 0 10px 24px -12px rgba(0, 0, 0, 0.5)",
            };

            return (
              <div
                key={index}
                onPointerDown={(e) => handlePointerDown(e, index)}
                onPointerMove={handlePointerMove}
                onPointerUp={(e) => finishDrag(e, index)}
                onPointerCancel={cancelDrag}
                onClick={() => {
                  // With dragging on, pointerup already handles the front card.
                  if (draggable && isFront) return;
                  onCardClick?.(index);
                  if (!isFront) bringToFront(index);
                }}
                className="absolute touch-pan-y overflow-hidden motion-reduce:transition-none"
                style={slotStyle}
              >
                {card}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#100e15] transition-opacity duration-300"
                  style={{ opacity: shadeOpacity }}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);
CardSwap.displayName = "CardSwap";

export default CardSwap;
