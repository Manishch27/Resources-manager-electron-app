import osUtils from 'os-utils'
import fs from 'fs'
import os from 'os'
import { BrowserWindow } from 'electron';
import { ipcWebContentsSend } from './util.js';

const POLLING_INTERVAL = 500;

export const pollResources = (mainWindow: BrowserWindow) =>{
    setInterval(async ()=>{
        const cpuUsage = await getCputUsage();
        const ramUsage = getRamUsage();
        const storageData = getStorageData();
        ipcWebContentsSend('statistics', mainWindow.webContents, {
            cpuUsage,
            ramUsage,
            storageUsage: storageData.usage,
            });
    }, POLLING_INTERVAL);
}

const getCputUsage = (): Promise<number> =>{
    return new Promise((resolve)=>{
        osUtils.cpuUsage(resolve)
    })
}

const getRamUsage = ()=>{
    return 1 - osUtils.freememPercentage();    // It's a synchronus function
}

const getStorageData = ()=>{
    const stats = fs.statfsSync(process.platform === 'win32'? 'c://' : '/');
    const total = stats.bsize * stats.blocks; // stats.bsize = gives us the size of an individual block of the disk and stats.blocks = gives us the total number of blocks in the disk
    const free = stats.bsize * stats.bfree;  // stats.bfree = gives us the total number of free blocks in the disk  

    return{
        total: Math.floor(total/(1024 **3)),
        usage:  1 - free / total   // we get the decimal value of the used disk
    }
}

export const getStaticData = ()=>{
    const totalStorage = getStorageData().total;
    const cpuModel = os.cpus()[0].model
    const totalMemoryGB = Number((osUtils.totalmem() / 1024).toFixed(2));
    
    return{
        totalStorage,
        cpuModel,
        totalMemoryGB
    }
}