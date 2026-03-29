import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import PlatformIcon from '../components/ui/PlatformIcon';
import Drawer from '../components/ui/Drawer';
import FollowerGrowthChart from '../components/charts/FollowerGrowthChart';
import { influencers, followerGrowth, campaignHistory } from '../data/mockData';

const formatNum = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
};

const tierBadge = (tier) => {
  const map = { Nano: 'default', Micro: 'blue', Macro: 'violet', Mega: 'success' };
  return <Badge variant={map[tier] || 'default'}>{tier}</Badge>;
};

const statusBadge = (s) => {
  const map = { Active: 'success', Pending: 'warning', Inactive: 'danger' };
  return <Badge variant={map[s] || 'default'}>{s}</Badge>;
};

export default function MyInfluencers() {
  const [search, setSearch] = useState('');
  const [selectedInf, setSelectedInf] = useState(null);
  const [notes, setNotes] = useState({});

  const filtered = influencers.filter(inf =>
    inf.name.toLowerCase().includes(search.toLowerCase()) ||
    inf.handle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Topbar title="My Influencers" />
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search influencers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
          </div>
          <button className="p-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Filter size={16} className="text-slate-500" />
          </button>
        </div>

        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <th className="text-left px-6 py-3 text-xs font-medium text-slate-500">Influencer</th>
                  <th className="text-left px-3 py-3 text-xs font-medium text-slate-500">Platforms</th>
                  <th className="text-right px-3 py-3 text-xs font-medium text-slate-500">Followers</th>
                  <th className="text-right px-3 py-3 text-xs font-medium text-slate-500">Avg ER%</th>
                  <th className="text-left px-3 py-3 text-xs font-medium text-slate-500">Tier</th>
                  <th className="text-left px-3 py-3 text-xs font-medium text-slate-500">Last Active</th>
                  <th className="text-left px-3 py-3 text-xs font-medium text-slate-500">Status</th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(inf => (
                  <tr key={inf.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors cursor-pointer" onClick={() => setSelectedInf(inf)}>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={inf.name} size="sm" />
                        <div>
                          <p className="font-medium text-slate-900">{inf.name}</p>
                          <p className="text-xs text-slate-500">{inf.handle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5">
                        {inf.platforms.map(p => <PlatformIcon key={p} platform={p} size={14} />)}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right text-slate-700">{formatNum(inf.followers)}</td>
                    <td className="px-3 py-3 text-right text-slate-700">{inf.engagementRate}%</td>
                    <td className="px-3 py-3">{tierBadge(inf.tier)}</td>
                    <td className="px-3 py-3 text-slate-500">{inf.lastActive}</td>
                    <td className="px-3 py-3">{statusBadge(inf.status)}</td>
                    <td className="px-6 py-3">
                      <button className="text-violet-500 hover:text-violet-700 text-xs font-medium" onClick={(e) => { e.stopPropagation(); setSelectedInf(inf); }}>
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500 font-medium">No influencers found</p>
              <p className="text-sm text-slate-400 mt-1">Try a different search term</p>
            </div>
          )}
        </Card>
      </div>

      {/* Influencer Profile Drawer */}
      <Drawer isOpen={!!selectedInf} onClose={() => setSelectedInf(null)} title={selectedInf?.name || ''}>
        {selectedInf && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
              <Avatar name={selectedInf.name} size="xl" />
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{selectedInf.name}</h3>
                <p className="text-sm text-slate-500">{selectedInf.handle}</p>
                <div className="flex items-center gap-2 mt-1">
                  {tierBadge(selectedInf.tier)}
                  {statusBadge(selectedInf.status)}
                </div>
              </div>
            </div>

            {/* Platform Stats */}
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Platform Stats</h4>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(selectedInf.followersPerPlatform).map(([p, f]) => (
                  <div key={p} className="flex items-center gap-2 bg-slate-50 rounded-lg p-3">
                    <PlatformIcon platform={p} />
                    <div>
                      <p className="text-xs text-slate-500">{p}</p>
                      <p className="text-sm font-semibold text-slate-900">{formatNum(f)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Follower Growth */}
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Follower Growth</h4>
              <FollowerGrowthChart data={followerGrowth} />
            </div>

            {/* Recent Posts (placeholders) */}
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Recent Posts</h4>
              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center text-slate-300 text-xs">
                    Post {i + 1}
                  </div>
                ))}
              </div>
            </div>

            {/* Engagement Breakdown */}
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Engagement Breakdown</h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center bg-slate-50 rounded-lg p-3">
                  <p className="text-lg font-bold text-slate-900">{formatNum(selectedInf.likes)}</p>
                  <p className="text-xs text-slate-500">Likes</p>
                </div>
                <div className="text-center bg-slate-50 rounded-lg p-3">
                  <p className="text-lg font-bold text-slate-900">{formatNum(selectedInf.comments)}</p>
                  <p className="text-xs text-slate-500">Comments</p>
                </div>
                <div className="text-center bg-slate-50 rounded-lg p-3">
                  <p className="text-lg font-bold text-slate-900">{formatNum(selectedInf.shares)}</p>
                  <p className="text-xs text-slate-500">Shares</p>
                </div>
              </div>
            </div>

            {/* UPI */}
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-2">UPI ID</h4>
              <p className="text-sm text-slate-600 bg-slate-50 rounded-lg px-3 py-2">{selectedInf.upiId}</p>
            </div>

            {/* Campaign History */}
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Campaign History</h4>
              <div className="space-y-2">
                {campaignHistory.map((c, i) => (
                  <div key={i} className="flex items-center justify-between bg-slate-50 rounded-lg p-3">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{c.campaignName}</p>
                      <p className="text-xs text-slate-500">{c.brand} · {c.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">₹{formatNum(c.earnings)}</p>
                      <p className="text-xs text-slate-500">{c.postsDelivered} posts</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-2">Notes</h4>
              <textarea
                value={notes[selectedInf.id] || ''}
                onChange={e => setNotes(prev => ({ ...prev, [selectedInf.id]: e.target.value }))}
                placeholder="Add notes about this influencer..."
                className="w-full text-sm border border-slate-200 rounded-lg p-3 h-24 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 resize-none"
              />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
