import { useState } from "react";
import { ExternalLink, PlayCircle } from "lucide-react";

export function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") return parsed.pathname.slice(1) || null;
    if (parsed.pathname.startsWith("/embed/")) return parsed.pathname.split("/")[2] || null;
    return parsed.searchParams.get("v");
  } catch {
    return null;
  }
}

function insideTauri(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

export async function openExternal(url: string): Promise<void> {
  if (insideTauri()) {
    try {
      const { openUrl } = await import("@tauri-apps/plugin-opener");
      await openUrl(url);
      return;
    } catch {
      // Fall through to window.open when the opener plugin is unavailable.
    }
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

// YouTube rejects embeds without a Referer (error 152/153). The packaged Tauri
// app serves pages from tauri:// or http://tauri.localhost, which YouTube
// often refuses, so the desktop build opens the video in the system browser.
export function VideoBlock({
  url,
  title,
  text,
  locale,
}: {
  url: string;
  title?: string;
  text?: string;
  locale: "es" | "en";
}) {
  const id = youtubeId(url);
  const [playing, setPlaying] = useState(false);
  const desktop = insideTauri();
  const watchUrl = id ? `https://www.youtube.com/watch?v=${id}` : url;

  if (!id) {
    return (
      <div className="overflow-hidden rounded-xl border border-indigo-200 bg-indigo-50/40 dark:border-indigo-900/50 dark:bg-indigo-950/10">
        <div className="p-4 pb-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
            {locale === "es" ? "Video de refuerzo" : "Reinforcement video"}
          </p>
          {title && <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>}
          {text && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>}
        </div>
        <video className="aspect-video w-full bg-black" controls preload="metadata" src={url}>
          {locale === "es" ? "Tu navegador no reproduce este video." : "Your browser cannot play this video."}
        </video>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-red-200 bg-red-50/40 dark:border-red-900/50 dark:bg-red-950/10">
      <div className="p-4 pb-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-red-600 dark:text-red-400">
          {locale === "es" ? "Video de apoyo" : "Support video"}
        </p>
        {title && <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>}
        {text && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>}
      </div>

      {id && playing ? (
        <div className="aspect-video bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title || "YouTube"}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : id ? (
        <button
          type="button"
          onClick={() => (desktop ? void openExternal(watchUrl) : setPlaying(true))}
          className="group relative block aspect-video w-full bg-black"
          aria-label={locale === "es" ? "Reproducir video" : "Play video"}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={title ?? ""}
            className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
            loading="lazy"
          />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
            <PlayCircle className="h-16 w-16 drop-shadow-lg transition-transform group-hover:scale-110" />
            <span className="rounded-full bg-black/70 px-3 py-1 text-sm">
              {desktop
                ? locale === "es" ? "Abrir en YouTube" : "Open on YouTube"
                : locale === "es" ? "Reproducir" : "Play"}
            </span>
          </span>
        </button>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm">
        <button
          type="button"
          onClick={() => void openExternal(watchUrl)}
          className="inline-flex items-center gap-1 text-red-700 hover:underline dark:text-red-400"
        >
          <ExternalLink className="h-4 w-4" />
          {locale === "es" ? "Ver en YouTube" : "Watch on YouTube"}
        </button>
        {desktop && id && !playing && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="text-xs text-zinc-500 hover:underline"
          >
            {locale === "es" ? "Intentar reproducir dentro de la app" : "Try playing inside the app"}
          </button>
        )}
      </div>
    </div>
  );
}
