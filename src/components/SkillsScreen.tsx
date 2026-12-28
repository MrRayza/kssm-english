import { useState } from 'react';
import { getListeningTips, getSpeakingPrompts, getWritingGuides, type WritingGuide } from '../data/writing';
import { saveDraft, toggleChecklist, withActiveDay } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';

type Section = 'writing' | 'speaking' | 'listening';

export function SkillsScreen({ form, progress, update }: ScreenProps) {
  const [section, setSection] = useState<Section>('writing');
  const guides = getWritingGuides(form);
  const speaking = getSpeakingPrompts(form);
  const listening = getListeningTips(form);
  const [guide, setGuide] = useState<WritingGuide | null>(null);
  const activeGuide = guide && guide.form === form ? guide : guides[0] ?? null;
  const draft = activeGuide ? progress.drafts[activeGuide.id] ?? '' : '';
  const checked = activeGuide ? progress.checkedChecklist[activeGuide.id] ?? [] : [];
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  return (
    <div className="screen">
      <h1>Skills Lab · Form {form}</h1>
      <p className="subtitle">Writing frameworks, speaking prompts and listening strategies aligned to KSSM and SPM 1119.</p>

      <div className="subtab-row">
        {(['writing', 'speaking', 'listening'] as Section[]).map((s) => (
          <button key={s} className={`subtab ${section === s ? 'active' : ''}`} onClick={() => setSection(s)}>
            {s === 'writing' ? '✎ Writing' : s === 'speaking' ? '🎤 Speaking' : '♫ Listening'}
          </button>
        ))}
      </div>

      {section === 'writing' && activeGuide && (
        <>
          <div className="chip-row">
            {guides.map((g) => (
              <button
                key={g.id}
                className={`chip ${activeGuide.id === g.id ? 'active' : ''}`}
                onClick={() => setGuide(g)}
              >
                {g.title}
              </button>
            ))}
          </div>

          <div className="card">
            <div className="card-head" style={{ alignItems: 'flex-start' }}>
              <div className="guide-title">{activeGuide.title}</div>
              {activeGuide.examTag && <span className="pill pill-gold">{activeGuide.examTag}</span>}
            </div>
            <p className="note-small" style={{ marginBottom: 12 }}>{activeGuide.purpose}</p>

            <div className="section-label" style={{ marginTop: 2 }}>Structure</div>
            <ol className="bullets">
              {activeGuide.structure.map((s) => <li key={s}>{s}</li>)}
            </ol>

            <div className="section-label">Useful language</div>
            <div className="unit-tags" style={{ marginBottom: 4 }}>
              {activeGuide.usefulLanguage.map((s) => <span className="tag" key={s}>{s}</span>)}
            </div>
          </div>

          <div className="card">
            <h3>Practice prompt</h3>
            <div className="prompt-box">{activeGuide.prompt}</div>
            <label className="note-small" htmlFor="draft" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
              Your draft (saved automatically on this device)
            </label>
            <textarea
              id="draft"
              className="draft"
              placeholder="Write your response here…"
              value={draft}
              onChange={(e) => update((p) => saveDraft(p, activeGuide.id, e.target.value))}
            />
            <div className="word-count">{words} words · {draft.length} characters</div>
          </div>

          <div className="card">
            <h3>Self-check checklist</h3>
            {activeGuide.checklist.map((item) => {
              const isChecked = checked.includes(item);
              return (
                <label className={`check-item ${isChecked ? 'checked' : ''}`} key={item}>
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => update((p) => toggleChecklist(p, activeGuide.id, item))}
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </>
      )}

      {section === 'speaking' && (
        <>
          <div className="card card-tight">
            <p className="note-small" style={{ marginBottom: 0 }}>
              <Icon name="mic" size={14} /> Practise aloud with a friend or record yourself. Answer in full sentences and give reasons.
            </p>
          </div>
          {speaking.map((s) => (
            <div className="card" key={s.id}>
              <span className="pill pill-cefr">{s.title}</span>
              <p style={{ fontWeight: 800, fontSize: 14.5, margin: '10px 0 8px', lineHeight: 1.45 }}>{s.question}</p>
              <div className="section-label" style={{ marginTop: 4 }}>Follow-up questions</div>
              <ul className="bullets" style={{ marginBottom: 8 }}>
                {s.followUps.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="tip"><strong>Tip:</strong> {s.tip}</div>
            </div>
          ))}
        </>
      )}

      {section === 'listening' && (
        <>
          <div className="card card-tight">
            <p className="note-small" style={{ marginBottom: 0 }}>
              <Icon name="headphones" size={14} /> Use your textbook audio, school broadcasts or exam practice recordings with these strategies.
            </p>
          </div>
          <div className="card">
            <h3>Form {form} listening strategies</h3>
            <ul className="bullets">
              {listening.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="card">
            <h3>Quick self-check after each recording</h3>
            <ul className="bullets">
              <li>Did I read the questions before listening?</li>
              <li>Did I check singular / plural and spelling?</li>
              <li>Did I listen for paraphrases instead of exact words?</li>
              <li>Did I review every wrong answer and note why?</li>
            </ul>
            <button
              className="btn btn-ghost btn-block btn-sm"
              onClick={() => update((p) => withActiveDay(p))}
            >
              <Icon name="check" size={15} /> I completed a listening practice today
            </button>
          </div>
        </>
      )}
    </div>
  );
}
