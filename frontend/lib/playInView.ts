export const IN_VIEW_MARGIN = "-20% 0px -20% 0px";

export type PlayOptions = { once?: boolean; held?: boolean };
export type PlayState = { at: number; wanted: boolean; seen: boolean; started: boolean; motion: boolean; once: boolean; held: boolean };
export type PlayAction =
  | { type: "seen"; on: boolean; motion: boolean }
  | { type: "still" }
  | { type: "start" }
  | { type: "release" }
  | { type: "settle"; at: number }
  | { type: "tick"; count: number }
  | { type: "choose"; at: number }
  | { type: "toggle"; motion: boolean; count: number };

export function nextStop(at: number, count: number): number {
  return count > 0 && at + 1 < count ? at + 1 : 0;
}

export function restingPlay(rest: number, { once = false, held = false }: PlayOptions = {}): PlayState {
  return { at: rest, wanted: true, seen: false, started: false, motion: false, once, held };
}

export function isPlaying(state: PlayState, count: number): boolean {
  return state.motion && state.wanted && state.seen && !state.held && count > 1;
}

export function played(state: PlayState, action: PlayAction): PlayState {
  switch (action.type) {
    case "seen":
      if (state.seen === action.on && (!action.on || state.motion === action.motion)) return state;
      return { ...state, seen: action.on, motion: action.on ? action.motion : state.motion };
    case "still":
      return state.motion ? { ...state, motion: false } : state;
    case "start":
      return state.started ? state : { ...state, at: 0, started: true };
    case "release":
      return state.held ? { ...state, held: false } : state;
    case "settle":
      return { ...state, at: action.at, started: true, wanted: false };
    case "tick": {
      const at = nextStop(state.at, action.count);
      return state.once && at === action.count - 1 ? { ...state, at, wanted: false } : { ...state, at };
    }
    case "choose":
      return { ...state, at: action.at, started: true };
    case "toggle":
      if (!action.motion) return { ...state, motion: false, at: nextStop(state.at, action.count) };
      if (isPlaying(state, action.count)) return { ...state, wanted: false };
      return { ...state, wanted: true, seen: true, motion: true, at: state.once && state.at === action.count - 1 ? 0 : state.at };
  }
}
