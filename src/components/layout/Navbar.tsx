import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useData } from '../../context/DataContext';
import { Search, ShoppingCart, Bell, Menu, Database, X } from 'lucide-react';

interface NavbarProps {
  onOpenSheetViewer: () => void;
  onOpenCart: () => void;
  onOpenLoginModal: () => void;
  onOpenMenu: () => void;
  onOpenOrgDetail: (id: string) => void;
  onOpenPersonDetail: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSheetViewer,
  onOpenCart,
  onOpenLoginModal,
  onOpenMenu,
  onOpenOrgDetail,
  onOpenPersonDetail,
}) => {
  const {
    currentUser,
    currentRole,
    searchQuery,
    setSearchQuery,
    cart,
    tasks,
    setActiveTab,
    organisations,
    people,
    events,
    missions,
    canOpenTab,
  } = useData();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const userOrg = organisations.find((o) => o.id === currentUser.organisation_id);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const pendingTasks = tasks.filter((t) => t.status === 'Pending').length;

  const hits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: { label: string; hint: string; go: () => void }[] = [];
    organisations.forEach((org) => {
      if (org.name.toLowerCase().includes(q) || org.city.toLowerCase().includes(q) || org.sector.toLowerCase().includes(q)) {
        results.push({
          label: org.name,
          hint: `${org.city} · ${org.membership_tier}`,
          go: () => {
            setActiveTab(canOpenTab('organisations') ? 'organisations' : 'directory');
            onOpenOrgDetail(org.id);
          },
        });
      }
    });
    people.forEach((p) => {
      const name = `${p.first_name} ${p.last_name}`;
      if (name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.job_title.toLowerCase().includes(q)) {
        results.push({
          label: name,
          hint: p.job_title,
          go: () => {
            setActiveTab(canOpenTab('members') ? 'members' : 'directory');
            onOpenPersonDetail(p.id);
          },
        });
      }
    });
    events.forEach((evt) => {
      if (evt.title.toLowerCase().includes(q) || evt.city.toLowerCase().includes(q)) {
        results.push({
          label: evt.title,
          hint: `Event · ${evt.city}`,
          go: () => setActiveTab('events'),
        });
      }
    });
    missions.forEach((m) => {
      if (m.title.toLowerCase().includes(q) || m.country.toLowerCase().includes(q)) {
        results.push({
          label: m.title,
          hint: `Mission · ${m.country}`,
          go: () => setActiveTab('missions'),
        });
      }
    });
    return results.slice(0, 8);
  }, [searchQuery, organisations, people, events, missions, canOpenTab, onOpenOrgDetail, onOpenPersonDetail, setActiveTab]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(t)) setMenuOpen(false);
      if (!(e.target as HTMLElement).closest('.js-search-root')) setSearchOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const openTasks = () => {
    if (canOpenTab('workflow')) setActiveTab('workflow');
    else if (canOpenTab('registrations')) setActiveTab('registrations');
    else setActiveTab('dashboard');
  };

  const SearchField = (
    <label className="relative w-full">
      <span className="sr-only">Search</span>
      <Search className="w-4 h-4 text-[#9aa7b3] absolute left-3 top-1/2 -translate-y-1/2" />
      <input
        type="search"
        placeholder="Search organisations, people, missions"
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          setSearchOpen(true);
        }}
        onFocus={() => setSearchOpen(true)}
        className="w-full bg-ink-2 border border-[#2a4660] text-cream placeholder:text-[#8b97a3] text-sm rounded-md pl-9 pr-3 py-2"
      />
      {searchOpen && searchQuery.trim().length >= 2 && (
        <div className="absolute left-0 right-0 mt-1 bg-cream text-ink border border-line rounded-md z-50 max-h-72 overflow-y-auto">
          {hits.length === 0 ? (
            <p className="px-3 py-2 text-sm text-muted">No matches</p>
          ) : (
            hits.map((hit) => (
              <button
                key={hit.label + hit.hint}
                type="button"
                className="w-full text-left px-3 py-2 hover:bg-paper"
                onClick={() => {
                  hit.go();
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
              >
                <span className="block text-sm font-semibold">{hit.label}</span>
                <span className="block text-xs text-muted">{hit.hint}</span>
              </button>
            ))
          )}
        </div>
      )}
    </label>
  );

  return (
    <header className="bg-ink text-cream shrink-0 z-40 border-b border-ink-2">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 min-h-16 py-2 flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          className="lg:hidden p-2 -ml-1 rounded-md hover:bg-ink-2"
          onClick={onOpenMenu}
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button type="button" onClick={() => setActiveTab('dashboard')} className="flex items-center gap-3 shrink-0 text-left min-w-0">
          <span className="w-9 h-9 rounded-sm bg-brass text-ink font-display font-semibold flex items-center justify-center text-sm">
            NY
          </span>
          <span className="hidden sm:block min-w-0">
            <span className="block font-display text-[1.05rem] font-semibold leading-none">NPH / YABA</span>
            <span className="block text-[11px] text-[#9aa7b3] mt-1 tracking-wide">Member portal</span>
          </span>
        </button>

        <div className="hidden md:flex flex-1 max-w-md mx-2 min-w-0 js-search-root">
          {SearchField}
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-1.5 shrink-0">
        <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="md:hidden p-2 rounded-md hover:bg-ink-2 js-search-root"
            aria-label="Search"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenSheetViewer}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md hover:bg-ink-2"
          >
            <Database className="w-4 h-4" />
            Tables
          </button>
          <button type="button" onClick={onOpenCart} className="relative p-2 rounded-md hover:bg-ink-2" aria-label="Basket">
            <ShoppingCart className="w-4 h-4" />
            {cartItemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-brass text-ink text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
          <button type="button" onClick={openTasks} className="relative p-2 rounded-md hover:bg-ink-2" aria-label="Tasks">
            <Bell className="w-4 h-4" />
            {pendingTasks > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-alert text-white text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                {pendingTasks}
              </span>
            )}
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 pl-2 pr-2 py-1.5 rounded-md hover:bg-ink-2"
            >
              <span className="w-8 h-8 rounded-full bg-ink-2 border border-brass/50 flex items-center justify-center font-semibold text-brass text-xs">
                {currentUser.full_name.charAt(0)}
              </span>
              <span className="hidden sm:block text-left max-w-[9rem]">
                <span className="block text-xs font-semibold leading-tight truncate">{currentUser.full_name}</span>
                <span className="block text-[10px] text-[#9aa7b3] truncate">{currentRole}</span>
              </span>
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] bg-cream text-ink border border-line rounded-lg py-2 z-50">
                <p className="px-3 py-1.5 text-[11px] uppercase tracking-wider text-muted font-semibold truncate">
                  {userOrg?.name}
                </p>
                <button
                  type="button"
                  className="w-full text-left px-3 py-2 text-sm hover:bg-paper"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenLoginModal();
                  }}
                >
                  Switch persona
                </button>
                <button
                  type="button"
                  className="w-full text-left px-3 py-2 text-sm hover:bg-paper"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSheetViewer();
                  }}
                >
                  Data tables
                </button>
                <button
                  type="button"
                  className="w-full text-left px-3 py-2 text-sm hover:bg-paper"
                  onClick={() => {
                    setMenuOpen(false);
                    sessionStorage.removeItem('nph-demo-in-v2');
                    window.location.reload();
                  }}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {searchOpen && (
        <div className="md:hidden px-3 pb-3 js-search-root">
          {SearchField}
        </div>
      )}
    </header>
  );
};
