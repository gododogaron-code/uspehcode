import React from 'react';
import { ALL_TASKS } from '../data/curriculum';
import { PyodideStatus } from '../services/pyodideService';
import { StudentProfile } from '../types';

interface StatusBarProps {
  pyStatus: PyodideStatus;
  profile: StudentProfile;
}

export const StatusBar: React.FC<StatusBarProps> = ({ pyStatus, profile }) => {
  const statusMap: Record<PyodideStatus, { text: string; dot: string }> = {
    idle: { text: 'Python: ОЖИДАНИЕ', dot: '#808000' },
    loading: { text: 'Python: ЗАГРУЗКА...', dot: '#FF8000' },
    ready: { text: 'Python 3.12: ГОТОВ', dot: '#008000' },
    error: { text: 'Python: ОШИБКА', dot: '#CC0000' },
  };

  const st = statusMap[pyStatus];

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 bg-[#C0C0C0] text-black text-[11px] font-code border-t-2 border-white shadow-[0_-1px_0_#808080] select-none">
      <div className="max-w-7xl mx-auto px-2 py-1 flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="retro-status-cell flex items-center gap-1.5 font-bold">
            <span
              className="inline-block w-2.5 h-2.5 border border-black"
              style={{ backgroundColor: st.dot }}
            />
            {st.text}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 font-bold">
          <span className="retro-status-cell">USER: {profile.name}</span>
          <span className="retro-status-cell text-[#008000]">
            ЗАДАЧИ: {profile.solvedTaskIds.length}/{ALL_TASKS.length}
          </span>
          <span className="retro-status-cell hidden sm:inline text-[#800080]">
            XP: {profile.xp}
          </span>
          <span className="retro-status-cell hidden md:inline text-[#404040]">
            © 2026 UspehCode
          </span>
        </div>
      </div>
    </footer>
  );
};
