import { feedback } from "../../services/api.js";

export default function Feedback() {
  return (
    <>
      <h1 className="page-title mb-6">Feedback</h1>
      <div className="flex max-w-2xl flex-col gap-3">
        {feedback.map((f) => (
          <div key={f.id} className="card p-4">
            <div className="flex items-center justify-between">
              <strong>{f.user}</strong>
              <span className="text-sun" aria-label={`${f.rating} of 5`}>{"★".repeat(f.rating)}<span className="text-line">{"★".repeat(5 - f.rating)}</span></span>
            </div>
            <p className="mt-1 text-sm text-muted">{f.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}
