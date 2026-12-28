import { useState } from 'react';
import { SYLLABUS } from '../data/syllabus';
import { VOCABULARY } from '../data/vocabulary';
import { QUESTIONS } from '../data/quizzes';
import { resetProgress, streakCount } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';

export function ProgressScreen({ progress, update, setForm, go }: ScreenProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const totalUnits = SYLLABUS.reduce((n, f) => n + f.units.length, 0);
  const totalWords = VOCABULARY.length;
  const totalQuestions = QUESTIONS.length;
  const attempts = progress.quizAttempts;
  const totalAnswered = attempts.reduce((n, a) => n + a.total, 0);
  const totalCorrect = attempts.reduce((n, a) => n + a.score, 0);
  const avg = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const streak = streakCount(progress.activeDays);

  return (
    <div className="screen">
      <h1>Your progress</h1>
      <p className="subtitle">Everything is stored offline in this browser/app on your device — no account needed.</p>

      <div className="stats-grid">
        <div className="stat"><div className="val">{progress.xp}</div><div className="lbl">Total XP</div></div>
        <div className="stat"><div className="val">{streak}</div><div className="lbl">Day streak</div></div>
        <div className="stat"><div className="val">{avg}%</div><div className="lbl">Quiz accuracy</div></div>
      </div>

      <div className="card">
        <h3>Overall milestones</h3>
        {[
          { label: 'Units completed', done: progress.completedLessons.length, total: totalUnits },
          { label: 'Words mastered', done: progress.masteredVocab.length, total: totalWords },
          { label: 'Questions attempted', done: totalAnswered, total: totalQuestions },
          { label: 'Active study days', done: progress.activeDays.length, total: 30 },
        ].map((m) => (
          <div key={m.label} style={{ marginBottom: 10 }}>
            <div className="quiz-bar" style={{ marginBottom: 3 }}>
              <span>{m.label}</span>
              <span>{Math.min(m.done, m.total)}/{m.total}</span>
            </div>
            <div className="progress-bar" style={{ margin: 0 }}>
              <div className="progress-fill" style={{ width: `${Math.min(100, (m.done / Math.max(1, m.total)) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="section-label">By form</div>
      {SYLLABUS.map((f) => {
        const unitsDone = f.units.filter((u) => progress.completedLessons.includes(u.id)).length;
        const words = VOCABULARY.filter((w) => w.form === f.form);
        const wordsDone = words.filter((w) => progress.masteredVocab.includes(w.id)).length;
        const formAttempts = attempts.filter((a) => a.form === f.form);
        const best = formAttempts.length
          ? Math.max(...formAttempts.map((a) => Math.round((a.score / Math.max(1, a.total)) * 100)))
          : 0;
        return (
          <div className="card card-tight" key={f.form}>
            <div className="card-head" style={{ marginBottom: 6 }}>
              <div>
                <strong style={{ fontSize: 14 }}>Form {f.form}</strong>
                <span className="pill pill-cefr" style={{ marginLeft: 7 }}>{f.cefr}</span>
              </div>
              <button className="btn btn-outline btn-sm" onClick={() => { setForm(f.form); go('home'); }}>Open</button>
            </div>
            <div className="note-small">
              Units {unitsDone}/{f.units.length} · Words {wordsDone}/{words.length} · Best quiz {best}%
            </div>
          </div>
        );
      })}

      <div className="card">
        <h3>Syllabus sources</h3>
        <p className="note-small">
          Based on <strong>DSKP KSSM Bahasa Inggeris Tingkatan 1–5</strong> (Bahagian Pembangunan Kurikulum, KPM) and the
          CEFR curriculum target levels (Form 1 Revise A2 → Form 5 B1 High). SPM 1119 paper formats are for guidance only;
          verify with your teacher or MPM.
        </p>
        <a className="source-link" href="https://bpk.moe.gov.my/kurikulum/kssm/kssm-tingkatan-4-dan-5" target="_blank" rel="noreferrer">
          BPK KSSM official portal ↗
        </a>
      </div>

      <div className="card">
        <h3>Reset progress</h3>
        <p className="note-small" style={{ marginBottom: 10 }}>
          Clears XP, completed units, mastered words, quiz history and all saved writing drafts on this device.
        </p>
        {confirmReset ? (
          <div className="btn-row">
            <button className="btn btn-ghost" onClick={() => setConfirmReset(false)}>Cancel</button>
            <button className="btn btn-red" onClick={() => { update(() => resetProgress()); setConfirmReset(false); }}>
              Yes, delete all
            </button>
          </div>
        ) : (
          <button className="btn btn-outline btn-block btn-sm" onClick={() => setConfirmReset(true)}>
            <Icon name="refresh" size={15} /> Reset progress
          </button>
        )}
      </div>
    </div>
  );
}
