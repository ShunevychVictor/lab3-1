"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Reading {
  time: string;
  value: number;
}

export default function DashboardTempA() {
  const [readings, setReadings] = useState<Reading[]>([]);

  useEffect(() => {
    const initial = Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 1} хв`,
      value: 20 + Math.random() * 5,
    }));
    setReadings(initial);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Температурний сенсор A 🌡</h1>
      <div className="bg-white p-6 rounded-2xl shadow-md border">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={readings}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis domain={[18, 28]} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#2563eb"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
