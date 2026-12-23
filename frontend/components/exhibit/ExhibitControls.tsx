"use client";

import { useFullScreen } from "@/components/exhibit/useKiosk";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Button } from "@/components/ui/button";
import type { PlayerAction, PlayerState } from "@/lib/exhibitPlayer";

export function ExhibitControls({ state, count, dispatch }: { state: PlayerState; count: number; dispatch: (action: PlayerAction) => void }) {
  const screen = useFullScreen();
  return (
    <div className="kv-exhibit-controls" data-awake={state.awake} data-testid="exhibit-controls">
      <ActionGroup>
        <Button variant="quiet" onClick={() => dispatch({ type: "back", count })}>
          Back
        </Button>
        <Button variant="quiet" onClick={() => dispatch({ type: "next", count })}>
          Next
        </Button>
      </ActionGroup>
      <ActionGroup>
        <Button variant="quiet" onClick={() => dispatch({ type: "pause" })}>
          {state.paused ? "Play" : "Pause"}
        </Button>
        <Button variant="quiet" onClick={() => dispatch({ type: "restart" })}>
          Start again
        </Button>
      </ActionGroup>
      {screen.offered ? (
        <ActionGroup>
          <Button variant="text" onClick={screen.open}>
            Full screen
          </Button>
        </ActionGroup>
      ) : null}
    </div>
  );
}
