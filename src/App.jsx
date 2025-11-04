import { useState, useMemo } from 'react';
import TagRow from './components/TagRow';
import LyricNote from './components/LyricNote';
import LyricGrid from './components/LyricGrid';
import SongCard from './components/SongCard';
import SongGrid from './components/SongGrid';
import TextInput from './components/TextInput';
import PlusButton from './components/PlusButton';
import NoteComposer from './components/NoteComposer';
import { useSongs, TILE_SLOTS } from "./state/songs";
import { useNotes } from "./state/notes";
import DeleteButton from './components/DeleteButton';

export default function App() {
  const [title, setTitle] = useState("");
  const { songs } = useSongs();
  const { notes } = useNotes();

  const allSongsArray = useMemo(
    () => TILE_SLOTS.map(id => songs[id]).filter(Boolean), 
    [songs]
  );
  const songsIds = TILE_SLOTS;
  const [targetId, setTargetId] = useState(TILE_SLOTS[0])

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

      <NoteComposer />

      <section className="mt-4 py-6">
        <LyricGrid>
          {inboxNotes.map((n) => (
            <LyricNote key={n.id} note={n} songs={allSongsArray} />
          ))}
        </LyricGrid>
      </section>
    </div>
  );
}