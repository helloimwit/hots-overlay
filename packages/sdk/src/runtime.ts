import type { DraftContext, DraftOverlayPlugin, DraftOverlaySnapshot } from "./types";

const emptySnapshot = (): DraftOverlaySnapshot => ({ badges: [], panelRows: [] });

export class OverlayRuntime {
  private readonly plugins: DraftOverlayPlugin[] = [];

  register(plugin: DraftOverlayPlugin): void {
    this.plugins.push(plugin);
  }

  listPlugins(): DraftOverlayPlugin[] {
    return [...this.plugins];
  }

  buildSnapshot(ctx: DraftContext): DraftOverlaySnapshot {
    return this.plugins.reduce<DraftOverlaySnapshot>((acc, plugin) => {
      const snapshot = plugin.getSnapshot(ctx);
      return {
        badges: [...acc.badges, ...snapshot.badges],
        panelRows: [...acc.panelRows, ...snapshot.panelRows]
      };
    }, emptySnapshot());
  }
}
