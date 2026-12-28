import { useEffect, useState } from 'react';
import { getForm } from '../data/syllabus';
import { getQuestionsForForm, type QuizQuestion } from '../data/quizzes';
import { recordQuiz, todayKey } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';

const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

export function QuizScreen({ form, progress, update, quizUnit, setQuizUnit }: ScreenProps) {
  const data = getForm(form);
  const [filter, setFilter] = useState<string>(quizUnit ?? 'all');
  const [stage, setStage] = useState<'setup' | 'active' | 'result'>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<QuizQuestion[]>([]);
  const [answered, setAnswered] = useState(0);

  useEffect(() => {
    setFilter(quizUnit ?? 'all');
    setStage('setup');
    setSelected(null);
  }, [form, quizUnit]);

  const pool = getQuestionsForForm(form, filter === 'all' ? undefined : filter);
  const question = questions[idx];
  const xpEarned = score * 5 + (questions.length > 0 && score === questions.length ? 10 : 0);

  const start = () => {
    const qs = shuffle(getQuestionsForForm(form, filter === 'all' ? undefined : filter));
    if (qs.length === 0) return;
    setQuestions(qs);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setMissed([]);
    setAnswered(0);
    setStage('active');
  };

  const choose = (option: number) => {
    if (selected !== null || !question) return;
    setSelected(option);
    setAnswered((a) => a + 1);
    if (option === question.answer) {
      setScore((s) => s + 1);
    } else {
      setMissed((m) => [...m, question]);
    }
  };

  const next = () => {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      update((p) => recordQuiz(p, { form, unitId: filter === 'all' ? undefined : filter, score, total: questions.length, date: todayKey() }));
      setStage('result');
    }
  };

  if (stage === 'setup') {
    return (
      <div className="screen">
        <h1>Quiz · Form {form}</h1>
        <p className="subtitle">CEFR {data.cefr} · KSSM-style grammar and Use of English questions with instant explanations.</p>

        <div className="section-label">Choose a unit</div>
        <div className="chip-row">
          <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => { setFilter('all'); setQuizUnit(undefined); }}>
            All units
          </button>
          {data.units.map((u) => {
            const count = getQuestionsForForm(form, u.id).length;
            if (count === 0) return null;
            return (
              <button
                key={u.id}
                className={`chip ${filter === u.id ? 'active' : ''}`}
                onClick={() => { setFilter(u.id); setQuizUnit(u.id); }}
              >
                {u.title} ({count})
              </button>
            );
          })}
        </div>

        <div className="card">
          <h3>{filter === 'all' ? `All Form ${form} topics` : data.units.find((u) => u.id === filter)?.title}</h3>
          <p className="subtitle" style={{ marginBottom: 12 }}>
            {pool.length} questions · 5 XP for each correct answer · +10 XP bonus for a perfect score.
          </p>
          <button className="btn btn-red btn-block" disabled={pool.length === 0} onClick={start}>
            <Icon name="quiz" size={17} /> Start quiz
          </button>
        </div>

        {progress.quizAttempts.length > 0 && (
          <>
            <div className="section-label">Recent attempts</div>
            <div className="card">
              {progress.quizAttempts.slice(0, 5).map((a, i) => (
                <div className="word-row" key={`${a.date}-${i}`}>
                  <div>
                    <div className="word-en">Form {a.form} · {a.score}/{a.total}</div>
                    <div className="word-bm">{a.date}</div>
                  </div>
                  <span className="pill pill-good">{Math.round((a.score / Math.max(1, a.total)) * 100)}%</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  if (stage === 'result') {
    const pct = Math.round((score / Math.max(1, questions.length)) * 100);
    return (
      <div className="screen">
        <h1>Quiz result</h1>
        <div className="card result-score">
          <div className="big">{pct}%</div>
          <div className="lbl">{score} out of {questions.length} correct · +{xpEarned} XP</div>
          <p style={{ fontSize: 13, margin: '12px 0 0', color: pct >= 80 ? 'var(--good)' : 'var(--muted)' }}>
            {pct === 100 ? 'Excellent! Perfect score — great mastery.' : pct >= 70 ? 'Good work! Review the missed items below.' : 'Keep practising — every attempt builds confidence.'}
          </p>
        </div>
        <div className="btn-row" style={{ marginBottom: 14 }}>
          <button className="btn btn-ghost" onClick={() => setStage('setup')}>Change unit</button>
          <button className="btn btn-red" onClick={start}><Icon name="refresh" size={16} /> Try again</button>
        </div>
        {missed.length > 0 && (
          <>
            <div className="section-label">Review missed questions</div>
            {missed.map((q) => (
              <div className="card" key={q.id}>
                <span className="pill pill-muted">{q.topic}</span>
                <p style={{ fontWeight: 800, fontSize: 14, margin: '9px 0 6px' }}>{q.question}</p>
                <p className="note-small" style={{ marginBottom: 4 }}>
                  Correct answer: <strong style={{ color: 'var(--good)' }}>{q.options[q.answer]}</strong>
                </p>
                <p className="note-small" style={{ marginBottom: 0 }}>{q.explanation}</p>
              </div>
            ))}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="quiz-bar">
        <span>Question {idx + 1} of {questions.length}</span>
        <span>Score: {score} · {answered} answered</span>
      </div>
      <div className="progress-bar" style={{ marginBottom: 14 }}>
        <div className="progress-fill" style={{ width: `${((idx + (selected !== null ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      {question && (
        <div className="card">
          <span className="pill pill-cefr">{question.topic}</span>
          <div className="quiz-question" style={{ marginTop: 11 }}>{question.question}</div>
          {question.options.map((opt, i) => {
            const isCorrect = i === question.answer;
            const isPicked = i === selected;
            let cls = 'option';
            if (selected !== null) {
              if (isCorrect) cls += ' correct';
              else if (isPicked) cls += ' wrong';
            }
            return (
              <button key={opt} className={cls} disabled={selected !== null} onClick={() => choose(i)}>
                <span className="letter">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
          {selected !== null && (
            <>
              <div className={`feedback ${selected === question.answer ? 'good' : 'bad'}`}>
                <strong>{selected === question.answer ? '✓ Correct! +5 XP' : `✗ Correct answer: ${question.options[question.answer]}`}</strong>
                {question.explanation}
              </div>
              <button className="btn btn-block" onClick={next}>
                {idx + 1 === questions.length ? 'Finish quiz' : 'Next question'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
