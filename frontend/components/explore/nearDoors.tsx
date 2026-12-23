"use client";

import type { ComponentProps } from "react";

import type { DoorSound } from "@/components/explore/DoorSound";
import { keptDoor } from "@/components/explore/keptDoor";
import type { TrailCoverProps } from "@/components/explore/TrailCover";
import type { Change } from "@/components/science/ChangeOpening";

export const NearChange = keptDoor<ComponentProps<typeof Change>>(() => import("@/components/science/ChangeOpening").then((loaded) => loaded.Change), "worked");
export const NearTrailCover = keptDoor<TrailCoverProps>(() => import("@/components/explore/TrailCover").then((loaded) => loaded.TrailCover), "looked at");
export const NearDoorSound = keptDoor<ComponentProps<typeof DoorSound>>(() => import("@/components/explore/DoorSound").then((loaded) => loaded.DoorSound), "worked");
