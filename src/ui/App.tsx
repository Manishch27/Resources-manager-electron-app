import {useMemo, useState } from 'react'
import './App.css'
import { useStatistics } from './usestatistics'
import Chart from './Chart'

function App() {
  const [count, setCount] = useState(0)
  
  const data = useStatistics(10);
  const cpuUsage = useMemo(
    ()=> data.map((stats)=> stats.cpuUsage),
    [data]
    )

    console.log("cpu usage", cpuUsage)
  return (
    <div style={{height: 120}}>
      <Chart data={cpuUsage} maxDataPoints={10}/>
    </div>
  )
}

export default App
