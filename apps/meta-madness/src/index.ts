import { getHeroUsage, getLockedHeroIds } from "@hots/core";
import type { DraftOverlayPlugin } from "@hots/sdk";

export const createMetaMadnessPlugin = (): DraftOverlayPlugin => ({
  id: "meta-madness",
  name: "Meta Madness",
  version: "0.1.0",
  getSnapshot(ctx) {
    const lockedHeroIds = getLockedHeroIds(ctx.seriesState, ctx.localTeamId);
    const heroUsage = getHeroUsage(ctx.seriesState);

    const badges = ctx.heroTiles
      .filter((tile) => lockedHeroIds.has(tile.heroId))
      .map((tile) => {
        const usage = heroUsage.get(tile.heroId) ?? [];
        const firstUse = usage[0];
        const gameNumber = firstUse?.gameNumber ?? "?";
        const teamId = firstUse?.teamId ?? "?";

        return {
          heroId: tile.heroId,
          text: "LOCKED",
          reason: `Used in game ${gameNumber} by ${teamId}`,
          variant: "locked" as const
        };
      });

    const panelRows = [...heroUsage.entries()].flatMap(([heroId, picks]) =>
      picks.map((pick) => ({
        heroId,
        teamId: pick.teamId,
        gameNumber: pick.gameNumber
      }))
    );

    return { badges, panelRows };
  }
});
