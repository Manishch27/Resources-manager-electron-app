import { BrowserWindow } from 'electron';
export declare const pollResources: (mainWindow: BrowserWindow) => void;
export declare const getStaticData: () => {
    totalStorage: number;
    cpuModel: string;
    totalMemoryGB: number;
};
