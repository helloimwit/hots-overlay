import type { HeroPick, HeroId, LockScope, SeriesGame, SeriesState, TeamId } from "./models";

const nowIso = (): string => new Date().toISOString();

const createGame = (gameNumber: number): SeriesGame => ({ gameNumber, picks: [] });

const ensureCurrentGame = (state: SeriesState): SeriesGame => {
  const existing = state.games.find((game) => game.gameNumber === state.currentGameNumber);
  return existing ?? createGame(state.currentGameNumber);
};

const replaceGame = (state: SeriesState, nextGame: SeriesGame): SeriesState => {
  const remaining = state.games.filter((game) => game.gameNumber !== nextGame.gameNumber);
  return {
    ...state,
    games: [...remaining, nextGame].sort((a, b) => a.gameNumber - b.gameNumber)
  };
};

export const createSeries = (lockScope: LockScope = "global"): SeriesState => {
  const firstGame = createGame(1);
  return {
    id: crypto.randomUUID(),
    createdAtIso: nowIso(),
    lockScope,
    currentGameNumber: 1,
    games: [firstGame]
  };
};

export const startNextGame = (state: SeriesState): SeriesState => {
  const nextGameNumber = state.currentGameNumber + 1;
  if (state.games.some((game) => game.gameNumber === nextGameNumber)) {
    return { ...state, currentGameNumber: nextGameNumber };
  }

  return {
    ...state,
    currentGameNumber: nextGameNumber,
    games: [...state.games, createGame(nextGameNumber)]
  };
};

export const recordPick = (
  state: SeriesState,
  input: { heroId: HeroId; teamId: TeamId; pickedAtIso?: string }
): SeriesState => {
  const game = ensureCurrentGame(state);
  const duplicate = game.picks.some(
    (pick) => pick.heroId === input.heroId && pick.teamId === input.teamId
  );
  if (duplicate) {
    return state;
  }

  const pick: HeroPick = {
    heroId: input.heroId,
    teamId: input.teamId,
    gameNumber: game.gameNumber,
    pickedAtIso: input.pickedAtIso ?? nowIso()
  };

  const nextGame: SeriesGame = {
    ...game,
    picks: [...game.picks, pick]
  };

  return replaceGame(state, nextGame);
};

export const listPicks = (state: SeriesState): HeroPick[] =>
  state.games
    .flatMap((game) => game.picks)
    .sort((a, b) => {
      if (a.gameNumber !== b.gameNumber) {
        return a.gameNumber - b.gameNumber;
      }
      return a.pickedAtIso.localeCompare(b.pickedAtIso);
    });

export const getLockedHeroIds = (state: SeriesState, teamId: TeamId): Set<HeroId> => {
  const picks = listPicks(state);
  const filtered =
    state.lockScope === "global" ? picks : picks.filter((pick) => pick.teamId === teamId);

  return new Set(filtered.map((pick) => pick.heroId));
};

export const getHeroUsage = (state: SeriesState): Map<HeroId, HeroPick[]> => {
  const usage = new Map<HeroId, HeroPick[]>();
  for (const pick of listPicks(state)) {
    const items = usage.get(pick.heroId) ?? [];
    usage.set(pick.heroId, [...items, pick]);
  }
  return usage;
};
