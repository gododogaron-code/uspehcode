import { useCallback, useEffect, useRef, useState } from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { ALL_TASKS, CURRICULUM } from '../data/curriculum';
import {
  deleteCloudProfile,
  fetchCloudProfiles,
  isCloudEnabled,
  loadLocalProfiles,
  normalizeProfile,
  saveLocalProfiles,
  upsertCloudProfile,
} from '../services/storageService';
import { ActivityLogItem, CourseId, ExamAttemptRecord, StudentProfile } from '../types';

const ACTIVE_ID_KEY = 'pykids98_active_profile_v1';

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function dayDiff(dateA: string, dateB: string): number {
  const a = new Date(dateA + 'T00:00:00').getTime();
  const b = new Date(dateB + 'T00:00:00').getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function useProfiles() {
  const [profiles, setProfiles] = useState<StudentProfile[]>(() => loadLocalProfiles());
  const [activeProfileId, setActiveProfileId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_ID_KEY);
    } catch {
      return null;
    }
  });
  const [recentBanner, setRecentBanner] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced' | 'offline'>(
    isCloudEnabled() ? 'syncing' : 'local'
  );
  const syncTimerRef = useRef<number | null>(null);

  // Persist locally
  useEffect(() => {
    saveLocalProfiles(profiles);
  }, [profiles]);

  useEffect(() => {
    try {
      if (activeProfileId) {
        localStorage.setItem(ACTIVE_ID_KEY, activeProfileId);
      } else {
        localStorage.removeItem(ACTIVE_ID_KEY);
      }
    } catch {
      // ignore
    }
  }, [activeProfileId]);

  // Initial & manual cloud sync
  const refreshFromCloud = useCallback(async () => {
    if (!isCloudEnabled()) {
      setSyncStatus('local');
      return;
    }
    setSyncStatus('syncing');
    const cloudProfiles = await fetchCloudProfiles();
    if (cloudProfiles === null) {
      setSyncStatus('offline');
      return;
    }
    // Cloud database is the single source of truth when online
    setProfiles(cloudProfiles);
    setSyncStatus('synced');
  }, []);

  useEffect(() => {
    refreshFromCloud();
  }, [refreshFromCloud]);

  const scheduleCloudPush = useCallback((profile: StudentProfile, immediate = false) => {
    if (!isCloudEnabled()) return;
    if (syncTimerRef.current) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    const doPush = async () => {
      setSyncStatus('syncing');
      const ok = await upsertCloudProfile(profile);
      setSyncStatus(ok ? 'synced' : 'offline');
    };
    if (immediate) {
      doPush();
    } else {
      syncTimerRef.current = window.setTimeout(doPush, 1200);
    }
  }, []);

  const activeProfile = profiles.find((p) => p.id === activeProfileId) ?? null;
  const isRestoringSession = Boolean(activeProfileId && !activeProfile && syncStatus === 'syncing');

  const showBanner = useCallback((msg: string) => {
    setRecentBanner(msg);
    setTimeout(() => {
      setRecentBanner((prev) => (prev === msg ? null : prev));
    }, 4500);
  }, []);

  const updateProfileById = useCallback(
    (targetId: string, updater: (p: StudentProfile) => StudentProfile, immediateCloud = true) => {
      setProfiles((prev) =>
        prev.map((p) => {
          if (p.id !== targetId) return p;

          const today = todayIso();
          let streakDays = p.streakDays || 1;
          if (p.lastActiveDate !== today) {
            const diff = dayDiff(p.lastActiveDate, today);
            streakDays = diff === 1 ? streakDays + 1 : 1;
          }

          let updated: StudentProfile = updater({
            ...p,
            lastActiveDate: today,
            streakDays,
          });

          // Check all 32 achievements
          const newlyUnlocked: string[] = [];
          for (const ach of ACHIEVEMENTS) {
            if (!updated.unlockedAchievements.includes(ach.id) && ach.check(updated, ALL_TASKS, CURRICULUM)) {
              newlyUnlocked.push(ach.id);
              const logItem: ActivityLogItem = {
                id: `ach-${ach.id}-${Date.now()}`,
                timestamp: new Date().toISOString(),
                type: 'achievement',
                title: `Получен бейдж: ${ach.icon} ${ach.title}`,
                xpGained: 25,
              };
              updated = {
                ...updated,
                xp: updated.xp + 25,
                unlockedAchievements: [...updated.unlockedAchievements, ach.id],
                activityLog: [logItem, ...updated.activityLog].slice(0, 60),
              };
            }
          }

          if (newlyUnlocked.length > 0 && targetId === activeProfileId) {
            const first = ACHIEVEMENTS.find((a) => a.id === newlyUnlocked[0]);
            if (first) {
              showBanner(`🏆 Новое достижение: ${first.icon} ${first.title} (+25 XP)!`);
            }
          }

          scheduleCloudPush(updated, immediateCloud);
          return updated;
        })
      );
    },
    [activeProfileId, scheduleCloudPush, showBanner]
  );

  const updateActiveProfile = useCallback(
    (updater: (p: StudentProfile) => StudentProfile, immediateCloud = true) => {
      if (!activeProfileId) return;
      updateProfileById(activeProfileId, updater, immediateCloud);
    },
    [activeProfileId, updateProfileById]
  );

  const createProfile = useCallback(
    (
      name: string,
      avatar: string,
      pin: string,
      autoLogin = false,
      courseId: CourseId = 'zero'
    ): { ok: boolean; error?: string; profile?: StudentProfile } => {
      const trimmed = name.trim();
      const duplicate = profiles.find((p) => p.name.toLowerCase() === trimmed.toLowerCase());
      if (duplicate) {
        return {
          ok: false,
          error: `Ученик с именем «${trimmed}» уже существует! Выбери другое имя.`,
        };
      }
      const today = todayIso();
      const profile: StudentProfile = normalizeProfile({
        id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: trimmed,
        avatar,
        pin: pin.trim(),
        courseId,
        createdAt: new Date().toISOString(),
        lastActiveDate: today,
        streakDays: 1,
        xp: 0,
        activityLog: [
          {
            id: `welcome-${Date.now()}`,
            timestamp: new Date().toISOString(),
            type: 'admin',
            title: 'Аккаунт создан преподавателем!',
            xpGained: 0,
          },
        ],
      });
      setProfiles((prev) => [profile, ...prev]);
      if (autoLogin) {
        setActiveProfileId(profile.id);
      }
      scheduleCloudPush(profile, true);
      return { ok: true, profile };
    },
    [profiles, scheduleCloudPush]
  );

  const loginByCredentials = useCallback(
    (name: string, pin: string): { ok: boolean; error?: string } => {
      const found = profiles.find((p) => p.name.toLowerCase() === name.trim().toLowerCase());
      if (!found) {
        return { ok: false, error: `Ученик «${name.trim()}» не найден. Проверь имя или создай новый кабинет.` };
      }
      if (found.pin && found.pin !== pin.trim()) {
        return { ok: false, error: 'Неверный PIN-код! Если забыл — попроси учителя сбросить PIN в админке.' };
      }
      setActiveProfileId(found.id);
      return { ok: true };
    },
    [profiles]
  );

  const loginProfile = useCallback((id: string) => {
    setActiveProfileId(id);
  }, []);

  const logoutProfile = useCallback(() => {
    setActiveProfileId(null);
  }, []);

  const deleteProfile = useCallback(
    (id: string) => {
      setProfiles((prev) => prev.filter((p) => p.id !== id));
      if (activeProfileId === id) {
        setActiveProfileId(null);
      }
      deleteCloudProfile(id);
    },
    [activeProfileId]
  );

  const markTheoryRead = useCallback(
    (theoryId: string, title: string) => {
      updateActiveProfile((p) => {
        if (p.completedTheoryIds.includes(theoryId)) return p;
        const logItem: ActivityLogItem = {
          id: `th-${theoryId}-${Date.now()}`,
          timestamp: new Date().toISOString(),
          type: 'theory',
          title: `Изучена теория: ${title}`,
          xpGained: 15,
        };
        return {
          ...p,
          xp: p.xp + 15,
          completedTheoryIds: [...p.completedTheoryIds, theoryId],
          activityLog: [logItem, ...p.activityLog].slice(0, 60),
        };
      });
    },
    [updateActiveProfile]
  );

  const recordQuizAnswer = useCallback(
    (quizId: string, isCorrect: boolean, xp: number, questionPreview: string) => {
      updateActiveProfile((p) => {
        const alreadySolved = p.solvedQuizIds.includes(quizId);
        const gainedXp = isCorrect && !alreadySolved ? xp : 0;
        const nextSolved = isCorrect && !alreadySolved ? [...p.solvedQuizIds, quizId] : p.solvedQuizIds;
        const nextLog =
          gainedXp > 0
            ? [
                {
                  id: `q-${quizId}-${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  type: 'quiz' as const,
                  title: `Тест пройден: ${questionPreview.slice(0, 45)}`,
                  xpGained: gainedXp,
                },
                ...p.activityLog,
              ].slice(0, 60)
            : p.activityLog;

        return {
          ...p,
          xp: p.xp + gainedXp,
          solvedQuizIds: nextSolved,
          quizAttempts: p.quizAttempts + 1,
          quizCorrectFirstTry: p.quizCorrectFirstTry + (isCorrect ? 1 : 0),
          activityLog: nextLog,
        };
      });
    },
    [updateActiveProfile]
  );

  const recordCodeRun = useCallback(() => {
    updateActiveProfile(
      (p) => ({
        ...p,
        codeRuns: p.codeRuns + 1,
      }),
      false
    );
  }, [updateActiveProfile]);

  const markTaskSolved = useCallback(
    (taskId: string, title: string, xp: number) => {
      updateActiveProfile((p) => {
        if (p.solvedTaskIds.includes(taskId)) return p;
        const logItem: ActivityLogItem = {
          id: `t-${taskId}-${Date.now()}`,
          timestamp: new Date().toISOString(),
          type: 'task',
          title: `Решена задача: ${title}`,
          xpGained: xp,
        };
        return {
          ...p,
          xp: p.xp + xp,
          solvedTaskIds: [...p.solvedTaskIds, taskId],
          activityLog: [logItem, ...p.activityLog].slice(0, 60),
        };
      });
    },
    [updateActiveProfile]
  );

  const recordExamResult = useCallback(
    (examId: string, moduleTitle: string, attempt: ExamAttemptRecord, xpReward: number) => {
      updateActiveProfile((p) => {
        const prevBest = p.examResults?.[examId];
        const earnedXp = !prevBest && attempt.grade >= 3 ? Math.round((xpReward * attempt.percent) / 100) : 0;

        const logItem: ActivityLogItem = {
          id: `exam-${examId}-${Date.now()}`,
          timestamp: new Date().toISOString(),
          type: 'exam',
          title: `Контрольная «${moduleTitle}»: оценка ${attempt.grade} (${attempt.percent}%)`,
          xpGained: earnedXp,
        };

        const nextRetakes = { ...(p.examRetakeAllowed || {}) };
        delete nextRetakes[examId];

        return {
          ...p,
          xp: p.xp + earnedXp,
          examResults: {
            ...(p.examResults || {}),
            [examId]: attempt,
          },
          examRetakeAllowed: nextRetakes,
          examHistory: [{ ...attempt, examId, moduleTitle }, ...(p.examHistory || [])].slice(0, 50),
          activityLog: [logItem, ...p.activityLog].slice(0, 60),
        };
      }, true);
    },
    [updateActiveProfile]
  );

  const adminGrantExamRetake = useCallback(
    (studentId: string, examId: string, moduleTitle: string) => {
      updateProfileById(
        studentId,
        (p) => ({
          ...p,
          examRetakeAllowed: {
            ...(p.examRetakeAllowed || {}),
            [examId]: true,
          },
          activityLog: [
            {
              id: `admin-retake-${examId}-${Date.now()}`,
              timestamp: new Date().toISOString(),
              type: 'admin' as const,
              title: `Учитель разрешил пересдачу контрольной «${moduleTitle}»`,
              xpGained: 0,
            },
            ...p.activityLog,
          ].slice(0, 60),
        }),
        true
      );
    },
    [updateProfileById]
  );

  const saveCode = useCallback(
    (key: string, code: string) => {
      updateActiveProfile(
        (p) => ({
          ...p,
          savedCode: {
            ...p.savedCode,
            [key]: code,
          },
        }),
        false
      );
    },
    [updateActiveProfile]
  );

  const updateProfileMeta = useCallback(
    (name: string, avatar: string) => {
      updateActiveProfile((p) => ({
        ...p,
        name: name.trim() || p.name,
        avatar,
      }));
    },
    [updateActiveProfile]
  );

  const adminResetPin = useCallback(
    (studentId: string, newPin: string) => {
      updateProfileById(
        studentId,
        (p) => ({
          ...p,
          pin: newPin.trim() || undefined,
        }),
        true
      );
    },
    [updateProfileById]
  );

  const adminSetCourse = useCallback(
    (studentId: string, courseId: CourseId) => {
      updateProfileById(
        studentId,
        (p) => ({
          ...p,
          courseId,
        }),
        true
      );
    },
    [updateProfileById]
  );

  const adminAddBonusXp = useCallback(
    (studentId: string, bonusXp: number, reason: string) => {
      updateProfileById(
        studentId,
        (p) => ({
          ...p,
          xp: Math.max(0, p.xp + bonusXp),
          activityLog: [
            {
              id: `admin-xp-${Date.now()}`,
              timestamp: new Date().toISOString(),
              type: 'admin' as const,
              title: `Учитель начислил бонус: ${reason}`,
              xpGained: bonusXp,
            },
            ...p.activityLog,
          ].slice(0, 60),
        }),
        true
      );
    },
    [updateProfileById]
  );

  const importProfileJson = useCallback(
    (jsonText: string): { ok: boolean; message: string } => {
      try {
        const data = JSON.parse(jsonText) as Partial<StudentProfile>;
        if (!data || typeof data.name !== 'string') {
          return { ok: false, message: 'Файл не похож на профиль UspehCode.' };
        }
        const imported = normalizeProfile({
          ...data,
          id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        });
        setProfiles((prev) => [imported, ...prev]);
        setActiveProfileId(imported.id);
        scheduleCloudPush(imported, true);
        return { ok: true, message: `Профиль «${imported.name}» успешно загружен!` };
      } catch {
        return { ok: false, message: 'Ошибка чтения JSON-файла.' };
      }
    },
    [scheduleCloudPush]
  );

  return {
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
  };
}
