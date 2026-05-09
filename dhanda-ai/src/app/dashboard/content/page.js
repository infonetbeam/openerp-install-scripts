'use client';
import { useState } from 'react';

const contentTypes = [
  { id: 'instagram', label: 'Instagram Post', icon: '📸', char: 2200 },
  { id: 'whatsapp', label: 'WhatsApp Message', icon: '💬', char: 1000 },
  { id: 'facebook', label: 'Facebook Ad', icon: '📢', char: 1500 },
  { id: 'twitter', label: 'X / Twitter', icon: '🐦', char: 280 },
  { id: 'email', label: 'Email Subject', icon: '📧', char: 70 },
  { id: 'blog', label: 'Blog Post', icon: '📝', char: 5000 },
];

const tones = ['Professional', 'Casual', 'Urgent', 'Friendly', 'Humorous', 'Inspirational'];

const exampleContent = {
  instagram: `✨ Transform your business with AI! 🚀

Running a business is hard. Marketing shouldn't be.

With Dhanda AI, you get:
✅ AI-generated content in seconds
✅ Auto-post to all platforms
✅ Track every rupee of your ad spend
✅ WhatsApp bot that works 24/7

Join 10,000+ Indian businesses already growing with Dhanda AI.

🎯 Start your FREE trial today — link in bio!

#DhandaAI #SmallBusinessIndia #AIMarketing #DigitalIndia #BusinessGrowth #StartupIndia`,
};

export default function ContentPage() {
  const [selectedType, setSelectedType] = useState('instagram');
  const [tone, setTone] = useState('Professional');
  const [topic, setTopic] = useState('');
  const [language, setLanguage] = useState('English');
  const [generated, setGenerated] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    if (!topic) return;
    setLoading(true);
    setGenerated('');
    setTimeout(() => {
      setGenerated(exampleContent[selectedType] || exampleContent.instagram);
      setLoading(false);
    }, 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-gray-900">AI Content Generator</h2>
        <p className="text-gray-500 text-sm">Create high-converting marketing content in seconds</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4">Content Type</h3>
            <div className="grid grid-cols-2 gap-2">
              {contentTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                    selectedType === type.id
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-100 text-gray-600 hover:border-purple-200'
                  }`}
                >
                  <span>{type.icon}</span>
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-gray-900">Content Details</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Topic / Product / Offer</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none text-sm"
                placeholder="E.g., Diwali sale — 30% off all products, free shipping above ₹999"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Tone of Voice</label>
              <div className="flex flex-wrap gap-2">
                {tones.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      tone === t ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-purple-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors text-sm"
              >
                {['English', 'Hindi', 'Tamil', 'Telugu', 'Marathi', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi'].map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!topic || loading}
              className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Generating with AI...
                </>
              ) : (
                <>✨ Generate Content</>
              )}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Generated Content</h3>
            {generated && (
              <div className="flex gap-2">
                <button className="text-xs text-purple-600 hover:underline">Regenerate</button>
                <button className="text-xs bg-purple-600 text-white px-3 py-1 rounded-lg">Copy</button>
              </div>
            )}
          </div>

          {!generated && !loading && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <span className="text-5xl mb-4">✍️</span>
              <p className="text-sm font-medium">Your AI-generated content will appear here</p>
              <p className="text-xs mt-1">Fill in the details and click Generate</p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center h-64">
              <div className="w-12 h-12 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin mb-4" />
              <p className="text-sm text-gray-500 font-medium">AI is crafting your content...</p>
              <p className="text-xs text-gray-400 mt-1">This takes 5–10 seconds</p>
            </div>
          )}

          {generated && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 min-h-48">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">{generated}</pre>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 border-2 border-gray-200 text-gray-700 py-2.5 rounded-xl text-sm font-semibold hover:border-purple-300 transition-colors">
                  📅 Schedule Post
                </button>
                <button className="flex-1 btn-primary py-2.5 text-sm">
                  🚀 Publish Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
