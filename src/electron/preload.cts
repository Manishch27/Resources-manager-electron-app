// src/electron/preload.cts
const { contextBridge, ipcRenderer } =  require("electron");

// Use the globally declared types from types.d.ts
const api: Window['electron'] = {
  subscribeStatistics: (callback) => {
    return ipcOn('statistics', (stats) => {
      callback(stats);
    });
  },

  subscribeView: (callback) =>{
      return ipcOn('changeView', (stats)=>{
        callback(stats)
      });
    },

  getStaticData: () => ipcInvoke('getstaticData')
} satisfies Window['electron'];

contextBridge.exposeInMainWorld("electron", api);

const ipcInvoke =  <Key extends keyof EventPayloadMapping>(key: Key): Promise<EventPayloadMapping[Key]> =>{
  return ipcRenderer.invoke(key)
  }


  const ipcOn = <Key extends keyof EventPayloadMapping>(
    key: Key, 
    callback: (payload: EventPayloadMapping[Key]) => void)=>{
      const cb = (_: unknown, payload: EventPayloadMapping[Key]) => callback(payload)
      ipcRenderer.on(key, cb);
    return ()=> ipcRenderer.off(key, cb)
    }