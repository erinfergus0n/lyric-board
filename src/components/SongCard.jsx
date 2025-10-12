import TagRow from "./TagRow";

export default function SongCard({ note, className = "" }) {
    const title = note.title?.trim() || "Untitled";
    return (
      <div className={`shadow px-8 py-14 ${note.color} ${className}`}>
        <div className="flex items-center text-center mb-2">
          <h3 className="text-xl font-semibold">{title}</h3>
        </div>
        <TagRow tags={note.tags} />
      </div>
    );
  }