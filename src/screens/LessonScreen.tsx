import { useCallback, useMemo, useState } from 'react';
import type { ConceptCard, Exercise, Link } from '../types';
import { Chair } from '../Chair';
import { IconArrow, IconBook, IconClose } from '../icons';
import { AnswerState, ExerciseView, kindOf, promptOf } from '../exercises/Exercises';

export type Run = {
  title: string;
  lessonId?: string;
  reward?: { id: string; name: string } | null;
  xp: number;
  cards: ConceptCard[];
  exercises: { key: string; ex: Exercise }[];
};

export type RunResult = { misses: string[] };

export function LessonScreen({ run, onExit, onDone }: { run: Run; onExit: () => void; onDone: (r: RunResult) => void }) {
  const [cardIdx, setCardIdx] = useState(0);
  const [queue, setQueue] = useState(run.exercises);
  const [pos, setPos] = useState(0);
  const [answer, setAnswer] = useState<AnswerState>({ ready: false, correct: false });
  const [checked, setChecked] = useState(false);
  const [misses, setMisses] = useState<string[]>([]);
  const [solved, setSolved] = useState(0);

  const inLearn = cardIdx < run.cards.length;
  const total = run.cards.length + run.exercises.length;
  const done = Math.min(cardIdx, run.cards.length) + solved;
  const onState = useCallback((s: AnswerState) => setAnswer(s), []);

  const current = queue[pos];

  const check = () => {
    setChecked(true);
    if (answer.correct) setSolved((s) => s + 1);
    else {
      setMisses((m) => [...m, current.key]);
      setQueue((q) => [...q, current]); // wrong answers come back at the end
    }
  };

  const next = () => {
    if (pos + 1 >= queue.length) {
      onDone({ misses });
      return;
    }
    setPos((p) => p + 1);
    setChecked(false);
    setAnswer({ ready: false, correct: false });
  };

  return (
    <div className="screen lesson">
      <div className="lesson-top">
        <button className="icon-btn" aria-label="Close lesson" onClick={onExit}>
          <IconClose />
        </button>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${(done / Math.max(total, 1)) * 100}%` }} />
        </div>
      </div>

      {inLearn ? (
        <CardView card={run.cards[cardIdx]} onNext={() => setCardIdx((i) => i + 1)} />
      ) : current ? (
        <>
          <div className="lesson-body" key={`${pos}-${current.key}`}>
            <div className="overline">{kindOf(current.ex)}</div>
            <h1 className="h-ex">{promptOf(current.ex)}</h1>
            <ExerciseView ex={current.ex} checked={checked} onState={onState} />
          </div>
          {!checked ? (
            <div className="lesson-foot">
              <button className="btn btn-primary" disabled={!answer.ready} onClick={check}>
                CHECK
              </button>
            </div>
          ) : (
            <Feedback correct={answer.correct} explain={current.ex.explain} links={current.ex.learn_more} onNext={next} />
          )}
        </>
      ) : (
        <div className="lesson-body">
          <p>No exercises here yet.</p>
          <button className="btn btn-primary" onClick={() => onDone({ misses })}>
            FINISH
          </button>
        </div>
      )}
    </div>
  );
}

function CardView({ card, onNext }: { card: ConceptCard; onNext: () => void }) {
  const [showLinks, setShowLinks] = useState(false);
  const links = card.learn_more ?? [];
  const source = card.sources?.[0];
  return (
    <>
      <div className="lesson-body">
        <div className="overline">NEW CONCEPT</div>
        <h1 className="h-card">{card.title}</h1>
        {card.image && (
          <div className="figure">
            <Chair id={card.image} size={150} stroke={4} label={card.title} />
          </div>
        )}
        {card.labels && card.labels.length > 0 && (
          <div className="chips">
            {card.labels.map((l) => (
              <span key={l} className="chip chip-accent">
                {l}
              </span>
            ))}
          </div>
        )}
        <p className="body">{card.body}</p>
        {card.tags && (
          <div className="chips">
            {card.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        )}
        {links.length > 0 && (
          <button className="learn-more" onClick={() => setShowLinks((s) => !s)} aria-expanded={showLinks}>
            <IconBook color="var(--cobalt)" />
            <span className="lm-text">
              <b>Learn more</b>
              <small>{links.map((l) => l.site).filter((s, i, a) => a.indexOf(s) === i).join(' · ')}</small>
            </span>
            <IconArrow />
          </button>
        )}
        {showLinks && <LinkList links={links} />}
        {source && (
          <div className="source">
            Source: {source.author}, <i>{source.book}</i>
            {source.page && source.page !== 'TODO' ? `, p. ${source.page}` : ''}
          </div>
        )}
      </div>
      <div className="lesson-foot">
        <button className="btn btn-primary" onClick={onNext}>
          CONTINUE
        </button>
      </div>
    </>
  );
}

function LinkList({ links }: { links: Link[] }) {
  return (
    <ul className="links">
      {links.map((l) => (
        <li key={l.url}>
          <a href={l.url} target="_blank" rel="noopener noreferrer">
            <b>{l.title}</b>
            <small>{l.site}</small>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Feedback({ correct, explain, links, onNext }: { correct: boolean; explain?: string; links?: Link[]; onNext: () => void }) {
  const title = useMemo(() => {
    const good = ['Correct!', 'Nicely done!', 'Exactly right!', 'Spot on!'];
    return correct ? good[Math.floor(Math.random() * good.length)] : 'Not quite';
  }, [correct]);
  return (
    <div className={correct ? 'sheet sheet-good' : 'sheet sheet-bad'} role="status">
      <div className="sheet-title">{title}</div>
      {explain && <div className="sheet-text">{explain}</div>}
      {!correct && <div className="sheet-text small">This one will come back at the end of the lesson.</div>}
      {links && links.length > 0 && <LinkList links={links} />}
      <button className={correct ? 'btn btn-primary' : 'btn btn-danger'} onClick={onNext}>
        CONTINUE
      </button>
    </div>
  );
}
