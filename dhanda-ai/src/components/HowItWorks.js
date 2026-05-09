const steps = [
  {
    step: '01',
    title: 'Connect Your Business',
    description: 'Link your social media accounts, website, and ad platforms. Setup takes under 5 minutes.',
    icon: '🔗',
  },
  {
    step: '02',
    title: 'AI Learns Your Brand',
    description: 'Our AI studies your tone, audience, and goals to create content that sounds like you.',
    icon: '🧠',
  },
  {
    step: '03',
    title: 'Launch Campaigns',
    description: 'Approve AI-generated content and campaigns, or let it run on autopilot.',
    icon: '🚀',
  },
  {
    step: '04',
    title: 'Watch Your Business Grow',
    description: 'Track results in real-time and let AI continuously optimize for better performance.',
    icon: '📈',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-br from-slate-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-3 mb-5">
            Get Started in{' '}
            <span className="gradient-text">4 Simple Steps</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            No technical skills needed. Dhanda AI is built for every Indian business owner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-purple-300 to-indigo-300" />

          {steps.map((step, index) => (
            <div key={step.step} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex flex-col items-center justify-center shadow-lg shadow-purple-500/25 mb-6">
                <span className="text-2xl">{step.icon}</span>
                <span className="text-purple-200 text-xs font-bold mt-0.5">{step.step}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Real Results</span>
              <h3 className="text-3xl font-black text-gray-900 mt-3 mb-5">
                Raj's Saree Shop Went from 500 to 50,000 Customers
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "I was spending 3 hours daily on WhatsApp and Facebook. Dhanda AI took over everything.
                My sales tripled in 2 months, and I only check the dashboard once a day now."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-rose-400 flex items-center justify-center text-white font-bold text-lg">
                  R
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Rajesh Sharma</p>
                  <p className="text-sm text-gray-500">Owner, Sharma Sarees — Surat, Gujarat</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Sales Growth', value: '3x', sub: 'in 2 months' },
                { label: 'Time Saved', value: '20hrs', sub: 'per week' },
                { label: 'New Customers', value: '49.5K', sub: 'acquired' },
                { label: 'Ad ROI', value: '840%', sub: 'return on spend' },
              ].map((metric) => (
                <div key={metric.label} className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-5 text-center">
                  <p className="text-3xl font-black gradient-text">{metric.value}</p>
                  <p className="text-sm font-semibold text-gray-700 mt-1">{metric.label}</p>
                  <p className="text-xs text-gray-500">{metric.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
