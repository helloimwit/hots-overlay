export type HeroId = string;
export type TeamId = "blue" | "red" | string;

export type LockScope = "global" | "team";

export interface HeroPick {
  heroId: HeroId;
  teamId: TeamId;
  gameNumber: number;
  pickedAtIso: string;
}

export interface SeriesGame {
  gameNumber: number;
  picks: HeroPick[];
}

export interface SeriesState {
  id: string;
  createdAtIso: string;
  lockScope: LockScope;
  currentGameNumber: number;
  games: SeriesGame[];
}
