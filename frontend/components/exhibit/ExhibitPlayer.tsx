"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { ExhibitControls } from "@/components/exhibit/ExhibitControls";
import { FilmStage } from "@/components/exhibit/FilmStage";
import { MadeStage } from "@/components/exhibit/MadeStage";
import { CraftCode, SceneSources, SceneWords } from "@/components/exhibit/SceneWords";
import { useExhibitShow } from "@/components/exhibit/useExhibitShow";
import { useKeptOffline } from "@/components/exhibit/useKeptOffline";
import { useKiosk, useScenePace, useVisitorInput } from "@/components/exhibit/useKiosk";
import { VatStage } from "@/components/exhibit/VatStage";
import { fittedScenes, sceneKey, showScenes, type ExhibitCraft, type ExhibitScene, type ExhibitShow } from "@/lib/exhibit";
import { SITE_ORIGIN } from "@/lib/siteOrigin";

const ASK_AGAIN_MS = 60_000;

function Stage({ craft, scene, round, paused }: { craft: ExhibitCraft; scene: ExhibitScene; round: number; paused: boolean }) {
  const key = `${craft.slug}-${scene.kind}-${round}`;
  if (scene.kind === "vat") return <VatStage key={key} />;
  if (scene.kind === "film" && craft.film) return <FilmStage key={key} moment={craft.film} step={scene.step} paused={paused} />;
  if (!craft.made) return null;
  return <MadeStage key={key} slug={craft.slug} beats={craft.made.beats} beat={scene.beat} caption={craft.made.caption} />;
}

function Withdrawn({ ask }: { ask: () => void }) {
  useEffect(() => {
    const again = setInterval(ask, ASK_AGAIN_MS);
    return () => clearInterval(again);
  }, [ask]);
  return (
    <main className="kv-exhibit" data-testid="exhibit">
      <div className="kv-exhibit-words">
        <h1 className="kv-exhibit-title">KalaVigyan</h1>
        <p className="kv-exhibit-said">{SITE_ORIGIN.replace("https://", "")}</p>
      </div>
    </main>
  );
}

function useFittedScenes(show: ExhibitShow) {
  const [split, setSplit] = useState<ReadonlySet<string>>(new Set<string>());
  const scenes = useMemo(() => fittedScenes(showScenes(show), split), [show, split]);
  const halve = useCallback((key: string) => setSplit((held) => (held.has(key) ? held : new Set([...held, key]))), []);
  useEffect(() => {
    const whole = () => setSplit(new Set<string>());
    window.addEventListener("resize", whole);
    return () => window.removeEventListener("resize", whole);
  }, []);
  return { scenes, halve };
}

export function ExhibitPlayer({ slug, initial }: { slug: string; initial: ExhibitShow }) {
  const { state, dispatch } = useKiosk();
  const show = useExhibitShow(slug, initial, state.round);
  const { scenes, halve } = useFittedScenes(show);
  useKeptOffline(slug, show, state.round);
  const askAgain = useCallback(() => dispatch({ type: "restart" }), [dispatch]);
  useVisitorInput(scenes.length, dispatch);
  const at = scenes.length > 0 ? state.index % scenes.length : 0;
  const current = scenes[at];
  useScenePace(state, current?.scene.holdMs ?? 0, scenes.length, dispatch);
  const key = current ? sceneKey(current) : "";
  const tooLong = useCallback(() => halve(key), [halve, key]);
  if (!current) return <Withdrawn ask={askAgain} />;
  const { craft, scene } = current;
  return (
    <main className="kv-exhibit" lang="en" data-testid="exhibit" data-scene={key} data-kind={scene.kind} data-paused={state.paused}>
      <Stage craft={craft} scene={scene} round={state.round} paused={state.paused} />
      <div className="kv-exhibit-panel">
        <SceneWords key={key} craft={craft} scene={scene} tooLong={tooLong} />
        <div className="kv-exhibit-foot">
          <SceneSources craft={craft} scene={scene} />
          <CraftCode craft={craft} />
          <p className="kv-exhibit-place">{`${at + 1} of ${scenes.length}${state.paused ? " · paused" : ""}`}</p>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live={state.awake ? "polite" : "off"}>
        {`${craft.name}: ${scene.title}`}
      </p>
      <ExhibitControls state={state} count={scenes.length} dispatch={dispatch} />
    </main>
  );
}
