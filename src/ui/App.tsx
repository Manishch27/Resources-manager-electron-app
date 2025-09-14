import {useMemo} from 'react'
import './App.css'
import { useStatistics } from './usestatistics'
import Chart from './Chart'

function App() {

  const data = useStatistics(10);
  const cpuUsage = useMemo(
    ()=> data.map((stats)=> stats.cpuUsage),
    [data]
    )
    
  return (
    <div style={{height: 120}}>
      <Chart data={cpuUsage} maxDataPoints={10}/>
    </div>
  )
}

export default App
