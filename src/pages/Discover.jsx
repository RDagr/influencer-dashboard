import { useState, useMemo } from 'react';
import { Search, Filter, UserPlus, MessageSquare, Megaphone, ChevronLeft, ChevronRight } from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import PlatformIcon from '../components/ui/PlatformIcon';
import { discoverInfluencers, categories, platforms, locations } from '../data/mockData';

const formatNum = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
};

const ITEMS_PER_PAGE = 8;

export default function Discover() {
  const [search, setSearch] = useState('');
  const [platform, setPlatform] = useState('');
  const [followerRange, setFollowerRange] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [selected, setSelected] = useState(new Set());
  const [page, setPage] = useState(1);
  const [invited, setInvited] = useState(new Set());

  const filtered = useMemo(() => {
    return discoverInfluencers.filter(inf => {
      if (search && !inf.name.toLowerCase().includes(search.toLowerCase()) && !inf.handle.toLowerCase().includes(search.toLowerCase())) return false;
      if (platform && inf.platform !== platform) return false;
      if (category && inf.category !== category) return false;
      if (location && inf.location !== location) return false;
      if (followerRange) {
        const [min, max] = followerRange.split('-').map(Number);
        if (inf.followers < min || (max && inf.followers > max)) return false;
      }
      return true;
    });
  }, [search, platform, followerRange, category, location]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const toggleSelect = (id) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div>
      <Topbar title="Discover Influencers" />
      <div className="p-6 space-y-6">
        {/* Search & Filters */}
        <Card>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search influencers by name or handle..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                />
              </div>
              <Filter size={16} className="text-slate-400" />
            </div>
            <div className="flex flex-wrap gap-3">
              <select value={platform} onChange={e => { setPlatform(e.target.value); setPage(1); }} className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20">
                <option value="">All Platforms</option>
                {platforms.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              <select value={followerRange} onChange={e => { setFollowerRange(e.target.value); setPage(1); }} className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20">
                <option value="">All Followers</option>
                <option value="1000-10000">1K - 10K</option>
                <option value="10000-100000">10K - 100K</option>
                <option value="100000-1000000">100K - 1M</option>
                <option value="1000000-">1M+</option>
              </select>
              <select value={category} onChange={e => { setCategory(e.target.value); setPage(1); }} className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20">
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={location} onChange={e => { setLocation(e.target.value); setPage(1); }} className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20">
                <option value="">All Locations</option>
                {locations.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
        </Card>

        {/* Bulk Actions */}
        {selected.size > 0 && (
          <div className="flex items-center gap-3 bg-violet-50 border border-violet-200 rounded-lg px-4 py-3">
            <span className="text-sm font-medium text-violet-700">{selected.size} selected</span>
            <Button size="sm"><MessageSquare size={14} /> Message Selected</Button>
            <Button size="sm" variant="secondary"><Megaphone size={14} /> Add to Campaign</Button>
          </div>
        )}

        {/* Results Grid */}
        {paginated.length === 0 ? (
          <Card className="text-center py-12">
            <Search size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 font-medium">No influencers found</p>
            <p className="text-sm text-slate-400 mt-1">Try adjusting your filters</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {paginated.map(inf => (
              <Card key={inf.id} className="hover:shadow-md transition-shadow relative">
                <input
                  type="checkbox"
                  checked={selected.has(inf.id)}
                  onChange={() => toggleSelect(inf.id)}
                  className="absolute top-4 right-4 w-4 h-4 accent-violet-500"
                />
                <div className="flex flex-col items-center text-center">
                  <Avatar name={inf.name} size="xl" />
                  <h3 className="font-semibold text-slate-900 mt-3">{inf.name}</h3>
                  <p className="text-sm text-slate-500">{inf.handle}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <PlatformIcon platform={inf.platform} size={14} />
                    <span className="text-xs text-slate-500">{inf.platform}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <div>
                      <p className="text-lg font-bold text-slate-900">{formatNum(inf.followers)}</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Followers</p>
                    </div>
                    <div className="w-px h-8 bg-slate-200" />
                    <div>
                      <p className="text-lg font-bold text-slate-900">{inf.engagementRate}%</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Eng. Rate</p>
                    </div>
                  </div>
                  <Badge variant="violet" className="mt-3">{inf.category}</Badge>
                  <p className="text-xs text-slate-400 mt-1">{inf.location}</p>
                  <Button
                    size="sm"
                    className="mt-4 w-full"
                    variant={invited.has(inf.id) ? 'secondary' : 'primary'}
                    onClick={() => setInvited(prev => new Set(prev).add(inf.id))}
                    disabled={invited.has(inf.id)}
                  >
                    <UserPlus size={14} />
                    {invited.has(inf.id) ? 'Invited' : 'Invite to Dashboard'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
              <ChevronLeft size={14} />
            </Button>
            {Array.from({ length: totalPages }, (_, i) => (
              <Button key={i + 1} variant={page === i + 1 ? 'primary' : 'secondary'} size="sm" onClick={() => setPage(i + 1)}>
                {i + 1}
              </Button>
            ))}
            <Button variant="secondary" size="sm" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
              <ChevronRight size={14} />
            </Button>
          </div>
        )}

        <p className="text-xs text-slate-400 text-center">
          Future integration: Meta Creator Discovery API & Instagram Creator Marketplace API
        </p>
      </div>
    </div>
  );
}
