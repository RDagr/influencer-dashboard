import { useState } from 'react';
import { Download, Calendar } from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import ReachChart from '../components/charts/ReachChart';
import EngagementChart from '../components/charts/EngagementChart';
import ContentChart from '../components/charts/ContentChart';
import AffiliateChart from '../components/charts/AffiliateChart';
import { reachOverTime, engagementByPlatform, contentPerformance, affiliateData, influencers } from '../data/mockData';

const formatNum = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
};

export default function Analytics() {
  const [dateRange, setDateRange] = useState('6m');

  const topByROI = influencers
    .filter(i => i.status === 'Active')
    .sort((a, b) => (b.engagementRate * b.followers) - (a.engagementRate * a.followers))
    .slice(0, 5);

  const handleExport = () => {
    alert('CSV export would be triggered here. This is a mock action.');
  };

  return (
    <div>
      <Topbar title="Analytics" />
      <div className="p-6 space-y-6">
        {/* Header with date range and export */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-slate-400" />
            <div className="flex bg-slate-100 rounded-lg p-0.5">
              {[{ label: '1M', value: '1m' }, { label: '3M', value: '3m' }, { label: '6M', value: '6m' }, { label: '1Y', value: '1y' }].map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setDateRange(opt.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${dateRange === opt.value ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <Button variant="secondary" onClick={handleExport}><Download size={14} /> Export to CSV</Button>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Total Reach Over Time</h3>
            <ReachChart data={reachOverTime} />
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Engagement Rate by Platform</h3>
            <EngagementChart data={engagementByPlatform} />
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Content Performance</h3>
            <ContentChart data={contentPerformance} />
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Affiliate Clicks & Conversions</h3>
            <AffiliateChart data={affiliateData} />
          </Card>
        </div>

        {/* Top Influencers by ROI */}
        <Card padding={false}>
          <div className="px-6 pt-6 pb-3">
            <h3 className="text-sm font-semibold text-slate-900">Top Influencers by ROI</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <th className="text-left px-6 py-2.5 text-xs font-medium text-slate-500">#</th>
                  <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Influencer</th>
                  <th className="text-right px-3 py-2.5 text-xs font-medium text-slate-500">Followers</th>
                  <th className="text-right px-3 py-2.5 text-xs font-medium text-slate-500">ER%</th>
                  <th className="text-right px-3 py-2.5 text-xs font-medium text-slate-500">Est. Reach Impact</th>
                  <th className="text-left px-6 py-2.5 text-xs font-medium text-slate-500">Category</th>
                </tr>
              </thead>
              <tbody>
                {topByROI.map((inf, i) => (
                  <tr key={inf.id} className="border-b border-slate-100">
                    <td className="px-6 py-3 text-slate-500 font-medium">{i + 1}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={inf.name} size="sm" />
                        <div>
                          <p className="font-medium text-slate-900">{inf.name}</p>
                          <p className="text-xs text-slate-500">{inf.handle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right text-slate-700">{formatNum(inf.followers)}</td>
                    <td className="px-3 py-3 text-right text-slate-700">{inf.engagementRate}%</td>
                    <td className="px-3 py-3 text-right font-semibold text-slate-900">{formatNum(Math.round(inf.followers * inf.engagementRate / 100))}</td>
                    <td className="px-6 py-3"><Badge variant="violet">{inf.category}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
