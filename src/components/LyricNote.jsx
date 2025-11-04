import PlusButton from "./PlusButton";
import Popover from "./Popover";
import SongMenu from "./SongMenu";
import { useNotes } from "../state/notes"
import DeleteButton from "./DeleteButton";

export default function LyricNote({ note, songs }) {

  const { moveNote, deleteNote } = useNotes();

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteNote(note.id);
  }

  return (
    <div className="relative mb-4 bg-white shadow-md border border-stone-300 [break-inside:avoid]">
      <div className="p-4 pr-10 pb-8">
        <p className="text-sm">{note.lyric}</p>
      </div>
    
      <div className="absolute right-2 bottom-2">
        <DeleteButton 
          title="Delete note"
          onClick={() => deleteNote(note.id)}
          className="w-6 h-6 inline-flex items-center justify-center"
        />
        <Popover
          trigger={<PlusButton className="w-6 h-6 inline-flex items-center justify-center" />}
          placement="top-right"
          panelClassName="w-[22rem] max-h-80 overflow-auto"
        >
          <SongMenu 
            items={songs}
            showHome
            onSelect={(s) => {
              const dest = s?.id === "home" ? null : s?.id ?? null;
              if (dest === (note.songId ?? null)) return;
              moveNote(note.id, dest);
            }}
          />
        </Popover>
      </div>
    </div>
  );
}
