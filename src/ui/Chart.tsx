import { useMemo } from "react"
import BaseChart from "./BaseChart"

export type chartProps ={
  data: number[];
  maxDataPoints: number;
}

const Chart = (props: chartProps) => {

  const preparedData = useMemo(() => {
    const points = props.data.map(point => ({ value: point * 100 }));
    const emptyPoints = Array.from({ length: props.maxDataPoints - points.length }).map(() => ({ value: undefined }));

    console.log("emptyPoints", emptyPoints)
    return [...points, ...emptyPoints];
}, [props.data, props.maxDataPoints])

  console.log("prepared data", preparedData)

  return <BaseChart data={preparedData}/>
}

export default Chart