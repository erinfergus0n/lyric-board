import { useSongs } from "../state/songs";

const ORDER = ["home", "a", "b", "c", "d", "e", "f"];

export default function SongMenu({ items, onSelect, showHome = false }) {
    const { songs } = useSongs();

    const ids = (() => {
      let base;
      if (!items) {
        base = Object.keys(songs).filter(id => id !== "home");
      } else if (Array.isArray(items)) {
        base = items.map(it => (typeof it === "string" ? it : it?.id)).filter(Boolean);
      } else {
        base = Object.keys(items);
      }
      const unique = Array.from(new Set(showHome ? ["home", ...base] : base));
      const rank = (id) => {
        const i = ORDER.indexOf(id);
        return i === -1 ? Number.MAX_SAFE_INTEGER : i;
      };
      return unique.sort((a, b) => rank(a) - rank(b));
    })();
    
    return (
      <div className="p-2 space-y-2">
        {ids.map(id => {
          const song = songs[id];
          if (!song) return null;

          const isHome = id === "home";
          const title = (song.title?.trim() || (isHome ? "Home" : "Untitled"));

          return (
            <button
              key={song.id}
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onSelect?.(song); }}
              className="w-full flex items-center gap-3 rounded-lg border border-stone-200 px-3 py-2
                       text-left hover:bg-stone-50"
            >
            {isHome ? (
              <span className="w-3 h-3 inline-flex items-center justify-center" aria-hidden>
                <svg viewBox="0 0 24 24" className="w-3 h-3">
                  <path d="M3 10.5 12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-9z" fill="currentColor" opacity="0.6"/>
                </svg>
              </span>
            ) : (
              <span
                className={`w-3 h-3 rounded-full border border-black/10 ${song.color || "bg-stone-200"}`}
              />
            )}
  
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{title}</div>
            
            {Array.isArray(song.tags) && song.tags.length ? (
              <div className="mt-1 flex flex-wrap gap-1">
                {song.tags.map((t, i) => (
                  <span key={i} className="px-1.5 py-0.5 text-[10px] rounded bg-black/10">
                    {t}
                  </span>
                ))}
              </div>
            ) : (
              isHome
                ? <div className="text-[10px] text-stone-400">Main Screen</div>
                : <div className="text-[10px] text-stone-400">No tags</div>
            )}
            </div>
          </button>
          );
        })}
      </div>
    )
}
  