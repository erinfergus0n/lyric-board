import { useState, useMemo } from 'react';
import TagRow from './components/TagRow';
import LyricNote from './components/LyricNote';
import LyricGrid from './components/LyricGrid';
import SongCard from './components/SongCard';
import SongGrid from './components/SongGrid';
import TextInput from './components/TextInput';
import PlusButton from './components/PlusButton';
import NoteComposer from './components/NoteComposer';
import { useSongs } from "./state/songs";
import { useNotes } from "./state/notes";
import DeleteButton from './components/DeleteButton';

export default function App() {
  const [title, setTitle] = useState("");
  const { songs } = useSongs();
  const { notes } = useNotes();

  const allSongsArray = useMemo(() => Object.values(songs), [songs]);
  const songsIds = allSongsArray.map(s => s.id);
  const [targetId, setTargetId] = useState(songsIds[0] || "a")

  const songNotes = useMemo(
    () => Object.values(notes).filter(n => n.songId === targetId),
    [notes, targetId]
  );

  const inboxNotes = Object.values(notes).filter(n => !n.songId);
  
  return (
    <div className="min-h-screen bg-white py-10 px-20">
      <section className="space-y-4 mb-10">
        <SongGrid />
      </section>

      <header className="mb-6 text-center px-8 py-">
        <h1 className="font-londrina text-white [-webkit-text-stroke:1px_black] [text-stroke:1px_black] [text-shadow:0_2px_4px_rgba(0,0,0,0.6)] text-5xl font-bold">LyricBoard</h1>
      </header>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm text-stone-600">Add note to:</span>
        <select
          value={targetId}
          onChange={(e) => setTargetId(e.target.value)}
          className="rounded border border-stone-300 px-2 py-1 text-sm bg-white"
        >
          {allSongsArray.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title?.trim() || "Untitled"} ({s.id})
            </option>
          ))}
        </select>
      </div>

      <NoteComposer songId={targetId} />

      <div className="mt-4 py-6">
        <LyricGrid>
          {songNotes.map((n) => (
            <LyricNote key={n.id} note={n} songs={allSongsArray} />
          ))}
        </LyricGrid>
      </div>
    </div>
  );
}







