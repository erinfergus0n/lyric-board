import { Link, useParams, useLocation } from "react-router-dom";
import { useSongs } from "../state/songs";
import { useNotes } from "../state/notes"
import LyricGrid from "../components/LyricGrid";
import LyricNote from "../components/LyricNote";
import BackButton from "../components/BackButton";

export default function SongPage() {
    const { id } = useParams();
    const { state } = useLocation()
    const { songs, updateSong } = useSongs();
    const { notes } = useNotes();

    const song = songs[id] ?? state?.song ?? null;
    const bg = song?.color || "bg-stone-100";
    const songNotes = Object.values(notes).filter(n => n.songId === id);
    const allSongsArray = Object.values(songs);


    if (!song) {
        return (
            <div className="min-h-screen bg-white py-10 px-20">
                <Link to="/" className="underline text-sm">&larr; Back</Link>
                <h1 className="mt-4 text-2xl font-bold"> Song not found: {id}</h1>
            </div>
        );
    }

    const baseLen = 8;
    const title = song?.title ?? "";
    const tags = song?.tags ?? [];
    const slots = [tags[0] || "", tags[1] || "", tags[2] || ""];

    const setTagAt = (idx, val) => {
        const next = [...slots];
        next[idx] = val;
        updateSong(id, { tags: next.map(t => t.trim()).filter(Boolean) });
    };

    return (
        <div className="min-h-screen bg-white py-6 px-12 flex flex-col">
            <header className="mb-6 text-center px-6 py-1">
                <BackButton className="absolute left-12 top-12" />
                <h1 className="font-londrina text-white [-webkit-text-stroke:1px_black] [text-stroke:1px_black] [text-shadow:0_2px_4px_rgba(0,0,0,0.6)] text-5xl font-bold">
                    LyricBoard
                </h1>
            </header>

            <Link to="/" className="underline text-sm"></Link>

            <div className={`flex-1 p-6 border border-stone-200 shadow-sm ${bg} rounded-xl`}>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                    {/* Title input */}
                    <input
                        value={title}
                        onChange={(e) => updateSong(id, { title: e.target.value })}
                        placeholder="Untitled"
                        style={{ width: `${Math.max(baseLen, title.length)}ch`}}
                        className="inline-block w-auto max-w-full rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:bg-white/70 bg-white/30"
                    />
                    {/* Tags input */}
                    <div className="ml-auto flex items-center gap-2">
                        {slots.map((t, i) => (
                            <input
                                key={i}
                                value={t}
                                onChange={(e) => setTagAt(i, e.target.value)}
                                placeholder="tag"
                                size={Math.max(3, (t || "").length)}
                                className="inline-block w-auto max-w-full rounded-full px-5 py-1.5 text-sm
                                    shadow-sm border border-stone-300 focus:outline-none
                                    focus:ring-2 focus:ring-black/30 bg-white"
                            />
                        ))}  
                    </div>
            </div>
                {/* White area */}
                <div className={"mt-4 p-40 border border-black bg-white overflow-auto"} />
                <div>
                    <LyricGrid className="mt-3 py-6">
                        {songNotes.map(n => (
                            <LyricNote key={n.id} note={n} songs={allSongsArray} />
                        ))}
                    </LyricGrid>
                </div>
            </div>
        </div>
    )
}