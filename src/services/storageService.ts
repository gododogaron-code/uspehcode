import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { CourseId, StudentProfile } from '../types';

const PROFILES_KEY = 'pykids98_profiles_v1';
const TABLE_NAME = 'student_profiles';

const DEFAULT_FIREBASE_DB_URL = 'https://uspeh-51063-default-rtdb.europe-west1.firebasedatabase.app';
const FIREBASE_DB_URL = (
  (import.meta.env.VITE_FIREBASE_DB_URL as string | undefined) ||
  DEFAULT_FIREBASE_DB_URL
).replace(/\/+$/, '');
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

const fetchWithTimeout: typeof fetch = (input, init) => {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 7000);
  return fetch(input, { ...init, signal: controller.signal }).finally(() => {
    window.clearTimeout(timeoutId);
  });
};

let supabaseClient: SupabaseClient | null = null;
if (!FIREBASE_DB_URL && SUPABASE_URL && SUPABASE_ANON_KEY) {
  supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: { fetch: fetchWithTimeout },
  });
}

export function isCloudEnabled(): boolean {
  return Boolean(FIREBASE_DB_URL || supabaseClient);
}

export function getAdminPassword(): string {
  return (import.meta.env.VITE_ADMIN_PASSWORD as string | undefined) || 'uspeh2026';
}

export function normalizeProfile(raw: Partial<StudentProfile>): StudentProfile {
  const today = new Date().toISOString().slice(0, 10);
  const solvedTasks = Array.isArray(raw.solvedTaskIds) ? raw.solvedTaskIds : [];
  const validCourse: CourseId =
    raw.courseId === 'zero' || raw.courseId === 'pre-beginner' || raw.courseId === 'beginner'
      ? raw.courseId
      : solvedTasks.some((id) => id.startsWith('t'))
      ? 'beginner'
      : 'zero';
  return {
    id: raw.id || `user_${Date.now()}`,
    name: raw.name || 'Ученик',
    avatar: raw.avatar || 'invader',
    pin: raw.pin || undefined,
    courseId: validCourse,
    createdAt: raw.createdAt || new Date().toISOString(),
    lastActiveDate: raw.lastActiveDate || today,
    streakDays: raw.streakDays ?? 1,
    xp: raw.xp ?? 0,
    completedTheoryIds: Array.isArray(raw.completedTheoryIds) ? raw.completedTheoryIds : [],
    solvedQuizIds: Array.isArray(raw.solvedQuizIds) ? raw.solvedQuizIds : [],
    quizAttempts: raw.quizAttempts ?? 0,
    quizCorrectFirstTry: raw.quizCorrectFirstTry ?? 0,
    solvedTaskIds: Array.isArray(raw.solvedTaskIds) ? raw.solvedTaskIds : [],
    codeRuns: raw.codeRuns ?? 0,
    savedCode: raw.savedCode && typeof raw.savedCode === 'object' ? raw.savedCode : {},
    examResults: raw.examResults && typeof raw.examResults === 'object' ? raw.examResults : {},
    examRetakeAllowed:
      raw.examRetakeAllowed && typeof raw.examRetakeAllowed === 'object' ? raw.examRetakeAllowed : {},
    examHistory: Array.isArray(raw.examHistory) ? raw.examHistory : [],
    unlockedAchievements: Array.isArray(raw.unlockedAchievements) ? raw.unlockedAchievements : [],
    activityLog: Array.isArray(raw.activityLog) ? raw.activityLog : [],
  };
}

export function loadLocalProfiles(): StudentProfile[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((p) => normalizeProfile(p));
  } catch {
    return [];
  }
}

export function saveLocalProfiles(profiles: StudentProfile[]): void {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // ignore quota errors
  }
}

export async function fetchCloudProfiles(): Promise<StudentProfile[] | null> {
  if (FIREBASE_DB_URL) {
    try {
      const res = await fetchWithTimeout(`${FIREBASE_DB_URL}/${TABLE_NAME}.json`);
      if (!res.ok) {
        console.warn('[UspehCode] Firebase fetch error:', res.status);
        return null;
      }
      const data = (await res.json()) as Record<string, Partial<StudentProfile>> | null;
      if (!data || typeof data !== 'object') return [];
      return Object.entries(data).map(([id, raw]) => normalizeProfile({ ...raw, id }));
    } catch (err) {
      console.warn('[UspehCode] Firebase unreachable:', err);
      return null;
    }
  }

  if (!supabaseClient) return null;
  try {
    const { data, error } = await supabaseClient
      .from(TABLE_NAME)
      .select('id, data')
      .order('updated_at', { ascending: false });

    if (error) {
      console.warn('[UspehCode] Supabase fetch error:', error.message);
      return null;
    }
    if (!data) return [];
    return data.map((row: { id: string; data: Partial<StudentProfile> }) =>
      normalizeProfile({ ...row.data, id: row.id })
    );
  } catch (err) {
    console.warn('[UspehCode] Supabase unreachable:', err);
    return null;
  }
}

export async function upsertCloudProfile(profile: StudentProfile): Promise<boolean> {
  if (FIREBASE_DB_URL) {
    try {
      const res = await fetchWithTimeout(
        `${FIREBASE_DB_URL}/${TABLE_NAME}/${encodeURIComponent(profile.id)}.json`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(profile),
        }
      );
      if (!res.ok) {
        console.warn('[UspehCode] Firebase upsert error:', res.status);
        return false;
      }
      return true;
    } catch (err) {
      console.warn('[UspehCode] Firebase upsert failed:', err);
      return false;
    }
  }

  if (!supabaseClient) return false;
  try {
    const { error } = await supabaseClient.from(TABLE_NAME).upsert(
      {
        id: profile.id,
        name: profile.name,
        pin: profile.pin || '',
        xp: profile.xp,
        data: profile,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
    if (error) {
      console.warn('[UspehCode] Supabase upsert error:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[UspehCode] Supabase upsert failed:', err);
    return false;
  }
}

export async function deleteCloudProfile(id: string): Promise<boolean> {
  if (FIREBASE_DB_URL) {
    try {
      const res = await fetchWithTimeout(
        `${FIREBASE_DB_URL}/${TABLE_NAME}/${encodeURIComponent(id)}.json`,
        { method: 'DELETE' }
      );
      return res.ok;
    } catch {
      return false;
    }
  }

  if (!supabaseClient) return false;
  try {
    const { error } = await supabaseClient.from(TABLE_NAME).delete().eq('id', id);
    if (error) {
      console.warn('[UspehCode] Supabase delete error:', error.message);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
