import { Link } from "react-router-dom";
import { gradientFor } from "./PhotoCard.jsx";

export default function MemoryCard({ memory }) {
  return (
    <Link to={`/memories/${memory.id}`} className="card block p-2 transition hover:shadow-md">
      <div className="aspect-[16/10] w-full rounded-lg" style={{ background: gradientFor(memory.tone) }} />
      <div className="px-1 pb-1 pt-3">
        <h3 className="font-semibold">{memory.title}</h3>
        <p className="line-clamp-2 text-sm text-muted">{memory.description}</p>
        <p className="mt-2 text-xs text-muted">{memory.photos} photos &middot; {memory.members} members &middot; {memory.owner}</p>
      </div>
    </Link>
  );
}
