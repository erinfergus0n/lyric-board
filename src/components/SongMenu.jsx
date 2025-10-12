import { useSongs } from "../state/songs";
import TagRow from "./TagRow";

export default function SongMenu({ items, onSelect }) {
    const { songs } = useSongs();

    const ids = (() => {
      if (!items) return Object.keys(songs);

      if (Array.isArray(items)) {
        return items
          .map(it => (typeof it === 'string' ? it : it?.id))
          .filter(Boolean)
      }
      return Object.keys(items)
    })();
    
    return (
      <div className="p-2 space-y-2">
        {ids.map(id => {
          const song = songs[id];
          if (!song) return null;

          return (
            <button
              key={song.id}
              type="button"
              onClick={() => onSelect?.(song)}
              className="w-full flex items-center gap-3 rounded-lg border border-stone-200 px-3 py-2
                       text-left hover:bg-stone-50"
            >
            <span className={`w-3 h-3 rounded-full border border-black/10 ${song.color || "bg-stone-200"}`} />
  
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">
                {song.title?.trim() || "Untitled"}
              </div>
            
            {Array.isArray(song.tags) && song.tags.length ? (
              <div className="mt-1 flex flex-wrap gap-1">
                {song.tags.map((t, i) => (
                  <span key={i} className="px-1.5 py-0.5 text-[10px] rounded bg-black/10">
                    {t}
                  </span>
                ))}
              </div>
            ) : (
              <div className="text-[10px] text-stone-400">No tags</div>
            )}
            </div>
          </button>
          );
        })}
      </div>
    )
}
  