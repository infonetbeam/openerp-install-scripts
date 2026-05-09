import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 pt-16">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-purple-200/40 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-indigo-200/40 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-purple-100/30 to-indigo-100/30 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          Now with GPT-4 Powered Content Generation
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 animate-slide-up leading-tight">
          Grow Your{' '}
          <span className="gradient-text">Business</span>
          <br />
          with AI Marketing
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto animate-fade-in leading-relaxed">
          Dhanda AI automates your marketing — from content creation to campaign management.
          Save 80% of your time and 10x your reach.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in mb-16">
          <Link href="/signup" className="btn-primary text-base px-8 py-4">
            Start Free — No Credit Card Needed
          </Link>
          <a href="#how-it-works" className="btn-secondary text-base px-8 py-4">
            See How It Works
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
          {['10,000+ Businesses', '50M+ Content Pieces', '4.9/5 Rating', '99.9% Uptime'].map((stat) => (
            <div key={stat} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {stat}
            </div>
          ))}
        </div>

        <div className="mt-16 relative">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden max-w-4xl mx-auto">
            <div className="bg-gray-50 px-4 py-3 flex items-center gap-2 border-b border-gray-100">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs text-gray-400">dhanda.ai/dashboard</span>
            </div>
            <div className="p-6 grid grid-cols-3 gap-4">
              {[
                { label: 'Total Reach', value: '2.4M', trend: '+23%', color: 'purple' },
                { label: 'Campaigns Active', value: '18', trend: '+5', color: 'indigo' },
                { label: 'Revenue Generated', value: '₹4.2L', trend: '+41%', color: 'violet' },
              ].map((item) => (
                <div key={item.label} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                  <span className="text-xs text-green-600 font-medium">{item.trend} this month</span>
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-gray-700">AI Content Generator</span>
                  <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">Live</span>
                </div>
                <div className="bg-white rounded-lg p-3 text-sm text-gray-500 border border-gray-100">
                  <span className="text-purple-600">Generating: </span>
                  "10 ways AI is transforming small businesses in India — Thread 🧵"
                  <span className="inline-block w-1 h-4 bg-purple-500 ml-1 animate-pulse align-middle" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
