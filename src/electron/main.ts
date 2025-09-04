import {app, BrowserWindow} from 'electron'
import path from 'path'
import { isDev } from './util.js';
import { pollResources } from './resourceManager.js';

app.on("ready", ()=>{
    const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    backgroundColor: "#ffffff",
    icon: isDev()
      ? path.join(app.getAppPath(), "/../desktopIcon.png") // Dev: direct root file
      : path.join(process.resourcesPath, "desktopIcon.png"), // Prod: inside resources folder
    webPreferences: {
      nodeIntegration: true,
    }
    });

    if (isDev()){
        mainWindow.webContents.openDevTools();
        mainWindow.loadURL("http://localhost:5123")
    } else{
    mainWindow.loadFile(path.join(app.getAppPath() + "/../dist-react/index.html"));
    }

    pollResources()
})