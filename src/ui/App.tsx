import {useEffect, useState, useMemo} from 'react'
import './App.css'
import { useStatistics } from './usestatistics'
import Chart from './Chart'

function App() {

  const [activeView, setActiveView] = useState<View>(`CPU`)

  const data = useStatistics(10);
  const cpuUsage = useMemo(
    ()=> data.map((stats)=> stats.cpuUsage),
    [data]
    )

  const ramUsage = useMemo(
    ()=> data.map((stats)=> stats.ramUsage),
    [data]
    )

  const storageUsage = useMemo(
    ()=> data.map((stats)=> stats.storageUsage),
    [data]
    )

    useEffect(() => {
      // Subscribe to the event
      const unsubscribe = window.electron.subscribeView((view) => setActiveView(view));
      // Return a cleanup function to unsubscribe when the component unmounts
      return () => {
        if (typeof unsubscribe === 'function') {
          unsubscribe();
        }
      };
    }, []);

    const activeUsage = useMemo(()=>{
      switch (activeView) {
        case "CPU": return cpuUsage;

        case "RAM": return ramUsage;

        case "STORAGE": return storageUsage;
      }
    },[activeView, cpuUsage, ramUsage, storageUsage])
    
  return (
    <div style={{height: 120}}>
      <Chart data={activeUsage} maxDataPoints={10}/>
    </div>
  )
}

export default App
