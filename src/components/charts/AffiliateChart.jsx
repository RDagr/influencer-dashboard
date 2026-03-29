import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function AffiliateChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94A3B8" />
        <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="#94A3B8" />
        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="#94A3B8" />
        <Tooltip />
        <Legend />
        <Line yAxisId="left" type="monotone" dataKey="clicks" name="Clicks" stroke="#7C3AED" strokeWidth={2} dot={{ r: 3 }} />
        <Line yAxisId="right" type="monotone" dataKey="conversions" name="Conversions" stroke="#10B981" strokeWidth={2} dot={{ r: 3 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
