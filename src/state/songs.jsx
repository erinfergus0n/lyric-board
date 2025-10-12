import { createContext, useContext, useMemo, useState, useCallback, useEffect } from "react";

const SongsContext = createContext(null);
const API = import.meta.env.VITE_API_URL || "/api";
const SLOT_IDS = ["a", "b", "c", "d", "e", "f"];
const PALETTE = ["bg-green-100","bg-pink-100","bg-yellow-100","bg-orange-100","bg-purple-100","bg-blue-100"];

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
            { id, title: "", tags: [], color: PALETTE[i], ...(byId[id] || {}) }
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
      const curr = prev[id] ?? { id, title: "", tags: [], color: "bg-stone-100" };
      const nextPatch = typeof patch === "function" ? patch(curr) : (patch || {});
      const next = { ...curr, ...nextPatch, tags: Array.isArray(nextPatch.tags) ? nextPatch.tags : curr.tags };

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

// const initialSongs = {
//     a: { id: "a", title: "", tags: [], color: "bg-green-100" },
//     b: { id: "b", title: "", tags: [], color: "bg-pink-100" },
//     c: { id: "c", title: "", tags: [], color: "bg-yellow-100" },
//     d: { id: "d", title: "", tags: [], color: "bg-orange-100" },
//     e: { id: "e", title: "", tags: [], color: "bg-purple-100" },
//     f: { id: "f", title: "", tags: [], color: "bg-blue-100" },
//   };

//   export function SongsProvider({ children }) {
//     const [songs, setSongs] = useState(initialSongs);

//     const updateSong = useCallback((id, patch) => {
//         setSongs(prev => ({ ...prev, [id]: {...prev[id], ...patch } }));
//     }, []);

//     const value = useMemo(() => ({ songs, updateSong }), [songs, updateSong]);
//     return <SongsContext.Provider value={value}>{children}</SongsContext.Provider>;
//   }

//   export function useSongs() {
//     const ctx = useContext(SongsContext);
//     if (!ctx) throw new Error("useSongs must be used within SongsProvider");
//     return ctx;
//   }