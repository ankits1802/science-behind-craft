"use client";

import { useMemo } from "react";

import { ExhibitControls } from "@/components/exhibit/ExhibitControls";
import { FilmStage } from "@/components/exhibit/FilmStage";
import { MadeStage } from "@/components/exhibit/MadeStage";
import { CraftCode, SceneWords } from "@/components/exhibit/SceneWords";
import { useExhibitShow } from "@/components/exhibit/useExhibitShow";
import { useKiosk, useScenePace, useVisitorInput } from "@/components/exhibit/useKiosk";
import { VatStage } from "@/components/exhibit/VatStage";
import { showScenes, type ExhibitCraft, type ExhibitScene, type ExhibitShow } from "@/lib/exhibit";
import { SITE_ORIGIN } from "@/lib/siteOrigin";

function Stage({ craft, scene, round, paused }: { craft: ExhibitCraft; scene: ExhibitScene; round: number; paused: boolean }) {
  const key = `${craft.slug}-${scene.kind}-${round}`;
  if (scene.kind === "vat") return <VatStage key={key} />;
  if (scene.kind === "film" && craft.film) return <FilmStage key={key} moment={craft.film} step={scene.step} paused={paused} />;
  if (!craft.made) return null;
  return <MadeStage key={key} slug={craft.slug} beats={craft.made.beats} beat={scene.beat} caption={craft.made.caption} />;
}

function Withdrawn() {
  return (
    <main className="kv-exhibit" data-testid="exhibit">
      <div className="kv-exhibit-words">
        <h1 className="kv-exhibit-title">KalaVigyan</h1>
        <p className="kv-exhibit-said">{SITE_ORIGIN.replace("https://", "")}</p>
      </div>
    </main>
  );
}

export function ExhibitPlayer({ slug, initial }: { slug: string; initial: ExhibitShow }) {
  const { state, dispatch } = useKiosk();
  const show = useExhibitShow(slug, initial, state.round);
  const scenes = useMemo(() => showScenes(show), [show]);
  useVisitorInput(scenes.length, dispatch);
  const at = scenes.length > 0 ? state.index % scenes.length : 0;
  const current = scenes[at];
  useScenePace(state, current?.scene.holdMs ?? 0, scenes.length, dispatch);
  if (!current) return <Withdrawn />;
  const { craft, scene } = current;
  return (
    <main className="kv-exhibit" lang="en" data-testid="exhibit" data-scene={`${craft.slug}/${scene.id}`} data-kind={scene.kind} data-paused={state.paused}>
      <Stage craft={craft} scene={scene} round={state.round} paused={state.paused} />
      <div className="kv-exhibit-panel">
        <SceneWords craft={craft} scene={scene} />
        <CraftCode craft={craft} />
        <p className="kv-exhibit-place">{`${at + 1} of ${scenes.length}${state.paused ? " · paused" : ""}`}</p>
      </div>
      <p className="sr-only" role="status" aria-live={state.awake ? "polite" : "off"}>
        {`${craft.name}: ${scene.title}`}
      </p>
      <ExhibitControls state={state} count={scenes.length} dispatch={dispatch} />
    </main>
  );
}
