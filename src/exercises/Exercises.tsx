import { useEffect, useMemo, useState } from 'react';
import type { ChoiceEx, Exercise, LabelEx, MatchEx, TimelineEx, TrueFalseEx } from '../types';
import { Chair, DRAWINGS, TappableDrawing } from '../Chair';

export type AnswerState = { ready: boolean; correct: boolean };
type Props<T> = { ex: T; checked: boolean; onState: (s: AnswerState) => void };

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function promptOf(ex: Exercise): string {
  if (ex.type === 'true_false') return 'True or false?';
  return ex.prompt;
}

export function kindOf(ex: Exercise): string {
  return { choice: 'CHOOSE', true_false: 'TRUE OR FALSE', match: 'MATCH', timeline: 'TIMELINE', label: 'LABEL THE PART' }[ex.type];
}

export function ExerciseView({ ex, checked, onState }: Props<Exercise>) {
  switch (ex.type) {
    case 'choice':
      return <Choice ex={ex} checked={checked} onState={onState} />;
    case 'true_false':
      return <TrueFalse ex={ex} checked={checked} onState={onState} />;
    case 'match':
      return <Match ex={ex} checked={checked} onState={onState} />;
    case 'timeline':
      return <Timeline ex={ex} checked={checked} onState={onState} />;
    case 'label':
      return <Label ex={ex} checked={checked} onState={onState} />;
  }
}

function optionClass(selected: boolean, checked: boolean, isAnswer: boolean) {
  if (checked && isAnswer) return 'opt opt-right';
  if (checked && selected && !isAnswer) return 'opt opt-wrong';
  return selected ? 'opt opt-selected' : 'opt';
}

function Choice({ ex, checked, onState }: Props<ChoiceEx>) {
  const order = useMemo(() => shuffle(ex.options.map((_, i) => i)), [ex]);
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => onState({ ready: sel !== null, correct: sel === ex.answer }), [sel, ex, onState]);

  if (ex.imageOptions) {
    return (
      <div className="grid2">
        {order.map((i) => (
          <button key={i} className={optionClass(sel === i, checked, i === ex.answer) + ' opt-image'} disabled={checked} onClick={() => setSel(i)}>
            <Chair id={ex.options[i]} size={64} />
            <span>{checked ? ex.labels?.[i] : ' '}</span>
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="stack">
      {order.map((i) => (
        <button key={i} className={optionClass(sel === i, checked, i === ex.answer)} disabled={checked} onClick={() => setSel(i)}>
          {ex.options[i]}
        </button>
      ))}
    </div>
  );
}

function TrueFalse({ ex, checked, onState }: Props<TrueFalseEx>) {
  const [sel, setSel] = useState<boolean | null>(null);
  useEffect(() => onState({ ready: sel !== null, correct: sel === ex.answer }), [sel, ex, onState]);
  return (
    <div className="stack">
      <div className="statement">{ex.statement}</div>
      <div className="grid2">
        {[true, false].map((v) => (
          <button key={String(v)} className={optionClass(sel === v, checked, v === ex.answer) + ' opt-center'} disabled={checked} onClick={() => setSel(v)}>
            {v ? 'True' : 'False'}
          </button>
        ))}
      </div>
    </div>
  );
}

function Match({ ex, checked, onState }: Props<MatchEx>) {
  const lefts = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const rights = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [misses, setMisses] = useState(0);

  useEffect(
    () => onState({ ready: done.length === ex.pairs.length, correct: misses === 0 }),
    [done, misses, ex, onState],
  );

  const pickRight = (r: number) => {
    if (left === null) return;
    if (r === left) {
      setDone((d) => [...d, r]);
      setLeft(null);
    } else {
      setMisses((m) => m + 1);
      setWrong(r);
      setTimeout(() => setWrong(null), 500);
      setLeft(null);
    }
  };

  return (
    <div className="match">
      <div className="stack">
        {lefts.map((i) => (
          <button
            key={i}
            className={done.includes(i) ? 'opt opt-done' : left === i ? 'opt opt-selected' : 'opt'}
            disabled={checked || done.includes(i)}
            onClick={() => setLeft(i)}
          >
            {ex.pairs[i][0]}
          </button>
        ))}
      </div>
      <div className="stack">
        {rights.map((i) => (
          <button
            key={i}
            className={done.includes(i) ? 'opt opt-done' : wrong === i ? 'opt opt-wrong' : 'opt'}
            disabled={checked || done.includes(i)}
            onClick={() => pickRight(i)}
          >
            {ex.pairs[i][1]}
          </button>
        ))}
      </div>
    </div>
  );
}

function Timeline({ ex, checked, onState }: Props<TimelineEx>) {
  const bankOrder = useMemo(() => shuffle(ex.items), [ex]);
  const [placed, setPlaced] = useState<string[]>([]);
  useEffect(
    () =>
      onState({
        ready: placed.length === ex.items.length,
        correct: placed.every((id, i) => id === ex.answer[i]),
      }),
    [placed, ex, onState],
  );
  const name = (id: string) => ex.items.find((it) => it.id === id)?.name ?? id;

  return (
    <div className="stack">
      <div className="stack slots">
        {ex.items.map((_, i) => {
          const id = placed[i];
          if (!id)
            return (
              <div key={i} className="slot">
                {i + 1}
              </div>
            );
          const ok = checked && id === ex.answer[i];
          const bad = checked && id !== ex.answer[i];
          return (
            <button
              key={i}
              className={'slot slot-filled' + (ok ? ' opt-right' : '') + (bad ? ' opt-wrong' : '')}
              disabled={checked}
              onClick={() => setPlaced((p) => p.filter((x) => x !== id))}
              aria-label={`Remove ${name(id)}`}
            >
              <span className="num">{i + 1}</span>
              <Chair id={id} size={36} />
              <span>{name(id)}</span>
            </button>
          );
        })}
      </div>
      <div className="grid2">
        {bankOrder
          .filter((it) => !placed.includes(it.id))
          .map((it) => (
            <button key={it.id} className="opt opt-image" disabled={checked} onClick={() => setPlaced((p) => [...p, it.id])}>
              <Chair id={it.id} size={48} />
              <span>{it.name}</span>
            </button>
          ))}
      </div>
    </div>
  );
}

function Label({ ex, checked, onState }: Props<LabelEx>) {
  const [sel, setSel] = useState<string | null>(null);
  useEffect(() => onState({ ready: sel !== null, correct: sel === ex.answer }), [sel, ex, onState]);
  const names = DRAWINGS[ex.drawing]?.labels ?? {};
  const colors: Record<string, string> = {};
  if (sel) colors[sel] = checked && sel !== ex.answer ? 'var(--red)' : 'var(--cobalt)';
  if (checked) colors[ex.answer] = 'var(--cobalt)';
  return (
    <div className="stack">
      <div className="figure figure-tall">
        <TappableDrawing id={ex.drawing} size={260} colors={colors} disabled={checked} onPick={setSel} />
      </div>
      <div className="label-hint" aria-live="polite">
        {sel ? (checked ? names[sel] ?? sel : 'Selected. Tap Check, or tap another part.') : 'Tap a part of the drawing.'}
      </div>
    </div>
  );
}
