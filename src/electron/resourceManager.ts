import osUtils from 'os-utils'

const POLLING_INTERVAL = 500;

export const pollResources = () =>{
    setInterval(async ()=>{
        const cpuUsage = await getCputUsage();
        const ramUsage = getRamUsage();
        console.log(`{CPU: ${Math.floor(cpuUsage*100)}% RAM: ${Math.floor(ramUsage*100)}%}`);
    }, POLLING_INTERVAL);
}

const getCputUsage = (): Promise<number> =>{
    return new Promise((resolve)=>{
        osUtils.cpuUsage(resolve)
    })
}

const getRamUsage = ()=>{
    return 1 - osUtils.freememPercentage();
}