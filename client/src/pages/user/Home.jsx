import { Link } from "react-router-dom";
import MemoryCard from "../../components/memory/MemoryCard.jsx";
import PhotoCard from "../../components/memory/PhotoCard.jsx";
import { memories, photos, invitations, currentUser } from "../../services/api.js";

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="page-title">Hi, {currentUser.name}</h1>
        <p className="text-muted">Here is what is new in your memories.</p>
      </div>

      {invitations.length > 0 && (
        <Link to="/invitations" className="card flex items-center justify-between border-sun bg-sun/10 p-4">
          <span>You have <strong>{invitations.length} pending invitations</strong>.</span>
          <span className="text-sm font-medium text-plum">View</span>
        </Link>
      )}

      <section>
        <h2 className="mb-3 text-lg font-semibold">Recent memories</h2>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {memories.map((m) => <MemoryCard key={m.id} memory={m} />)}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Latest photos</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {photos.slice(0, 4).map((p) => <PhotoCard key={p.id} photo={{ ...p, tall: false }} />)}
        </div>
      </section>
    </div>
  );
}
