import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const NotesContext = createContext(null);
const API = import.meta.env.VITE_API_URL || "/api";
const now = () => new Date().toISOString();
const genId = () =>
  (crypto?.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState({});

  // load all notes on mount
  useEffect(() => {
    (async () => {
      try {
        const r = await fetch(`${API}/notes`);
        const list = await r.json();
        setNotes(Object.fromEntries(list.map(n => [n.id, n])));
      } catch (e) {
        console.error("Failed to load notes:", e);
      }
    })();
  }, []);

  const updateNote = useCallback((id, patch) => {
    setNotes(prev => {
      const curr = prev[id] ?? { id, songId: null, lyric: "", createdAt: now(), updatedAt: now() };
      const nextPatch = typeof patch === "function" ? patch(curr) : (patch || {});
      const next = { ...curr, ...nextPatch, updatedAt: now() };

      (async () => {
        try {
          await fetch(`${API}/notes/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nextPatch),
          });
        } catch (e) {
          console.error("Failed to save note:", e);
        }
      })();

      return { ...prev, [id]: next };
    });
  }, []);

  const moveNote = useCallback((id, toSongId) => {
    updateNote(id, { songId: toSongId ?? null });
  }, [updateNote]);

  const createNote = useCallback((lyric, songId = null) => {
    const id = genId();
    const newNote = { id, songId: songId ?? null, lyric: lyric || "", createdAt: now(), updatedAt: now() };

    setNotes(prev => ({ ...prev, [id]: newNote }));
    (async () => {
      try {
        await fetch(`${API}/notes`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newNote),
        });
      } catch (e) {
        console.error("Failed to create note:", e);
      }
    })();

    return id;
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    (async () => {
      try {
        await fetch(`${API}/notes/${id}`, { method: "DELETE" });
      } catch (e) {
        console.error("Failed to delete note:", e);
      }
    })();
  }, []);

  const value = useMemo(
    () => ({ notes, updateNote, moveNote, createNote, deleteNote }),
    [notes, updateNote, moveNote, createNote, deleteNote]
  );

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used within NotesProvider");
  return ctx;
}

// convenience hook if you want it
export function useNotesForSong(songId) {
  const { notes } = useNotes();
  return useMemo(() => Object.values(notes).filter(n => n.songId === songId), [notes, songId]);
}
