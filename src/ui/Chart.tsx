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
    return [...points, ...emptyPoints];
}, [props.data, props.maxDataPoints])

  return <BaseChart data={preparedData}/>
}

export default Chart