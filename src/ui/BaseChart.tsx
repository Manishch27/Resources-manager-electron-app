import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

// type BaseChartProps = {
//     fill: string;
//     stroke: string;
// }

type BaseChartProps = {
  data: {value: number | undefined}[]
}

const BaseChart = (props: BaseChartProps) => {
  return (
      <div style={{ width: 600, height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data= {props.data}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid stroke="#333" strokeDasharray="5 5" fill="#1C1C1C" />
            <XAxis stroke='transparent' height={0} />
            <YAxis domain={[0,100]} stroke='transparent' width={0} />
            <Area
            fillOpacity={0.3}
            strokeWidth={3}
            isAnimationActive={false}
            type="monotone"
            dataKey="value" 
            stroke="#5DD4EE"
            fill="#0A4D5C" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
};

export default BaseChart;