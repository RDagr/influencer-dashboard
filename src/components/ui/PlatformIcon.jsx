const iconConfig = {
  Instagram: { label: 'IG', bg: 'bg-gradient-to-br from-purple-500 to-pink-500', text: 'text-white' },
  YouTube: { label: 'YT', bg: 'bg-red-500', text: 'text-white' },
  TikTok: { label: 'TT', bg: 'bg-black', text: 'text-white' },
  Facebook: { label: 'FB', bg: 'bg-blue-600', text: 'text-white' },
  Twitter: { label: 'X', bg: 'bg-slate-900', text: 'text-white' },
};

export default function PlatformIcon({ platform, size = 16 }) {
  const config = iconConfig[platform];
  if (!config) return null;
  const dim = size === 14 ? 'w-5 h-5 text-[8px]' : 'w-6 h-6 text-[9px]';
  return (
    <span className={`inline-flex items-center justify-center rounded-full font-bold ${dim} ${config.bg} ${config.text}`} title={platform}>
      {config.label}
    </span>
  );
}
