import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const formatReach = (val) => {
  if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
  return val;
};

export default function ReachChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94A3B8" />
        <YAxis tickFormatter={formatReach} tick={{ fontSize: 12 }} stroke="#94A3B8" />
        <Tooltip formatter={(val) => [formatReach(val), 'Reach']} />
        <Line type="monotone" dataKey="reach" stroke="#7C3AED" strokeWidth={2} dot={{ fill: '#7C3AED', r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
