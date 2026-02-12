import { getCurrentWindow } from "@tauri-apps/api/window";

export const enableOverlayWindowMode = async (): Promise<void> => {
  const window = getCurrentWindow();
  await window.setAlwaysOnTop(true);
  await window.setDecorations(false);
  await window.setIgnoreCursorEvents(true);
};

export const disableOverlayWindowMode = async (): Promise<void> => {
  const window = getCurrentWindow();
  await window.setIgnoreCursorEvents(false);
};
