import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { campaigns } from '../../data/mockData';

const data = campaigns
  .filter(c => c.status !== 'Draft')
  .map(c => ({
    name: c.name.length > 20 ? c.name.slice(0, 20) + '...' : c.name,
    budget: c.budget / 1000,
    influencers: c.influencerIds.length,
  }));

export default function CampaignPerformanceChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#94A3B8" />
        <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" />
        <Tooltip formatter={(val, name) => [name === 'budget' ? `₹${val}K` : val, name === 'budget' ? 'Budget' : 'Influencers']} />
        <Bar dataKey="budget" name="Budget (₹K)" fill="#7C3AED" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
