"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function SpotifyChart({ data }) {
  return (
    <div className="w-full h-[400px] bg-white p-4 rounded-lg shadow-lg">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 50 }}>
          <XAxis type="number" hide />
          <YAxis dataKey="track_name" type="category" width={100} fontSize={12} />
          <Tooltip cursor={{fill: '#f3f4f6'}} />
          <Bar dataKey="streams" fill="#1DB954" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}