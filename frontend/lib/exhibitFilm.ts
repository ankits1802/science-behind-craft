export type ExhibitShape = "landscape" | "portrait";

export const EXHIBIT_FILM_FOLDER = "/exhibit/film";
export const PORTRAIT_MEDIA = "(orientation: portrait)";

export function exhibitFilm(folder: string, shape: ExhibitShape, extension: string): string {
  return `${EXHIBIT_FILM_FOLDER}/${folder}/${shape}.${extension}`;
}

export function exhibitStill(folder: string, shape: ExhibitShape, step: number): string {
  return `${EXHIBIT_FILM_FOLDER}/${folder}/${shape}-${step + 1}.webp`;
}

export function shapeNow(): ExhibitShape {
  return window.matchMedia(PORTRAIT_MEDIA).matches ? "portrait" : "landscape";
}
