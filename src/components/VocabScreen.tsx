import { useEffect, useState } from 'react';
import { getVocabForForm } from '../data/vocabulary';
import { markVocab } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';

type Mode = 'all' | 'review' | 'mastered';

function speak(text: string) {
  try {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-MY';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch {
    // Speech synthesis is optional.
  }
}

export function VocabScreen({ form, progress, update }: ScreenProps) {
  const [mode, setMode] = useState<Mode>('all');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showList, setShowList] = useState(false);

  const formWords = getVocabForForm(form);
  const list = formWords.filter((w) =>
    mode === 'all' ? true : mode === 'mastered'
      ? progress.masteredVocab.includes(w.id)
      : progress.reviewVocab.includes(w.id) || !progress.masteredVocab.includes(w.id),
  );

  useEffect(() => { setIndex(0); setFlipped(false); }, [form, mode]);
  const current = list[Math.min(index, Math.max(0, list.length - 1))];
  const masteredHere = formWords.filter((w) => progress.masteredVocab.includes(w.id)).length;

  const decide = (mastered: boolean) => {
    if (!current) return;
    update((p) => markVocab(p, current.id, mastered));
    setFlipped(false);
    setIndex((i) => (i + 1) % Math.max(1, list.length));
  };

  return (
    <div className="screen">
      <h1>Vocabulary · Form {form}</h1>
      <p className="subtitle">Tap a card to reveal the Bahasa Melayu meaning and an example. Listen with the speaker button.</p>

      <div className="card card-tight">
        <div className="card-head" style={{ marginBottom: 4 }}>
          <span className="note-small" style={{ fontWeight: 700 }}>{masteredHere}/{formWords.length} mastered</span>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowList((v) => !v)}>
            {showList ? 'Flashcards' : 'Word list'}
          </button>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${(masteredHere / Math.max(1, formWords.length)) * 100}%` }} /></div>
      </div>

      <div className="chip-row">
        <button className={`chip ${mode === 'all' ? 'active' : ''}`} onClick={() => setMode('all')}>All words</button>
        <button className={`chip ${mode === 'review' ? 'active' : ''}`} onClick={() => setMode('review')}>To practise</button>
        <button className={`chip ${mode === 'mastered' ? 'active' : ''}`} onClick={() => setMode('mastered')}>Mastered</button>
      </div>

      {showList ? (
        <div className="card">
          {list.length === 0 ? (
            <div className="empty">No words in this filter yet.</div>
          ) : list.map((w) => (
            <div className="word-row" key={w.id}>
              <div style={{ minWidth: 0 }}>
                <div className="word-en">{w.word}</div>
                <div className="word-bm">{w.pos} · {w.bm}</div>
              </div>
              <div className="word-actions">
                <button className="icon-btn" onClick={() => speak(w.word)} aria-label={`Pronounce ${w.word}`}>
                  <Icon name="volume" size={15} />
                </button>
                <button
                  className={`icon-btn`}
                  style={{ color: progress.masteredVocab.includes(w.id) ? 'var(--good)' : 'var(--muted)' }}
                  onClick={() => update((p) => markVocab(p, w.id, !p.masteredVocab.includes(w.id)))}
                  aria-label="Toggle mastered"
                >
                  <Icon name="check" size={15} filled={progress.masteredVocab.includes(w.id)} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : current ? (
        <>
          <div className="quiz-bar">
            <span>Card {Math.min(index + 1, list.length)} of {list.length}</span>
            <span>{progress.masteredVocab.includes(current.id) ? '★ Mastered' : 'Learning'}</span>
          </div>
          <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((v) => !v)}>
            <div className="flashcard-inner">
              <div className="flash-face flash-front">
                <span className="flash-pos">{current.pos}</span>
                <div className="flash-word">{current.word}</div>
                <button
                  className="speak-btn"
                  onClick={(e) => { e.stopPropagation(); speak(current.word); }}
                  aria-label="Pronounce word"
                >
                  <Icon name="volume" size={19} />
                </button>
                <span className="flash-hint">Tap to flip</span>
              </div>
              <div className="flash-face flash-back">
                <span className="pill pill-good">Bahasa Melayu</span>
                <div className="flash-bm">{current.bm}</div>
                <div className="flash-example">“{current.example}”</div>
                <span className="flash-hint" style={{ color: 'var(--muted)' }}>Tap to flip back</span>
              </div>
            </div>
          </div>
          <div className="btn-row">
            <button className="btn btn-ghost" onClick={() => decide(false)}>
              <Icon name="refresh" size={16} /> Practise again
            </button>
            <button className="btn btn-teal" onClick={() => decide(true)}>
              <Icon name="check" size={16} /> Got it +2 XP
            </button>
          </div>
        </>
      ) : (
        <div className="card empty">No words in this filter. Switch to “All words” to practise.</div>
      )}
    </div>
  );
}
