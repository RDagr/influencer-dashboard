import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const formatNum = (val) => {
  if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
  return val;
};

export default function FollowerGrowthChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#94A3B8" />
        <YAxis tickFormatter={formatNum} tick={{ fontSize: 11 }} stroke="#94A3B8" />
        <Tooltip formatter={(val) => [formatNum(val), 'Followers']} />
        <defs>
          <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="followers" stroke="#7C3AED" strokeWidth={2} fill="url(#colorFollowers)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
