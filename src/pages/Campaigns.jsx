import { useState } from 'react';
import { Plus, Calendar, Users, DollarSign, ChevronRight, ArrowLeft } from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Modal from '../components/ui/Modal';
import { campaigns, influencers, campaignPosts, platforms as platformList } from '../data/mockData';

const formatNum = (n) => {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n}`;
};

const statusConfig = {
  Draft: 'default',
  Active: 'success',
  Completed: 'blue',
};

const postStatusConfig = {
  Pending: 'warning',
  Submitted: 'violet',
  Approved: 'success',
};

const paymentConfig = {
  Pending: 'warning',
  Paid: 'success',
};

export default function Campaigns() {
  const [showCreate, setShowCreate] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [form, setForm] = useState({ name: '', brand: '', budget: '', description: '', deliverables: '', targetPlatforms: [], influencerIds: [] });

  const getInfluencer = (id) => influencers.find(i => i.id === id);

  if (selectedCampaign) {
    const campaign = selectedCampaign;
    const posts = campaignPosts.filter(p => p.campaignId === campaign.id);
    return (
      <div>
        <Topbar title={campaign.name} />
        <div className="p-6 space-y-6">
          <Button variant="ghost" onClick={() => setSelectedCampaign(null)}><ArrowLeft size={16} /> Back to Campaigns</Button>

          <Card>
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-bold text-slate-900">{campaign.name}</h2>
                  <Badge variant={statusConfig[campaign.status]}>{campaign.status}</Badge>
                </div>
                <p className="text-sm text-slate-500">{campaign.brand}</p>
                <p className="text-sm text-slate-600 mt-2">{campaign.description}</p>
              </div>
              <div className="flex gap-6 text-sm">
                <div className="text-center">
                  <p className="text-xs text-slate-500">Budget</p>
                  <p className="font-bold text-slate-900">{formatNum(campaign.budget)}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500">Duration</p>
                  <p className="font-semibold text-slate-900">{campaign.startDate} → {campaign.endDate}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500">Influencers</p>
                  <p className="font-bold text-slate-900">{campaign.influencerIds.length}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Timeline / Post Status */}
          <Card padding={false}>
            <div className="px-6 pt-6 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">Influencer Post Status</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50">
                    <th className="text-left px-6 py-2.5 text-xs font-medium text-slate-500">Influencer</th>
                    <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Post Type</th>
                    <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Content</th>
                    <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Status</th>
                    <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Submitted</th>
                    <th className="text-left px-6 py-2.5 text-xs font-medium text-slate-500">Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post, i) => {
                    const inf = getInfluencer(post.influencerId);
                    return (
                      <tr key={i} className="border-b border-slate-100">
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-2">
                            <Avatar name={inf?.name || ''} size="xs" />
                            <span className="text-slate-700">{inf?.name}</span>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-slate-600">{post.postType}</td>
                        <td className="px-3 py-3">
                          <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center text-slate-300 text-[10px]">Preview</div>
                        </td>
                        <td className="px-3 py-3"><Badge variant={postStatusConfig[post.status]}>{post.status}</Badge></td>
                        <td className="px-3 py-3 text-slate-500">{post.submittedDate || '—'}</td>
                        <td className="px-6 py-3"><Badge variant={paymentConfig[post.paymentStatus]}>{post.paymentStatus}</Badge></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {posts.length === 0 && (
              <div className="text-center py-8 text-slate-400">
                <p className="font-medium">No posts yet</p>
                <p className="text-sm mt-1">Influencers will submit content here</p>
              </div>
            )}
          </Card>

          {/* Deliverables */}
          <Card>
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Deliverables</h3>
            <p className="text-sm text-slate-600">{campaign.deliverables}</p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Topbar title="Campaigns" />
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">{campaigns.length} campaigns</p>
          <Button onClick={() => setShowCreate(true)}><Plus size={16} /> Create Campaign</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {campaigns.map(campaign => (
            <Card key={campaign.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedCampaign(campaign)}>
              <div className="flex items-start justify-between mb-3">
                <Badge variant={statusConfig[campaign.status]}>{campaign.status}</Badge>
                <ChevronRight size={16} className="text-slate-400" />
              </div>
              <h3 className="font-semibold text-slate-900">{campaign.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{campaign.brand}</p>
              <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Calendar size={12} /> {campaign.startDate}</span>
                <span className="flex items-center gap-1"><Users size={12} /> {campaign.influencerIds.length} influencers</span>
                <span className="flex items-center gap-1"><DollarSign size={12} /> {formatNum(campaign.budget)}</span>
              </div>
              <div className="flex -space-x-2 mt-3">
                {campaign.influencerIds.slice(0, 4).map(id => {
                  const inf = getInfluencer(id);
                  return inf ? <Avatar key={id} name={inf.name} size="xs" className="ring-2 ring-white" /> : null;
                })}
                {campaign.influencerIds.length > 4 && (
                  <div className="w-6 h-6 rounded-full bg-slate-200 text-xs text-slate-600 flex items-center justify-center ring-2 ring-white">
                    +{campaign.influencerIds.length - 4}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Create Campaign Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Campaign" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Campaign Name</label>
            <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500" placeholder="e.g., Summer Collection 2026" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Brand</label>
              <input type="text" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Budget (₹)</label>
              <input type="number" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Target Platforms</label>
            <div className="flex gap-2 flex-wrap">
              {platformList.map(p => (
                <button key={p} onClick={() => setForm(f => ({ ...f, targetPlatforms: f.targetPlatforms.includes(p) ? f.targetPlatforms.filter(x => x !== p) : [...f.targetPlatforms, p] }))}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${form.targetPlatforms.includes(p) ? 'bg-violet-50 border-violet-300 text-violet-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Add Influencers</label>
            <div className="max-h-32 overflow-y-auto border border-slate-200 rounded-lg p-2 space-y-1">
              {influencers.map(inf => (
                <label key={inf.id} className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" checked={form.influencerIds.includes(inf.id)} onChange={() => setForm(f => ({ ...f, influencerIds: f.influencerIds.includes(inf.id) ? f.influencerIds.filter(x => x !== inf.id) : [...f.influencerIds, inf.id] }))} className="accent-violet-500" />
                  <Avatar name={inf.name} size="xs" />
                  <span className="text-sm text-slate-700">{inf.name}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Brief / Description</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 h-20 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Deliverables</label>
            <input type="text" value={form.deliverables} onChange={e => setForm({ ...form, deliverables: e.target.value })} className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500" placeholder="e.g., 3 Reels, 2 Stories per influencer" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={() => setShowCreate(false)}>Create Campaign</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
