import {app, BrowserWindow} from 'electron'
import path from 'path'
import { ipcMainHandle, isDev } from './util.js';
import { getStaticData, pollResources } from './resourceManager.js';
import { getPreloadPath } from './pathResolver.js';

app.on("ready", ()=>{
    const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    backgroundColor: "#ffffff",
    icon: isDev()
      ? path.join(app.getAppPath(), "/../desktopIcon.png") // Dev: direct root file
      : path.join(process.resourcesPath, "desktopIcon.png"), // Prod: inside resources folder
    webPreferences: {
      preload: getPreloadPath(),
    }
    });

    if (isDev()){
        mainWindow.webContents.openDevTools();
        mainWindow.loadURL("http://localhost:5123")
    } else{
    const indexPath = path.join(app.getAppPath(), 'dist-react', 'index.html');
    console.log('Loading production index:', indexPath);
    mainWindow.loadFile(indexPath);
    }
    
    pollResources(mainWindow)

    ipcMainHandle("getstaticData", ()=>{
      return getStaticData()
    })
})