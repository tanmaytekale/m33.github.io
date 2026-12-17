import { PHOTOS, type PhotoId } from "../content";

/** one real photograph in the brand's rounded cream card, credited on the picture. */
export function Photo({ id }: { readonly id: PhotoId }) {
  const p = PHOTOS[id];
  return (
    <figure className="photo pop">
      <img src={p.src} alt={p.alt} style={{ aspectRatio: p.ratio }} loading="lazy" decoding="async" />
      <figcaption>{p.credit}</figcaption>
    </figure>
  );
}
