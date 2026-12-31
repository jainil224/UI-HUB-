"use client";

import React, { useEffect, useRef, useSyncExternalStore, useState } from "react";
import { cn } from "@/lib/utils";
import * as engine from "./liquid-glass-engine";

/**
 * The shared base of every Liquid Glass component.
 *
 * Glass here is rendered, not faked with CSS: the page behind each surface is captured and bent
 * through a lens by a WebGL2 worker, with real edge refraction, colour dispersion, frost and light.
 * All surfaces on the page share one renderer, made when the first one mounts and freed after the
 * last one leaves, so components work anywhere without a wrapper. Where WebGL2 or workers are
 * missing they fall back to a frosted CSS look.
 *
 * Two things to know when styling: a glass element must keep a transparent background (the glass is
 * drawn right behind its content), and the page behind it must be real content, not another iframe.
 */

/* âââ Types âââââââââââââââââââââââââââââââââââââââââââââââââââââââ */
export type LiquidGlassAppearance = "light" | "dark";
/**
 * "regular" is frosted and adapts to what is behind it, "clear" is almost transparent with light
 * text, "solid" is opaque.
 */
export type LiquidGlassMaterial = "regular" | "clear" | "solid";

interface GlassOptions {
  material?: "regular" | "clear";
  /** CSS colour mixed into the glass; its alpha is the strength. */
  tint?: string | null;
  /** Highlights along the rim that follow the pointer. */
  specular?: boolean;
  /** Light or dark glass whatever the page's theme. */
  appearance?: LiquidGlassAppearance;
  /** Flip light/dark, dim and lift with what is behind. */
  adaptive?: boolean;
}

export interface LiquidGlassSurfaceProps extends Omit<GlassOptions, "material">, React.HTMLAttributes<HTMLElement> {
  material?: LiquidGlassMaterial;
  /** Something small on a panel, which stands out from it when both are solid. */
  control?: boolean;
  /** Text on clear glass: always white, or "auto" to turn dark over a plain light background. */
  clearText?: "white" | "auto";
  as?: React.ElementType;
  /** Default: the element's own border-radius. */
  radius?: number | "capsule" | [number, number, number, number];
  /** Fade in once the first glass frame is ready. */
  enter?: boolean;
  /** For glass that changes width as it moves: its picture stays put until the new one is drawn. */
  steady?: boolean;
  /** Glass floating above content (tooltips, popovers). */
  floating?: boolean;
  /** 0 is lightly frosted, 1 heavily. Default: the scene's. */
  frost?: number;
  /** Flip between light and dark glass at any size; by default only small glass does. */
  flipAnySize?: boolean;
  /** Render this element as the glass (a motion.div, a Link) instead of a plain one. */
  render?: React.ReactElement;
  disabled?: boolean;
  type?: string;
}

export interface GlassButtonBaseProps
  extends GlassOptions, React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 0 is lightly frosted, 1 heavily. Default: the scene's. */
  frost?: number;
  /** Scale at full press. By default the long side grows by up to 16 px. */
  pressScale?: number;
}

export interface GlassMenuPopupBaseProps
  extends Omit<GlassOptions, "specular" | "adaptive">, Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  side?: "top" | "bottom" | "left" | "right" | "auto";
  align?: "start" | "center" | "end";
  offset?: number;
  frost?: number;
  radius?: number;
  maxHeight?: number;
  /** Panel width in pixels (default: 256). */
  width?: number;
  container?: HTMLElement | null;
}

export interface GlassMenuItemBaseProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role" | "onSelect"> {
  /** The item was chosen. The menu closes after, unless the event's default is prevented. */
  onSelect?: (event: Event) => void;
  closeOnSelect?: boolean;
  disabled?: boolean;
  /** A symbol before the label. */
  icon?: React.ReactNode;
  /** A second line of supporting text. */
  subtitle?: React.ReactNode;
  destructive?: boolean;
  /** Text at the end of the row, such as a shortcut. */
  detail?: React.ReactNode;
  role?: "menuitem" | "menuitemradio" | "menuitemcheckbox";
  checked?: boolean;
  /** What typing the first letters matches (default: the label). */
  label?: string;
}

type WithRef<P, E> = P & { ref?: React.Ref<E>; [data: `data-${string}`]: unknown };

/** The parts of the bundled engine our components are made of. */
interface EngineModule {
  EnsureScene: React.FC<{ appearance: LiquidGlassAppearance; children?: React.ReactNode }>;
  GlassScene: React.FC<
    WithRef<
      Omit<GlassOptions, "tint" | "appearance"> & {
        appearance?: LiquidGlassAppearance | "auto";
        tintAmount?: "clear" | "tinted" | "default" | number;
        backdrop?: string;
      } & React.HTMLAttributes<HTMLDivElement>,
      HTMLDivElement
    >
  >;
  GlassSurface: React.FC<WithRef<LiquidGlassSurfaceProps, HTMLElement>>;
  GlassButton: React.FC<WithRef<GlassButtonBaseProps, HTMLButtonElement>>;
  GlassSwitch: React.FC<
    WithRef<
      Omit<GlassOptions, "adaptive"> & {
        checked?: boolean;
        defaultChecked?: boolean;
        onCheckedChange?: (checked: boolean) => void;
        thumbIcon?: React.ReactNode;
      } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "defaultChecked">,
      HTMLButtonElement
    >
  >;
  GlassSlider: React.FC<
    WithRef<
      Omit<GlassOptions, "adaptive"> & {
        value?: number;
        defaultValue?: number;
        onValueChange?: (value: number) => void;
        min?: number;
        max?: number;
        step?: number;
        ticks?: boolean;
        /** How a value is read out, in place of the number. */
        getValueText?: (value: number) => string;
        disabled?: boolean;
      } & Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">,
      HTMLDivElement
    >
  >;
  GlassSelect: React.FC<{
    value?: string | null;
    onValueChange?: (value: string) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
    name?: string;
    children?: React.ReactNode;
  }>;
  GlassSelectTrigger: React.FC<WithRef<Omit<GlassButtonBaseProps, "specular" | "value">, HTMLButtonElement>>;
  GlassSelectPopup: React.FC<
    WithRef<
      Omit<GlassOptions, "specular" | "adaptive"> & {
        container?: HTMLElement | null;
        frost?: number;
        side?: "top" | "bottom" | "auto";
        alignItemWithTrigger?: boolean;
        maxHeight?: number;
        radius?: number;
      } & React.HTMLAttributes<HTMLDivElement>,
      HTMLDivElement
    >
  >;
  GlassSelectOption: React.FC<
    WithRef<
      { value: string; disabled?: boolean; textValue?: string; icon?: React.ReactNode } & Omit<
        React.HTMLAttributes<HTMLDivElement>,
        "onSelect"
      >,
      HTMLDivElement
    >
  >;
  GlassSegments: React.FC<
    WithRef<
      GlassOptions & {
        /** "tabBar" swells under a finger; "segmented" stays still. */
        profile?: "tabBar" | "segmented";
        selected: number;
        onSelectedChange?: (index: number) => void;
        /** The chosen segment's text and icon. Default: the text's own colour. */
        selectionColor?: string | null;
        frost?: number;
        radius?: number | "capsule";
        disabled?: boolean;
      } & Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
      HTMLDivElement
    >
  >;
  GlassMenu: React.FC<{
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    children?: React.ReactNode;
  }>;
  GlassMenuTrigger: React.FC<WithRef<Omit<GlassButtonBaseProps, "specular"> & { render?: React.ReactElement }, HTMLButtonElement>>;
  GlassContextMenuTrigger: React.FC<
    WithRef<{ render?: React.ReactElement; disabled?: boolean; ignore?: string } & React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>
  >;
  GlassMenuPopup: React.FC<WithRef<GlassMenuPopupBaseProps, HTMLDivElement>>;
  GlassMenuItem: React.FC<WithRef<GlassMenuItemBaseProps, HTMLDivElement>>;
  GlassMenuActions: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  GlassMenuHeading: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  GlassMenuSeparator: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  GlassMenuSubmenu: React.FC<
    { presentation?: "stack" | "side"; onOpenChange?: (open: boolean) => void } & React.HTMLAttributes<HTMLDivElement>
  >;
  GlassMenuSubmenuTrigger: React.FC<Omit<GlassMenuItemBaseProps, "onSelect" | "closeOnSelect" | "role" | "checked">>;
  GlassMenuSubmenuPopup: React.FC<WithRef<Omit<GlassMenuPopupBaseProps, "align" | "side"> & { side?: "left" | "right" }, HTMLDivElement>>;
  GlassDialog: React.FC<{
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    role?: "dialog" | "alertdialog";
    dismissible?: boolean;
    children?: React.ReactNode;
  }>;
  GlassDialogPopup: React.FC<
    WithRef<
      GlassOptions & {
        radius?: number;
        width?: number;
        /** Dim the page behind, or how much, from 0 to 1. */
        backdrop?: boolean | number;
        /** 0 is lightly frosted, 1 heavily. Default: the scene's. */
        container?: HTMLElement | null;
        /** Centred in `container` instead of the window. */
        contained?: boolean;
        frost?: number;
      } & React.HTMLAttributes<HTMLDivElement>,
      HTMLDivElement
    >
  >;
  GlassDialogTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>>;
  GlassDialogDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>>;
  GlassDialogClose: React.FC<
    { variant?: "secondary" | "primary" | "destructive"; closeOnClick?: boolean; tint?: string | null } & React.ButtonHTMLAttributes<HTMLButtonElement>
  >;
  useGlassScene: () => { addSource(element: HTMLCanvasElement | HTMLVideoElement): () => void } | null;
}

const glass = engine as unknown as EngineModule;

/** Raw engine parts, for the Liquid Glass components in this folder. */
export const {
  GlassButton,
  GlassSwitch,
  GlassSlider,
  GlassSegments,
  GlassMenu,
  GlassMenuTrigger,
  GlassContextMenuTrigger,
  GlassMenuPopup,
  GlassMenuItem,
  GlassMenuActions,
  GlassMenuHeading,
  GlassMenuSeparator,
  GlassMenuSubmenu,
  GlassMenuSubmenuTrigger,
  GlassMenuSubmenuPopup,
  GlassSelect,
  GlassSelectTrigger,
  GlassSelectPopup,
  GlassSelectOption,
  GlassDialog,
  GlassDialogPopup,
  GlassDialogTitle,
  GlassDialogDescription,
  GlassDialogClose,
} = glass;

/* âââ Theme âââââââââââââââââââââââââââââââââââââââââââââââââââââââ */
/** The page's theme: its `dark` / `light` class or `data-theme`, else how dark its background is. */
function readAppearance(): LiquidGlassAppearance {
  const root = document.documentElement;
  const theme = root.dataset.theme;
  if (root.classList.contains("dark") || theme === "dark") return "dark";
  if (root.classList.contains("light") || theme === "light") return "light";
  for (const element of [document.body, root]) {
    const [r, g, b, a = 1] = (getComputedStyle(element).backgroundColor.match(/^rgba?\((.+)\)$/)?.[1] ?? "0 0 0 0")
      .split(/[\s,/]+/)
      .map(Number);
    if (a > 0.5) return 0.2126 * r + 0.7152 * g + 0.0722 * b < 110 ? "dark" : "light";
  }
  return "light";
}

let appearance: LiquidGlassAppearance | null = null;
const listeners = new Set<() => void>();
let stopWatching: (() => void) | undefined;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!stopWatching) {
    const update = () => {
      const next = readAppearance();
      if (next === appearance) return;
      appearance = next;
      listeners.forEach((notify) => notify());
    };
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", update);
    stopWatching = () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
    update();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    stopWatching?.();
    stopWatching = undefined;
    appearance = null;
  };
}

/** "dark" or "light", following the page's theme. */
export function useLiquidGlassAppearance(): LiquidGlassAppearance {
  return useSyncExternalStore(
    subscribe,
    () => (appearance ??= readAppearance()),
    () => "light"
  );
}

/* âââ Scene and surface âââââââââââââââââââââââââââââââââââââââââââ */
/** Joins the enclosing LiquidGlassScene, or the page-wide one when there is none. */
export function LiquidGlassProvider({ children }: { children?: React.ReactNode }) {
  return <glass.EnsureScene appearance={useLiquidGlassAppearance()}>{children}</glass.EnsureScene>;
}

export interface LiquidGlassSceneProps
  extends Omit<GlassOptions, "tint">, React.HTMLAttributes<HTMLDivElement> {
  /** 0 is clear, 1 is heavily frosted. Default: 0.5. */
  frost?: number;
}

/** Optional: limits the glass to one section, so only that part of the page is captured. */
export const LiquidGlassScene = React.forwardRef<HTMLDivElement, LiquidGlassSceneProps>(
  ({ appearance: forced, frost, ...props }, ref) => {
    const page = useLiquidGlassAppearance();
    return <glass.GlassScene ref={ref} appearance={forced ?? page} tintAmount={frost ?? "default"} {...props} />;
  }
);
LiquidGlassScene.displayName = "LiquidGlassScene";

/* What "solid" paints, on a panel and on a control that sits on one. */
const SOLID = {
  light: { panel: "#f2f2f7", control: "#ffffff" },
  dark: { panel: "#1c1c1e", control: "#2c2c2e" },
};

/**
 * What a material asks of the engine's parts. `tint` is the element's own colour, if it has one, and
 * `forced` keeps it light or dark whatever the page's theme.
 */
export function useGlassMaterial(
  material: LiquidGlassMaterial | undefined,
  tint?: string | null,
  control = false,
  forced?: LiquidGlassAppearance
) {
  const page = useLiquidGlassAppearance();
  const base = SOLID[forced ?? page][control ? "control" : "panel"];
  if (material !== "solid")
    return {
      material,
      tint,
      appearance: material === "clear" ? ("dark" as const) : forced,
      className: material === "clear" ? "text-white [text-shadow:0_1px_4px_#0009]" : undefined,
    };
  const [, color, alpha] = tint?.match(/^rgb\((.+) \/ ([\d.]+)\)$/) ?? [];
  return {
    material: "regular" as const,
    tint: color ? `color-mix(in srgb, rgb(${color}) ${Number(alpha) * 100}%, ${base})` : (tint ?? base),
    appearance: forced,
    className: undefined,
  };
}

/** `var(--glass-fill)`: a quiet fill for fields, buttons and groups on a glass panel, matched to its tone. */
export const GLASS_FILL =
  "[--glass-fill:rgb(0_0_0/0.075)] dark:[--glass-fill:rgb(255_255_255/0.12)] data-[lwg-tone=dark]:[--glass-fill:rgb(255_255_255/0.12)] data-[lwg-tone=light]:[--glass-fill:rgb(0_0_0/0.075)]";

/** Any element as real glass. Give it a size, a radius and a transparent background. */
export const LiquidGlassSurface = React.forwardRef<HTMLElement, LiquidGlassSurfaceProps>(
  ({ material, tint, appearance: forced, control, clearText = "white", className, ...props }, ref) => {
    const styled = useGlassMaterial(material, tint, control, forced);
    const look = material === "clear" && clearText === "auto" ? { ...styled, appearance: undefined, className: undefined } : styled;
    return (
      <LiquidGlassProvider>
        <glass.GlassSurface
          ref={ref}
          {...props}
          material={look.material}
          tint={look.tint}
          appearance={forced ?? look.appearance}
          className={cn(className, look.className) || undefined}
        />
      </LiquidGlassProvider>
    );
  }
);
LiquidGlassSurface.displayName = "LiquidGlassSurface";

/** Feeds a live `<canvas>` or `<video>` to the glass above it. Use inside a LiquidGlassScene. */
export function LiquidGlassSource({ target }: { target: React.RefObject<HTMLCanvasElement | HTMLVideoElement | null> }) {
  const scene = glass.useGlassScene();
  useEffect(() => (scene && target.current ? scene.addSource(target.current) : undefined), [scene, target]);
  return null;
}

/* âââ Colours âââââââââââââââââââââââââââââââââââââââââââââââââââââ */
/** Apple's system colours, as "r g b". Neutral variants (glass, secondary, outline, icon) have none. */
export const LIQUID_GLASS_COLORS: Record<string, string> = {
  primary: "0 136 255",
  accent: "97 85 245",
  cyan: "0 192 232",
  emerald: "52 199 89",
  purple: "203 48 224",
  aurora: "255 45 85",
  gold: "255 141 40",
  danger: "255 56 60",
  dark: "28 28 30",
};

/** Red, green and blue from 0 to 255, as vivid as an iPhone shows them on a screen that can (P3). */
export const vividColor = (channels: string) =>
  `color(display-p3 ${channels.split(" ").map((n) => +(+n / 255).toFixed(4)).join(" ")})`;

/** Apple's higher-contrast versions, [for light, for dark]: for coloured text. */
export const LIQUID_GLASS_INKS: Record<string, [string, string]> = {
  primary: ["30 110 244", "92 184 255"],
  accent: ["86 74 222", "167 170 255"],
  cyan: ["0 126 174", "109 217 255"],
  emerald: ["0 137 50", "74 217 104"],
  purple: ["176 47 194", "234 141 255"],
  aurora: ["231 18 77", "255 138 196"],
  gold: ["197 83 0", "255 160 86"],
  danger: ["233 21 45", "255 97 101"],
  dark: ["28 28 30", "242 242 247"],
};

const MORE_CONTRAST = "(prefers-contrast: more)";
const onContrast = (listener: () => void) => {
  const media = window.matchMedia(MORE_CONTRAST);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
};

/**
 * The tint of a strongly coloured control with white content, or undefined for neutral glass.
 * It darkens for visitors whose system asks for more contrast.
 */
export function useGlassTint(variant: string): string | undefined {
  const more = useSyncExternalStore(onContrast, () => window.matchMedia(MORE_CONTRAST).matches, () => false);
  const color = more ? (LIQUID_GLASS_INKS[variant]?.[0] ?? LIQUID_GLASS_COLORS[variant]) : LIQUID_GLASS_COLORS[variant];
  return color && `rgb(${color} / 0.95)`;
}

/** A light wash of a variant's colour, for panels and fields. Their text keeps the glass's own colour. */
export function liquidGlassWash(variant: string): string | undefined {
  const color = LIQUID_GLASS_COLORS[variant];
  return color && `rgb(${color} / ${variant === "dark" ? 0.6 : 0.24})`;
}

/** Text on neutral glass (the engine recolours it when the glass flips tone) or on a strong tint. */
export const glassText = (tinted: boolean) => (tinted ? "text-white" : "text-zinc-900 dark:text-white");

/**
 * Dialogs and menus open over the whole page. Inside an element marked `data-lwg-container` (a phone
 * frame, a scaled-down preview) they stay in it instead. It needs a position and its own transform.
 * Render `marker` where the popup belongs; `container` is undefined when there is nothing to stay in.
 */
export function usePopupContainer() {
  const [spot, setSpot] = useState<HTMLElement | null>(null);
  return {
    marker: <span ref={setSpot} hidden />,
    container: spot?.closest<HTMLElement>("[data-lwg-container]") ?? undefined,
  };
}

/** Calls `onEscape` on Escape while `active`, wherever the focus is (a click on the backdrop drops it). */
export function useEscapeKey(active: boolean, onEscape: () => void) {
  const latest = useRef(onEscape);
  useEffect(() => {
    latest.current = onEscape;
  });
  useEffect(() => {
    if (!active) return;
    const press = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) latest.current();
    };
    document.addEventListener("keydown", press);
    return () => document.removeEventListener("keydown", press);
  }, [active]);
}

/** How much a dialog dims the page behind it by default. */
export const DIALOG_DIM = { light: 0.2, dark: 0.48 };

/**
 * Stops the page behind an open modal from scrolling, and puts back what was there. Hiding the
 * scrollbar alone would widen the page and shift everything on it, so the bar's space is kept.
 * The backdrop can't cover that strip, so the strip is dimmed (by `dim`, from 0 to 1) to match.
 */
export function useScrollLock(locked: boolean, dim?: number) {
  const shade = dim ?? DIALOG_DIM[useLiquidGlassAppearance()];
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const { body } = document;
    const undo: (() => void)[] = [];
    const set = (element: HTMLElement, name: string, value: string) => {
      const before = element.style.getPropertyValue(name);
      undo.push(() => element.style.setProperty(name, before));
      element.style.setProperty(name, value);
    };
    const bar = window.innerWidth - root.clientWidth;
    if (bar > 0 && CSS.supports("scrollbar-gutter", "stable")) {
      // The strip shows the page's own background: the root's, or the body's when the root has none.
      const [rootStyle, bodyStyle] = [getComputedStyle(root), getComputedStyle(body)];
      const clear = "rgba(0, 0, 0, 0)";
      const bare = rootStyle.backgroundColor === clear;
      const page = bare ? bodyStyle.backgroundColor : rootStyle.backgroundColor;
      if (page !== clear && rootStyle.backgroundImage === "none" && bodyStyle.backgroundImage === "none") {
        const dimmed = `color-mix(in srgb, #000 ${shade * 100}%, ${page})`;
        // Only the strip should change, so the body keeps the page's colour.
        if (bodyStyle.backgroundColor === clear) set(body, "background-color", page);
        set(root, "background-color", dimmed);
        root.animate?.({ backgroundColor: [page, dimmed] }, 250);
      }
      set(root, "scrollbar-gutter", "stable");
    } else if (bar > 0) {
      set(body, "padding-right", `${parseFloat(getComputedStyle(body).paddingRight) + bar}px`);
    }
    set(body, "overflow", "hidden");
    return () => undo.reverse().forEach((restore) => restore());
  }, [locked, shade]);
}

/* âââ Icons âââââââââââââââââââââââââââââââââââââââââââââââââââââââ */
/* The components' own icons: round ends, even weight, and solid shapes where they sit on colour. */
const stroke = (d: string, strokeWidth: number) => (
  <path d={d} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
);
const solid = (d: string) => <path d={d} fill="currentColor" fillRule="evenodd" />;
const EYE =
  "M12 5.3c-4.6 0-8.2 3-9.7 5.7-.3.6-.3 1.4 0 2 1.5 2.7 5.1 5.7 9.7 5.7s8.2-3 9.7-5.7c.3-.6.3-1.4 0-2-1.5-2.7-5.1-5.7-9.7-5.7Z";
const LIQUID_GLASS_ICONS = {
  check: stroke("M5 13.1 9.7 18.3 19.2 5.9", 2.4),
  close: stroke("m6 6 12 12M18 6 6 18", 2.3),
  plus: stroke("M12 4.2v15.6M4.2 12h15.6", 2.4),
  minus: stroke("M5 12h14", 2.6),
  chevron: stroke("m8.8 4.8 7 7.2-7 7.2", 2.4),
  search: stroke("M10.3 3.7a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2Zm4.9 11.5 5.2 5.2", 2.2),
  eye: (
    <>
      {stroke(EYE, 1.8)}
      <circle cx="12" cy="12" r="3.1" fill="currentColor" />
    </>
  ),
  eyeSlash: (
    <>
      <mask id="lwg-eye-cut">
        <path fill="#fff" d="M0 0h24v24H0z" />
        <path stroke="#000" strokeWidth="4.6" d="m4.2 3.7 15.6 16.6" />
      </mask>
      <g mask="url(#lwg-eye-cut)">
        {stroke(EYE, 1.8)}
        <circle cx="12" cy="12" r="3.1" fill="currentColor" />
      </g>
      {stroke("m4.2 3.7 15.6 16.6", 1.8)}
    </>
  ),
  checkCircle: solid(
    "M12 2.3a9.7 9.7 0 1 0 0 19.4 9.7 9.7 0 0 0 0-19.4Zm5 6.5a1.050 1.050 0 0 0-1.7-1.2l-4.5 6.1-2.1-2.2a1.050 1.050 0 0 0-1.5 1.5l3 3.1c.5.5 1.2.4 1.6-.1Z"
  ),
  errorCircle: solid(
    "M12 2.3a9.7 9.7 0 1 0 0 19.4 9.7 9.7 0 0 0 0-19.4Zm0 4.5c-.7 0-1.2.5-1.2 1.2l.3 5a.9.9 0 0 0 1.8 0l.3-5c0-.7-.5-1.2-1.2-1.2Zm0 8a1.250 1.250 0 1 0 0 2.5 1.250 1.250 0 0 0 0-2.5Z"
  ),
  info: (
    <>
      <circle cx="12.2" cy="5" r="1.8" fill="currentColor" />
      {stroke("M9.7 10.3h2.7v8.3M9.2 18.9h6.4", 2.5)}
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="18.9" r="1.8" fill="currentColor" />
      {solid("M12 3c-1.2 0-2 .9-1.9 2l.5 8.1a1.4 1.4 0 0 0 2.8 0l.5-8.1c.1-1.1-.7-2-1.9-2Z")}
    </>
  ),
  warning: solid(
    "M10 3.7a2.3 2.3 0 0 1 4 0l7.9 13.8c.9 1.5-.2 3.4-2 3.4H4.1c-1.8 0-2.9-1.9-2-3.4Zm2 4.3c-.7 0-1.2.5-1.2 1.2l.3 4.5a.9.9 0 0 0 1.8 0l.3-4.5c0-.7-.5-1.2-1.2-1.2Zm0 7.5a1.250 1.250 0 1 0 0 2.5 1.250 1.250 0 0 0 0-2.5Z"
  ),
  bell: solid(
    "M12 1.9c-.9 0-1.6.7-1.6 1.6v.5a6.2 6.2 0 0 0-4.5 6v2.7c0 1.1-.4 2.2-1.2 3l-.7.9c-.8.8-.2 2.1.9 2.1h14.2c1.1 0 1.7-1.3.9-2.1l-.7-.9c-.8-.8-1.2-1.9-1.2-3V10a6.2 6.2 0 0 0-4.5-6v-.5c0-.9-.7-1.6-1.6-1.6Zm-2.7 18a2.7 2.7 0 0 0 5.4 0Z"
  ),
  bulb: solid(
    "M12 1.8c-4 0-7.1 3-7.1 6.8 0 2.4 1 3.9 2.3 5.3.8.9 1.2 1.6 1.3 2.5h7c.1-.9.5-1.6 1.3-2.5 1.3-1.4 2.3-2.9 2.3-5.3 0-3.8-3.1-6.8-7.1-6.8ZM8.7 18.2c0 .6.4 1 1 1h4.6c.6 0 1-.4 1-1Zm1.5 2.5a1.8 1.8 0 0 0 3.6 0Z"
  ),
};
export type LiquidGlassIconName = keyof typeof LIQUID_GLASS_ICONS;

export const LiquidGlassIcon = ({ name, ...props }: React.SVGProps<SVGSVGElement> & { name: LiquidGlassIconName }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    {LIQUID_GLASS_ICONS[name]}
  </svg>
);

