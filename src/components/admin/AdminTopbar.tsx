'use client';

import { Menu, Bell } from 'lucide-react';
import { useSession } from 'next-auth/react';

interface Props {
  title: string;
  onMenuClick: () => void;
}

export default function AdminTopbar({ title, onMenuClick }: Props) {
  const { data: session } = useSession();
  const initials = session?.user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? 'LA';

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-14 px-4 lg:px-6 bg-[#090D14]/90 backdrop-blur-md border-b border-white/10">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500">LEVROUN /</span>
          <h1 className="text-sm font-bold text-white tracking-tight">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </button>

        <div className="flex items-center gap-2.5 pl-3 border-l border-white/10">
          <div className="w-7 h-7 rounded-lg bg-white text-slate-950 flex items-center justify-center text-xs font-black">
            {initials}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-bold text-white leading-none">{session?.user?.name ?? 'Levroun Admin'}</p>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">{session?.user?.email ?? 'admin@levroun.com'}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
