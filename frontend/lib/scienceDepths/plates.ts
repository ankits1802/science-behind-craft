import type { ChangePicture } from "@/lib/scienceChange";
import type { DepthPlate } from "@/lib/scienceDepth";

export const FIELD_CREDIT = "IIT Kharagpur field documentation, via Field Repository. Not openly licensed: ask the rights holder before any other use";
export const FILM_CREDIT = "Photo: a still from the Centre's 2026 workshop film, IIT Kharagpur";
export const CARVERS_FILM_CREDIT = "Photo: The Centre’s 2026 workshop film, IIT Kharagpur";

export const pictureOf = (craft: string, name: string, size: readonly [number, number], alt: string, credit: string): ChangePicture => ({ src: `/monographs/${craft}/img/${name}.jpg`, width: size[0], height: size[1], alt, credit });
export const plate = (picture: ChangePicture, text: string, ...claims: string[]): DepthPlate => ({ picture, text, claims });
