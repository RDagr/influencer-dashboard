import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function ContentChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94A3B8" />
        <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" />
        <Tooltip />
        <Legend />
        <Bar dataKey="submitted" name="Submitted" fill="#A78BFA" radius={[4, 4, 0, 0]} />
        <Bar dataKey="approved" name="Approved" fill="#7C3AED" radius={[4, 4, 0, 0]} />
        <Bar dataKey="live" name="Live" fill="#4C1D95" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
