import React from 'react';
import { useData } from '../../context/DataContext';
import {
  LayoutDashboard,
  Users,
  Building2,
  Tags,
  BookOpen,
  Briefcase,
  FileCheck2,
  Calendar,
  Plane,
  Video,
  ShoppingBag,
  Receipt,
  FileText,
  Mail,
  Network,
  TrendingUp,
  Send,
  Zap,
  Clock,
  BarChart3,
  ShieldCheck,
  UploadCloud,
  Database,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  category: string;
}

export const Sidebar: React.FC<{
  onOpenSheetViewer: () => void;
  onNavigate?: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onCloseMobile?: () => void;
  mobileOpen?: boolean;
}> = ({ onOpenSheetViewer, onNavigate, collapsed, onToggleCollapse, onCloseMobile, mobileOpen }) => {
  const { canOpenTab, activeTab, setActiveTab, tasks, registrations, introductions, blogs, cart } = useData();

  const pendingSlaCount = tasks.filter((t) => t.status === 'Pending' && t.breached).length;
  const pendingRegsCount = registrations.filter((r) => r.status === 'Submitted').length;
  const pendingIntrosCount = introductions.filter((i) => i.status === 'Requested').length;
  const pendingBlogsCount = blogs.filter((b) => b.status === 'Submitted').length;

  const go = (id: string) => {
    setActiveTab(id);
    onNavigate?.();
  };

  const NAV_ITEMS: NavItem[] = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard, category: 'Overview' },
    {
      id: 'members',
      label: 'Members',
      icon: Users,
      category: 'Membership',
    },
    {
      id: 'organisations',
      label: 'Organisations',
      icon: Building2,
      category: 'Membership',
    },
    { id: 'directory', label: 'Directory', icon: BookOpen, category: 'Membership' },
    {
      id: 'my-company',
      label: 'My organisation',
      icon: Briefcase,
      category: 'Membership',
    },
    {
      id: 'plans',
      label: 'Plans & fees',
      icon: Tags,
      category: 'Membership',
    },
    {
      id: 'registrations',
      label: 'Approvals',
      icon: FileCheck2,
      badge: pendingRegsCount > 0 ? pendingRegsCount : undefined,
      category: 'Membership',
    },
    { id: 'events', label: 'Events', icon: Calendar, category: 'Trade' },
    { id: 'missions', label: 'Trade missions', icon: Plane, category: 'Trade' },
    { id: 'webinars', label: 'Webinars', icon: Video, category: 'Trade' },
    { id: 'shop', label: 'Shop', icon: ShoppingBag, badge: cart.length > 0 ? cart.length : undefined, category: 'Finance' },
    {
      id: 'orders',
      label: 'Orders',
      icon: Receipt,
      category: 'Finance',
    },
    {
      id: 'referrals',
      label: 'Referrals',
      icon: TrendingUp,
      category: 'Finance',
    },
    {
      id: 'introductions',
      label: 'Introductions',
      icon: Network,
      badge: pendingIntrosCount > 0 ? pendingIntrosCount : undefined,
      category: 'Network',
    },
    {
      id: 'blogs',
      label: 'Articles',
      icon: FileText,
      badge: pendingBlogsCount > 0 ? pendingBlogsCount : undefined,
      category: 'Network',
    },
    {
      id: 'newsletter',
      label: 'Newsletter credits',
      icon: Mail,
      category: 'Network',
    },
    {
      id: 'campaigns',
      label: 'Campaigns',
      icon: Send,
      category: 'Network',
    },
    {
      id: 'automations',
      label: 'Journeys',
      icon: Zap,
      category: 'Network',
    },
    {
      id: 'workflow',
      label: 'Tasks & SLA',
      icon: Clock,
      badge: pendingSlaCount > 0 ? pendingSlaCount : undefined,
      category: 'Operations',
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: BarChart3,
      category: 'Operations',
    },
    {
      id: 'security',
      label: 'Security',
      icon: ShieldCheck,
      category: 'Operations',
    },
    {
      id: 'migration',
      label: 'Data import',
      icon: UploadCloud,
      category: 'Operations',
    },
  ];

  const visibleItems = NAV_ITEMS.filter((item) => canOpenTab(item.id));
  const categories = Array.from(new Set(visibleItems.map((item) => item.category)));

  return (
    <aside
      className={`bg-cream border-r border-line flex flex-col h-full min-h-0 transition-[width] duration-200 ${
        collapsed ? 'w-[4.25rem]' : 'w-[17.5rem]'
      }`}
    >
      <div className={`flex border-b border-line ${collapsed && !mobileOpen ? 'justify-center p-2' : 'justify-between px-2 py-2'}`}>
        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 rounded-md hover:bg-paper text-ink"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className={`hidden lg:inline-flex p-2 rounded-md hover:bg-paper text-ink ${collapsed ? '' : 'ml-auto'}`}
          aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
          title={collapsed ? 'Expand menu' : 'Collapse menu'}
        >
          {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
      </div>
      <nav className="flex-1 py-3 px-2 overflow-y-auto min-h-0">
        {categories.map((category) => (
          <div key={category} className="mb-4">
            {!collapsed && (
              <h3 className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">{category}</h3>
            )}
            <ul className="space-y-0.5">
              {visibleItems
                .filter((item) => item.category === category)
                .map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => go(item.id)}
                        title={item.label}
                        className={`w-full flex items-center rounded-md text-[13px] ${
                          collapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                        } ${isActive ? 'bg-ink text-cream' : 'text-ink hover:bg-paper'}`}
                      >
                        <span className={`flex items-center min-w-0 ${collapsed ? '' : 'gap-2.5'}`}>
                          <Icon className="w-4 h-4 shrink-0 opacity-80" />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </span>
                        {!collapsed && item.badge != null && (
                          <span
                            className={`text-[10px] font-semibold min-w-5 h-5 px-1 rounded-full flex items-center justify-center ${
                              isActive ? 'bg-brass text-ink' : 'bg-paper text-ink border border-line'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="p-2 border-t border-line">
        <button
          type="button"
          onClick={onOpenSheetViewer}
          title="Sample data tables"
          className={`w-full flex items-center rounded-md border border-line hover:bg-paper text-ink text-xs font-semibold ${
            collapsed ? 'justify-center p-2' : 'gap-2 px-3 py-2'
          }`}
        >
          <Database className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Sample data tables</span>}
        </button>
      </div>
    </aside>
  );
};
