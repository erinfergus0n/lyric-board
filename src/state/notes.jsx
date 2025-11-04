import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const NotesContext = createContext(null);
//const API = import.meta.env.VITE_API_URL || "/api";
const now = () => new Date().toISOString();
const genId = () =>
  (crypto?.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useLocalStorage("notes.v1", {});

  const updateNote = useCallback((id, patch) => {
    setNotes(prev => {
      const curr = prev[id] ?? { id, songId: null, lyric: "", createdAt: now(), updatedAt: now() };
      const nextPatch = typeof patch === "function" ? patch(curr) : (patch || {});
      const next = { ...curr, ...nextPatch, updatedAt: now() };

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
    return id;
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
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

export function useNotesForSong(songId) {
  const { notes } = useNotes();
  return useMemo(() => Object.values(notes).filter(n => n.songId === songId), [notes, songId]);
}
