import { Link } from "react-router-dom"
import SongCard from "./SongCard";
import { useSongs } from "../state/songs";

export default function SongGrid({ items }) {

  const { songs } = useSongs();
  const source = items ?? songs 
  const list = Object.values(source || {}).filter(s => items ? true : s?.id !== "home");

  return (
    <div className="grid gap-6 md:grid-cols-3 px-14 py-6">
      
      {list.map((note) => (
        <Link 
          key={note.id} 
          to={`/songs/${note.id}`}
          className="block"
        >
          <SongCard note={note} />
        </Link>
      ))}
    </div>
    );
  }