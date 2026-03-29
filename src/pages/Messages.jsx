import { useState } from 'react';
import { Send, Plus, Users } from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import Card from '../components/ui/Card';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { conversations, influencers } from '../data/mockData';

export default function Messages() {
  const [activeConv, setActiveConv] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(() => {
    const map = {};
    conversations.forEach(c => { map[c.id] = [...c.messages]; });
    return map;
  });
  const [showBulk, setShowBulk] = useState(false);
  const [bulkSelected, setBulkSelected] = useState([]);
  const [bulkMessage, setBulkMessage] = useState('');

  const getInfluencer = (id) => influencers.find(i => i.id === id);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages(prev => ({
      ...prev,
      [activeConv.id]: [...(prev[activeConv.id] || []), { sender: 'team', text: newMessage, timestamp: new Date().toISOString() }]
    }));
    setNewMessage('');
  };

  const handleBulkSend = () => {
    setShowBulk(false);
    setBulkSelected([]);
    setBulkMessage('');
  };

  const previewBulk = (infId) => {
    const inf = getInfluencer(infId);
    if (!inf) return bulkMessage;
    return bulkMessage.replace(/\{\{name\}\}/g, inf.name).replace(/\{\{platform\}\}/g, inf.platform);
  };

  return (
    <div>
      <Topbar title="Messages" />
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-slate-500">{conversations.length} conversations</p>
          <Button onClick={() => setShowBulk(true)}><Plus size={16} /> New Bulk Message</Button>
        </div>

        <Card padding={false} className="flex h-[calc(100vh-180px)]">
          {/* Left Panel - Conversation List */}
          <div className="w-80 border-r border-slate-200 flex flex-col shrink-0">
            <div className="p-3 border-b border-slate-100">
              <input type="text" placeholder="Search conversations..." className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500" />
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map(conv => {
                const inf = getInfluencer(conv.influencerId);
                const lastMsg = (messages[conv.id] || conv.messages).slice(-1)[0];
                return (
                  <div
                    key={conv.id}
                    onClick={() => setActiveConv(conv)}
                    className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${activeConv?.id === conv.id ? 'bg-violet-50 border-r-2 border-violet-500' : 'hover:bg-slate-50'}`}
                  >
                    <Avatar name={inf?.name || ''} size="md" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{inf?.name}</p>
                      <p className="text-xs text-slate-500 truncate">{lastMsg?.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel - Chat */}
          <div className="flex-1 flex flex-col">
            {activeConv ? (
              <>
                {/* Chat Header */}
                <div className="px-6 py-3 border-b border-slate-200 flex items-center gap-3">
                  <Avatar name={getInfluencer(activeConv.influencerId)?.name || ''} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{getInfluencer(activeConv.influencerId)?.name}</p>
                    <p className="text-xs text-slate-500">{getInfluencer(activeConv.influencerId)?.handle}</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {(messages[activeConv.id] || activeConv.messages).map((msg, i) => (
                    <div key={i} className={`flex ${msg.sender === 'team' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${msg.sender === 'team' ? 'bg-violet-500 text-white rounded-br-md' : 'bg-slate-100 text-slate-800 rounded-bl-md'}`}>
                        {msg.text}
                        <p className={`text-[10px] mt-1 ${msg.sender === 'team' ? 'text-violet-200' : 'text-slate-400'}`}>
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="px-6 py-3 border-t border-slate-200">
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={e => setNewMessage(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()}
                      placeholder="Type a message..."
                      className="flex-1 text-sm border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                    />
                    <Button onClick={handleSend}><Send size={16} /></Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-400">
                <p>Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Bulk Message Modal */}
      <Modal isOpen={showBulk} onClose={() => setShowBulk(false)} title="Bulk Message" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Select Influencers</label>
            <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-lg p-2 space-y-1">
              {influencers.map(inf => (
                <label key={inf.id} className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" checked={bulkSelected.includes(inf.id)} onChange={() => setBulkSelected(prev => prev.includes(inf.id) ? prev.filter(x => x !== inf.id) : [...prev, inf.id])} className="accent-violet-500" />
                  <Avatar name={inf.name} size="xs" />
                  <span className="text-sm text-slate-700">{inf.name}</span>
                  <span className="text-xs text-slate-400 ml-auto">{inf.platform}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Message Template
              <span className="text-xs text-slate-400 ml-2">Use {'{{name}}'} and {'{{platform}}'} as variables</span>
            </label>
            <textarea
              value={bulkMessage}
              onChange={e => setBulkMessage(e.target.value)}
              placeholder="Hi {{name}}, we'd love to collaborate with you on {{platform}}..."
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 resize-none"
            />
          </div>
          {bulkSelected.length > 0 && bulkMessage && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Preview</label>
              <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-700">
                <p className="text-xs text-slate-400 mb-1">To: {getInfluencer(bulkSelected[0])?.name}</p>
                {previewBulk(bulkSelected[0])}
              </div>
            </div>
          )}
          <div className="flex justify-between items-center pt-2">
            <p className="text-xs text-slate-400">Will be sent via Meta Marketing API</p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setShowBulk(false)}>Cancel</Button>
              <Button onClick={handleBulkSend} disabled={!bulkSelected.length || !bulkMessage}>
                <Send size={14} /> Send to {bulkSelected.length} influencers
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
