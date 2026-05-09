'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: '📊' },
  { href: '/dashboard/campaigns', label: 'Campaigns', icon: '🚀' },
  { href: '/dashboard/content', label: 'AI Content', icon: '✍️' },
  { href: '/dashboard/analytics', label: 'Analytics', icon: '📈' },
];

const secondaryItems = [
  { href: '#', label: 'Settings', icon: '⚙️' },
  { href: '#', label: 'Help', icon: '❓' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-900 min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">D</span>
          </div>
          <span className="font-bold text-white">
            Dhanda<span className="text-purple-400"> AI</span>
          </span>
        </Link>
      </div>

      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center gap-3 bg-gray-800 rounded-xl p-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-400 to-rose-400 flex items-center justify-center text-white font-bold text-sm">
            R
          </div>
          <div className="min-w-0">
            <p className="text-white font-semibold text-sm truncate">Rajesh Sharma</p>
            <p className="text-gray-400 text-xs truncate">Growth Plan</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-gray-800 space-y-1">
          {secondaryItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white transition-all"
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-xl p-4">
          <p className="text-white text-sm font-semibold mb-1">14 days left in trial</p>
          <div className="w-full bg-purple-800 rounded-full h-1.5 mb-3">
            <div className="bg-purple-400 h-1.5 rounded-full" style={{ width: '0%' }} />
          </div>
          <Link href="/signup" className="block text-center bg-white text-purple-700 text-xs font-bold py-2 rounded-lg hover:bg-purple-50 transition-colors">
            Upgrade Now
          </Link>
        </div>
      </div>
    </aside>
  );
}
