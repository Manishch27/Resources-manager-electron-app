type Statistics = {
            cpuUsage: number;
            ramUsage: number;
            storageUsage: number;
        };


type View = 'CPU' | 'RAM' | 'STORAGE';

type EventPayloadMapping = {
    statistics: Statistics;
    getstaticData: staticData;
    changeView: View
}

type staticData = {
    totalStorage: number;
    cpuModel: string;
    totalMemoryGB: number;
}

type unsubscribeFunction = () => void

interface Window {
    electron: {
        subscribeStatistics: (callback: (statistics: Statistics) => void) => unsubscribeFunction;
        getStaticData: ()=> Promise<staticData>
        subscribeView: (callback: (statistics: View) => void) => unsubscribeFunction;
    }
}