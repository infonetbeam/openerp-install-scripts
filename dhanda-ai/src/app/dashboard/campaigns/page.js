'use client';
import { useState } from 'react';

const campaigns = [
  { id: 1, name: 'Diwali Sale 2024', platform: 'Instagram + Facebook', status: 'Active', reach: '1.2M', budget: 25000, spent: 18500, roi: '380%', startDate: '15 Oct', endDate: '30 Oct' },
  { id: 2, name: 'New Product Launch', platform: 'WhatsApp + Google', status: 'Active', reach: '450K', budget: 15000, spent: 12000, roi: '520%', startDate: '1 Nov', endDate: '15 Nov' },
  { id: 3, name: 'Winter Collection', platform: 'Instagram', status: 'Scheduled', reach: '—', budget: 10000, spent: 0, roi: '—', startDate: '20 Nov', endDate: '5 Dec' },
  { id: 4, name: 'Customer Re-engagement', platform: 'Email + WhatsApp', status: 'Completed', reach: '89K', budget: 5000, spent: 5000, roi: '210%', startDate: '1 Oct', endDate: '10 Oct' },
  { id: 5, name: 'Brand Awareness Push', platform: 'YouTube + Instagram', status: 'Completed', reach: '2.1M', budget: 50000, spent: 48000, roi: '155%', startDate: '1 Sep', endDate: '30 Sep' },
];

const statusColors = {
  Active: 'bg-green-100 text-green-700',
  Scheduled: 'bg-blue-100 text-blue-700',
  Completed: 'bg-gray-100 text-gray-600',
  Paused: 'bg-yellow-100 text-yellow-700',
};

export default function CampaignsPage() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Active', 'Scheduled', 'Completed'];

  const filtered = filter === 'All' ? campaigns : campaigns.filter((c) => c.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Campaigns</h2>
          <p className="text-gray-500 text-sm">Manage and monitor all your marketing campaigns</p>
        </div>
        <button className="btn-primary text-sm py-2.5 px-5">
          + Create Campaign
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Active Campaigns', value: '2', icon: '🚀', color: 'from-green-500 to-emerald-500' },
          { label: 'Total Budget Spent', value: '₹83,500', icon: '💸', color: 'from-blue-500 to-indigo-500' },
          { label: 'Average ROI', value: '353%', icon: '📈', color: 'from-purple-500 to-violet-500' },
        ].map((m) => (
          <div key={m.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <span className="text-2xl">{m.icon}</span>
            <p className="text-2xl font-black text-gray-900 mt-2">{m.value}</p>
            <p className="text-sm text-gray-500">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-6 border-b border-gray-100 flex items-center gap-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                filter === f
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {['Campaign Name', 'Platform', 'Status', 'Reach', 'Budget', 'Spent', 'ROI', 'Duration'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors cursor-pointer">
                  <td className="px-6 py-4 font-semibold text-gray-900 text-sm">{c.name}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{c.platform}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[c.status]}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{c.reach}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">₹{c.budget.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">₹{c.spent.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">{c.roi}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{c.startDate} – {c.endDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
