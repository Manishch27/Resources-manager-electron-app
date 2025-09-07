type Statistics = {
            cpuUsage: number;
            ramUsage: number;
            storageUsage: number;
        };

type EventPayloadMapping = {
    statistics: Statistics;
    getstaticData: staticData;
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
    }
}