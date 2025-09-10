import { useEffect, useState } from "react";

export const useStatistics = (dataPointCount: number): Statistics[] =>{

    const [value, setValue] = useState<Statistics[]>([])

    useEffect(()=>{
   const unsub = window.electron.subscribeStatistics(stats => 
    setValue(prev =>{
        return [...prev, stats] //
    })
   );
   return unsub;
  },[])
}