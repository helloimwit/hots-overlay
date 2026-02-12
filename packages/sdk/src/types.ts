import type { HeroId, SeriesState, TeamId } from "@hots/core";

export interface HeroTileAnchor {
  heroId: HeroId;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface OverlayBadge {
  heroId: HeroId;
  text: string;
  reason: string;
  variant: "locked" | "info";
}

export interface OverlayPanelRow {
  heroId: HeroId;
  teamId: TeamId;
  gameNumber: number;
}

export interface DraftOverlaySnapshot {
  badges: OverlayBadge[];
  panelRows: OverlayPanelRow[];
}

export interface DraftContext {
  seriesState: SeriesState;
  localTeamId: TeamId;
  heroTiles: HeroTileAnchor[];
}

export interface DraftOverlayPlugin {
  id: string;
  name: string;
  version: string;
  getSnapshot: (ctx: DraftContext) => DraftOverlaySnapshot;
}
