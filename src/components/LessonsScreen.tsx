import { useState } from 'react';
import { getForm, THEME_COLORS, type Theme, type Unit } from '../data/syllabus';
import { toggleLessonComplete } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';

export function LessonsScreen({ form, progress, update, go, setQuizUnit }: ScreenProps) {
  const [filter, setFilter] = useState<Theme | 'All'>('All');
  const [openUnit, setOpenUnit] = useState<Unit | null>(null);
  const data = getForm(form);
  const themes = Array.from(new Set(data.units.map((u) => u.theme)));
  const visible = filter === 'All' ? data.units : data.units.filter((u) => u.theme === filter);

  if (openUnit) {
    const done = progress.completedLessons.includes(openUnit.id);
    return (
      <div className="screen">
        <div className="back-bar">
          <button className="back-btn" onClick={() => setOpenUnit(null)} aria-label="Back to units">
            <Icon name="back" size={18} />
          </button>
          <h2>Form {form} · Unit</h2>
        </div>

        <div className="card">
          <div className="unit-top" style={{ marginBottom: 10 }}>
            <h2 style={{ margin: 0 }}>{openUnit.title}</h2>
            <span className="pill pill-theme" style={{ background: THEME_COLORS[openUnit.theme] }}>
              {openUnit.theme}
            </span>
          </div>
          <p className="note-small" style={{ marginBottom: 12 }}>
            Grammar focus: <strong>{openUnit.grammar.join(' · ')}</strong>
          </p>

          <div className="section-label" style={{ marginTop: 4 }}>Language Awareness notes</div>
          {openUnit.notes.map((note) => (
            <div className="note" key={note.title}>
              <h3>{note.title}</h3>
              <p className="rule">{note.rule}</p>
              <div className="examples">
                {note.examples.map((ex) => <div key={ex}>{ex}</div>)}
              </div>
              {note.tip && <div className="tip"><strong>Exam tip:</strong> {note.tip}</div>}
              {note.bmHint && <div className="bm-hint">BM: {note.bmHint}</div>}
            </div>
          ))}

          <div className="section-label">Vocabulary topics</div>
          <div className="unit-tags" style={{ marginBottom: 12 }}>
            {openUnit.vocabulary.map((v) => <span className="tag" key={v}>{v}</span>)}
          </div>

          <div className="section-label">Skills &amp; text types</div>
          <ul className="bullets" style={{ marginBottom: 12 }}>
            {openUnit.skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <div className="unit-tags">
            {openUnit.textTypes.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
          {openUnit.literature && (
            <div className="tip" style={{ marginTop: 10 }}><strong>Literature in Action:</strong> {openUnit.literature}</div>
          )}
        </div>

        <div className="btn-row">
          <button
            className={`btn ${done ? 'btn-ghost' : 'btn-teal'}`}
            onClick={() => update((p) => toggleLessonComplete(p, openUnit.id))}
          >
            <Icon name={done ? 'check' : 'check'} size={16} />
            {done ? 'Completed' : 'Mark completed'}
          </button>
          <button
            className="btn btn-red"
            onClick={() => { setQuizUnit(openUnit.id); go('quiz'); }}
          >
            <Icon name="quiz" size={16} /> Quiz this unit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <h1>Form {form} Lessons</h1>
      <p className="subtitle">
        CEFR {data.cefr} · {data.units.length} units mapped to the KSSM syllabus. Tap a unit for notes, examples and a quiz.
      </p>

      <div className="chip-row">
        <button className={`chip ${filter === 'All' ? 'active' : ''}`} onClick={() => setFilter('All')}>All</button>
        {themes.map((t) => (
          <button key={t} className={`chip ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
            {t}
          </button>
        ))}
      </div>

      {visible.map((unit) => {
        const done = progress.completedLessons.includes(unit.id);
        return (
          <button key={unit.id} className="card unit-card" onClick={() => setOpenUnit(unit)}>
            <div className="unit-top">
              <div>
                <h3 className="unit-title">{unit.title}</h3>
                <span className="pill pill-theme" style={{ background: THEME_COLORS[unit.theme] }}>
                  {unit.theme}
                </span>
              </div>
              {done && <span className="done-check"><Icon name="check" size={14} /> Done</span>}
            </div>
            <div className="unit-meta" style={{ marginTop: 8 }}>
              <strong>Grammar:</strong> {unit.grammar.join(' · ')}
            </div>
            <div className="unit-tags">
              {unit.textTypes.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
          </button>
        );
      })}

      <div className="section-label">Extra Language Awareness · Form {form}</div>
      <div className="card">
        <ul className="bullets">
          {data.extraGrammar.map((g) => <li key={g}>{g}</li>)}
        </ul>
      </div>

      <div className="section-label">Main language functions</div>
      <div className="card">
        <ul className="bullets">
          {data.functions.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>

      {data.literatureFocus && (
        <>
          <div className="section-label">Literature in Action</div>
          <div className="card">
            <p className="note-small" style={{ marginBottom: 0 }}>{data.literatureFocus}</p>
          </div>
        </>
      )}
    </div>
  );
}
