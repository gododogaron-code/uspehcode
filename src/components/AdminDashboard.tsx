import React, { useMemo, useState } from 'react';
import { ACHIEVEMENTS, AVATARS, getRankForXp } from '../data/achievements';
import { RetroAvatar } from './RetroAvatar';
import { RetroIcon } from './RetroIcon';
import { ALL_EXAMS, ALL_QUIZZES, ALL_TASKS, COURSE_MAP, COURSES, CURRICULUM } from '../data/curriculum';
import { isCloudEnabled } from '../services/storageService';
import { CourseId, StudentProfile } from '../types';
import { RetroModal } from './RetroModal';
import {
  Award,
  CheckCircle2,
  Download,
  Eye,
  Gift,
  KeyRound,
  LogOut,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  Trash2,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react';

interface AdminDashboardProps {
  profiles: StudentProfile[];
  syncStatus: 'local' | 'syncing' | 'synced' | 'offline';
  onRefresh: () => void;
  onCreateStudent: (
    name: string,
    avatar: string,
    pin: string,
    courseId: CourseId
  ) => { ok: boolean; error?: string; profile?: StudentProfile };
  onResetPin: (studentId: string, newPin: string) => void;
  onSetCourse: (studentId: string, courseId: CourseId) => void;
  onAddBonusXp: (studentId: string, xp: number, reason: string) => void;
  onGrantExamRetake: (studentId: string, examId: string, moduleTitle: string) => void;
  onDeleteStudent: (studentId: string) => void;
  onExitAdmin: () => void;
}

function fmtSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}м ${s}с`;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  profiles,
  syncStatus,
  onRefresh,
  onCreateStudent,
  onResetPin,
  onSetCourse,
  onAddBonusXp,
  onGrantExamRetake,
  onDeleteStudent,
  onExitAdmin,
}) => {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'xp' | 'tasks' | 'exams' | 'date'>('xp');
  const [selectedId, setSelectedId] = useState<string | null>(profiles[0]?.id ?? null);
  const [inspectExamId, setInspectExamId] = useState<string | null>(null);
  const [newPin, setNewPin] = useState('');
  const [bonusXp, setBonusXp] = useState('50');
  const [bonusReason, setBonusReason] = useState('Отличная работа на уроке!');
  const [modalState, setModalState] = useState<{
    title: string;
    message: string;
    variant?: 'primary' | 'success' | 'danger' | 'purple';
    alertOnly?: boolean;
    confirmLabel?: string;
    onConfirm: () => void;
  } | null>(null);

  // Admin: Create Student Form State
  const [createName, setCreateName] = useState('');
  const [createAvatar, setCreateAvatar] = useState(AVATARS[0].id);
  const [createCourse, setCreateCourse] = useState<CourseId>('zero');
  const [createPin, setCreatePin] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));
  const [createNotice, setCreateNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (createName.trim().length < 2) {
      setCreateNotice({ type: 'err', text: 'Введи имя ученика (минимум 2 буквы).' });
      return;
    }
    if (!/^\d{4}$/.test(createPin)) {
      setCreateNotice({ type: 'err', text: 'PIN-код должен состоять ровно из 4 цифр.' });
      return;
    }
    const res = onCreateStudent(createName.trim(), createAvatar, createPin, createCourse);
    if (!res.ok) {
      setCreateNotice({ type: 'err', text: res.error || 'Ошибка создания аккаунта.' });
      return;
    }
    setCreateNotice({
      type: 'ok',
      text: `Создан аккаунт: Логин «${createName.trim()}», PIN: ${createPin}, Курс: ${COURSE_MAP[createCourse].shortTitle}. Передай эти данные ученику!`,
    });
    if (res.profile) setSelectedId(res.profile.id);
    setCreateName('');
    setCreatePin(String(Math.floor(1000 + Math.random() * 9000)));
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = profiles.filter((p) => !q || p.name.toLowerCase().includes(q));
    return [...list].sort((a, b) => {
      if (sortBy === 'xp') return b.xp - a.xp;
      if (sortBy === 'tasks') return b.solvedTaskIds.length - a.solvedTaskIds.length;
      if (sortBy === 'exams')
        return Object.keys(b.examResults || {}).length - Object.keys(a.examResults || {}).length;
      return b.lastActiveDate.localeCompare(a.lastActiveDate);
    });
  }, [profiles, search, sortBy]);

  const selected = profiles.find((p) => p.id === selectedId) ?? filtered[0] ?? null;

  // Global center stats
  const today = new Date().toISOString().slice(0, 10);
  const activeToday = profiles.filter((p) => p.lastActiveDate === today).length;
  const totalSolvedTasks = profiles.reduce((acc, p) => acc + p.solvedTaskIds.length, 0);
  const allExamGrades = profiles.flatMap((p) => Object.values(p.examResults || {}).map((e) => e.grade));
  const avgGrade =
    allExamGrades.length > 0
      ? (allExamGrades.reduce((a, b) => a + b, 0) / allExamGrades.length).toFixed(2)
      : '—';

  const handleExportCsv = () => {
    const header = [
      'Имя',
      'Уровень',
      'XP',
      `Задач (из ${ALL_TASKS.length})`,
      `Тестов (из ${ALL_QUIZZES.length})`,
      `Контрольных (из ${ALL_EXAMS.length})`,
      'Средняя оценка',
      `Бейджей (из ${ACHIEVEMENTS.length})`,
      'Серия дней',
      'Последний визит',
    ];
    const rows = profiles.map((p) => {
      const rank = getRankForXp(p.xp).current;
      const grades = Object.values(p.examResults || {}).map((e) => e.grade);
      const avg = grades.length ? (grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(1) : '-';
      return [
        `"${p.name}"`,
        rank.level,
        p.xp,
        p.solvedTaskIds.length,
        p.solvedQuizIds.length,
        grades.length,
        avg,
        p.unlockedAchievements.length,
        p.streakDays,
        p.lastActiveDate,
      ].join(';');
    });
    const csv = '\uFEFF' + [header.join(';'), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uspehcode-report-${today}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen p-3 sm:p-5 max-w-7xl mx-auto space-y-4">
      {/* Admin Header Window */}
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-purple">
          <div className="flex items-center gap-2">
            <Shield size={16} />
            <span>USPEHCODE ADMIN PANEL — КАБИНЕТ ПРЕПОДАВАТЕЛЯ</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-code text-xs">
              {isCloudEnabled()
                ? syncStatus === 'synced'
                  ? '☁ ОБЛАКО: ОК'
                  : syncStatus === 'syncing'
                  ? '☁ СИНХРОНИЗАЦИЯ...'
                  : '⚠ ОБЛАКО ОФФЛАЙН'
                : '💾 ЛОКАЛЬНЫЙ РЕЖИМ'}
            </span>
          </div>
        </div>

        <div className="p-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs">
            {isCloudEnabled() ? (
              <span className="text-accent-green font-bold">
                ✔ Облачное хранилище подключено: все аккаунты детей из дома синхронизируются автоматически.
              </span>
            ) : (
              <span className="text-accent-amber font-bold">
                ℹ Работает локальный режим. Чтобы видеть учеников из дома онлайн — подключите облачную базу данных в .env.
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={onRefresh} className="retro-btn min-h-[38px]">
              <RefreshCw size={14} /> Обновить
            </button>
            <button type="button" onClick={handleExportCsv} className="retro-btn retro-btn-success min-h-[38px]">
              <Download size={14} /> Экспорт CSV (Excel)
            </button>
            <button type="button" onClick={onExitAdmin} className="retro-btn retro-btn-danger min-h-[38px]">
              <LogOut size={14} /> Выйти из Админки
            </button>
          </div>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="retro-window p-3">
          <div className="text-xs uppercase font-bold text-dim">Всего учеников</div>
          <div className="font-code text-2xl font-bold text-accent-cyan mt-1">{profiles.length}</div>
        </div>
        <div className="retro-window p-3">
          <div className="text-xs uppercase font-bold text-dim">Активны сегодня</div>
          <div className="font-code text-2xl font-bold text-accent-green mt-1">{activeToday}</div>
        </div>
        <div className="retro-window p-3">
          <div className="text-xs uppercase font-bold text-dim">Решено задач (всего)</div>
          <div className="font-code text-2xl font-bold text-accent-amber mt-1">{totalSolvedTasks}</div>
        </div>
        <div className="retro-window p-3">
          <div className="text-xs uppercase font-bold text-dim">Средняя оценка (контрольные)</div>
          <div className="font-code text-2xl font-bold text-accent-pink mt-1">{avgGrade}</div>
        </div>
      </div>

      {/* Admin: Create New Student Account Panel */}
      <div className="retro-window">
        <div className="retro-titlebar retro-titlebar-teal">
          <div className="flex items-center gap-2">
            <UserPlus size={15} />
            <span>Создать новый аккаунт ученика (доступно только администратору)</span>
          </div>
        </div>
        <form onSubmit={handleCreateStudent} className="p-3.5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-bold uppercase text-dim mb-1">
                Имя / Логин ученика:
              </label>
              <input
                value={createName}
                onChange={(e) => setCreateName(e.target.value)}
                maxLength={24}
                placeholder="Например: Максим И."
                className="retro-input w-full"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold uppercase text-dim mb-1">
                PIN-код (4 цифры):
              </label>
              <div className="flex gap-1">
                <input
                  value={createPin}
                  onChange={(e) => setCreatePin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  maxLength={4}
                  className="retro-input w-full font-code font-bold text-center tracking-widest"
                />
                <button
                  type="button"
                  title="Сгенерировать случайный PIN"
                  onClick={() => setCreatePin(String(Math.floor(1000 + Math.random() * 9000)))}
                  className="retro-btn !px-2 text-xs shrink-0"
                >
                  <RetroIcon icon="dice" size={16} />
                </button>
              </div>
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold uppercase text-dim mb-1">Аватар:</label>
              <div className="flex gap-1 overflow-x-auto pb-1">
                {AVATARS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    title={a.label}
                    onClick={() => setCreateAvatar(a.id)}
                    className={`w-9 h-9 border flex items-center justify-center shrink-0 cursor-pointer ${
                      createAvatar === a.id ? 'retro-btn-primary' : 'retro-inset'
                    }`}
                  >
                    <RetroAvatar avatar={a.id} size={24} title={a.label} />
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <button type="submit" className="retro-btn retro-btn-success w-full min-h-[38px]">
                + Создать
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase text-dim">Курс ученика:</span>
            {COURSES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCreateCourse(c.id)}
                className={`retro-btn !py-1 !px-2.5 text-xs ${
                  createCourse === c.id ? 'retro-btn-primary' : ''
                }`}
              >
                <RetroIcon icon={c.icon} size={13} /> {c.shortTitle}
              </button>
            ))}
          </div>

          {createNotice && (
            <div
              className={`p-2 border text-xs font-bold ${
                createNotice.type === 'ok'
                  ? 'border-[var(--dos-green)] text-accent-green'
                  : 'border-[var(--dos-red)] text-accent-red'
              }`}
            >
              {createNotice.type === 'ok' ? '✔ ' : '⚠ '}
              {createNotice.text}
            </div>
          )}
        </form>
      </div>

      {/* Main Split: Students Table + Selected Student Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* LEFT: Students List */}
        <div className="lg:col-span-5 retro-window">
          <div className="retro-titlebar">
            <div className="flex items-center gap-2">
              <Users size={15} />
              <span>Список учеников ({filtered.length})</span>
            </div>
          </div>

          <div className="p-3 space-y-3">
            <div className="flex items-center gap-2">
              <Search size={15} className="text-dim shrink-0" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск по имени..."
                className="retro-input w-full min-w-0"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 text-xs">
              <span className="text-dim self-center">Сортировка:</span>
              {([
                ['xp', 'XP'],
                ['tasks', 'Задачи'],
                ['exams', 'Контрольные'],
                ['date', 'Дата'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSortBy(key)}
                  className={`retro-btn !py-1 !px-2 text-[11px] ${sortBy === key ? 'retro-btn-primary' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="retro-inset p-4 text-center text-xs text-dim">
                  Учеников пока нет.
                </div>
              ) : (
                filtered.map((st) => {
                  const isSel = selected?.id === st.id;
                  const examsCount = Object.keys(st.examResults || {}).length;
                  return (
                    <div
                      key={st.id}
                      onClick={() => setSelectedId(st.id)}
                      className={`retro-inset p-2.5 cursor-pointer flex items-center justify-between gap-2 ${
                        isSel ? 'border-2 border-[var(--dos-amber)]' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-10 h-10 retro-inset flex items-center justify-center shrink-0">
                          <RetroAvatar avatar={st.avatar} size={28} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-sm truncate">{st.name}</div>
                          <div className="text-[11px] text-dim font-code">
                            Задач: {st.solvedTaskIds.length}/{ALL_TASKS.length} • Тестов: {st.solvedQuizIds.length}/{ALL_QUIZZES.length}
                          </div>
                          <div className="text-[11px] text-dim font-code">
                            Контр: {examsCount}/{ALL_EXAMS.length} • Бейджи: {st.unlockedAchievements.length}/{ACHIEVEMENTS.length}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-code font-bold text-sm text-accent-amber">{st.xp} XP</div>
                        <div className="text-[10px] font-code text-dim">{st.lastActiveDate}</div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Detailed Inspector for Selected Student */}
        <div className="lg:col-span-7 space-y-4">
          {selected ? (
            <>
              {/* Student Profile & Admin Actions */}
              <div className="retro-window">
                <div className="retro-titlebar retro-titlebar-teal">
                  <span className="inline-flex items-center gap-2">
                    <RetroAvatar avatar={selected.avatar} size={18} />
                    <span>Карточка ученика: {selected.name}</span>
                  </span>
                  <span className="font-code text-xs">PIN: {selected.pin || 'нет'}</span>
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div className="retro-inset p-2">
                      <div className="text-[10px] text-dim uppercase">Ранг</div>
                      <div className="text-xs font-bold mt-0.5">
                        Ур.{getRankForXp(selected.xp).current.level} ({selected.xp} XP)
                      </div>
                    </div>
                    <div className="retro-inset p-2">
                      <div className="text-[10px] text-dim uppercase">Задачи</div>
                      <div className="font-code text-sm font-bold text-accent-green">
                        {selected.solvedTaskIds.length}/{ALL_TASKS.length}
                      </div>
                    </div>
                    <div className="retro-inset p-2">
                      <div className="text-[10px] text-dim uppercase">Тесты</div>
                      <div className="font-code text-sm font-bold text-accent-cyan">
                        {selected.solvedQuizIds.length}/{ALL_QUIZZES.length}
                      </div>
                    </div>
                    <div className="retro-inset p-2">
                      <div className="text-[10px] text-dim uppercase">Бейджи</div>
                      <div className="font-code text-sm font-bold text-accent-pink">
                        {selected.unlockedAchievements.length}/{ACHIEVEMENTS.length}
                      </div>
                    </div>
                  </div>

                  {/* Admin Course Switcher for Student */}
                  <div className="retro-inset p-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-accent-cyan">
                      Назначенный курс ученика:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {COURSES.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => onSetCourse(selected.id, c.id)}
                          className={`retro-btn !py-1 !px-2.5 text-xs ${
                            (selected.courseId ?? 'zero') === c.id ? 'retro-btn-primary' : ''
                          }`}
                        >
                          <RetroIcon icon={c.icon} size={13} /> {c.shortTitle}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Admin Controls: Reset PIN + Bonus XP + Delete */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--dos-border)]">
                    <div className="retro-inset p-2.5 space-y-2">
                      <div className="text-xs font-bold flex items-center gap-1.5">
                        <KeyRound size={13} /> Сменить PIN-код ученику
                      </div>
                      <div className="flex gap-1.5">
                        <input
                          value={newPin}
                          onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="Новый PIN (4 цифры)"
                          className="retro-input flex-1 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (newPin && newPin.length !== 4) {
                              setModalState({
                                title: '⚠ Проверка PIN-кода',
                                message: 'PIN-код должен состоять ровно из 4 цифр.',
                                variant: 'danger',
                                alertOnly: true,
                                confirmLabel: 'Понятно',
                                onConfirm: () => setModalState(null),
                              });
                              return;
                            }
                            onResetPin(selected.id, newPin);
                            setNewPin('');
                            setModalState({
                              title: '✔ PIN-код обновлён',
                              message: newPin
                                ? `Новый PIN-код для «${selected.name}»: ${newPin}`
                                : `PIN-код для «${selected.name}» сброшен.`,
                              variant: 'success',
                              alertOnly: true,
                              confirmLabel: 'Готово',
                              onConfirm: () => setModalState(null),
                            });
                          }}
                          className="retro-btn retro-btn-primary text-xs"
                        >
                          OK
                        </button>
                      </div>
                    </div>

                    <div className="retro-inset p-2.5 space-y-2 min-w-0">
                      <div className="text-xs font-bold flex items-center gap-1.5">
                        <Gift size={13} /> Начислить бонус XP
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <input
                          type="number"
                          value={bonusXp}
                          onChange={(e) => setBonusXp(e.target.value)}
                          className="retro-input w-16 text-xs"
                        />
                        <input
                          value={bonusReason}
                          onChange={(e) => setBonusReason(e.target.value)}
                          className="retro-input flex-1 min-w-[110px] text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const val = parseInt(bonusXp, 10);
                            if (!isNaN(val) && val !== 0) {
                              onAddBonusXp(selected.id, val, bonusReason || 'Бонус от учителя');
                            }
                          }}
                          className="retro-btn retro-btn-success text-xs shrink-0"
                        >
                          +XP
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        const target = selected;
                        setModalState({
                          title: '🗑 Удаление аккаунта',
                          message: `Точно удалить аккаунт ученика «${target.name}» навсегда?\nВсе его задачи, тесты и контрольные будут удалены.`,
                          variant: 'danger',
                          confirmLabel: 'Удалить навсегда',
                          onConfirm: () => {
                            onDeleteStudent(target.id);
                            setSelectedId(null);
                            setModalState(null);
                          },
                        });
                      }}
                      className="retro-btn retro-btn-danger text-xs"
                    >
                      <Trash2 size={13} /> Удалить аккаунт
                    </button>
                  </div>
                </div>
              </div>

              {/* Exam Results Table + Review & Retake Controls */}
              <div className="retro-window">
                <div className="retro-titlebar">
                  <span className="inline-flex items-center gap-2"><RetroIcon icon="clock" size={15} /> Результаты контрольных работ ({Object.keys(selected.examResults || {}).length} / {ALL_EXAMS.length})</span>
                </div>
                <div className="p-3 space-y-3 overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--dos-border)] text-dim">
                        <th className="py-1.5 pr-2">Модуль</th>
                        <th className="py-1.5 px-2">Оценка</th>
                        <th className="py-1.5 px-2">Баллы</th>
                        <th className="py-1.5 px-2">Время</th>
                        <th className="py-1.5 pl-2 text-right">Действия учителя</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CURRICULUM.map((m) => {
                        const r = selected.examResults?.[m.exam.id];
                        const retakeOpen = Boolean(selected.examRetakeAllowed?.[m.exam.id]);
                        const isInspecting = inspectExamId === m.exam.id;
                        return (
                          <tr key={m.id} className="border-b border-[var(--dos-border)]/40 last:border-0">
                            <td className="py-1.5 pr-2 font-bold">
                              {m.number}. {m.title}
                            </td>
                            <td className="py-1.5 px-2 font-code font-bold">
                              {r ? (
                                <span
                                  className={
                                    r.grade >= 4
                                      ? 'text-accent-green'
                                      : r.grade === 3
                                      ? 'text-accent-amber'
                                      : 'text-accent-red'
                                  }
                                >
                                  {r.grade} ({r.percent}%)
                                </span>
                              ) : (
                                <span className="text-dim">Не сдана</span>
                              )}
                            </td>
                            <td className="py-1.5 px-2 font-code">{r ? `${r.score}/${r.maxScore}` : '—'}</td>
                            <td className="py-1.5 px-2 font-code">{r ? fmtSec(r.timeSpentSeconds) : '—'}</td>
                            <td className="py-1.5 pl-2 text-right whitespace-nowrap">
                              {r ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => setInspectExamId(isInspecting ? null : m.exam.id)}
                                    className={`retro-btn !py-0.5 !px-2 text-[11px] ${
                                      isInspecting ? 'retro-btn-primary' : ''
                                    }`}
                                    title="Посмотреть все ответы и код ученика"
                                  >
                                    <Eye size={12} /> {isInspecting ? 'Скрыть' : 'Разбор'}
                                  </button>
                                  {retakeOpen ? (
                                    <span className="retro-tag text-[10px] text-accent-green">
                                      ✔ Открыта
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onGrantExamRetake(selected.id, m.exam.id, `Модуль ${m.number}: ${m.title}`)
                                      }
                                      className="retro-btn retro-btn-purple !py-0.5 !px-2 text-[11px]"
                                      title="Разрешить ученику пересдать эту контрольную"
                                    >
                                      <RotateCcw size={12} /> Пересдача
                                    </button>
                                  )}
                                </div>
                              ) : (
                                <span className="text-dim">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {/* Detailed Teacher Exam Breakdown */}
                  {inspectExamId &&
                    (() => {
                      const mod = CURRICULUM.find((m) => m.exam.id === inspectExamId);
                      const rec = selected.examResults?.[inspectExamId];
                      if (!mod || !rec) return null;
                      const qAns = rec.quizAnswers || {};
                      const tSubs = rec.taskSubmissions || {};
                      return (
                        <div className="retro-inset p-3 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dos-border)] pb-2">
                            <div className="font-bold text-xs text-accent-cyan uppercase flex items-center gap-1.5">
                              <RetroIcon icon="search" size={14} /> Подробный разбор: {mod.exam.title} ({selected.name})
                            </div>
                            <button
                              type="button"
                              onClick={() => setInspectExamId(null)}
                              className="retro-btn !py-0.5 !px-2 text-[11px]"
                            >
                              Закрыть ×
                            </button>
                          </div>

                          {/* Quiz Answers */}
                          <div className="space-y-1.5">
                            <div className="text-[11px] font-bold uppercase text-dim">Тестовые вопросы:</div>
                            {mod.exam.questions.map((q, idx) => {
                              const chosenIdx = qAns[q.id];
                              const answered = chosenIdx !== undefined;
                              const ok = answered && chosenIdx === q.correctIndex;
                              return (
                                <div key={q.id} className="p-2 border border-[var(--dos-border)] text-xs flex items-start gap-2">
                                  {ok ? (
                                    <CheckCircle2 size={14} className="text-accent-green shrink-0 mt-0.5" />
                                  ) : (
                                    <XCircle size={14} className="text-accent-red shrink-0 mt-0.5" />
                                  )}
                                  <div className="space-y-0.5">
                                    <div className="font-bold">
                                      {idx + 1}. {q.question}
                                    </div>
                                    <div>
                                      Ответ ученика:{' '}
                                      <strong className={ok ? 'text-accent-green' : 'text-accent-red'}>
                                        {answered ? q.options[chosenIdx] : 'Не выбран (нет данных)'}
                                      </strong>
                                      {!ok && (
                                        <span className="ml-2 text-dim">
                                          | Верно: <strong className="text-accent-green">{q.options[q.correctIndex]}</strong>
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Practical Tasks */}
                          <div className="space-y-2">
                            <div className="text-[11px] font-bold uppercase text-dim">Практические задачи:</div>
                            {mod.exam.tasks.map((t, idx) => {
                              const sub = tSubs[t.id];
                              const ok = Boolean(sub?.passed);
                              return (
                                <div key={t.id} className="p-2 border border-[var(--dos-border)] text-xs space-y-1.5">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-bold">
                                      Задача {idx + 1}: {t.title}
                                    </span>
                                    <span className={ok ? 'text-accent-green font-bold' : 'text-accent-red font-bold'}>
                                      {ok ? '✔ ЗАЧТЕНО' : '✘ НЕ ЗАЧТЕНО'}
                                    </span>
                                  </div>
                                  {sub ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                      <div>
                                        <div className="text-[10px] text-dim mb-0.5">Код ученика:</div>
                                        <pre className="retro-dos p-2 font-code text-[11px] whitespace-pre-wrap m-0">
                                          {sub.code || '(пусто)'}
                                        </pre>
                                      </div>
                                      <div>
                                        <div className="text-[10px] text-dim mb-0.5">Вывод:</div>
                                        <pre className="retro-dos p-2 font-code text-[11px] whitespace-pre-wrap m-0">
                                          {sub.stdout || '(пусто)'}
                                        </pre>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="text-[11px] text-dim">
                                      (Контрольная сдавалась до обновления сохранения кода)
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}
                </div>
              </div>

              {/* Achievements & Module Progress */}
              <div className="retro-window">
                <div className="retro-titlebar retro-titlebar-inactive">
                  <div className="flex items-center gap-2">
                    <Award size={14} />
                    <span>Открытые достижения ({selected.unlockedAchievements.length} / {ACHIEVEMENTS.length})</span>
                  </div>
                </div>
                <div className="p-3 flex flex-wrap gap-1.5">
                  {selected.unlockedAchievements.length === 0 ? (
                    <span className="text-xs text-dim">Достижений пока нет.</span>
                  ) : (
                    selected.unlockedAchievements.map((aid) => {
                      const def = ACHIEVEMENTS.find((a) => a.id === aid);
                      if (!def) return null;
                      return (
                        <span key={aid} className="retro-tag">
                          <RetroIcon icon={def.icon} size={14} /> {def.title}
                        </span>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Activity Log */}
              <div className="retro-window">
                <div className="retro-titlebar retro-titlebar-inactive">
                  <span className="inline-flex items-center gap-2"><RetroIcon icon="book" size={15} /> Последние действия ученика</span>
                </div>
                <div className="p-3 max-h-56 overflow-y-auto space-y-1">
                  {selected.activityLog.slice(0, 20).map((log) => (
                    <div key={log.id} className="retro-inset px-2.5 py-1 flex items-center justify-between gap-2 text-xs">
                      <span className="truncate">{log.title}</span>
                      <span className="font-code text-[11px] text-dim shrink-0">
                        {log.xpGained > 0 ? `+${log.xpGained} XP • ` : ''}
                        {log.timestamp.slice(0, 10)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="retro-window p-8 text-center text-sm text-dim">
              Выбери ученика в списке слева, чтобы посмотреть подробную статистику, контрольные и достижения.
            </div>
          )}
        </div>
      </div>

      {modalState && (
        <RetroModal
          open={true}
          title={modalState.title}
          message={modalState.message}
          variant={modalState.variant}
          alertOnly={modalState.alertOnly}
          confirmLabel={modalState.confirmLabel}
          onConfirm={modalState.onConfirm}
          onCancel={() => setModalState(null)}
        />
      )}
    </div>
  );
};
