export const IDLE_MS = 60_000;

export type PlayerState = { index: number; round: number; paused: boolean; awake: boolean; touches: number };

export type PlayerAction = { type: "next" | "back"; count: number } | { type: "pause" | "restart" | "idle" | "touch" };

export const PLAYER_START: PlayerState = { index: 0, round: 0, paused: false, awake: false, touches: 0 };

function moved(state: PlayerState, by: 1 | -1, count: number): PlayerState {
  if (count === 0) return state;
  const at = state.index % count;
  const index = (at + by + count) % count;
  const round = by === 1 && at === count - 1 ? state.round + 1 : state.round;
  return { ...state, index, round };
}

export function playerState(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case "next":
      return moved(state, 1, action.count);
    case "back":
      return moved(state, -1, action.count);
    case "pause":
      return { ...state, paused: !state.paused };
    case "restart":
      return { ...state, index: 0, round: state.round + 1, paused: false };
    case "idle":
      return { ...state, index: 0, round: state.round + 1, paused: false, awake: false };
    case "touch":
      return { ...state, awake: true, touches: state.touches + 1 };
  }
}
