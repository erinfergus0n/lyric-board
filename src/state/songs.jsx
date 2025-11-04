import { createContext, useContext, useMemo, useState, useCallback, useEffect } from "react";

const SongsContext = createContext(null);
const API = import.meta.env.VITE_API_URL || "/api";

export const TILE_SLOTS = ["a", "b", "c", "d", "e", "f"];
const SLOT_IDS = ["home", ...TILE_SLOTS];

const PALETTE = ["bg-green-100","bg-pink-100","bg-yellow-100","bg-orange-100","bg-purple-100","bg-blue-100"];
const SLOT_COLORS = Object.fromEntries(TILE_SLOTS.map((id, i) => [id, PALETTE[i]]));

function getDefaultSong(id) {
  return id === "home"
    ? { id, title: "", tags: [] }
    : { id, title: "", tags: [], color: SLOT_COLORS[id] ?? "bg-stone-100" };
}

export function SongsProvider({ children }) {
  const [songs, setSongs] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch(`${API}/songs`);
        const list = await r.json();
        const byId = Object.fromEntries(list.map(s => [s.id, s]));
        const merged = Object.fromEntries(
          SLOT_IDS.map((id, i) => [
            id,
            { ...getDefaultSong(id), ...(byId[id] || {}) }
          ])
        );
        setSongs(merged);
      } catch (e) {
        console.error("Failed to load songs:", e);
      }
    })();
  }, []);

  const updateSong = useCallback((id, patch) => {
    if (!SLOT_IDS.includes(id)) return;
    setSongs(prev => {
      const curr = prev[id] ?? getDefaultSong(id);
      const nextPatch = typeof patch === "function" ? patch(curr) : (patch || {});
      const next = {
        ...curr,
        ...nextPatch,
        ...(id === "home" ? { color: undefined } : {}),
        tags: Array.isArray(nextPatch.tags) ? nextPatch.tags : curr.tags
      };

      fetch(`${API}/songs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: next.title ?? "", tags: next.tags ?? [] }),
      }).catch(e => console.error("save song failed", e));
      return { ...prev, [id]: next };
    });
  }, []);
  const value = useMemo(() => ({ songs, updateSong }), [songs, updateSong]);
  return <SongsContext.Provider value={value}>{children}</SongsContext.Provider>;
}

export function useSongs() {
  const ctx = useContext(SongsContext);
  if (!ctx) throw new Error("useSongs must be used within SongsProvider");
  return ctx;
}