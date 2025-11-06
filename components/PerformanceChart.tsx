
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { performanceData } from '../data';

const PerformanceChart: React.FC = () => {
  return (
    <div className="relative flex h-64 items-center justify-center rounded-lg">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart
                data={performanceData}
                margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#3b4354" />
                <XAxis dataKey="name" stroke="#9da6b9" />
                <YAxis stroke="#9da6b9" />
                <Tooltip
                    contentStyle={{
                        backgroundColor: '#111318',
                        borderColor: '#3b4354',
                        color: '#ffffff'
                    }}
                />
                <Line type="monotone" dataKey="PPG" stroke="#2b6cee" strokeWidth={2} activeDot={{ r: 8 }} />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;
