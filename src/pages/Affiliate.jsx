import { useState } from 'react';
import { Users, MousePointerClick, ArrowRightLeft, DollarSign, Link2, Info, CheckCircle } from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Modal from '../components/ui/Modal';
import { affiliateLinks, influencers } from '../data/mockData';

const formatNum = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
};

const overviewCards = [
  { label: 'Total Affiliates', value: affiliateLinks.length, icon: Users, color: 'bg-violet-50 text-violet-600' },
  { label: 'Total Clicks', value: formatNum(affiliateLinks.reduce((s, a) => s + a.clicks, 0)), icon: MousePointerClick, color: 'bg-blue-50 text-blue-600' },
  { label: 'Conversions', value: formatNum(affiliateLinks.reduce((s, a) => s + a.conversions, 0)), icon: ArrowRightLeft, color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Revenue', value: `₹${formatNum(affiliateLinks.reduce((s, a) => s + a.commission, 0))}`, icon: DollarSign, color: 'bg-amber-50 text-amber-600' },
];

export default function Affiliate() {
  const [links, setLinks] = useState(affiliateLinks);
  const [showPayment, setShowPayment] = useState(null);
  const [upiRef, setUpiRef] = useState('');

  const handleMarkPaid = (id) => {
    setLinks(prev => prev.map(l => l.id === id ? { ...l, paymentStatus: 'Paid' } : l));
    setShowPayment(null);
    setUpiRef('');
  };

  const handleGenerateLink = (infId) => {
    const inf = influencers.find(i => i.id === infId);
    if (!inf || links.find(l => l.influencerId === infId)) return;
    const newLink = {
      id: links.length + 1,
      influencerId: infId,
      influencerName: inf.name,
      link: `https://brand.link/${inf.handle.replace('@', '')}-new`,
      clicks: 0,
      conversions: 0,
      commission: 0,
      paymentStatus: 'Pending',
    };
    setLinks(prev => [...prev, newLink]);
  };

  return (
    <div>
      <Topbar title="Affiliate Program" />
      <div className="p-6 space-y-6">
        {/* Integration Banner */}
        <div className="bg-violet-50 border border-violet-200 rounded-lg px-4 py-3 flex items-center gap-3">
          <Info size={16} className="text-violet-500 shrink-0" />
          <p className="text-sm text-violet-700">Powered by <strong>Appsflyer</strong> + <strong>Meta Marketing API</strong> for attribution tracking and deep linking.</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {overviewCards.map(({ label, value, icon: Icon, color }) => (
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

        {/* Affiliate Links Table */}
        <Card padding={false}>
          <div className="px-6 pt-6 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Affiliate Links</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  <th className="text-left px-6 py-2.5 text-xs font-medium text-slate-500">Influencer</th>
                  <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Affiliate Link</th>
                  <th className="text-right px-3 py-2.5 text-xs font-medium text-slate-500">Clicks</th>
                  <th className="text-right px-3 py-2.5 text-xs font-medium text-slate-500">Conversions</th>
                  <th className="text-right px-3 py-2.5 text-xs font-medium text-slate-500">Commission</th>
                  <th className="text-left px-3 py-2.5 text-xs font-medium text-slate-500">Payment</th>
                  <th className="text-left px-6 py-2.5 text-xs font-medium text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {links.map(link => (
                  <tr key={link.id} className="border-b border-slate-100">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <Avatar name={link.influencerName} size="sm" />
                        <span className="font-medium text-slate-900">{link.influencerName}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <code className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">{link.link}</code>
                    </td>
                    <td className="px-3 py-3 text-right text-slate-700">{formatNum(link.clicks)}</td>
                    <td className="px-3 py-3 text-right text-slate-700">{link.conversions}</td>
                    <td className="px-3 py-3 text-right font-semibold text-slate-900">₹{formatNum(link.commission)}</td>
                    <td className="px-3 py-3">
                      <Badge variant={link.paymentStatus === 'Paid' ? 'success' : 'warning'}>{link.paymentStatus}</Badge>
                    </td>
                    <td className="px-6 py-3">
                      {link.paymentStatus === 'Pending' && link.commission > 0 ? (
                        <Button size="sm" variant="secondary" onClick={() => setShowPayment(link)}>
                          <CheckCircle size={12} /> Mark Paid
                        </Button>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Generate Link Section */}
        <Card>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Generate Affiliate Link</h3>
          <p className="text-xs text-slate-500 mb-4">Select an influencer who doesn't have a link yet to generate one.</p>
          <div className="flex flex-wrap gap-2">
            {influencers
              .filter(inf => !links.find(l => l.influencerId === inf.id))
              .map(inf => (
                <Button key={inf.id} variant="secondary" size="sm" onClick={() => handleGenerateLink(inf.id)}>
                  <Link2 size={12} /> {inf.name}
                </Button>
              ))
            }
            {influencers.filter(inf => !links.find(l => l.influencerId === inf.id)).length === 0 && (
              <p className="text-sm text-slate-400">All influencers have affiliate links.</p>
            )}
          </div>
        </Card>

        {/* Pending Payouts Summary */}
        <Card>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Pending Payouts</h3>
          <div className="space-y-2">
            {links.filter(l => l.paymentStatus === 'Pending' && l.commission > 0).map(link => (
              <div key={link.id} className="flex items-center justify-between bg-amber-50 rounded-lg px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={link.influencerName} size="sm" />
                  <span className="text-sm font-medium text-slate-900">{link.influencerName}</span>
                </div>
                <span className="text-sm font-bold text-amber-700">₹{formatNum(link.commission)}</span>
              </div>
            ))}
            {links.filter(l => l.paymentStatus === 'Pending' && l.commission > 0).length === 0 && (
              <p className="text-sm text-slate-400">No pending payouts.</p>
            )}
          </div>
        </Card>
      </div>

      {/* Payment Modal */}
      <Modal isOpen={!!showPayment} onClose={() => setShowPayment(null)} title="Mark Payment as Paid">
        {showPayment && (
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-slate-500">Paying</p>
              <p className="text-lg font-bold text-slate-900">{showPayment.influencerName}</p>
              <p className="text-2xl font-bold text-violet-600 mt-1">₹{formatNum(showPayment.commission)}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">UPI Payment Reference</label>
              <input
                type="text"
                value={upiRef}
                onChange={e => setUpiRef(e.target.value)}
                placeholder="Enter UPI transaction ID..."
                className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowPayment(null)}>Cancel</Button>
              <Button onClick={() => handleMarkPaid(showPayment.id)}>
                <CheckCircle size={14} /> Confirm Payment
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
