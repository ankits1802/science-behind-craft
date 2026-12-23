import { ClothStill, ClothSwatch, ClothSymbols } from "@/components/making/ajrakh/ClothStill";
import { FibreKey, FibreLens } from "@/components/making/ajrakh/FibreLens";
import { fibreMover } from "@/components/making/ajrakh/fibreMotion";
import type { MakingScene } from "@/components/making/sceneContract";

export const AJRAKH_SCENE: MakingScene = {
  words: {
    colours: "On the cloth",
    inside: "Inside the cloth",
    opening: "Scroll: it comes apart, then is made again",
    aside: "Beside the cloth",
    caption: "A drawing made from the cited sentences. No source gives an exact shade.",
    note: "The cloth, the printing block and the thread are drawings made from the cited sentences, not to scale. No source gives an exact shade, so each is chosen within the colour named. The thread is one cotton fibre cut across, and each small shape stands for a substance the sentences name, not for its real form or number. Where each one sits in the thread is the drawing's choice."
  },
  Symbols: ClothSymbols,
  Still: ClothStill,
  Swatch: ClothSwatch,
  Inner: FibreLens,
  innerMover: fibreMover,
  InnerKey: FibreKey,
  painter: async () => {
    const [{ clothPainter }, { AJRAKH_CLOTH, CLOTH_PARTS }] = await Promise.all([import("@/components/making/woven/clothPainter"), import("@/components/making/ajrakh/cloth")]);
    return clothPainter(AJRAKH_CLOTH, CLOTH_PARTS);
  }
};
