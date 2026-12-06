"use client";

import { CheckIcon, ChevronDownIcon, InfoIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { create } from "zustand";
import { type AudioFormat, api as boothApi, errText } from "@workspace/core/booth/api";

// ---------- background and brand ----------

/** The old glass backdrop (drifting orbs and grain). Flat now, so it draws nothing. */
export function Backdrop() {
  return null;
}

export function Brand() {
  return (
    <span className="b-brand">
      <img alt="" height={36} src="/booth-logo.png" width={36} />
      <span>
        <b>Booth</b>
        <small>by NoFaceTube</small>
      </span>
    </span>
  );
}

export const hash = (s: string) => {
  let h = 2_166_136_261;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 16_777_619);
  }
  return Math.abs(h);
};

/** Five bar heights for a voice, the same every time for the same id. */
const barsFor = (id: string) =>
  [0, 1, 2, 3, 4].map((i) => ({ x: 10.5 + i * 6, h: 10 + (hash(`${id}:${i}`) % 19) }));

/** A voice's badge: five red bars on a dark square. `spin` makes the bars pulse while it speaks. */
export function Orb({
  id,
  size = 44,
  spin = false,
}: {
  id: string;
  size?: number;
  spin?: boolean;
}) {
  return (
    <span aria-hidden="true" className={spin ? "orb spin" : "orb"} style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48">
        {barsFor(id).map(({ x, h }) => (
          <rect fill="currentColor" height={h} key={x} width="3" x={x} y={24 - h / 2} />
        ))}
      </svg>
    </span>
  );
}

// ---------- icons ----------

export const Icon = {
  play: (
    <svg aria-hidden="true" fill="currentColor" height="12" viewBox="0 0 24 24" width="12">
      <path d="M7 4l13 8-13 8z" />
    </svg>
  ),
  pause: (
    <svg aria-hidden="true" fill="currentColor" height="12" viewBox="0 0 24 24" width="12">
      <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
    </svg>
  ),
  studio: (
    <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <path d="M4 12h2l2-6 4 12 3-9 2 3h3" />
    </svg>
  ),
  voices: (
    <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
    </svg>
  ),
  mic: (
    <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <rect height="11" rx="3" width="6" x="9" y="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  ),
  settings: (
    <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
    </svg>
  ),
  plus: (
    <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" width="16">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  upload: (
    <svg aria-hidden="true" fill="none" height="24" stroke="currentColor" style={{ color: "var(--red)" }} strokeWidth="1.8" viewBox="0 0 24 24" width="24">
      <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
    </svg>
  ),
  micRed: (
    <svg aria-hidden="true" fill="none" height="24" stroke="currentColor" style={{ color: "var(--red)" }} strokeWidth="1.8" viewBox="0 0 24 24" width="24">
      <rect height="11" rx="3" width="6" x="9" y="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  ),
  search: (
    <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" style={{ color: "var(--ink-muted)" }} strokeWidth="2" viewBox="0 0 24 24" width="16">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </svg>
  ),
  script: (
    <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  ),
  share: (
    <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" width="16">
      <path d="M12 3v12M7 8l5-5 5 5" />
      <path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
    </svg>
  ),
  redo: (
    <svg aria-hidden="true" fill="none" height="14" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" width="14">
      <path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" />
    </svg>
  ),
  library: (
    <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
      <rect height="16" rx="1.5" width="4" x="3" y="4" />
      <rect height="16" rx="1.5" width="4" x="9" y="4" />
      <path d="M15.2 5.3l3.8-1 3.6 14.6-3.8 1z" />
    </svg>
  ),
  save: (
    <svg aria-hidden="true" fill="none" height="15" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" width="15">
      <path d="M6 3h12v18l-6-4.5L6 21z" />
    </svg>
  ),
  savedOn: (
    <svg aria-hidden="true" fill="currentColor" height="15" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" width="15">
      <path d="M6 3h12v18l-6-4.5L6 21z" />
    </svg>
  ),
  back: (
    <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="16">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  ),
  edit: (
    <svg aria-hidden="true" fill="none" height="15" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" width="15">
      <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />
    </svg>
  ),
  trash: (
    <svg aria-hidden="true" fill="none" height="15" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="15">
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    </svg>
  ),
  download: (
    <svg aria-hidden="true" fill="none" height="15" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" width="15">
      <path d="M12 3v12M7 10l5 5 5-5" />
      <path d="M5 19h14" />
    </svg>
  ),
  folder: (
    <svg aria-hidden="true" fill="none" height="15" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="15">
      <path d="M3 6h6l2 2h10v11H3z" />
    </svg>
  ),
  star: (on: boolean) => (
    <svg aria-hidden="true" fill={on ? "currentColor" : "none"} height="14" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="14">
      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
    </svg>
  ),
};

// ---------- audio player (one at a time) ----------

interface PlayerState {
  src: string | null;
  playing: boolean;
  progress: number;
  play: (src: string) => void;
  stop: () => void;
  seek: (src: string, p: number) => void;
}

let audio: HTMLAudioElement | null = null;
let raf = 0;

export const usePlayer = create<PlayerState>((set, get) => {
  const tick = () => {
    if (audio && audio.duration > 0) {
      set({ progress: audio.currentTime / audio.duration });
    }
    if (get().playing) {
      raf = requestAnimationFrame(tick);
    }
  };
  const ensure = () => {
    if (!audio) {
      audio = new Audio();
      audio.addEventListener("ended", () => {
        cancelAnimationFrame(raf);
        set({ playing: false, progress: 1 });
        const q = queue.shift();
        if (q) {
          get().play(q);
        }
      });
      audio.addEventListener("pause", () => set({ playing: false }));
      audio.addEventListener("play", () => {
        set({ playing: true });
        raf = requestAnimationFrame(tick);
      });
    }
    return audio;
  };
  return {
    src: null,
    playing: false,
    progress: 0,
    play: (src) => {
      const a = ensure();
      if (get().src === src) {
        if (a.paused) {
          if (a.ended || get().progress >= 1) {
            a.currentTime = 0;
          }
          a.play().catch(() => undefined);
        } else {
          a.pause();
        }
        return;
      }
      a.src = src;
      set({ src, progress: 0 });
      a.play().catch(() => undefined);
    },
    stop: () => {
      queue.length = 0;
      audio?.pause();
    },
    seek: (src, p) => {
      const a = ensure();
      if (get().src !== src) {
        a.src = src;
        set({ src });
        a.addEventListener(
          "loadedmetadata",
          () => {
            a.currentTime = p * a.duration;
          },
          { once: true }
        );
        a.play().catch(() => undefined);
        return;
      }
      if (a.duration > 0) {
        a.currentTime = p * a.duration;
        set({ progress: p });
      }
    },
  };
});

const queue: string[] = [];
/** Play several files back to back. */
export const playAll = (srcs: string[]) => {
  if (srcs.length === 0) {
    return;
  }
  queue.length = 0;
  queue.push(...srcs.slice(1));
  const p = usePlayer.getState();
  if (p.src === srcs[0]) {
    p.seek(srcs[0] as string, 0);
    audio?.play().catch(() => undefined);
  } else {
    p.play(srcs[0] as string);
  }
};

// ---------- hairline waveform ----------

/** A made-up but speech-shaped envelope (words, syllables, pauses), for files not loaded yet. */
export function speechBars(seed: number, n: number): number[] {
  let x = (seed * 7919) % 233_280;
  const rnd = () => {
    x = (x * 9301 + 49_297) % 233_280;
    return x / 233_280;
  };
  const amp: number[] = [];
  while (amp.length < n * 4) {
    const len = 14 + Math.floor(rnd() * 26);
    const peak = 0.3 + rnd() ** 0.7 * 0.7;
    const syl = 1 + Math.floor(rnd() * 3);
    for (let i = 0; i < len; i++) {
      const u = i / len;
      amp.push(
        Math.max(
          0.03,
          peak * Math.sin(Math.PI * u) ** 0.5 * (0.65 + 0.35 * Math.abs(Math.sin(Math.PI * u * syl))) * (0.55 + rnd() * 0.45)
        )
      );
    }
    const g = rnd() < 0.25 ? 12 + Math.floor(rnd() * 10) : 3 + Math.floor(rnd() * 5);
    for (let i = 0; i < g; i++) {
      amp.push(0.02 + rnd() * 0.02);
    }
  }
  return Array.from({ length: n }, (_, i) => Math.max(...amp.slice(i * 4, i * 4 + 4)));
}

const peakCache = new Map<string, Promise<number[]>>();
const fakeCache = new Map<number, number[]>();
let ctx: AudioContext | null = null;

/** An envelope is read once at this many points, then resampled to whatever bar count fits. */
const ENVELOPE = 1024;

async function loadPeaks(url: string): Promise<number[]> {
  const buf = await fetch(url).then((r) => r.arrayBuffer());
  ctx ??= new AudioContext();
  const audioBuf = await ctx.decodeAudioData(buf);
  const data = audioBuf.getChannelData(0);
  const step = Math.max(1, Math.floor(data.length / ENVELOPE));
  const out: number[] = [];
  for (let i = 0; i < ENVELOPE; i++) {
    let m = 0;
    for (let j = i * step; j < Math.min(data.length, (i + 1) * step); j++) {
      const v = Math.abs(data[j] as number);
      if (v > m) {
        m = v;
      }
    }
    out.push(m);
  }
  const top = Math.max(0.05, ...out);
  return out.map((v) => Math.max(0.03, (v / top) ** 0.8));
}

/** `n` bars out of a longer envelope, each one the loudest point it covers. */
function resample(src: number[], n: number): number[] {
  if (n < 1 || src.length === 0) {
    return [];
  }
  return Array.from({ length: n }, (_, i) => {
    const a = Math.floor((i * src.length) / n);
    const b = Math.min(src.length, Math.max(a + 1, Math.floor(((i + 1) * src.length) / n)));
    let m = 0;
    for (let j = a; j < b; j++) {
      m = Math.max(m, src[j] as number);
    }
    return m;
  });
}

export function usePeaks(url: string | null, n: number, seed: number) {
  const [full, setFull] = useState<number[] | null>(null);
  useEffect(() => {
    setFull(null);
    if (!url) {
      return;
    }
    let p = peakCache.get(url);
    if (!p) {
      p = loadPeaks(url);
      peakCache.set(url, p);
      p.catch(() => peakCache.delete(url));
    }
    let live = true;
    p.then((b) => live && setFull(b)).catch(() => undefined);
    return () => {
      live = false;
    };
  }, [url]);
  return useMemo(() => {
    if (full) {
      return resample(full, n);
    }
    let fake = fakeCache.get(seed);
    if (!fake) {
      fake = speechBars(seed, ENVELOPE);
      fakeCache.set(seed, fake);
    }
    return resample(fake, n);
  }, [full, seed, n]);
}

const PLAYED = "var(--ink)";
const UNPLAYED = "color-mix(in oklab, var(--ink) 20%, transparent)";
const REST = "color-mix(in oklab, var(--ink) 32%, transparent)";

/** px from one 1.5px bar to the next. The bar count follows the width, so nothing ever overflows. */
const PITCH = 4;

/** Dense 1.5px bars. With `src` it draws the real file and shows the play head when it plays. */
export function Wave({
  src,
  height = 44,
  seed = 1,
  pitch = PITCH,
}: {
  src?: string | null;
  height?: number;
  seed?: number;
  pitch?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!(el && typeof ResizeObserver === "function")) {
      return;
    }
    const fit = (w: number) => setN(w > 0 ? Math.max(8, Math.round(w / pitch)) : 0);
    fit(el.clientWidth);
    const ro = new ResizeObserver((entries) => {
      const first = entries[0];
      if (first) {
        fit(first.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [pitch]);
  const peaks = usePeaks(src ?? null, n, seed);
  const cur = usePlayer((s) => (src && s.src === src ? s.progress : null));
  const active = cur !== null && cur > 0 && cur < 1;
  const seek = usePlayer((s) => s.seek);
  const onClick = useCallback(
    (e: React.MouseEvent) => {
      if (!(src && ref.current)) {
        return;
      }
      const r = ref.current.getBoundingClientRect();
      seek(src, Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    },
    [src, seek]
  );
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the play button is the accessible control; clicking the wave is a shortcut
    // biome-ignore lint/a11y/useKeyWithClickEvents: as above
    <div
      aria-hidden="true"
      className={`wave${src ? " seekable" : ""}`}
      onClick={onClick}
      ref={ref}
      style={{ height: height + 4 }}
    >
      {peaks.map((v, i) => {
        const x = i / (peaks.length - 1);
        const c = active ? (x <= (cur as number) ? PLAYED : UNPLAYED) : REST;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length bar list
          <i key={i} style={{ height: Math.max(2, Math.round(v * height)), background: c }} />
        );
      })}
      {active ? <span className="head" style={{ left: `${(cur as number) * 100}%` }} /> : null}
    </div>
  );
}

export function PlayButton({
  src,
  label,
  variant,
  onNeedSrc,
}: {
  src: string | null;
  label: string;
  variant?: "solid" | "red";
  onNeedSrc?: () => Promise<string | null>;
}) {
  const playing = usePlayer((s) => s.playing && src !== null && s.src === src);
  const play = usePlayer((s) => s.play);
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const click = async () => {
    if (src) {
      play(src);
      return;
    }
    if (!onNeedSrc) {
      return;
    }
    setBusy(true);
    try {
      const s = await onNeedSrc();
      if (s) {
        play(s);
      }
    } catch (e) {
      toast.bad(errText(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <button
      aria-label={`${playing ? "Pause" : "Play"} ${label}`}
      className={`play${variant ? ` ${variant}` : ""}`}
      onClick={click}
      type="button"
    >
      {busy ? <span className="spinner" /> : playing ? Icon.pause : Icon.play}
    </button>
  );
}

// ---------- form bits ----------

/** A control slider over a dose range. Bipolar ranges fill from the centre. */
export function DoseSlider({
  label,
  poles,
  min,
  max,
  value,
  onChange,
  disabled,
  title,
  step,
}: {
  label: string;
  poles?: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
  title?: string;
  step?: number;
}) {
  const span = max - min || 1;
  const pos = ((value - min) / span) * 100;
  const zero = ((0 - min) / span) * 100;
  const bipolar = min < 0;
  const style = bipolar
    ? ({
        "--a": `${Math.min(pos, zero)}%`,
        "--w": `${Math.abs(pos - zero)}%`,
      } as React.CSSProperties)
    : ({ "--p": `${pos}%` } as React.CSSProperties);
  return (
    <label className={`slider${disabled ? " off" : ""}`} title={title ?? undefined}>
      <span className="row">
        <span>{label}</span>
        <span className="poles">{poles}</span>
      </span>
      <input
        aria-label={label}
        className={bipolar ? "center" : undefined}
        disabled={disabled}
        max={max}
        min={min}
        onChange={(e) => onChange(Number(e.target.value))}
        onDoubleClick={() => onChange(0)}
        step={step ?? span / 100}
        style={style}
        type="range"
        value={value}
      />
    </label>
  );
}

export function Switch({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      aria-checked={on}
      aria-label={label}
      className="switch"
      onClick={() => onChange(!on)}
      role="switch"
      type="button"
    >
      <span />
    </button>
  );
}

/**
 * The brand rule: the UI never explains itself on screen. An explanation goes here,
 * behind a small info icon, and shows on hover or keyboard focus.
 */
export function Tip({ text }: { text: string }) {
  return (
    <button aria-label={text} className="tip" data-tip={text} type="button">
      <InfoIcon aria-hidden="true" size={14} />
    </button>
  );
}

// ---------- theme ----------

export type ThemeChoice = "system" | "light" | "dark";
const THEME_KEY = "theme"; // same key as the theme script in the page head

const applyTheme = (t: ThemeChoice) => {
  const dark = t === "dark" || (t === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
};

/** System, light or dark. Saved on this computer; System follows Windows. */
export function useThemeChoice(): [ThemeChoice, (t: ThemeChoice) => void] {
  const [choice, setChoice] = useState<ThemeChoice>("system");
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      // storage can be off; System it is
    }
    setChoice(saved === "light" || saved === "dark" ? saved : "system");
  }, []);
  useEffect(() => {
    if (choice !== "system") {
      return;
    }
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const on = () => applyTheme("system");
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [choice]);
  const set = useCallback((t: ThemeChoice) => {
    try {
      if (t === "system") {
        localStorage.removeItem(THEME_KEY);
      } else {
        localStorage.setItem(THEME_KEY, t);
      }
    } catch {
      // not saved, still applied for this session
    }
    applyTheme(t);
    setChoice(t);
  }, []);
  return [choice, set];
}

// ---------- dropdown ----------

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** Small faint text after the label, e.g. why it is disabled. */
  hint?: string;
}
export interface DropdownGroup {
  label: string;
  options: DropdownOption[];
}

// Radix reserves "" for "no value", so the empty choice travels under this key.
const EMPTY = "__empty__";
const toKey = (v: string) => (v === "" ? EMPTY : v);
const fromKey = (k: string) => (k === EMPTY ? "" : k);

/** Booth's dropdown. Native <select> menus ignore the dark theme in WebView2, so this replaces them. */
export function Dropdown({
  value,
  onChange,
  options,
  groups,
  disabled,
  label,
  style,
}: {
  value: string;
  onChange: (v: string) => void;
  options?: DropdownOption[];
  groups?: DropdownGroup[];
  disabled?: boolean;
  /** Accessible name when no visible label wraps it. */
  label?: string;
  style?: CSSProperties;
}) {
  const item = (o: DropdownOption) => (
    <SelectPrimitive.Item className="dd-item" disabled={o.disabled} key={o.value} value={toKey(o.value)}>
      <SelectPrimitive.ItemText>{o.label}</SelectPrimitive.ItemText>
      {o.hint ? <span className="dd-hint">{o.hint}</span> : null}
      <SelectPrimitive.ItemIndicator className="dd-check">
        <CheckIcon size={14} strokeWidth={2.2} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
  return (
    <SelectPrimitive.Root disabled={disabled} onValueChange={(k) => onChange(fromKey(k))} value={toKey(value)}>
      <SelectPrimitive.Trigger aria-label={label} className="field dd-trigger" style={style}>
        <SelectPrimitive.Value />
        <SelectPrimitive.Icon className="dd-chev">
          <ChevronDownIcon size={15} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content className="dd-menu" collisionPadding={12} position="popper" sideOffset={6}>
          <SelectPrimitive.Viewport className="dd-viewport">
            {options?.map(item)}
            {groups?.map((g, i) => (
              <SelectPrimitive.Group key={g.label}>
                {i > 0 || options?.length ? <SelectPrimitive.Separator className="dd-sep" /> : null}
                <SelectPrimitive.Label className="dd-group">{g.label}</SelectPrimitive.Label>
                {g.options.map(item)}
              </SelectPrimitive.Group>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

// ---------- toasts ----------

interface ToastApi {
  ok: (msg: string) => void;
  bad: (msg: string) => void;
}
const ToastCtx = createContext<ToastApi>({ ok: () => undefined, bad: () => undefined });
export const useToast = () => useContext(ToastCtx);

export function ToastHost({ children }: { children: ReactNode }) {
  const [t, setT] = useState<{ msg: string; bad: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = useCallback((msg: string, bad: boolean) => {
    setT({ msg, bad });
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => setT(null), bad ? 9000 : 3500);
  }, []);
  const api = useMemo(
    () => ({
      ok: (m: string) => show(m, false),
      bad: (m: string) => {
        show(m, true);
        void boothApi.logNote(`showed error: ${m}`);
      },
    }),
    [show]
  );
  return (
    <ToastCtx.Provider value={api}>
      {children}
      {t ? (
        <div className={`toast${t.bad ? " bad" : ""}`} role={t.bad ? "alert" : "status"}>
          <span style={{ flex: 1 }}>{t.msg}</span>
          <button className="link small" onClick={() => setT(null)} type="button">
            Close
          </button>
        </div>
      ) : null}
    </ToastCtx.Provider>
  );
}

/** Persisted per-viewer preference (localStorage, safe when storage is unavailable). */
export function usePref<T>(key: string, initial: T): [T, (v: T) => void] {
  const [v, setV] = useState<T>(() => {
    try {
      const s = localStorage.getItem(`booth.${key}`);
      return s ? (JSON.parse(s) as T) : initial;
    } catch {
      return initial;
    }
  });
  const set = useCallback(
    (nv: T) => {
      setV(nv);
      try {
        localStorage.setItem(`booth.${key}`, JSON.stringify(nv));
      } catch {
        // storage unavailable: keep it for this session only
      }
    },
    [key]
  );
  return [v, set];
}

// ---------- saving audio out of Booth ----------

/** Every format Booth can save audio as, in the order the menus show them. */
export const SAVE_FORMATS: DropdownOption[] = [
  { value: "wav", label: "WAV", hint: "best quality, biggest file" },
  { value: "mp3", label: "MP3", hint: "plays anywhere" },
  { value: "m4a", label: "M4A (AAC)", hint: "small, for iPhone and editors" },
  { value: "flac", label: "FLAC", hint: "lossless, about half of WAV" },
  { value: "ogg", label: "OGG (Opus)", hint: "smallest" },
];
const isAudioFormat = (v: unknown): v is AudioFormat => SAVE_FORMATS.some((f) => f.value === v);
const FORMAT_KEY = "booth.saveFormat";

function readSaveFormat(): AudioFormat {
  try {
    // Long-form kept its own choice before every tab shared one.
    const s = localStorage.getItem(FORMAT_KEY) ?? localStorage.getItem("booth.booth.script.format");
    const v: unknown = s ? JSON.parse(s) : null;
    return isAudioFormat(v) ? v : "wav";
  } catch {
    return "wav";
  }
}

const useSaveFormatStore = create<{ format: AudioFormat | null; setFormat: (f: AudioFormat) => void }>((set) => ({
  format: null,
  setFormat: (format) => {
    set({ format });
    try {
      localStorage.setItem(FORMAT_KEY, JSON.stringify(format));
    } catch {
      // storage unavailable: keep it for this session only
    }
  },
}));

/** The format audio leaves Booth in. One choice for the Library, Studio and Long-form, remembered. */
export function useSaveFormat(): [AudioFormat, (f: AudioFormat) => void] {
  const format = useSaveFormatStore((s) => s.format);
  const setFormat = useSaveFormatStore((s) => s.setFormat);
  return [format ?? readSaveFormat(), setFormat];
}

/** The "Save audio as" menu. */
export function FormatPicker({ style }: { style?: CSSProperties }) {
  const [format, setFormat] = useSaveFormat();
  return (
    <Dropdown
      label="Save audio as"
      onChange={(v) => isAudioFormat(v) && setFormat(v)}
      options={SAVE_FORMATS}
      style={style}
      value={format}
    />
  );
}

/** A file name from a take's words: the first few, so the saved file says what's in it. */
export const fileNameFor = (text: string, fallback = "Booth") => {
  const words = text.replace(/\s+/g, " ").trim().split(" ").slice(0, 8).join(" ");
  return words || fallback;
};

/**
 * On a phone: "Save to phone" (Music/Booth, through Android's media store) and "Share" (the share
 * sheet). `files` makes the files to send, in the chosen format, when a button is pressed.
 */
export function PhoneSaveButtons({
  files,
  title,
  disabled,
  size = "sm",
  style,
}: {
  files: (format: AudioFormat) => Promise<string[]>;
  title?: string;
  disabled?: boolean;
  size?: "sm" | "md";
  /** Applied to each button, e.g. to make them share a row. */
  style?: CSSProperties;
}) {
  const toast = useToast();
  const [format] = useSaveFormat();
  const [busy, setBusy] = useState<"save" | "share" | null>(null);
  const run = async (what: "save" | "share") => {
    setBusy(what);
    try {
      const paths = await files(format);
      if (what === "save") {
        const where = await boothApi.saveToPhone(paths);
        toast.ok(`Saved to ${where.join(", ")}`);
      } else {
        await boothApi.shareFiles(paths, title);
      }
    } catch (e) {
      toast.bad(errText(e));
    } finally {
      setBusy(null);
    }
  };
  const cls = `btn ghost${size === "sm" ? " sm" : ""}`;
  return (
    <>
      <button className={cls} disabled={disabled || !!busy} onClick={() => run("save")} style={style} type="button">
        {busy === "save" ? <span className="spinner" /> : Icon.download}
        Save to phone
      </button>
      <button className={cls} disabled={disabled || !!busy} onClick={() => run("share")} style={style} type="button">
        {busy === "share" ? <span className="spinner" /> : Icon.share}
        Share
      </button>
    </>
  );
}
