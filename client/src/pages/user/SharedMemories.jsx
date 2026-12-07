import MemoryCard from "../../components/memory/MemoryCard.jsx";
import { sharedMemories } from "../../services/api.js";

export default function SharedMemories() {
  return (
    <>
      <h1 className="page-title mb-6">Shared with me</h1>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {sharedMemories.map((m) => <MemoryCard key={m.id} memory={m} />)}
      </div>
    </>
  );
}
