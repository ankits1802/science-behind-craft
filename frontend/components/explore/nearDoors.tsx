"use client";

import type { ComponentProps } from "react";

import { nearBlock } from "@/components/answer/nearBlock";
import type { DoorSound } from "@/components/explore/DoorSound";
import type { TrailCoverProps } from "@/components/explore/TrailCover";
import type { Change } from "@/components/science/ChangeOpening";

const DOOR_MARGIN = "50% 0px";
const RESERVE = <div className="min-h-96" />;

export const NearChange = nearBlock<ComponentProps<typeof Change>>(() => import("@/components/science/ChangeOpening").then((loaded) => loaded.Change), RESERVE, DOOR_MARGIN);
export const NearTrailCover = nearBlock<TrailCoverProps>(() => import("@/components/explore/TrailCover").then((loaded) => loaded.TrailCover), RESERVE, DOOR_MARGIN);
export const NearDoorSound = nearBlock<ComponentProps<typeof DoorSound>>(() => import("@/components/explore/DoorSound").then((loaded) => loaded.DoorSound), RESERVE, DOOR_MARGIN);
