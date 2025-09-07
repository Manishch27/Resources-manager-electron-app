import { type WebFrameMain } from "electron";
import type { WebContents } from "electron/main";
export declare function isDev(): boolean;
export declare function ipcMainHandle<Key extends keyof EventPayloadMapping>(key: Key, handler: () => EventPayloadMapping[Key]): void;
export declare function ipcWebContentsSend<Key extends keyof EventPayloadMapping>(key: Key, webContents: WebContents, payload: EventPayloadMapping[Key]): void;
export declare function validateEventframe(frame: WebFrameMain | null): void;
