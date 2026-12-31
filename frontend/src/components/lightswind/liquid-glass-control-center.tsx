"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  GlassButton,
  LiquidGlassProvider,
  LiquidGlassSurface,
  LIQUID_GLASS_COLORS,
  useGlassMaterial,
  type LiquidGlassMaterial,
  vividColor,
} from "./liquid-glass-core";

export type LiquidGlassControlColor = "primary" | "accent" | "cyan" | "emerald" | "gold" | "danger" | "aurora" | "purple" | "yellow" | "black";

const rgb = (color: LiquidGlassControlColor) =>
  color === "black" ? "#000" : vividColor(color === "yellow" ? "255 204 0" : color === "danger" ? "255 90 95" : LIQUID_GLASS_COLORS[color]);

/** The same colours as fills on dark glass, where Apple makes them a little brighter. */
const FILLS: Partial<Record<LiquidGlassControlColor, string>> = {
  primary: "26 149 255",
  accent: "109 124 255",
  emerald: "48 209 88",
  gold: "255 146 48",
  danger: "255 66 69",
  aurora: "255 55 95",
  purple: "219 52 242",
};
const fill = (color: LiquidGlassControlColor) => (FILLS[color] ? vividColor(FILLS[color]) : rgb(color));

/* Control Center is dark glass with white symbols in light mode too, as on an iPhone. */
const ON_DARK = "text-white [--glass-fill:rgb(255_255_255/0.15)]";
const GLASS = { appearance: "dark", adaptive: false } as const;

const Look = createContext<{ material?: LiquidGlassMaterial; tint: number; specular: boolean }>({ tint: 0.5, specular: true });

/* âââ Grid ââââââââââââââââââââââââââââââââââââââââââââââââââââââââ */
export interface LiquidGlassControlCenterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** "regular" is frosted, "clear" is almost transparent, "solid" is opaque. */
  material?: LiquidGlassMaterial;
  /** Frost intensity of regular glass, from 0 to 1 (default: 0.5). */
  tint?: number;
  /** Light along the rims that follows the pointer (default: true). */
  specular?: boolean;
}

/**
 * Four columns of square cells for the controls below. Every size in here is a share of the grid's
 * width (`cqw`), as measured on an iPhone, so it keeps the same proportions on any screen.
 */
export const LiquidGlassControlCenter = React.forwardRef<HTMLDivElement, LiquidGlassControlCenterProps>(
  ({ material, tint = 0.5, specular = true, className, children, ...props }, ref) => (
    <LiquidGlassProvider>
      <Look.Provider value={{ material, tint, specular }}>
        <div ref={ref} className={cn("w-full max-w-[344px] [container-type:inline-size]", className)} {...props}>
          <div className="grid auto-rows-[21.475cqw] grid-cols-4 gap-[4.7cqw]">{children}</div>
        </div>
      </Look.Provider>
    </LiquidGlassProvider>
  )
);
LiquidGlassControlCenter.displayName = "LiquidGlassControlCenter";

/* âââ Toggle ââââââââââââââââââââââââââââââââââââââââââââââââââââââ */
export interface LiquidGlassControlProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** The control's name. Shown beside the icon with `wide`, and always read by screen readers. */
  label: string;
  icon: React.ReactNode;
  /** On or off. Leave it out for a plain button, such as a torch that opens something. */
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Colour of the icon while on, on a white face. */
  color?: LiquidGlassControlColor;
  /** Two cells wide, with the label beside the icon. */
  wide?: boolean;
  /** With `wide`: keep a round face behind the icon while off, as Focus does. */
  disc?: boolean;
  /** A line under the label, such as "Until tomorrow". */
  detail?: string;
  /** A small up and down mark after the label, for a control with more than two choices. */
  chevron?: boolean;
}

/** One control: a round button, or a capsule with its name when `wide`. */
export const LiquidGlassControl = React.forwardRef<HTMLButtonElement, LiquidGlassControlProps>(
  ({ label, icon, checked, onChange, color = "primary", wide = false, disc = false, detail, chevron = false, className, onClick, ...props }, ref) => {
    const { material, tint, specular } = useContext(Look);
    const look = useGlassMaterial(material, undefined, true, "dark");
    const toggles = checked !== undefined;
    const lit = !!checked && !wide;
    // A white disc fades in over the glass, which turns white itself once it is covered. That way
    // switching is a plain fade, and nothing has to be drawn again while it runs.
    const [face, setFace] = useState(lit);
    useEffect(() => {
      if (!lit) return setFace(false);
      const covered = setTimeout(() => setFace(true), 220);
      return () => clearTimeout(covered);
    }, [lit]);
    return (
      <GlassButton
        ref={ref}
        material={face ? "regular" : look.material}
        tint={face ? "rgb(255 255 255 / 0.94)" : look.tint}
        frost={tint}
        appearance={face ? undefined : look.appearance}
        adaptive={false}
        specular={specular}
        aria-label={wide ? undefined : label}
        aria-pressed={toggles ? checked : undefined}
        onClick={(event) => {
          onClick?.(event);
          if (toggles && !event.defaultPrevented) onChange?.(!checked);
        }}
        className={cn(
          "h-full w-full rounded-full p-0 [&>[data-lwg-button-face]]:h-full [&>[data-lwg-button-face]]:w-full",
          wide && "col-span-2",
          ON_DARK,
          !face && look.className,
          className
        )}
        {...props}
      >
        {wide ? (
          <span className="flex w-full items-center pr-[2.4cqw] text-left">
            {/* The icon stands in the middle of the first cell. On, it steps back onto a white disc. */}
            <span className="relative flex w-[21.475cqw] shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute h-[12.7cqw] w-[12.7cqw] rounded-full transition duration-200 ease-out motion-reduce:transition-none",
                  checked ? "bg-white" : disc ? "bg-[var(--glass-fill)]" : "scale-75 bg-white opacity-0"
                )}
              />
              <span
                className={cn(
                  "relative transition duration-200 ease-out motion-reduce:transition-none [&>svg]:h-[12.4cqw] [&>svg]:w-[12.4cqw]",
                  (checked || disc) && "scale-[0.68]"
                )}
                style={{ color: checked ? rgb(color) : undefined }}
              >
                {icon}
              </span>
            </span>
            <span className={cn("-ml-[1.6cqw] min-w-0 whitespace-normal text-[length:clamp(11px,3.95cqw,16px)] font-medium leading-[1.22] tracking-[-0.01em]", chevron && "max-w-[17.5cqw]")}>
              <span className="-mb-[0.2em] line-clamp-2 pb-[0.2em]">{label}</span>
              {detail && <span className="block truncate text-[0.92em] font-normal opacity-75">{detail}</span>}
            </span>
            {chevron && (
              <svg viewBox="0 0 8 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="ml-[1.4cqw] h-[4.1cqw] w-[2.3cqw] shrink-0 opacity-50">
                <path d="M1.2 5 4 2.2 6.8 5M1.2 9 4 11.8 6.8 9" />
              </svg>
            )}
          </span>
        ) : (
          <>
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-0 rounded-full bg-white/95 transition-opacity duration-200 ease-out motion-reduce:transition-none",
                lit ? "opacity-100" : "opacity-0"
              )}
            />
            <span
              className="relative flex items-center justify-center transition-colors duration-200 [&>svg]:h-[13.6cqw] [&>svg]:w-[13.6cqw]"
              style={{ color: lit ? rgb(color) : undefined }}
            >
              {icon}
            </span>
          </>
        )}
      </GlassButton>
    );
  }
);
LiquidGlassControl.displayName = "LiquidGlassControl";

/* âââ Group of radios âââââââââââââââââââââââââââââââââââââââââââââ */
export interface LiquidGlassControlGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What the group is for, for screen readers. */
  label: string;
}

/** Two by two cells of glass that hold up to four `LiquidGlassControlGroupItem`s. */
export const LiquidGlassControlGroup = React.forwardRef<HTMLDivElement, LiquidGlassControlGroupProps>(
  ({ label, className, ...props }, ref) => {
    const { material, tint, specular } = useContext(Look);
    return (
      <LiquidGlassSurface
        ref={ref}
        role="group"
        aria-label={label}
        material={material}
        frost={tint}
        specular={specular}
        {...GLASS}
        className={cn("col-span-2 row-span-2 grid grid-cols-2 place-items-center rounded-[10.2cqw] p-[2.1cqw]", ON_DARK, className)}
        {...props}
      />
    );
  }
);
LiquidGlassControlGroup.displayName = "LiquidGlassControlGroup";

export interface LiquidGlassControlGroupItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  label: string;
  icon: React.ReactNode;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  color?: LiquidGlassControlColor;
}

export const LiquidGlassControlGroupItem = React.forwardRef<HTMLButtonElement, LiquidGlassControlGroupItemProps>(
  ({ label, icon, checked, onChange, color = "primary", className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      aria-pressed={checked}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "flex aspect-[1/1] w-[79%] cursor-pointer items-center justify-center rounded-full outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-[#0088ff] active:scale-[0.94] motion-reduce:transition-none [&>svg]:h-1/2 [&>svg]:w-1/2",
        !checked && "bg-[var(--glass-fill)]",
        className
      )}
      style={checked ? { background: fill(color) } : undefined}
      {...props}
    >
      {icon}
    </button>
  )
);
LiquidGlassControlGroupItem.displayName = "LiquidGlassControlGroupItem";

/** Four small `LiquidGlassControlGroupItem`s in the place of one. */
export function LiquidGlassControlCluster({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid w-[87%] grid-cols-2 place-items-center gap-y-[1.7cqw] [&>button]:w-[82%]", className)} {...props} />;
}

/* âââ Upright slider ââââââââââââââââââââââââââââââââââââââââââââââ */
export interface LiquidGlassControlSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label: string;
  /** Shown at the foot. A function gets the value, so a speaker can go quiet with it. */
  icon: React.ReactNode | ((value: number) => React.ReactNode);
  /** From 0 to 100. */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Colour of the icon on the white fill, such as "yellow" for a sun. Default: grey. */
  color?: LiquidGlassControlColor;
}

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

/** Two cells tall. Drag anywhere on it; past either end it stretches and springs back. */
export const LiquidGlassControlSlider = React.forwardRef<HTMLDivElement, LiquidGlassControlSliderProps>(
  ({ label, icon, value, defaultValue = 50, onChange, color, className, style, ...props }, ref) => {
    const { material, tint, specular } = useContext(Look);
    const [internal, setInternal] = useState(defaultValue);
    const still = useReducedMotion();
    const current = clamp(value ?? internal, 0, 100);
    const grab = useRef<{ id: number; y: number; from: number; height: number } | null>(null);
    // How far past an end it is pulled, from -1 to 1.
    const pull = useMotionValue(0);
    const scaleY = useTransform(pull, (p) => 1 + Math.abs(p) * 0.08);
    const scaleX = useTransform(pull, (p) => 1 - Math.abs(p) * 0.05);
    const y = useTransform(pull, (p) => p * -7);
    // The fill follows the finger by itself, without waiting for a render.
    const level = useMotionValue(current);
    const fill = useTransform(level, (n) => `translateY(${100 - n}%)`);
    useEffect(() => {
      if (grab.current) return;
      if (still) level.set(current);
      else animate(level, current, { duration: 0.16, ease: "easeOut" });
    }, [current, still, level]);

    const set = (next: number) => {
      const rounded = Math.round(clamp(next, 0, 100));
      if (rounded === current) return;
      if (value === undefined) setInternal(rounded);
      onChange?.(rounded);
    };
    const end = (event: React.PointerEvent) => {
      if (grab.current?.id !== event.pointerId) return;
      grab.current = null;
      if (still) pull.set(0);
      else animate(pull, 0, { type: "spring", stiffness: 380, damping: 40 });
    };

    return (
      <motion.div className={cn("row-span-2 w-full", className)} style={{ scaleX, scaleY, y }}>
        <LiquidGlassSurface
          ref={ref as React.Ref<HTMLElement>}
          material={material}
          frost={tint}
          specular={specular}
          {...GLASS}
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-orientation="vertical"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={current}
          aria-valuetext={`${current}%`}
          className={cn(
            "relative h-full w-full cursor-pointer touch-none select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#0088ff]",
            ON_DARK
          )}
          style={style}
          {...props}
          onPointerDown={(event: React.PointerEvent<HTMLElement>) => {
            if (event.button !== 0 || grab.current) return;
            pull.stop();
            try {
              event.currentTarget.setPointerCapture(event.pointerId);
            } catch {}
            grab.current = {
              id: event.pointerId,
              y: event.clientY,
              from: current,
              height: event.currentTarget.getBoundingClientRect().height || 1,
            };
          }}
          onPointerMove={(event: React.PointerEvent<HTMLElement>) => {
            const held = grab.current;
            if (held?.id !== event.pointerId) return;
            const raw = held.from + ((held.y - event.clientY) / held.height) * 100;
            const over = raw - clamp(raw, 0, 100);
            if (!still) pull.set(Math.sign(over) * (1 - 1 / (1 + Math.abs(over) / 60)));
            level.stop();
            level.set(clamp(raw, 0, 100));
            set(raw);
          }}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
          onKeyDown={(event: React.KeyboardEvent<HTMLElement>) => {
            const next = {
              ArrowUp: current + 5,
              ArrowRight: current + 5,
              ArrowDown: current - 5,
              ArrowLeft: current - 5,
              PageUp: current + 20,
              PageDown: current - 20,
              Home: 0,
              End: 100,
            }[event.key];
            if (next === undefined) return;
            event.preventDefault();
            set(next);
          }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
            <motion.div className="absolute inset-0 bg-white/95 will-change-transform" style={{ transform: fill }} />
          </div>
          <span
            // Sized from the slider's own width, as on an iPhone, so it holds in a grid of any size.
            className="absolute inset-x-0 bottom-[11.7%] flex justify-center transition-colors duration-150 [&>svg]:aspect-[1/1] [&>svg]:h-auto [&>svg]:w-[48%]"
            // Dark on the white fill, the glass's own colour above it.
            style={{ color: current > 17 ? (color ? rgb(color) : "rgb(60 60 67 / 0.72)") : undefined }}
          >
            {typeof icon === "function" ? icon(current) : icon}
          </span>
        </LiquidGlassSurface>
      </motion.div>
    );
  }
);
LiquidGlassControlSlider.displayName = "LiquidGlassControlSlider";

/* âââ Now playing âââââââââââââââââââââââââââââââââââââââââââââââââ */
export interface LiquidGlassNowPlayingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The song. Left out, it says "Not Playing". */
  title?: string;
  artist?: string;
  /** Address of the cover. */
  artwork?: string;
  playing?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  onPrevious?: () => void;
  onNext?: () => void;
  /** Adds a button for choosing the speaker it plays on. */
  onChooseOutput?: () => void;
}

const TRANSPORT =
  "flex h-[13.4cqw] w-[13.4cqw] cursor-pointer items-center justify-center rounded-full outline-none transition focus-visible:ring-2 focus-visible:ring-[#0088ff] active:scale-90 disabled:cursor-default disabled:opacity-40 motion-reduce:transition-none";

/** Two by two cells with the song that is on. */
export const LiquidGlassNowPlaying = React.forwardRef<HTMLDivElement, LiquidGlassNowPlayingProps>(
  ({ title, artist, artwork, playing = false, onPlayingChange, onPrevious, onNext, onChooseOutput, className, ...props }, ref) => {
    const { material, tint, specular } = useContext(Look);
    return (
      <LiquidGlassSurface
        ref={ref}
        role="group"
        aria-label="Now playing"
        material={material}
        frost={tint}
        specular={specular}
        {...GLASS}
        className={cn("col-span-2 row-span-2 flex flex-col rounded-[10.2cqw] px-[4.3cqw] pb-[1.1cqw] pt-[4.3cqw]", ON_DARK, className)}
        {...props}
      >
        <div className="flex items-start justify-between">
          {title && artwork ? (
            <img src={artwork} alt="" className="h-[15cqw] w-[15cqw] shrink-0 rounded-[2.9cqw] object-cover" />
          ) : (
            <span className="h-[15cqw] w-[15cqw] rounded-[2.9cqw] bg-[var(--glass-fill)]" />
          )}
          {onChooseOutput && (
            <button
              type="button"
              aria-label="Choose a speaker"
              onClick={onChooseOutput}
              className="flex h-[12.5cqw] w-[12.5cqw] cursor-pointer items-center justify-center rounded-full bg-[var(--glass-fill)] outline-none transition focus-visible:ring-2 focus-visible:ring-[#0088ff] active:scale-90 motion-reduce:transition-none"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="h-[54%] w-[54%]">
                <path d="M6.3 17.4a8.6 8.6 0 1 1 11.4 0M8.2 14.5a5.4 5.4 0 1 1 7.6 0M10.3 12.2a2.3 2.3 0 1 1 3.4 0" />
                <path d="m12 14.2 4.4 6.1H7.6Z" fill="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
        <div className="mt-[1.5cqw] min-w-0 text-[length:clamp(11px,4.1cqw,17px)] leading-[1.2] tracking-[-0.01em]" aria-live="polite">
          <p className="truncate font-semibold">{title ?? "Not Playing"}</p>
          {artist && <p className="truncate text-[0.93em] opacity-75">{artist}</p>}
        </div>
        <div className="-mx-[1cqw] mt-auto flex items-center justify-center">
          <button type="button" aria-label="Previous" onClick={onPrevious} disabled={!title} className={TRANSPORT}>
            <svg viewBox="0 0 28 20" fill="currentColor" aria-hidden="true" className="w-[7.8cqw]">
              <path d="M13.6 3.2v13.6c0 1-1 1.5-1.8 1L1.6 11.2a1.4 1.4 0 0 1 0-2.4L11.8 2.2c.8-.5 1.8 0 1.8 1Zm13 0v13.6c0 1-1 1.5-1.8 1L14.6 11.2a1.4 1.4 0 0 1 0-2.4L24.8 2.2c.8-.5 1.8 0 1.8 1Z" />
            </svg>
          </button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => onPlayingChange?.(!playing)} className={TRANSPORT}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-[10cqw]">
              {playing ? (
                <path d="M6.5 3.5h2.6c.8 0 1.4.6 1.4 1.4v14.2c0 .8-.6 1.4-1.4 1.4H6.5c-.8 0-1.4-.6-1.4-1.4V4.9c0-.8.6-1.4 1.4-1.4Zm8.4 0h2.6c.8 0 1.4.6 1.4 1.4v14.2c0 .8-.6 1.4-1.4 1.4h-2.6c-.8 0-1.4-.6-1.4-1.4V4.9c0-.8.6-1.4 1.4-1.4Z" />
              ) : (
                <path d="M6 4.3v15.4c0 1.2 1.3 1.9 2.3 1.3l12.5-7.7c1-.6 1-2 0-2.6L8.3 3C7.3 2.4 6 3.1 6 4.3Z" />
              )}
            </svg>
          </button>
          <button type="button" aria-label="Next" onClick={onNext} disabled={!title} className={TRANSPORT}>
            <svg viewBox="0 0 28 20" fill="currentColor" aria-hidden="true" className="w-[7.8cqw] -scale-x-100">
              <path d="M13.6 3.2v13.6c0 1-1 1.5-1.8 1L1.6 11.2a1.4 1.4 0 0 1 0-2.4L11.8 2.2c.8-.5 1.8 0 1.8 1Zm13 0v13.6c0 1-1 1.5-1.8 1L14.6 11.2a1.4 1.4 0 0 1 0-2.4L24.8 2.2c.8-.5 1.8 0 1.8 1Z" />
            </svg>
          </button>
        </div>
      </LiquidGlassSurface>
    );
  }
);
LiquidGlassNowPlaying.displayName = "LiquidGlassNowPlaying";

export default LiquidGlassControlCenter;

