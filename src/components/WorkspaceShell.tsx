import React, { useState } from 'react';
import {
  BarChart2,
  Bell,
  Compass,
  Home,
  Mic,
  Moon,
  Sun,
} from 'lucide-react';
import { ActivityNotification, AppRoute, UserProfile } from '../types/skillora';
import { BrandMark, SafeImage } from './BrandMark';

interface WorkspaceShellProps {
  activeRoute: Exclude<AppRoute, 'landing'>;
  profile: UserProfile;
  notifications: ActivityNotification[];
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenProfileModal: () => void;
  onMarkNotificationsRead: () => void;
  children: React.ReactNode;
}

const ROUTE_TITLES: Record<Exclude<AppRoute, 'landing'>, string> = {
  discover: 'Home Discover',
  audit: 'Gap Audit',
  roadmap: 'Career Roadmap',
  interview: 'Interview Practice',
};

export function WorkspaceShell({
  activeRoute,
  profile,
  notifications,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenProfileModal,
  onMarkNotificationsRead,
  children,
}: WorkspaceShellProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems: {
    id: Exclude<AppRoute, 'landing'>;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'discover', label: 'Discover', icon: Home },
    { id: 'audit', label: 'Audit', icon: BarChart2 },
    { id: 'roadmap', label: 'Roadmap', icon: Compass },
    { id: 'interview', label: 'Interview', icon: Mic },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* Adaptive Top Header */}
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-xl border-b border-outline pt-safe">
        <div className="max-w-6xl mx-auto h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Left: Brand + current section on mobile */}
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-2.5 hover:opacity-90 transition-opacity cursor-pointer"
              title="Back to Skillora Overview"
            >
              <BrandMark size={30} />
              <div className="flex flex-col text-left">
                <span className="font-display font-bold text-base leading-none text-on-surface whitespace-nowrap">
                  Skillora
                </span>
                <span className="md:hidden font-mono text-[10px] uppercase tracking-wider text-on-surface-variant mt-1 leading-none whitespace-nowrap">
                  {ROUTE_TITLES[activeRoute]}
                </span>
              </div>
            </button>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Workspace Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Overview
            </button>
            {navItems.map((item) => {
              const active = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                    active
                      ? 'text-primary font-semibold border-b-2 border-[#F5A623]'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Notifications, Theme Toggle (Desktop), Profile Avatar */}
          <div className="flex items-center gap-1.5 shrink-0 relative">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-secondary hover:text-primary hover:bg-surface-high transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              aria-label="Notifications"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                onMarkNotificationsRead();
              }}
              className="relative w-10 h-10 flex items-center justify-center rounded-lg text-secondary hover:text-primary hover:bg-surface-high transition-colors cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#F5A623]" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenProfileModal}
              aria-label="Open Profile Settings"
              className="w-10 h-10 flex items-center justify-center rounded-full hover:ring-2 hover:ring-primary/50 transition-all cursor-pointer"
            >
              <SafeImage
                src="/src/assets/images/avatar_demo_user_1795884595806.jpg"
                alt={profile.fullName}
                className="w-8 h-8 rounded-full object-cover"
              />
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-12 w-72 sm:w-80 rounded-xl border border-outline bg-surface-container shadow-2xl p-4 z-50">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-outline">
                  <span className="font-display font-bold text-sm text-on-surface">
                    Recent Activity
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className="text-xs space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-on-surface">{n.title}</span>
                        <span className="text-on-surface-variant shrink-0">{n.timestamp}</span>
                      </div>
                      <p className="text-on-surface-variant leading-relaxed">{n.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12">
        {children}
      </main>

      {/* Mobile Bottom Tab Bar (hidden on md+ desktop, <= 15% mobile viewport) */}
      <nav
        aria-label="Mobile Tab Bar"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 pb-safe bg-surface-lowest/95 backdrop-blur-xl border-t border-outline shadow-[0_-2px_16px_rgba(0,0,0,0.35)]"
      >
        <div className="grid grid-cols-4 h-15 px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors cursor-pointer ${
                  active
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
