import React, { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { AllQuizzesCatalog } from './components/AllQuizzesCatalog';
import { AllTasksCatalog } from './components/AllTasksCatalog';
import { CabinetView } from './components/CabinetView';
import { HomeView } from './components/HomeView';
import { ModuleView } from './components/ModuleView';
import { PlaygroundView } from './components/PlaygroundView';
import { ProfileLoginScreen } from './components/ProfileLoginScreen';
import { StatusBar } from './components/StatusBar';
import { TopBar } from './components/TopBar';
import { CURRICULUM } from './data/curriculum';
import { useProfiles } from './hooks/useProfiles';
import { pyodideService, PyodideStatus } from './services/pyodideService';
import { playAchievement, playClick } from './services/retroSound';
import { AppRoute } from './types';
import { COPYRIGHT_NOTICE, isAuthorizedHost, OFFICIAL_SITE_URL } from './utils/licenseGuard';

export const App: React.FC = () => {
  const {
    profiles,
    activeProfile,
    isRestoringSession,
    recentBanner,
    syncStatus,
    refreshFromCloud,
    createProfile,
    loginByCredentials,
    loginProfile,
    logoutProfile,
    deleteProfile,
    markTheoryRead,
    recordQuizAnswer,
    recordCodeRun,
    markTaskSolved,
    recordExamResult,
    saveCode,
    updateProfileMeta,
    adminResetPin,
    adminSetCourse,
    adminAddBonusXp,
    adminGrantExamRetake,
    importProfileJson,
  } = useProfiles();

  const [route, setRoute] = useState<AppRoute>({ page: 'home' });
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('uspehcode_admin_v1') === '1';
    } catch {
      return false;
    }
  });
  const [pyStatus, setPyStatus] = useState<PyodideStatus>(pyodideService.getStatus());

  useEffect(() => {
    try {
      if (isAdminMode) sessionStorage.setItem('uspehcode_admin_v1', '1');
      else sessionStorage.removeItem('uspehcode_admin_v1');
    } catch {
      // ignore
    }
  }, [isAdminMode]);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('pykids98_theme_v1') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('pykids98_theme_v1', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    if (recentBanner) {
      playAchievement();
    }
  }, [recentBanner]);

  useEffect(() => {
    const unsub = pyodideService.subscribe(setPyStatus);
    return unsub;
  }, []);

  useEffect(() => {
    if (activeProfile && pyStatus === 'idle') {
      pyodideService.init().catch(() => {
        // Error reflected in status bar
      });
    }
  }, [activeProfile, pyStatus]);

  const handleNavigate = (next: AppRoute) => {
    playClick();
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isAuthorizedHost()) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-black text-[#33FF33]">
        <div className="retro-window max-w-md w-full">
          <div className="retro-titlebar">
            <span>USPEHCODE — ЗАЩИТА АВТОРСКИХ ПРАВ</span>
          </div>
          <div className="p-5 space-y-3 font-code text-xs sm:text-sm">
            <div className="font-pixel text-xs text-accent-red">ДОСТУП ОГРАНИЧЕН</div>
            <p>
              Эта копия платформы <strong>UspehCode</strong> запущена на неавторизованном домене.
            </p>
            <p className="text-dim">{COPYRIGHT_NOTICE}</p>
            <p className="text-dim">
              Официальный адрес платформы:{' '}
              <a
                href={OFFICIAL_SITE_URL}
                className="underline text-accent-cyan"
                rel="noreferrer"
              >
                {OFFICIAL_SITE_URL}
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isAdminMode) {
    return (
      <AdminDashboard
        profiles={profiles}
        syncStatus={syncStatus}
        onRefresh={refreshFromCloud}
        onCreateStudent={(name, avatar, pin, courseId) => createProfile(name, avatar, pin, false, courseId)}
        onResetPin={adminResetPin}
        onSetCourse={adminSetCourse}
        onAddBonusXp={adminAddBonusXp}
        onGrantExamRetake={adminGrantExamRetake}
        onDeleteStudent={deleteProfile}
        onExitAdmin={() => setIsAdminMode(false)}
      />
    );
  }

  if (isRestoringSession) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="retro-window p-6 text-center space-y-2 max-w-sm w-full">
          <div className="font-pixel text-sm text-accent-cyan">USPEHCODE</div>
          <div className="font-code text-xs text-dim">☁ Загрузка личного кабинета...</div>
        </div>
      </div>
    );
  }

  if (!activeProfile) {
    return (
      <ProfileLoginScreen
        studentCount={profiles.length}
        theme={theme}
        syncStatus={syncStatus}
        onToggleTheme={toggleTheme}
        onLoginByCredentials={(name, pin) => {
          const res = loginByCredentials(name, pin);
          if (res.ok) setRoute({ page: 'home' });
          return res;
        }}
        onAdminLogin={() => {
          refreshFromCloud();
          setIsAdminMode(true);
        }}
      />
    );
  }

  const activeModule =
    route.page === 'module'
      ? CURRICULUM.find((m) => m.id === route.moduleId) ?? CURRICULUM[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col pb-12">
      <TopBar
        route={route}
        profile={activeProfile}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
      />

      {/* Achievement Toast Banner */}
      {recentBanner && (
        <div className="fixed top-20 right-4 z-50 retro-window max-w-sm animate-bounce">
          <div className="retro-titlebar retro-titlebar-purple">
            <span>🎉 Награда получена!</span>
          </div>
          <div className="p-3 text-sm font-bold text-accent-amber">{recentBanner}</div>
        </div>
      )}

      <main className="flex-1 w-full max-w-7xl mx-auto px-2.5 sm:px-4 py-4 min-w-0">
        {route.page === 'home' && <HomeView profile={activeProfile} onNavigate={handleNavigate} />}

        {route.page === 'module' && activeModule && (
          <ModuleView
            module={activeModule}
            initialTab={route.tab}
            initialItemId={route.itemId}
            profile={activeProfile}
            onNavigate={handleNavigate}
            onMarkTheoryRead={markTheoryRead}
            onQuizAnswer={recordQuizAnswer}
            onSaveCode={saveCode}
            onCodeRun={recordCodeRun}
            onTaskSolved={markTaskSolved}
            onExamCompleted={recordExamResult}
          />
        )}

        {route.page === 'all-tasks' && (
          <AllTasksCatalog profile={activeProfile} onNavigate={handleNavigate} />
        )}

        {route.page === 'all-quizzes' && (
          <AllQuizzesCatalog profile={activeProfile} onQuizAnswer={recordQuizAnswer} />
        )}

        {route.page === 'playground' && (
          <PlaygroundView
            savedCode={activeProfile.savedCode['playground']}
            onSaveCode={saveCode}
            onCodeRun={recordCodeRun}
          />
        )}

        {route.page === 'cabinet' && (
          <CabinetView
            profile={activeProfile}
            onNavigate={handleNavigate}
            onUpdateMeta={updateProfileMeta}
            onLogout={logoutProfile}
          />
        )}
      </main>

      <StatusBar pyStatus={pyStatus} profile={activeProfile} />
    </div>
  );
};

export default App;
