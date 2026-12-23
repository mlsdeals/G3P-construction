"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import type { BeforeAfterPair } from "@/lib/projects-data";

type Props = {
  pairs: BeforeAfterPair[];
  projectAddress: string;
  /** Tighter frame and single-row room pills, for the homepage dossier. */
  compact?: boolean;
  priority?: boolean;
  /** Called whenever the visitor drags, uses a quick toggle, or switches rooms. */
  onInteract?: () => void;
};

/** Mostly the finished room, with a sliver of the old one to show it can be dragged. */
const DEFAULT_POSITION = 86;
/** Travel (px) before a touch counts as a drag rather than a tap or page scroll. */
const TOUCH_SLOP = 6;
const MIN_VISIBLE = 10;

const PRESETS = [
  { label: "After", value: 100 },
  { label: "Split", value: 50 },
  { label: "Before", value: 0 },
];

const clamp = (value: number) => Math.min(100, Math.max(0, value));

const pillClass = (active: boolean) =>
  `min-h-[44px] rounded-lg border font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-300 focus-visible:-outline-offset-2 ${
    active
      ? "border-gold bg-gold/15 font-bold text-gold-light"
      : "border-chrome/[0.14] bg-obsidian/60 text-muted hover:border-chrome/30 hover:text-chrome"
  }`;

const badgeClass =
  "pointer-events-none absolute top-3 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] backdrop-blur transition-opacity duration-300";

/** Position is the share of the frame, from the left, that shows the finished "after" photo. */
export default function BeforeAfterSlider({ pairs, projectAddress, compact = false, priority = false, onInteract }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(DEFAULT_POSITION);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ pointerId: number; startX: number; startY: number; dragging: boolean } | null>(null);

  const pair = pairs[activeIndex];
  if (!pair) return null;

  function interact() {
    setTouched(true);
    onInteract?.();
  }

  function moveTo(clientX: number) {
    const rect = frameRef.current?.getBoundingClientRect();
    if (rect?.width) setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    // A touch may turn out to be a vertical page scroll, so it only moves the
    // divider once it travels sideways or lifts as a tap.
    const immediate = e.pointerType !== "touch";
    gesture.current = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, dragging: immediate };
    if (immediate) {
      interact();
      moveTo(e.clientX);
    }
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const current = gesture.current;
    if (current?.pointerId !== e.pointerId) return;
    if (!current.dragging) {
      if (Math.abs(e.clientX - current.startX) < TOUCH_SLOP) return;
      current.dragging = true;
      interact();
    }
    setDragging(true);
    moveTo(e.clientX);
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const current = gesture.current;
    if (current?.pointerId !== e.pointerId) return;
    if (!current.dragging && Math.abs(e.clientY - current.startY) < TOUCH_SLOP) {
      interact();
      moveTo(e.clientX);
    }
    endGesture();
  }

  function endGesture() {
    gesture.current = null;
    setDragging(false);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 15 : 5;
    let next: number;
    if (e.key === "ArrowLeft") next = position - step;
    else if (e.key === "ArrowRight") next = position + step;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 100;
    else return;
    e.preventDefault();
    interact();
    setPosition(clamp(next));
  }

  const sizes = compact ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 896px) 896px, 100vw";
  const eager = priority && activeIndex === 0;
  // Glide for taps, toggles, and keys; track the pointer exactly while dragging.
  const glide = dragging ? "" : "transition-all duration-300 ease-out";

  return (
    <div role="group" aria-label={`${projectAddress} before and after photos`} className="min-w-0">
      <div
        ref={frameRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={endGesture}
        className={`relative cursor-ew-resize touch-pan-y select-none overflow-hidden bg-carbon ${
          compact ? "aspect-[16/11] sm:aspect-[16/10]" : "aspect-[3/2] rounded-[13px]"
        }`}
      >
        <Image
          key={pair.beforeImage}
          src={pair.beforeImage}
          alt={`${projectAddress} ${pair.label} before renovation`}
          fill
          priority={eager}
          sizes={sizes}
          draggable={false}
          className="object-cover"
        />
        <div
          className={`absolute inset-0 bg-carbon ${glide}`}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            key={pair.afterImage}
            src={pair.afterImage}
            alt={`${projectAddress} ${pair.label} after renovation`}
            fill
            priority={eager}
            sizes={sizes}
            draggable={false}
            className="object-cover"
          />
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[linear-gradient(180deg,#9C7B45,#E6CC8F,#9C7B45)] shadow-[0_0_10px_rgba(0,0,0,0.65)] ${glide}`}
          style={{ left: `${position}%` }}
        />

        <span
          aria-hidden="true"
          className={`${badgeClass} left-3 border-gold/50 bg-obsidian/70 text-gold-light ${position < MIN_VISIBLE ? "opacity-30" : ""}`}
        >
          After
        </span>
        <span
          aria-hidden="true"
          className={`${badgeClass} right-3 border-chrome/30 bg-obsidian/70 text-chrome ${100 - position < MIN_VISIBLE ? "opacity-30" : ""}`}
        >
          Before
        </span>

        {/* The knob stops at the frame edge so it stays whole and grabbable at 0 and 100. */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% after, ${100 - Math.round(position)}% before`}
          onKeyDown={onKeyDown}
          className={`absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light bg-obsidian text-gold-light shadow-[0_4px_18px_rgba(0,0,0,0.6)] ${glide}`}
          style={{ left: `clamp(24px, ${position}%, calc(100% - 24px))` }}
        >
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </div>

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/50 bg-obsidian/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-gold-light backdrop-blur transition-opacity duration-300 ${
            touched ? "opacity-0" : ""
          }`}
        >
          Drag to compare
        </span>
      </div>

      <div className={compact ? "space-y-2 p-3" : "space-y-3 px-1 pb-1 pt-3 sm:px-2 sm:pb-2 sm:pt-4"}>
        <div role="group" aria-label="Comparison view" className={`grid grid-cols-3 gap-2 ${compact ? "" : "sm:max-w-md"}`}>
          {PRESETS.map(({ label, value }) => (
            <button
              key={label}
              type="button"
              aria-pressed={position === value}
              onClick={() => {
                interact();
                setPosition(value);
              }}
              className={pillClass(position === value)}
            >
              {label}
            </button>
          ))}
        </div>

        {pairs.length > 1 && (
          <div
            role="group"
            aria-label="Room"
            className={`flex gap-2 ${
              compact ? "overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : "flex-wrap"
            }`}
          >
            {pairs.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={i === activeIndex}
                onClick={() => {
                  interact();
                  setActiveIndex(i);
                  setPosition(DEFAULT_POSITION);
                }}
                className={`shrink-0 whitespace-nowrap px-4 ${pillClass(i === activeIndex)}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
