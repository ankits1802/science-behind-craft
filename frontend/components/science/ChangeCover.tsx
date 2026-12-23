import type { CSSProperties } from "react";

import { ChangePanel } from "@/components/science/ChangePanel";
import type { ChangeLaneView } from "@/lib/scienceChange";

const COVER_RATIO = 4 / 3;

export function ChangeCover({ lane, priority }: { lane: ChangeLaneView; priority: boolean }) {
  return (
    <div className="kv-change-cover" style={{ "--cover": COVER_RATIO / lane.states.length } as CSSProperties}>
      <div className="kv-change-panels">
        {lane.states.map((state) => (
          <div key={state.label} className="kv-change-panel">
            <ChangePanel state={state} priority={priority} decorative />
          </div>
        ))}
      </div>
    </div>
  );
}
