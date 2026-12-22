import { ClothStill, ClothSymbols } from "@/components/making/ajrakh/ClothStill";
import { FibreKey, FibreLens } from "@/components/making/ajrakh/FibreLens";
import type { MakingScene } from "@/components/making/sceneContract";

export const AJRAKH_SCENE: MakingScene = {
  Symbols: ClothSymbols,
  Still: ClothStill,
  Inner: FibreLens,
  InnerKey: FibreKey,
  painter: async () => {
    const [{ clothPainter }, { AJRAKH_CLOTH, CLOTH_PARTS }] = await Promise.all([import("@/components/making/clothPainter"), import("@/lib/makingAjrakhCloth")]);
    return clothPainter(AJRAKH_CLOTH, CLOTH_PARTS);
  }
};
