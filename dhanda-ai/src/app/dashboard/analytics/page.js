const metrics = [
  { label: 'Total Impressions', value: '8.4M', change: '+32%', icon: '👁️' },
  { label: 'Click-Through Rate', value: '4.7%', change: '+0.8%', icon: '🖱️' },
  { label: 'Conversions', value: '12,450', change: '+28%', icon: '✅' },
  { label: 'Cost Per Click', value: '₹2.40', change: '-18%', icon: '💸' },
];

const platformData = [
  { platform: 'Instagram', spend: 35000, reach: '2.1M', clicks: 89400, conversions: 4200, roi: '380%', color: 'bg-pink-500' },
  { platform: 'Facebook', spend: 25000, reach: '1.4M', clicks: 52000, conversions: 2800, roi: '290%', color: 'bg-blue-600' },
  { platform: 'Google Ads', spend: 20000, reach: '980K', clicks: 67000, conversions: 3800, roi: '520%', color: 'bg-yellow-500' },
  { platform: 'WhatsApp', spend: 8000, reach: '450K', clicks: 38000, conversions: 1650, roi: '680%', color: 'bg-green-500' },
];

const topContent = [
  { title: 'Diwali Sale — 30% Off Everything!', platform: 'Instagram', reach: '890K', engagement: '8.4%', type: 'Reel' },
  { title: 'Customer Testimonial — Raj\'s Success Story', platform: 'Facebook', reach: '540K', engagement: '12.1%', type: 'Video' },
  { title: 'New Collection Arrival — Shop Now', platform: 'Instagram', reach: '420K', engagement: '6.8%', type: 'Carousel' },
  { title: 'Flash Sale — 24 Hours Only!', platform: 'WhatsApp', reach: '380K', engagement: '22.4%', type: 'Message' },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Analytics</h2>
          <p className="text-gray-500 text-sm">Performance insights across all your channels</p>
        </div>
        <div className="flex gap-2">
          {['7D', '30D', '90D', '1Y'].map((period) => (
            <button
              key={period}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                period === '30D' ? 'bg-purple-600 text-white' : 'bg-white text-gray-500 border border-gray-200 hover:border-purple-300'
              }`}
            >
              {period}
            </button>
          ))}
          <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-gray-500 border border-gray-200 hover:border-purple-300">
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xl">{m.icon}</span>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                m.change.startsWith('+') ? 'bg-green-100 text-green-600' : 'bg-green-100 text-green-600'
              }`}>
                {m.change}
              </span>
            </div>
            <p className="text-2xl font-black text-gray-900">{m.value}</p>
            <p className="text-xs text-gray-500 mt-1">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-900 mb-6">Performance by Platform</h3>
        <div className="space-y-4">
          {platformData.map((p) => {
            const maxSpend = Math.max(...platformData.map((d) => d.spend));
            const width = (p.spend / maxSpend) * 100;
            return (
              <div key={p.platform}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${p.color}`} />
                    <span className="text-sm font-semibold text-gray-700">{p.platform}</span>
                  </div>
                  <div className="flex gap-6 text-xs text-gray-500">
                    <span>Reach: <b className="text-gray-700">{p.reach}</b></span>
                    <span>Clicks: <b className="text-gray-700">{p.clicks.toLocaleString()}</b></span>
                    <span>Conv: <b className="text-gray-700">{p.conversions.toLocaleString()}</b></span>
                    <span>ROI: <b className="text-green-600">{p.roi}</b></span>
                    <span>Spend: <b className="text-gray-700">₹{p.spend.toLocaleString()}</b></span>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`${p.color} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Top Performing Content</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {['Content', 'Platform', 'Type', 'Reach', 'Engagement'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {topContent.map((c) => (
                <tr key={c.title} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 max-w-xs truncate">{c.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{c.platform}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full font-medium">{c.type}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{c.reach}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">{c.engagement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
