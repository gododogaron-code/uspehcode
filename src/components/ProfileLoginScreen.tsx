import React, { useState } from 'react';
import { getAdminPassword, isCloudEnabled } from '../services/storageService';
import { RetroIcon } from './RetroIcon';
import { LogIn, Shield } from 'lucide-react';

interface ProfileLoginScreenProps {
  studentCount: number;
  theme: 'dark' | 'light';
  syncStatus: 'local' | 'syncing' | 'synced' | 'offline';
  onToggleTheme: () => void;
  onLoginByCredentials: (name: string, pin: string) => { ok: boolean; error?: string };
  onAdminLogin: () => void;
}

export const ProfileLoginScreen: React.FC<ProfileLoginScreenProps> = ({
  studentCount,
  theme,
  syncStatus,
  onToggleTheme,
  onLoginByCredentials,
  onAdminLogin,
}) => {
  const [mode, setMode] = useState<'student' | 'admin'>('student');
  const [loginName, setLoginName] = useState('');
  const [loginPin, setLoginPin] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim()) {
      setErrorMsg('Введи своё имя (логин), которое выдал преподаватель!');
      return;
    }
    if (!loginPin.trim()) {
      setErrorMsg('Введи свой 4-значный PIN-код!');
      return;
    }
    const res = onLoginByCredentials(loginName, loginPin);
    if (!res.ok) {
      setErrorMsg(res.error || 'Неверное имя или PIN-код!');
    } else {
      setErrorMsg('');
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass === getAdminPassword()) {
      setErrorMsg('');
      onAdminLogin();
    } else {
      setErrorMsg('Неверный пароль администратора!');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-xl mb-4 text-center">
        <h1 className="font-pixel text-xl sm:text-2xl text-accent-cyan tracking-wide">
          USPEHCODE
        </h1>
        <p className="text-xs font-bold text-dim mt-1.5">
          Python-платформа
        </p>
      </div>

      <div className="retro-window w-full max-w-xl">
        <div className="retro-titlebar">
          <div className="flex items-center gap-2 min-w-0">
            <RetroIcon icon="floppy" size={16} />
            <span className="truncate">Вход в систему UspehCode</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="retro-btn !py-0.5 !px-2 text-[11px]"
            >
              <RetroIcon icon={theme === 'dark' ? 'sun' : 'moon'} size={14} />
              <span>{theme === 'dark' ? 'СВЕТЛАЯ' : 'ТЁМНАЯ'}</span>
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {/* Mode Switch: Student vs Admin */}
          <div className="flex flex-wrap gap-2 mb-4 border-b border-[var(--dos-border)] pb-3">
            <button
              type="button"
              onClick={() => {
                setMode('student');
                setErrorMsg('');
              }}
              className={`retro-btn min-h-[42px] flex-1 text-xs ${mode === 'student' ? 'retro-btn-primary' : ''}`}
            >
              <LogIn size={15} />
              <span>Вход ученика</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('admin');
                setErrorMsg('');
              }}
              className={`retro-btn min-h-[42px] text-xs ${mode === 'admin' ? 'retro-btn-purple' : ''}`}
            >
              <Shield size={15} />
              <span>Админ (Учитель)</span>
            </button>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 border border-[var(--dos-red)] text-accent-red text-xs sm:text-sm font-bold flex items-center gap-2">
              <RetroIcon icon="warning" size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {mode === 'student' ? (
            <form onSubmit={handleStudentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-accent-cyan mb-1.5">
                  1. Имя / Логин ученика:
                </label>
                <input
                  type="text"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  placeholder="Введи имя, которое выдал учитель"
                  className="retro-input w-full min-h-[44px]"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-accent-cyan mb-1.5">
                  2. Персональный PIN-код (4 цифры):
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={loginPin}
                  onChange={(e) => setLoginPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="••••"
                  className="retro-input w-full min-h-[44px] text-center font-code text-lg tracking-[0.4em]"
                />
              </div>

              <button type="submit" className="retro-btn retro-btn-success w-full min-h-[46px] text-sm">
                ▶ Войти в личный кабинет
              </button>

              <div className="retro-inset p-2.5 text-[11px] text-dim text-center">
                Аккаунты учеников создаёт преподаватель.
                Если у тебя ещё нет логина или ты забыл PIN — обратись к учителю!
              </div>
            </form>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div className="flex items-center gap-2 font-bold text-sm text-accent-pink">
                <Shield size={18} />
                <span>Вход в Админ-панель преподавателя</span>
              </div>
              <p className="text-xs text-dim">
                Создание аккаунтов учеников, контроль успеваемости, просмотр всех достижений, оценок за контрольные и экспорт отчёта в Excel.
              </p>
              <input
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                placeholder="Пароль администратора"
                className="retro-input w-full min-h-[44px]"
                autoFocus
              />
              <button type="submit" className="retro-btn retro-btn-purple w-full min-h-[46px] text-sm">
                Войти в Админ-панель ▶
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mt-4 text-center text-xs text-dim font-bold max-w-xl">
        UspehCode • Все аккаунты защищены и хранятся в базе данных
      </div>
    </div>
  );
};
