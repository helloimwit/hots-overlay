import type { HeroId, TeamId } from "./models";

export type Scene = "unknown" | "menu" | "draft" | "in-game";

export interface DraftStartedEvent {
  kind: "draft-started";
  timestampIso: string;
}

export interface HeroPickedEvent {
  kind: "hero-picked";
  timestampIso: string;
  heroId: HeroId;
  teamId: TeamId;
}

export interface DraftEndedEvent {
  kind: "draft-ended";
  timestampIso: string;
}

export type DraftEvent = DraftStartedEvent | HeroPickedEvent | DraftEndedEvent;
