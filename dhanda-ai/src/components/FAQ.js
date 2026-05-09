'use client';
import { useState } from 'react';

const faqs = [
  {
    q: 'Do I need any technical knowledge to use Dhanda AI?',
    a: 'No technical skills required at all! Dhanda AI is designed for every Indian business owner. If you can use WhatsApp, you can use Dhanda AI. Our onboarding takes less than 10 minutes.',
  },
  {
    q: 'Can Dhanda AI create content in Hindi and regional languages?',
    a: 'Yes! We support Hindi, Tamil, Telugu, Kannada, Marathi, Bengali, Gujarati, Punjabi, Malayalam, and 15+ more languages. The AI understands regional cultural nuances for authentic content.',
  },
  {
    q: 'Which social media platforms does Dhanda AI support?',
    a: 'We support Instagram, Facebook, YouTube, Twitter/X, LinkedIn, WhatsApp Business, Google Business Profile, and Snapchat. More platforms are added regularly based on user demand.',
  },
  {
    q: 'Is my business data safe with Dhanda AI?',
    a: 'Absolutely. We use bank-grade AES-256 encryption and are fully compliant with India\'s DPDP Act. Your data is never shared or sold. We have ISO 27001 certification.',
  },
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes, you can cancel at any time with no questions asked. Your account remains active until the end of the billing period. We also offer a 14-day money-back guarantee.',
  },
  {
    q: 'Does Dhanda AI integrate with my existing tools?',
    a: 'Yes! We integrate with Shopify, WooCommerce, Razorpay, Zoho CRM, Google Analytics, Meta Ads Manager, and 100+ other tools. Our API allows custom integrations for Enterprise plans.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-3 mb-5">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-purple-200 transition-colors"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
                  open === i ? 'bg-purple-600 rotate-45' : 'bg-gray-100'
                }`}>
                  <svg className={`w-3 h-3 ${open === i ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
