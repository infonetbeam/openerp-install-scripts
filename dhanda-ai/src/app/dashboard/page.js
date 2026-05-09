import StatsCard from '@/components/dashboard/StatsCard';
import Link from 'next/link';

const stats = [
  { label: 'Total Reach', value: '2.4M', change: '+23%', icon: '👥' },
  { label: 'Active Campaigns', value: '18', change: '+5', icon: '🚀' },
  { label: 'Content Published', value: '342', change: '+67', icon: '📝' },
  { label: 'Revenue Generated', value: '₹4.2L', change: '+41%', icon: '💰' },
];

const recentCampaigns = [
  { name: 'Diwali Sale 2024', platform: 'Instagram + Facebook', status: 'Active', reach: '1.2M', budget: '₹25,000', roi: '380%' },
  { name: 'New Product Launch', platform: 'WhatsApp + Google', status: 'Active', reach: '450K', budget: '₹15,000', roi: '520%' },
  { name: 'Winter Collection', platform: 'Instagram', status: 'Scheduled', reach: '—', budget: '₹10,000', roi: '—' },
  { name: 'Customer Re-engagement', platform: 'Email + WhatsApp', status: 'Completed', reach: '89K', budget: '₹5,000', roi: '210%' },
];

const aiSuggestions = [
  { icon: '🎯', title: 'Peak Engagement Window', desc: 'Post today between 7–9 PM for 2x reach on Instagram', action: 'Schedule Now' },
  { icon: '📊', title: 'Budget Reallocation', desc: 'Shift ₹5,000 from Facebook to Instagram — 40% better ROI', action: 'Apply' },
  { icon: '✍️', title: 'Content Opportunity', desc: 'Trending topic: "AI in Small Business" — create post now', action: 'Generate' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black text-gray-900 mb-1">Good morning, Rajesh! 👋</h2>
        <p className="text-gray-500">Here's what's happening with your marketing today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatsCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Recent Campaigns</h3>
            <Link href="/dashboard/campaigns" className="text-sm text-purple-600 hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Campaign', 'Platform', 'Status', 'Reach', 'Budget', 'ROI'].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentCampaigns.map((c) => (
                  <tr key={c.name} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 text-sm">{c.name}</td>
                    <td className="px-6 py-4 text-xs text-gray-500">{c.platform}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        c.status === 'Active' ? 'bg-green-100 text-green-600' :
                        c.status === 'Scheduled' ? 'bg-blue-100 text-blue-600' :
                        'bg-gray-100 text-gray-500'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{c.reach}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{c.budget}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-green-600">{c.roi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">AI Suggestions</h3>
            <p className="text-xs text-gray-400 mt-0.5">Personalized for your business</p>
          </div>
          <div className="p-4 space-y-3">
            {aiSuggestions.map((s) => (
              <div key={s.title} className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-100">
                <div className="flex items-start gap-3">
                  <span className="text-xl">{s.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm">{s.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{s.desc}</p>
                    <button className="mt-2 text-xs text-purple-600 font-semibold hover:underline">
                      {s.action} →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-gray-900">AI Content Generator</h3>
            <p className="text-sm text-gray-500">Generate marketing content in seconds</p>
          </div>
          <Link href="/dashboard/content" className="btn-primary text-sm py-2 px-4">
            Open Generator
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['Instagram Post', 'WhatsApp Message', 'Facebook Ad', 'Google Ad'].map((type) => (
            <div key={type} className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-purple-400 hover:bg-purple-50 cursor-pointer transition-all group">
              <p className="text-2xl mb-2">{type === 'Instagram Post' ? '📸' : type === 'WhatsApp Message' ? '💬' : type === 'Facebook Ad' ? '📢' : '🔍'}</p>
              <p className="text-sm font-medium text-gray-700 group-hover:text-purple-700">{type}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
