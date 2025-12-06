'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-violet-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-coral-500 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-bold text-sm">⚡</span>
            </div>
            <span className="font-display font-bold text-xl gradient-text">BlinkBack</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            <Link
              href="/dashboard"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isActive('/dashboard')
                  ? 'bg-violet-500/20 text-violet-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/settings"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isActive('/dashboard/settings')
                  ? 'bg-violet-500/20 text-violet-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Settings
            </Link>
            <Link
              href="/help"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isActive('/help')
                  ? 'bg-violet-500/20 text-violet-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Help
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

