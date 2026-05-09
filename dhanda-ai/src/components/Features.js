const features = [
  {
    icon: '✍️',
    title: 'AI Content Generation',
    description: 'Create engaging posts, ads, and blogs in seconds. Supports Hindi, English, and 20+ regional languages.',
    color: 'from-purple-500 to-violet-500',
    bg: 'bg-purple-50',
  },
  {
    icon: '📊',
    title: 'Smart Campaign Manager',
    description: 'Plan, schedule, and auto-optimize campaigns across Instagram, Facebook, WhatsApp, and Google.',
    color: 'from-blue-500 to-indigo-500',
    bg: 'bg-blue-50',
  },
  {
    icon: '🎯',
    title: 'Audience Targeting',
    description: 'AI identifies your ideal customers and targets them with laser precision for maximum ROI.',
    color: 'from-orange-500 to-rose-500',
    bg: 'bg-orange-50',
  },
  {
    icon: '📈',
    title: 'Real-Time Analytics',
    description: 'Track every rupee spent and earned. Get actionable insights with easy-to-read dashboards.',
    color: 'from-green-500 to-emerald-500',
    bg: 'bg-green-50',
  },
  {
    icon: '🤖',
    title: 'WhatsApp Automation',
    description: 'Auto-reply, drip campaigns, and AI chatbot for WhatsApp Business — hands-free lead nurturing.',
    color: 'from-teal-500 to-cyan-500',
    bg: 'bg-teal-50',
  },
  {
    icon: '🎨',
    title: 'Design Studio',
    description: 'Generate professional creatives with AI. No designer needed — just describe and create.',
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-50',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Features</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-3 mb-5">
            Everything Your Business Needs to{' '}
            <span className="gradient-text">Market Smarter</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From content creation to conversion tracking — Dhanda AI handles your entire marketing stack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group card hover:border-purple-200 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center text-2xl mb-5`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              <div className="mt-4 flex items-center text-purple-600 font-medium text-sm group-hover:gap-2 transition-all">
                Learn more
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
