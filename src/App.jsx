import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Discover from './pages/Discover';
import MyInfluencers from './pages/MyInfluencers';
import Campaigns from './pages/Campaigns';
import Messages from './pages/Messages';
import Analytics from './pages/Analytics';
import Affiliate from './pages/Affiliate';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/my-influencers" element={<MyInfluencers />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/affiliate" element={<Affiliate />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
