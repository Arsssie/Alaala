// Placeholder photo drawn as a palette gradient. Swap for <img src={photo.imageUrl} /> later.
const tones = [["#640D5F", "#D91656"], ["#D91656", "#EB5B00"], ["#EB5B00", "#FFB200"], ["#640D5F", "#EB5B00"]];
export const gradientFor = (tone = 0) => `linear-gradient(135deg, ${tones[tone % 4][0]}, ${tones[tone % 4][1]})`;

export default function PhotoCard({ photo }) {
  return (
    <figure className="card m-0 p-2">
      <div className={`w-full rounded-lg ${photo.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
        style={{ background: gradientFor(photo.tone) }} />
      <figcaption className="flex flex-col px-1 pb-1 pt-2 text-sm">
        <strong className="font-medium">{photo.caption}</strong>
        <span className="text-xs text-muted">{photo.by}, {photo.date}</span>
      </figcaption>
    </figure>
  );
}
