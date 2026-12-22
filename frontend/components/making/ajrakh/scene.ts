import { ClothStill, ClothSwatch, ClothSymbols } from "@/components/making/ajrakh/ClothStill";
import { FibreKey, FibreLens } from "@/components/making/ajrakh/FibreLens";
import type { MakingScene } from "@/components/making/sceneContract";

export const AJRAKH_SCENE: MakingScene = {
  words: {
    colours: "On the cloth",
    inside: "Inside the cloth",
    lens: "In the circle:",
    aside: "Beside the cloth",
    note: "The cloth, the printing block and the circle are drawings made from the cited sentences, not to scale. No source gives an exact shade, so each is chosen within the colour named. The circle shows one cotton fibre cut across."
  },
  Symbols: ClothSymbols,
  Still: ClothStill,
  Swatch: ClothSwatch,
  Inner: FibreLens,
  InnerKey: FibreKey,
  painter: async () => {
    const [{ clothPainter }, { AJRAKH_CLOTH, CLOTH_PARTS }] = await Promise.all([import("@/components/making/woven/clothPainter"), import("@/components/making/ajrakh/cloth")]);
    return clothPainter(AJRAKH_CLOTH, CLOTH_PARTS);
  }
};
