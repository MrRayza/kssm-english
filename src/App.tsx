import { useEffect, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { LessonsScreen } from './components/LessonsScreen';
import { VocabScreen } from './components/VocabScreen';
import { QuizScreen } from './components/QuizScreen';
import { SkillsScreen } from './components/SkillsScreen';
import { ProgressScreen } from './components/ProgressScreen';
import { Icon, type IconName } from './components/Icons';
import { loadProgress, saveProgress, type Progress } from './lib/storage';
import type { ScreenProps, Tab } from './lib/appTypes';

const NAV: { tab: Tab; label: string; icon: IconName }[] = [
  { tab: 'home', label: 'Home', icon: 'home' },
  { tab: 'lessons', label: 'Lessons', icon: 'book' },
  { tab: 'vocab', label: 'Vocab', icon: 'cards' },
  { tab: 'quiz', label: 'Quiz', icon: 'quiz' },
  { tab: 'skills', label: 'Skills', icon: 'pen' },
  { tab: 'progress', label: 'Progress', icon: 'chart' },
];

const FORM_KEY = 'kssm-english-form';

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [form, setFormState] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(FORM_KEY));
      return saved >= 1 && saved <= 5 ? saved : 1;
    } catch {
      return 1;
    }
  });
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [quizUnit, setQuizUnit] = useState<string | undefined>(undefined);

  const setForm = (next: number) => {
    setFormState(next);
    try { localStorage.setItem(FORM_KEY, String(next)); } catch { /* ignore */ }
  };

  const update = (fn: (p: Progress) => Progress) => {
    setProgress((prev) => {
      const next = fn(prev);
      saveProgress(next);
      return next;
    });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tab, form]);

  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline caching optional */ });
    }
  }, []);

  const props: ScreenProps = { form, setForm, progress, update, go: setTab, quizUnit, setQuizUnit };

  return (
    <div className="app">
      <header className="header">
        <div className="header-row">
          <div className="brand">
            <div className="brand-mark">E</div>
            <div>
              <div className="brand-title">English KSSM</div>
              <div className="brand-sub">Form 1–5 · CEFR-aligned</div>
            </div>
          </div>
          <div className="header-xp">
            <button onClick={() => setTab('progress')} aria-label="View progress">
              <Icon name="trophy" size={14} /> {progress.xp} XP
            </button>
          </div>
        </div>
      </header>

      <main className="content" key={`${tab}-${form}`}>
        {tab === 'home' && <HomeScreen {...props} />}
        {tab === 'lessons' && <LessonsScreen {...props} />}
        {tab === 'vocab' && <VocabScreen {...props} />}
        {tab === 'quiz' && <QuizScreen {...props} />}
        {tab === 'skills' && <SkillsScreen {...props} />}
        {tab === 'progress' && <ProgressScreen {...props} />}
      </main>

      <nav className="bottom-nav" aria-label="Main navigation">
        {NAV.map((item) => (
          <button
            key={item.tab}
            className={`nav-item ${tab === item.tab ? 'active' : ''}`}
            onClick={() => setTab(item.tab)}
            aria-current={tab === item.tab ? 'page' : undefined}
          >
            <span className="nav-icon"><Icon name={item.icon} size={19} /></span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
