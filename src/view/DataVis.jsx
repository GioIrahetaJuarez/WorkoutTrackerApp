import { Link } from "react-router-dom";
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer} from 'recharts';

const LineChartExample = ({ isAnimationActive = true }) => (
  <LineChart
    style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
    responsive
    data={data}
    margin={{
      top: 5,
      right: 30,
      left: 20,
      bottom: 5,
    }}
  >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis width="auto" />
    <Tooltip />
    <Legend />
    <Line type="monotone" dataKey="pv" stroke="#8884d8" isAnimationActive={isAnimationActive} />
    <Line type="monotone" dataKey="uv" stroke="#82ca9d" isAnimationActive={isAnimationActive} />
    <RechartsDevtools />
  </LineChart>
);

function DataVis() {
    
    return(
        <div> 
            <Link to='/Stats'>Stats</Link>
            <Link to='/'>Home</Link>
            This is the Data Vis page 
            <LineChartExample/>
        </div>
    );
}

export default DataVis;