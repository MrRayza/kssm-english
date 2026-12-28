import { getForm, SYLLABUS } from '../data/syllabus';
import { getVocabForForm } from '../data/vocabulary';
import { getQuestionsForForm } from '../data/quizzes';
import { streakCount } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';

export function HomeScreen({ form, setForm, progress, go }: ScreenProps) {
  const current = getForm(form);
  const formWords = getVocabForForm(form);
  const formQuestions = getQuestionsForForm(form);
  const masteredHere = formWords.filter((w) => progress.masteredVocab.includes(w.id)).length;
  const lessonsHere = current.units.filter((u) => progress.completedLessons.includes(u.id)).length;
  const streak = streakCount(progress.activeDays);
  const quizAttempts = progress.quizAttempts.filter((a) => a.form === form);
  const bestScore = quizAttempts.length
    ? Math.max(...quizAttempts.map((a) => Math.round((a.score / Math.max(1, a.total)) * 100)))
    : 0;

  return (
    <div className="screen">
      <h1>Assalamualaikum &amp; welcome!</h1>
      <p className="subtitle">Learn English the Malaysian way — aligned to DSKP KSSM &amp; CEFR, Form 1 to Form 5.</p>

      <div className="section-label">Choose your form</div>
      <div className="form-grid">
        {SYLLABUS.map((f) => {
          const done = f.units.every((u) => progress.completedLessons.includes(u.id));
          return (
            <button
              key={f.form}
              className={`form-btn ${form === f.form ? 'active' : ''}`}
              onClick={() => setForm(f.form)}
              aria-label={`Form ${f.form}, CEFR ${f.cefr}`}
            >
              <span className="num">{f.form}</span>
              <span className="lvl">{f.cefr.replace('Revise ', '')}</span>
              {done ? <span className="dot" /> : <span style={{ height: 6 }} />}
            </button>
          );
        })}
      </div>

      <div className="hero">
        <div className="hero-top">
          <span className="pill pill-cefr">CEFR {current.cefr}</span>
          <span className="pill" style={{ background: 'rgba(255,255,255,.16)', color: '#fff' }}>
            Form {current.form} · {current.stage}
          </span>
        </div>
        <h2>Form {current.form} English</h2>
        <p>{current.overview}</p>
        <div className="hero-meta">{current.examFocus}</div>
      </div>

      <div className="stats-grid">
        <div className="stat"><div className="val">{progress.xp}</div><div className="lbl">Total XP</div></div>
        <div className="stat"><div className="val">{streak}</div><div className="lbl">Day streak</div></div>
        <div className="stat"><div className="val">{lessonsHere}/{current.units.length}</div><div className="lbl">Units done</div></div>
      </div>

      <div className="section-label">CEFR roadmap</div>
      <div className="card card-tight">
        <div className="roadmap">
          {SYLLABUS.map((f) => (
            <div key={f.form} className={`road-step ${f.form === form ? 'current' : f.form < form ? 'done' : ''}`}>
              F{f.form}
              <small>{f.cefr.replace('Revise ', '')}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="section-label">Start studying · Form {form}</div>
      <div className="quick-grid">
        <button className="quick-btn q-lessons" onClick={() => go('lessons')}>
          <span className="qi"><Icon name="book" size={19} /></span>
          <span>Lessons<small>{current.units.length} syllabus units</small></span>
        </button>
        <button className="quick-btn q-quiz" onClick={() => go('quiz')}>
          <span className="qi"><Icon name="quiz" size={19} /></span>
          <span>Quiz<small>{formQuestions.length} questions · best {bestScore}%</small></span>
        </button>
        <button className="quick-btn q-vocab" onClick={() => go('vocab')}>
          <span className="qi"><Icon name="cards" size={19} /></span>
          <span>Vocabulary<small>{masteredHere}/{formWords.length} mastered</small></span>
        </button>
        <button className="quick-btn q-writing" onClick={() => go('skills')}>
          <span className="qi"><Icon name="pen" size={19} /></span>
          <span>Writing &amp; Skills<small>Guides, prompts &amp; speaking</small></span>
        </button>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h3>About this app</h3>
        <p className="note-small">
          Content follows the <strong>DSKP KSSM Bahasa Inggeris</strong> (Forms 1–5) four themes, Language Awareness grammar,
          the four skills and Literature in Action. It is a study companion, not an official MOE textbook — always confirm exam
          specifications with your school or MPM. All progress is saved offline on this device.
        </p>
      </div>
    </div>
  );
}
