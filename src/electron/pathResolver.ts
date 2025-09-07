import path from 'path';
import { app } from 'electron';
import { isDev } from './util.js';

export const getPreloadPath = ()=>{
    return (
        isDev()? path.join(app.getAppPath(), 'preload.cjs') // Dev: direct path
    : path.join(app.getAppPath(), 'dist-electron', 'preload.cjs') 
    )
}

export const getUIPath = ()=>{
    return path.join(app.getAppPath(), 'dist-react', 'index.html')
}