// ── KPI Data ──
export const kpiData = {
  totalInfluencers: 284,
  totalReach: 48200000,
  avgEngagementRate: 4.7,
  activeCampaigns: 12,
  pendingOutreach: 37,
  affiliateRevenue: 142500,
};

// ── Influencers ──
export const influencers = [
  { id: 1, name: 'Priya Sharma', handle: '@priyasharma', platform: 'Instagram', followers: 1250000, engagementRate: 5.2, category: 'Fashion & Lifestyle', location: 'Mumbai', avatar: null, status: 'Active', tier: 'Mega', lastActive: '2026-03-28', platforms: ['Instagram', 'YouTube'], upiId: 'priya****@upi', followersPerPlatform: { Instagram: 1250000, YouTube: 820000 }, cohort: 'Mega', recentPosts: 24, likes: 62000, comments: 3400, shares: 1800 },
  { id: 2, name: 'Arjun Mehta', handle: '@arjunmehta', platform: 'YouTube', followers: 3400000, engagementRate: 3.8, category: 'Tech & Gadgets', location: 'Bangalore', avatar: null, status: 'Active', tier: 'Mega', lastActive: '2026-03-27', platforms: ['YouTube', 'Instagram', 'Twitter'], upiId: 'arjun****@upi', followersPerPlatform: { YouTube: 3400000, Instagram: 890000, Twitter: 120000 }, cohort: 'Mega', recentPosts: 18, likes: 95000, comments: 7200, shares: 4100 },
  { id: 3, name: 'Sneha Patel', handle: '@snehapatel', platform: 'Instagram', followers: 450000, engagementRate: 6.1, category: 'Food & Travel', location: 'Delhi', avatar: null, status: 'Active', tier: 'Macro', lastActive: '2026-03-28', platforms: ['Instagram', 'TikTok'], upiId: 'sneha****@upi', followersPerPlatform: { Instagram: 450000, TikTok: 280000 }, cohort: 'Macro', recentPosts: 32, likes: 28000, comments: 2100, shares: 950 },
  { id: 4, name: 'Rahul Verma', handle: '@rahulverma', platform: 'TikTok', followers: 2100000, engagementRate: 7.3, category: 'Comedy & Entertainment', location: 'Hyderabad', avatar: null, status: 'Active', tier: 'Mega', lastActive: '2026-03-26', platforms: ['TikTok', 'Instagram', 'YouTube'], upiId: 'rahul****@upi', followersPerPlatform: { TikTok: 2100000, Instagram: 670000, YouTube: 340000 }, cohort: 'Mega', recentPosts: 45, likes: 120000, comments: 8900, shares: 12000 },
  { id: 5, name: 'Ananya Gupta', handle: '@ananyagupta', platform: 'Instagram', followers: 78000, engagementRate: 8.4, category: 'Fitness & Health', location: 'Pune', avatar: null, status: 'Active', tier: 'Micro', lastActive: '2026-03-28', platforms: ['Instagram'], upiId: 'ananya****@upi', followersPerPlatform: { Instagram: 78000 }, cohort: 'Micro', recentPosts: 28, likes: 6500, comments: 890, shares: 320 },
  { id: 6, name: 'Vikram Singh', handle: '@vikramsingh', platform: 'YouTube', followers: 920000, engagementRate: 4.5, category: 'Finance & Business', location: 'Chennai', avatar: null, status: 'Pending', tier: 'Macro', lastActive: '2026-03-25', platforms: ['YouTube', 'Instagram'], upiId: 'vikram****@upi', followersPerPlatform: { YouTube: 920000, Instagram: 310000 }, cohort: 'Macro', recentPosts: 12, likes: 41000, comments: 3200, shares: 1500 },
  { id: 7, name: 'Meera Krishnan', handle: '@meerak', platform: 'Instagram', followers: 5200, engagementRate: 12.1, category: 'Art & Design', location: 'Kochi', avatar: null, status: 'Active', tier: 'Nano', lastActive: '2026-03-28', platforms: ['Instagram'], upiId: 'meera****@upi', followersPerPlatform: { Instagram: 5200 }, cohort: 'Nano', recentPosts: 40, likes: 630, comments: 180, shares: 45 },
  { id: 8, name: 'Aditya Rao', handle: '@adityarao', platform: 'Facebook', followers: 340000, engagementRate: 3.2, category: 'News & Politics', location: 'Delhi', avatar: null, status: 'Inactive', tier: 'Macro', lastActive: '2026-02-15', platforms: ['Facebook', 'Instagram'], upiId: 'aditya****@upi', followersPerPlatform: { Facebook: 340000, Instagram: 120000 }, cohort: 'Macro', recentPosts: 8, likes: 11000, comments: 890, shares: 2300 },
  { id: 9, name: 'Kavya Nair', handle: '@kavyanair', platform: 'TikTok', followers: 890000, engagementRate: 9.6, category: 'Dance & Music', location: 'Mumbai', avatar: null, status: 'Active', tier: 'Macro', lastActive: '2026-03-28', platforms: ['TikTok', 'Instagram', 'YouTube'], upiId: 'kavya****@upi', followersPerPlatform: { TikTok: 890000, Instagram: 560000, YouTube: 210000 }, cohort: 'Macro', recentPosts: 52, likes: 85000, comments: 6700, shares: 9200 },
  { id: 10, name: 'Rohan Joshi', handle: '@rohanjoshi', platform: 'YouTube', followers: 4800000, engagementRate: 4.1, category: 'Comedy & Entertainment', location: 'Mumbai', avatar: null, status: 'Active', tier: 'Mega', lastActive: '2026-03-27', platforms: ['YouTube', 'Instagram', 'Twitter'], upiId: 'rohan****@upi', followersPerPlatform: { YouTube: 4800000, Instagram: 2100000, Twitter: 560000 }, cohort: 'Mega', recentPosts: 15, likes: 196000, comments: 14000, shares: 8500 },
  { id: 11, name: 'Deepika Iyer', handle: '@deepikaiyer', platform: 'Instagram', followers: 32000, engagementRate: 9.8, category: 'Parenting & Family', location: 'Bangalore', avatar: null, status: 'Active', tier: 'Micro', lastActive: '2026-03-27', platforms: ['Instagram', 'YouTube'], upiId: 'deepika****@upi', followersPerPlatform: { Instagram: 32000, YouTube: 8500 }, cohort: 'Micro', recentPosts: 22, likes: 3100, comments: 540, shares: 120 },
  { id: 12, name: 'Karan Kapoor', handle: '@karankapoor', platform: 'Instagram', followers: 1800000, engagementRate: 4.9, category: 'Fashion & Lifestyle', location: 'Delhi', avatar: null, status: 'Active', tier: 'Mega', lastActive: '2026-03-28', platforms: ['Instagram', 'YouTube', 'TikTok'], upiId: 'karan****@upi', followersPerPlatform: { Instagram: 1800000, YouTube: 620000, TikTok: 940000 }, cohort: 'Mega', recentPosts: 30, likes: 88000, comments: 5600, shares: 3200 },
];

// ── Discover results (unlinked influencers) ──
export const discoverInfluencers = [
  { id: 101, name: 'Zara Khan', handle: '@zarakhan', platform: 'Instagram', followers: 560000, engagementRate: 5.8, category: 'Beauty & Skincare', location: 'Mumbai' },
  { id: 102, name: 'Dev Patel', handle: '@devpatel_tech', platform: 'YouTube', followers: 1200000, engagementRate: 4.2, category: 'Tech & Gadgets', location: 'Bangalore' },
  { id: 103, name: 'Isha Malhotra', handle: '@ishamalhotra', platform: 'TikTok', followers: 2300000, engagementRate: 8.9, category: 'Dance & Music', location: 'Delhi' },
  { id: 104, name: 'Nikhil Bansal', handle: '@nikhilbansal', platform: 'Instagram', followers: 89000, engagementRate: 7.1, category: 'Fitness & Health', location: 'Jaipur' },
  { id: 105, name: 'Tanya Oberoi', handle: '@tanyaoberoi', platform: 'YouTube', followers: 430000, engagementRate: 5.5, category: 'Food & Travel', location: 'Goa' },
  { id: 106, name: 'Sameer Ahuja', handle: '@sameerahuja', platform: 'Facebook', followers: 180000, engagementRate: 3.9, category: 'Finance & Business', location: 'Pune' },
  { id: 107, name: 'Riya Sood', handle: '@riyasood', platform: 'Instagram', followers: 7200, engagementRate: 11.3, category: 'Art & Design', location: 'Chandigarh' },
  { id: 108, name: 'Aman Trivedi', handle: '@amantrivedi', platform: 'TikTok', followers: 670000, engagementRate: 6.7, category: 'Comedy & Entertainment', location: 'Lucknow' },
  { id: 109, name: 'Pooja Reddy', handle: '@poojareddy', platform: 'Instagram', followers: 1500000, engagementRate: 4.4, category: 'Fashion & Lifestyle', location: 'Hyderabad' },
  { id: 110, name: 'Varun Dhawan', handle: '@varunfit', platform: 'YouTube', followers: 310000, engagementRate: 6.2, category: 'Fitness & Health', location: 'Mumbai' },
  { id: 111, name: 'Nisha Agarwal', handle: '@nishaagarwal', platform: 'Instagram', followers: 42000, engagementRate: 8.8, category: 'Parenting & Family', location: 'Kolkata' },
  { id: 112, name: 'Siddharth Roy', handle: '@sidroy', platform: 'YouTube', followers: 5600000, engagementRate: 3.6, category: 'Tech & Gadgets', location: 'Chennai' },
  { id: 113, name: 'Aishwarya Menon', handle: '@aishmenon', platform: 'TikTok', followers: 940000, engagementRate: 10.2, category: 'Beauty & Skincare', location: 'Kochi' },
  { id: 114, name: 'Raj Malhotra', handle: '@rajmalhotra', platform: 'Facebook', followers: 260000, engagementRate: 4.1, category: 'News & Politics', location: 'Delhi' },
  { id: 115, name: 'Simran Kaur', handle: '@simrankaur', platform: 'Instagram', followers: 3200, engagementRate: 14.5, category: 'Food & Travel', location: 'Amritsar' },
  { id: 116, name: 'Abhishek Nair', handle: '@abhisheknair', platform: 'YouTube', followers: 780000, engagementRate: 5.1, category: 'Finance & Business', location: 'Bangalore' },
];

// ── Campaigns ──
export const campaigns = [
  { id: 1, name: 'Summer Fashion Drop 2026', brand: 'StyleCraft India', startDate: '2026-03-01', endDate: '2026-04-30', influencerIds: [1, 3, 9, 12], budget: 850000, status: 'Active', description: 'Promote the new summer collection across Instagram and TikTok with lifestyle content.', deliverables: '3 Reels, 2 Stories, 1 YouTube Short per influencer', targetPlatforms: ['Instagram', 'TikTok'] },
  { id: 2, name: 'Tech Review Series', brand: 'GadgetZone', startDate: '2026-02-15', endDate: '2026-03-31', influencerIds: [2, 10], budget: 500000, status: 'Active', description: 'In-depth product review videos for the new smartphone lineup.', deliverables: '2 long-form YouTube videos, 4 Instagram Stories per influencer', targetPlatforms: ['YouTube', 'Instagram'] },
  { id: 3, name: 'Wellness Challenge Q1', brand: 'FitLife Pro', startDate: '2026-01-10', endDate: '2026-02-28', influencerIds: [5, 11], budget: 200000, status: 'Completed', description: '30-day fitness challenge with daily content updates.', deliverables: '30 Stories, 4 Reels, 1 IGTV per influencer', targetPlatforms: ['Instagram'] },
  { id: 4, name: 'Comedy Shorts Campaign', brand: 'LaughBox App', startDate: '2026-04-01', endDate: '2026-05-15', influencerIds: [4, 10], budget: 650000, status: 'Draft', description: 'Create viral comedy shorts promoting the new app features.', deliverables: '5 TikToks, 3 YouTube Shorts per influencer', targetPlatforms: ['TikTok', 'YouTube'] },
  { id: 5, name: 'Food Fest Promotion', brand: 'Zomato', startDate: '2026-03-15', endDate: '2026-04-15', influencerIds: [3, 5], budget: 300000, status: 'Active', description: 'Promote the upcoming food festival across metro cities.', deliverables: '2 Reels, 5 Stories, 1 Blog post per influencer', targetPlatforms: ['Instagram', 'YouTube'] },
  { id: 6, name: 'Investment App Launch', brand: 'WealthEasy', startDate: '2026-04-10', endDate: '2026-05-30', influencerIds: [6], budget: 400000, status: 'Draft', description: 'Educational content around personal finance and the new app.', deliverables: '3 YouTube videos, 6 Instagram carousels', targetPlatforms: ['YouTube', 'Instagram'] },
];

// ── Campaign post statuses ──
export const campaignPosts = [
  { campaignId: 1, influencerId: 1, postType: 'Reel', status: 'Approved', submittedDate: '2026-03-10', paymentStatus: 'Paid' },
  { campaignId: 1, influencerId: 1, postType: 'Story', status: 'Submitted', submittedDate: '2026-03-20', paymentStatus: 'Pending' },
  { campaignId: 1, influencerId: 3, postType: 'Reel', status: 'Pending', submittedDate: null, paymentStatus: 'Pending' },
  { campaignId: 1, influencerId: 9, postType: 'Reel', status: 'Approved', submittedDate: '2026-03-15', paymentStatus: 'Paid' },
  { campaignId: 1, influencerId: 12, postType: 'Reel', status: 'Submitted', submittedDate: '2026-03-22', paymentStatus: 'Pending' },
  { campaignId: 2, influencerId: 2, postType: 'YouTube Video', status: 'Approved', submittedDate: '2026-03-05', paymentStatus: 'Paid' },
  { campaignId: 2, influencerId: 10, postType: 'YouTube Video', status: 'Submitted', submittedDate: '2026-03-18', paymentStatus: 'Pending' },
  { campaignId: 5, influencerId: 3, postType: 'Reel', status: 'Pending', submittedDate: null, paymentStatus: 'Pending' },
  { campaignId: 5, influencerId: 5, postType: 'Story', status: 'Submitted', submittedDate: '2026-03-25', paymentStatus: 'Pending' },
];

// ── Messages ──
export const conversations = [
  { id: 1, influencerId: 1, messages: [
    { sender: 'team', text: 'Hi Priya! We loved your recent fashion content. Would you be interested in our Summer Collection campaign?', timestamp: '2026-03-25T10:30:00' },
    { sender: 'influencer', text: 'Hi! Thank you so much. I\'d love to hear more about it!', timestamp: '2026-03-25T11:15:00' },
    { sender: 'team', text: 'Great! It\'s a 2-month campaign with StyleCraft India. Budget is ₹2L per influencer for 3 Reels and 2 Stories.', timestamp: '2026-03-25T11:20:00' },
    { sender: 'influencer', text: 'That sounds perfect. Let me check my schedule and get back to you by tomorrow.', timestamp: '2026-03-25T12:00:00' },
    { sender: 'influencer', text: 'I\'m in! When do we start?', timestamp: '2026-03-26T09:00:00' },
  ]},
  { id: 2, influencerId: 2, messages: [
    { sender: 'team', text: 'Hey Arjun, GadgetZone wants you for their smartphone review series. Interested?', timestamp: '2026-03-20T14:00:00' },
    { sender: 'influencer', text: 'Definitely! What\'s the timeline?', timestamp: '2026-03-20T15:30:00' },
    { sender: 'team', text: 'They need 2 videos by end of March. ₹2.5L total budget.', timestamp: '2026-03-20T15:35:00' },
    { sender: 'influencer', text: 'Works for me. Send over the brief!', timestamp: '2026-03-20T16:00:00' },
  ]},
  { id: 3, influencerId: 4, messages: [
    { sender: 'team', text: 'Rahul, LaughBox App wants to collaborate on comedy shorts. Your style is exactly what they\'re looking for!', timestamp: '2026-03-22T09:00:00' },
    { sender: 'influencer', text: 'Haha awesome! Tell me more 😄', timestamp: '2026-03-22T10:00:00' },
  ]},
  { id: 4, influencerId: 9, messages: [
    { sender: 'team', text: 'Hi Kavya! Your dance reels have been amazing. We have a campaign opportunity.', timestamp: '2026-03-24T11:00:00' },
    { sender: 'influencer', text: 'Thank you! What kind of campaign?', timestamp: '2026-03-24T12:30:00' },
    { sender: 'team', text: 'StyleCraft Summer Drop - fashion x dance content. ₹1.5L for 3 reels.', timestamp: '2026-03-24T12:35:00' },
  ]},
  { id: 5, influencerId: 5, messages: [
    { sender: 'team', text: 'Ananya, the Wellness Challenge campaign wrapped up. Amazing work! Here\'s your performance summary.', timestamp: '2026-03-01T10:00:00' },
    { sender: 'influencer', text: 'Thank you! It was a great experience. Looking forward to more collaborations!', timestamp: '2026-03-01T11:00:00' },
  ]},
];

// ── Recent Activity ──
export const recentActivity = [
  { id: 1, type: 'linked', message: 'Priya Sharma linked her Instagram account', time: '2 hours ago', icon: 'link' },
  { id: 2, type: 'post', message: 'Arjun Mehta submitted a new video for Tech Review Series', time: '4 hours ago', icon: 'video' },
  { id: 3, type: 'message', message: 'New message from Kavya Nair regarding Summer campaign', time: '5 hours ago', icon: 'message' },
  { id: 4, type: 'campaign', message: 'Wellness Challenge Q1 campaign marked as completed', time: '1 day ago', icon: 'check' },
  { id: 5, type: 'payment', message: 'Payment of ₹2,00,000 processed for Rohan Joshi', time: '1 day ago', icon: 'dollar' },
  { id: 6, type: 'linked', message: 'Meera Krishnan linked her Instagram account', time: '2 days ago', icon: 'link' },
  { id: 7, type: 'post', message: 'Sneha Patel submitted content for Food Fest Promotion', time: '2 days ago', icon: 'image' },
  { id: 8, type: 'campaign', message: 'Comedy Shorts Campaign created as draft', time: '3 days ago', icon: 'plus' },
];

// ── Analytics mock data ──
export const reachOverTime = [
  { month: 'Oct', reach: 28000000 },
  { month: 'Nov', reach: 32000000 },
  { month: 'Dec', reach: 35000000 },
  { month: 'Jan', reach: 38000000 },
  { month: 'Feb', reach: 42000000 },
  { month: 'Mar', reach: 48200000 },
];

export const engagementByPlatform = [
  { platform: 'Instagram', rate: 5.4, posts: 142 },
  { platform: 'YouTube', rate: 4.1, posts: 48 },
  { platform: 'TikTok', rate: 8.2, posts: 97 },
  { platform: 'Facebook', rate: 3.2, posts: 24 },
];

export const contentPerformance = [
  { month: 'Oct', submitted: 45, approved: 38, live: 35 },
  { month: 'Nov', submitted: 52, approved: 46, live: 42 },
  { month: 'Dec', submitted: 48, approved: 41, live: 39 },
  { month: 'Jan', submitted: 61, approved: 55, live: 50 },
  { month: 'Feb', submitted: 58, approved: 52, live: 48 },
  { month: 'Mar', submitted: 67, approved: 58, live: 52 },
];

export const affiliateData = [
  { month: 'Oct', clicks: 12000, conversions: 340 },
  { month: 'Nov', clicks: 15000, conversions: 420 },
  { month: 'Dec', clicks: 18000, conversions: 510 },
  { month: 'Jan', clicks: 22000, conversions: 620 },
  { month: 'Feb', clicks: 25000, conversions: 710 },
  { month: 'Mar', clicks: 31000, conversions: 890 },
];

// ── Affiliate Program ──
export const affiliateLinks = [
  { id: 1, influencerId: 1, influencerName: 'Priya Sharma', link: 'https://brand.link/priya-sc2026', clicks: 8400, conversions: 234, commission: 46800, paymentStatus: 'Paid' },
  { id: 2, influencerId: 2, influencerName: 'Arjun Mehta', link: 'https://brand.link/arjun-gz2026', clicks: 12300, conversions: 312, commission: 62400, paymentStatus: 'Paid' },
  { id: 3, influencerId: 4, influencerName: 'Rahul Verma', link: 'https://brand.link/rahul-lb2026', clicks: 6700, conversions: 189, commission: 18900, paymentStatus: 'Pending' },
  { id: 4, influencerId: 9, influencerName: 'Kavya Nair', link: 'https://brand.link/kavya-sc2026', clicks: 5200, conversions: 145, commission: 14500, paymentStatus: 'Pending' },
  { id: 5, influencerId: 10, influencerName: 'Rohan Joshi', link: 'https://brand.link/rohan-gz2026', clicks: 9800, conversions: 278, commission: 55600, paymentStatus: 'Paid' },
  { id: 6, influencerId: 3, influencerName: 'Sneha Patel', link: 'https://brand.link/sneha-zm2026', clicks: 3100, conversions: 87, commission: 8700, paymentStatus: 'Pending' },
  { id: 7, influencerId: 12, influencerName: 'Karan Kapoor', link: 'https://brand.link/karan-sc2026', clicks: 7600, conversions: 198, commission: 19800, paymentStatus: 'Paid' },
];

// ── Team Members ──
export const teamMembers = [
  { id: 1, name: 'Sahil Kumar', email: 'sahil@company.com', role: 'Admin', avatar: null },
  { id: 2, name: 'Neha Singh', email: 'neha@company.com', role: 'Manager', avatar: null },
  { id: 3, name: 'Amit Jain', email: 'amit@company.com', role: 'Analyst', avatar: null },
];

// ── Campaign history for influencer profiles ──
export const campaignHistory = [
  { campaignName: 'Summer Fashion Drop 2026', brand: 'StyleCraft India', date: '2026-03', earnings: 200000, postsDelivered: 5 },
  { campaignName: 'Wellness Challenge Q1', brand: 'FitLife Pro', date: '2026-01', earnings: 100000, postsDelivered: 35 },
  { campaignName: 'Holiday Special 2025', brand: 'StyleCraft India', date: '2025-12', earnings: 150000, postsDelivered: 4 },
];

// ── Follower Growth (mock chart data) ──
export const followerGrowth = [
  { month: 'Oct', followers: 1100000 },
  { month: 'Nov', followers: 1140000 },
  { month: 'Dec', followers: 1180000 },
  { month: 'Jan', followers: 1200000 },
  { month: 'Feb', followers: 1220000 },
  { month: 'Mar', followers: 1250000 },
];

// ── Categories ──
export const categories = [
  'Fashion & Lifestyle', 'Tech & Gadgets', 'Food & Travel', 'Comedy & Entertainment',
  'Fitness & Health', 'Finance & Business', 'Art & Design', 'News & Politics',
  'Parenting & Family', 'Dance & Music', 'Beauty & Skincare', 'Education',
];

// ── Platforms ──
export const platforms = ['Instagram', 'YouTube', 'TikTok', 'Facebook', 'Twitter'];

// ── Locations ──
export const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Jaipur', 'Kochi', 'Goa', 'Lucknow', 'Chandigarh', 'Amritsar'];
