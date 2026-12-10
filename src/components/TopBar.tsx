import React, { useState } from 'react';
import { getRankForXp } from '../data/achievements';
import { RetroAvatar } from './RetroAvatar';
import { RetroIcon } from './RetroIcon';
import { isSoundEnabled, playClick, setSoundEnabled } from '../services/retroSound';
import { AppRoute, StudentProfile } from '../types';

interface TopBarProps {
  route: AppRoute;
  profile: StudentProfile;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  route,
  profile,
  theme,
  onToggleTheme,
  onNavigate,
}) => {
  const rank = getRankForXp(profile.xp).current;
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playClick();
  };

  const navItems: { id: AppRoute['page']; label: string; icon: React.ReactNode; route: AppRoute }[] = [
    { id: 'home', label: 'Модули', icon: <RetroIcon icon="computer" size={16} />, route: { page: 'home' } },
    { id: 'all-quizzes', label: 'Тесты', icon: <RetroIcon icon="pencil" size={16} />, route: { page: 'all-quizzes' } },
    { id: 'all-tasks', label: 'Задачи', icon: <RetroIcon icon="bolt" size={16} />, route: { page: 'all-tasks' } },
    { id: 'playground', label: 'Компилятор', icon: <RetroIcon icon="flask" size={16} />, route: { page: 'playground' } },
    { id: 'cabinet', label: 'Кабинет', icon: <RetroIcon icon="user" size={16} />, route: { page: 'cabinet' } },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#C0C0C0] border-b-2 border-black shadow-[0_2px_0_rgba(0,0,0,0.4)]">
      {/* Top Header Bar */}
      <div className="bg-[#1D2D4A] text-[#D6B66F] px-2.5 py-1 flex items-center justify-between text-xs font-bold border-b border-[#7FB3BF]">
        <div className="flex items-center gap-2">
          <span>[■]</span>
          <span>USPEHCODE</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSound}
            className="retro-btn !py-0.5 !px-2 text-[11px]"
            title="Включить или выключить ретро-звуки 80-х"
          >
            <span>{soundOn ? '♪ ЗВУК' : '♪ ТИХО'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              onToggleTheme();
            }}
            className="retro-btn !py-0.5 !px-2 text-[11px]"
            title="Переключить тёмную и светлую тему"
          >
            <RetroIcon icon={theme === 'dark' ? 'sun' : 'moon'} size={14} />
            <span>{theme === 'dark' ? 'СВЕТЛАЯ' : 'ТЁМНАЯ'}</span>
          </button>
          <span className="retro-blink text-[#7EC285]">█</span>
        </div>
      </div>

      {/* Classic Menu Bar */}
      <div className="retro-menubar max-w-7xl mx-auto">
        <button type="button" onClick={() => onNavigate({ page: 'home' })} className="retro-menu-item">
          <u>Ф</u>айл
        </button>
        <button type="button" onClick={() => onNavigate({ page: 'all-quizzes' })} className="retro-menu-item">
          <u>Т</u>есты
        </button>
        <button type="button" onClick={() => onNavigate({ page: 'all-tasks' })} className="retro-menu-item">
          <u>З</u>адачи
        </button>
        <button type="button" onClick={() => onNavigate({ page: 'playground' })} className="retro-menu-item">
          <u>З</u>апуск
        </button>
        <button type="button" onClick={() => onNavigate({ page: 'cabinet' })} className="retro-menu-item">
          <u>К</u>абинет
        </button>
        <span className="ml-auto text-[11px] font-code text-[#404040] hidden sm:inline font-bold">
          C:\USPEHCODE\IDE.EXE
        </span>
      </div>

      {/* Classic 90s Raised Toolbar */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-white">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="flex items-center gap-2 cursor-pointer bg-transparent border-0 text-left px-1"
        >
          <span className="w-8 h-8 bg-[#000080] text-[#FFFF00] border-2 border-t-white border-l-white border-r-black border-b-black flex items-center justify-center">
            <RetroIcon icon="snake" size={22} />
          </span>
          <div>
            <div className="font-pixel text-xs text-[#000080] leading-tight">UspehCode</div>
            <div className="text-[10px] font-code text-[#404040] font-bold hidden sm:block">
              Python 3.12
            </div>
          </div>
        </button>

        {/* Responsive Navigation */}
        <nav className="flex items-center gap-1.5 overflow-x-auto max-w-full py-0.5">
          {navItems.map((item) => {
            const active =
              route.page === item.id || (route.page === 'module' && item.id === 'home');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`retro-btn min-h-[38px] !px-2.5 sm:!px-3 text-xs shrink-0 ${
                  active ? 'retro-btn-primary' : ''
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mini Profile Pill */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'cabinet' })}
          className="retro-inset px-2.5 py-1 flex items-center gap-2 cursor-pointer min-h-[38px]"
          title="Открыть Личный кабинет"
        >
          <RetroAvatar avatar={profile.avatar} size={22} />
          <div className="text-left leading-tight hidden md:block">
            <div className="text-xs font-bold text-black max-w-[110px] truncate">{profile.name}</div>
            <div className="text-[10px] text-[#000080] font-code font-bold">
              Ур.{rank.level} • {profile.xp} XP
            </div>
          </div>
          <RetroIcon icon="book" size={14} className="md:hidden" />
        </button>
      </div>
    </header>
  );
};
