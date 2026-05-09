'use client';
import { useState } from 'react';
import Link from 'next/link';

const plans = [
  {
    name: 'Starter',
    monthly: 999,
    annual: 799,
    description: 'Perfect for new businesses just getting started with digital marketing.',
    features: [
      '5 Social Accounts',
      '100 AI Content Pieces/month',
      'Basic Analytics',
      'WhatsApp Bot (500 messages)',
      'Email Support',
      '2 Campaign Slots',
    ],
    cta: 'Start Free Trial',
    popular: false,
    color: 'from-gray-600 to-slate-600',
  },
  {
    name: 'Growth',
    monthly: 2999,
    annual: 2399,
    description: 'For growing businesses ready to scale their marketing with AI.',
    features: [
      '15 Social Accounts',
      '500 AI Content Pieces/month',
      'Advanced Analytics',
      'WhatsApp Bot (5,000 messages)',
      'AI Design Studio',
      '10 Campaign Slots',
      'Priority Support',
      'Google/Meta Ads Integration',
    ],
    cta: 'Start Free Trial',
    popular: true,
    color: 'from-purple-600 to-indigo-600',
  },
  {
    name: 'Enterprise',
    monthly: null,
    annual: null,
    description: 'Custom solutions for large businesses and agencies.',
    features: [
      'Unlimited Social Accounts',
      'Unlimited AI Content',
      'Custom Analytics & Reports',
      'Unlimited WhatsApp Messages',
      'White-label Option',
      'Unlimited Campaigns',
      'Dedicated Account Manager',
      'API Access',
      'Custom Integrations',
    ],
    cta: 'Contact Sales',
    popular: false,
    color: 'from-slate-700 to-gray-800',
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-3 mb-5">
            Simple, Transparent{' '}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>

          <div className="inline-flex items-center gap-3 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                !annual ? 'bg-white shadow text-gray-900' : 'text-gray-500'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                annual ? 'bg-white shadow text-gray-900' : 'text-gray-500'
              }`}
            >
              Annual
              <span className="ml-2 text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border-2 overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? 'border-purple-500 shadow-2xl shadow-purple-500/20 scale-105'
                  : 'border-gray-100 hover:border-purple-200 hover:shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold text-center py-2 tracking-wider uppercase">
                  Most Popular
                </div>
              )}

              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-6">{plan.description}</p>

                <div className="mb-8">
                  {plan.monthly ? (
                    <>
                      <span className="text-5xl font-black text-gray-900">
                        ₹{annual ? plan.annual.toLocaleString() : plan.monthly.toLocaleString()}
                      </span>
                      <span className="text-gray-500 ml-1">/mo</span>
                      {annual && (
                        <p className="text-xs text-green-600 mt-1">
                          Save ₹{((plan.monthly - plan.annual) * 12).toLocaleString()} per year
                        </p>
                      )}
                    </>
                  ) : (
                    <span className="text-3xl font-black text-gray-900">Custom Pricing</span>
                  )}
                </div>

                <Link
                  href={plan.name === 'Enterprise' ? '#' : '/signup'}
                  className={`block text-center py-3 rounded-xl font-semibold transition-all duration-200 mb-8 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105'
                      : 'border-2 border-gray-200 text-gray-700 hover:border-purple-400 hover:text-purple-600'
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-purple-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
