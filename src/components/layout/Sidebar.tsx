import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Sparkles, 
  Database, 
  FileText, 
  Grid, 
  Download, 
  Settings, 
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Bookmark
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen
}) => {
  const { activeTab, setActiveTab, questions, selectedQuestion } = useApp();

  const bookmarkedCount = questions.filter(q => q.isBookmarked).length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'generate', label: 'Generate Questions', icon: Sparkles, badge: 'AI' },
    { id: 'database', label: 'Question Database', icon: Database, count: questions.length },
    { id: 'details', label: 'Question Details', icon: FileText, disabled: !selectedQuestion },
    { id: 'categories', label: 'Categories', icon: Grid },
    { id: 'downloads', label: 'Downloads History', icon: Download },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleNavClick = (id: string, disabled?: boolean) => {
    if (disabled) return;
    setActiveTab(id);
    if (mobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Sidebar */}
      <aside 
        className={`
          fixed lg:static top-0 bottom-0 left-0 z-50
          flex flex-col
          bg-[#0F0F12] text-slate-200
          border-r border-white/10 
          transition-all duration-300 ease-in-out
          shadow-2xl lg:shadow-none
          ${collapsed ? 'w-20' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header Branding */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center shadow-md shadow-blue-600/20 shrink-0">
              AI
            </div>
            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm text-white tracking-tight truncate">
                  CodeGen AI Studio
                </span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold truncate">
                  Automation System
                </span>
              </div>
            )}
          </div>

          <button 
            onClick={() => setCollapsed(prev => !prev)}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, item.disabled)}
                disabled={item.disabled}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-150 cursor-pointer
                  ${isActive 
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 font-semibold' 
                    : item.disabled
                    ? 'opacity-30 cursor-not-allowed text-slate-600'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }
                  ${collapsed ? 'justify-center px-0' : ''}
                `}
                title={collapsed ? item.label : undefined}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                {!collapsed && (
                  <span className="truncate flex-1 text-left text-xs font-medium">{item.label}</span>
                )}

                {!collapsed && item.badge && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-blue-500/20 text-blue-400 border border-blue-500/30 shrink-0">
                    {item.badge}
                  </span>
                )}

                {!collapsed && item.count !== undefined && (
                  <span className={`px-2 py-0.5 text-[10px] font-semibold rounded-full shrink-0 ${
                    isActive ? 'bg-blue-500/20 text-blue-300' : 'bg-white/5 text-slate-400'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bookmarked Summary Widget in Sidebar */}
        {!collapsed && (
          <div className="p-3.5 mx-3 mb-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-slate-200">
                <Bookmark className="w-3.5 h-3.5 text-blue-400" />
                <span>Bookmarks</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-bold text-[10px]">
                {bookmarkedCount}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-tight">
              Bookmark questions for offline JSON export.
            </p>
          </div>
        )}

        {/* Footer info */}
        <div className="p-3 border-t border-white/5 text-center text-[10px] text-slate-500 font-mono">
          {!collapsed ? (
            <span>v2.5 • BENTO GRID THEME</span>
          ) : (
            <span>v2.5</span>
          )}
        </div>
      </aside>
    </>
  );
};
