import { useState } from 'react';
import { Link2, Check, X, UserPlus, Trash2, Bell, Mail, MessageSquare } from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import { teamMembers } from '../data/mockData';

export default function Settings() {
  const [members, setMembers] = useState(teamMembers);
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Analyst' });
  const [showAddMember, setShowAddMember] = useState(false);
  const [connections, setConnections] = useState({
    meta: false,
    appsflyer: false,
  });
  const [appsflyerKey, setAppsflyerKey] = useState('');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    campaigns: true,
    messages: true,
    payments: false,
  });

  const handleAddMember = () => {
    if (!newMember.name || !newMember.email) return;
    setMembers(prev => [...prev, { ...newMember, id: prev.length + 1, avatar: null }]);
    setNewMember({ name: '', email: '', role: 'Analyst' });
    setShowAddMember(false);
  };

  const handleRemoveMember = (id) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div>
      <Topbar title="Settings" />
      <div className="p-6 space-y-6 max-w-4xl">
        {/* API Connections */}
        <Card>
          <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2"><Link2 size={16} /> API Connections</h3>
          <div className="space-y-4">
            {/* Meta */}
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">M</div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Meta (Facebook / Instagram)</p>
                  <p className="text-xs text-slate-500">Connect to use Creator Discovery & Marketing APIs</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={connections.meta ? 'success' : 'warning'}>
                  {connections.meta ? 'Connected' : 'Not Connected'}
                </Badge>
                <Button
                  size="sm"
                  variant={connections.meta ? 'secondary' : 'primary'}
                  onClick={() => setConnections(prev => ({ ...prev, meta: !prev.meta }))}
                >
                  {connections.meta ? <><X size={12} /> Disconnect</> : <><Check size={12} /> Connect with OAuth</>}
                </Button>
              </div>
            </div>

            {/* Appsflyer */}
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-sm">AF</div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Appsflyer</p>
                  <p className="text-xs text-slate-500">Attribution & deep linking for affiliate tracking</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={connections.appsflyer ? 'success' : 'warning'}>
                  {connections.appsflyer ? 'Connected' : 'Not Connected'}
                </Badge>
                {!connections.appsflyer ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={appsflyerKey}
                      onChange={e => setAppsflyerKey(e.target.value)}
                      placeholder="Enter API key..."
                      className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 w-48 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                    />
                    <Button size="sm" onClick={() => { if (appsflyerKey) setConnections(prev => ({ ...prev, appsflyer: true })); }}>
                      <Check size={12} /> Save
                    </Button>
                  </div>
                ) : (
                  <Button size="sm" variant="secondary" onClick={() => { setConnections(prev => ({ ...prev, appsflyer: false })); setAppsflyerKey(''); }}>
                    <X size={12} /> Disconnect
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Team Members */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900">Team Members</h3>
            <Button size="sm" onClick={() => setShowAddMember(!showAddMember)}>
              <UserPlus size={14} /> Add Member
            </Button>
          </div>

          {showAddMember && (
            <div className="flex gap-3 mb-4 p-3 bg-slate-50 rounded-lg">
              <input type="text" value={newMember.name} onChange={e => setNewMember({ ...newMember, name: e.target.value })} placeholder="Name" className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500" />
              <input type="email" value={newMember.email} onChange={e => setNewMember({ ...newMember, email: e.target.value })} placeholder="Email" className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500" />
              <select value={newMember.role} onChange={e => setNewMember({ ...newMember, role: e.target.value })} className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20">
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Analyst">Analyst</option>
              </select>
              <Button size="sm" onClick={handleAddMember}>Add</Button>
            </div>
          )}

          <div className="space-y-2">
            {members.map(member => (
              <div key={member.id} className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar name={member.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{member.name}</p>
                    <p className="text-xs text-slate-500">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={member.role === 'Admin' ? 'violet' : member.role === 'Manager' ? 'blue' : 'default'}>{member.role}</Badge>
                  {member.role !== 'Admin' && (
                    <button onClick={() => handleRemoveMember(member.id)} className="p-1.5 text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2"><Bell size={16} /> Notification Preferences</h3>
          <div className="space-y-3">
            {[
              { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email', icon: Mail },
              { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications', icon: Bell },
              { key: 'campaigns', label: 'Campaign Updates', desc: 'When campaign status changes', icon: MessageSquare },
              { key: 'messages', label: 'New Messages', desc: 'When influencers send messages', icon: MessageSquare },
              { key: 'payments', label: 'Payment Alerts', desc: 'Payment processing notifications', icon: Bell },
            ].map(({ key, label, desc, icon: Icon }) => (
              <div key={key} className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Icon size={16} className="text-slate-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{label}</p>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [key]: !prev[key] }))}
                  className={`relative w-10 h-5 rounded-full transition-colors ${notifications[key] ? 'bg-violet-500' : 'bg-slate-300'}`}
                >
                  <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${notifications[key] ? 'left-5.5' : 'left-0.5'}`} />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
