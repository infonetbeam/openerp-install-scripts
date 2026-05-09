const testimonials = [
  {
    name: 'Priya Mehta',
    role: 'Owner, Priya Boutique — Mumbai',
    avatar: 'P',
    color: 'from-pink-400 to-rose-400',
    content: 'Dhanda AI changed my business completely. Earlier I had no online presence. Now I get 200+ DMs every day from new customers. My revenue has doubled in just 3 months!',
    stars: 5,
  },
  {
    name: 'Suresh Kumar',
    role: 'Founder, TechFix Solutions — Bangalore',
    avatar: 'S',
    color: 'from-blue-400 to-indigo-400',
    content: 'The AI writes better content than I ever could. It knows exactly what my customers want to hear. Our Google ratings went from 3.2 to 4.8 after using Dhanda AI review automation.',
    stars: 5,
  },
  {
    name: 'Anita Joshi',
    role: 'Director, Joshi Academy — Pune',
    avatar: 'A',
    color: 'from-green-400 to-emerald-400',
    content: "We went from 50 to 500 enrollments per month. The AI-powered WhatsApp follow-ups are incredible. Parents respond so quickly to the personalized messages!",
    stars: 5,
  },
  {
    name: 'Mohammed Raza',
    role: 'CEO, Raza Exports — Hyderabad',
    avatar: 'M',
    color: 'from-orange-400 to-amber-400',
    content: 'As an exporter, I needed to market in multiple languages. Dhanda AI creates perfect content in Telugu, Hindi, and English simultaneously. My international inquiries tripled.',
    stars: 5,
  },
  {
    name: 'Kavitha Nair',
    role: 'Owner, Spice Garden Restaurant — Kochi',
    avatar: 'K',
    color: 'from-red-400 to-orange-400',
    content: 'The Instagram automation is magic. Our posts go out at the perfect time, with perfect captions and hashtags. Our table reservations are fully booked 2 weeks in advance now!',
    stars: 5,
  },
  {
    name: 'Deepak Agarwal',
    role: 'MD, Agarwal Property Group — Delhi',
    avatar: 'D',
    color: 'from-violet-400 to-purple-400',
    content: 'Real estate marketing is complex, but Dhanda AI made it simple. We run 50+ ad variations simultaneously and the AI picks the best performers automatically. ROI is exceptional.',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-purple-900 to-indigo-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-purple-300 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-5">
            Loved by 10,000+{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">
              Indian Businesses
            </span>
          </h2>
          <p className="text-lg text-purple-200 max-w-2xl mx-auto">
            From street shops to enterprise companies — Dhanda AI works for every business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-200">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-white/90 text-sm leading-relaxed mb-6">"{t.content}"</p>

              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-purple-300 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
