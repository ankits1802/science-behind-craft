export type FilmShape = "desktop" | "phone";

export const FILM_FOLDER = "/landing/film";
export const PHONE_FILM_MEDIA = "(max-width: 1023px) and (orientation: portrait)";
export const STILL_SIZE: Record<FilmShape, readonly [number, number]> = { desktop: [1920, 1080], phone: [720, 1440] };
export const FILM_FORMATS = [
  { extension: "webm", type: 'video/webm; codecs="vp9"' },
  { extension: "mp4", type: 'video/mp4; codecs="avc1.640028"' }
] as const;

export function filmFile(folder: string, shape: FilmShape, extension: string): string {
  return `${FILM_FOLDER}/${folder}/${shape}.${extension}`;
}

export function stillFile(folder: string, shape: FilmShape, step: number): string {
  return `${FILM_FOLDER}/${folder}/${shape}-${step + 1}.webp`;
}
