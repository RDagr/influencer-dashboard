import { Users, Globe, TrendingUp, Megaphone, Send, DollarSign, Link, Video, MessageSquare, CheckCircle, PlusCircle, Image } from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import PlatformIcon from '../components/ui/PlatformIcon';
import CampaignPerformanceChart from '../components/charts/CampaignPerformanceChart';
import { kpiData, influencers, recentActivity } from '../data/mockData';

const formatNum = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
};

const kpis = [
  { label: 'Total Influencers', value: kpiData.totalInfluencers, icon: Users, color: 'bg-violet-50 text-violet-600' },
  { label: 'Total Reach', value: formatNum(kpiData.totalReach), icon: Globe, color: 'bg-blue-50 text-blue-600' },
  { label: 'Avg Engagement', value: `${kpiData.avgEngagementRate}%`, icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Active Campaigns', value: kpiData.activeCampaigns, icon: Megaphone, color: 'bg-amber-50 text-amber-600' },
  { label: 'Pending Outreach', value: kpiData.pendingOutreach, icon: Send, color: 'bg-rose-50 text-rose-600' },
  { label: 'Affiliate Revenue', value: `₹${formatNum(kpiData.affiliateRevenue)}`, icon: DollarSign, color: 'bg-cyan-50 text-cyan-600' },
];

const activityIcons = { link: Link, video: Video, message: MessageSquare, check: CheckCircle, dollar: DollarSign, plus: PlusCircle, image: Image };

const statusBadge = (s) => {
  const map = { Active: 'success', Pending: 'warning', Inactive: 'danger' };
  return <Badge variant={map[s] || 'default'}>{s}</Badge>;
};

export default function Dashboard() {
  const topInfluencers = influencers.filter(i => i.status === 'Active').sort((a, b) => b.followers - a.followers).slice(0, 6);

  return (
    <div>
      <Topbar title="Dashboard" />
      <div className="p-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpis.map(({ label, value, icon: Icon, color }) => (
            <Card key={label}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">{label}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
                </div>
                <div className={`p-2 rounded-lg ${color}`}><Icon size={18} /></div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <Card className="lg:col-span-1">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.slice(0, 6).map((a) => {
                const Icon = activityIcons[a.icon] || CheckCircle;
                return (
                  <div key={a.id} className="flex items-start gap-3">
                    <div className="p-1.5 rounded-lg bg-slate-100 text-slate-600 mt-0.5"><Icon size={14} /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700 leading-snug">{a.message}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Top Performing Influencers */}
          <Card className="lg:col-span-2" padding={false}>
            <div className="px-6 pt-6 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">Top Performing Influencers</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left px-6 py-2.5 text-xs font-medium text-slate-500">Name</th>
                    <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Platform</th>
                    <th className="text-right px-3 py-2.5 text-xs font-medium text-slate-500">Followers</th>
                    <th className="text-right px-3 py-2.5 text-xs font-medium text-slate-500">ER%</th>
                    <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Last Active</th>
                    <th className="text-left px-6 py-2.5 text-xs font-medium text-slate-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {topInfluencers.map((inf) => (
                    <tr key={inf.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={inf.name} size="sm" />
                          <div>
                            <p className="font-medium text-slate-900">{inf.name}</p>
                            <p className="text-xs text-slate-500">{inf.handle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3"><PlatformIcon platform={inf.platform} /></td>
                      <td className="px-3 py-3 text-right text-slate-700">{formatNum(inf.followers)}</td>
                      <td className="px-3 py-3 text-right text-slate-700">{inf.engagementRate}%</td>
                      <td className="px-3 py-3 text-slate-500">{inf.lastActive}</td>
                      <td className="px-6 py-3">{statusBadge(inf.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Campaign Performance */}
        <Card>
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Campaign Performance</h3>
          <CampaignPerformanceChart />
        </Card>
      </div>
    </div>
  );
}
