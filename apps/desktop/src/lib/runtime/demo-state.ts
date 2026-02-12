import { createSeries, recordPick, startNextGame } from "@hots/core";
import { createMetaMadnessPlugin } from "@hots/meta-madness";
import { OverlayRuntime, type HeroTileAnchor } from "@hots/sdk";

const HEROES = [
  "abathur",
  "arthas",
  "diablo",
  "jaina",
  "malfurion",
  "muradin",
  "raynor",
  "rehgar",
  "stitches",
  "valla"
] as const;

export const heroTiles: HeroTileAnchor[] = HEROES.map((heroId, index) => ({
  heroId,
  x: (index % 5) * 100,
  y: Math.floor(index / 5) * 100,
  width: 88,
  height: 88
}));

export const createDemoSnapshot = () => {
  let series = createSeries("global");
  series = recordPick(series, { heroId: "jaina", teamId: "blue" });
  series = recordPick(series, { heroId: "muradin", teamId: "red" });
  series = startNextGame(series);
  series = recordPick(series, { heroId: "valla", teamId: "blue" });

  const runtime = new OverlayRuntime();
  runtime.register(createMetaMadnessPlugin());

  const snapshot = runtime.buildSnapshot({
    seriesState: series,
    localTeamId: "blue",
    heroTiles
  });

  return {
    series,
    snapshot,
    plugins: runtime.listPlugins()
  };
};
