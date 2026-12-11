export const slug = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function usePhotos(place) {
  const fallback = "/images/placeholder.jpg";
  const s = slug(place.name);
  const photos = [1, 2, 3].map((n) => `/images/${s}-${n}.jpg`);
  return { photos, fallback };
}