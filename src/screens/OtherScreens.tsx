import { allLessons } from '../content';
import { Chair } from '../Chair';
import { useState } from 'react';
import { exportProgress, importProgress, liveStreak, resetProgress, useProgress } from '../store';
import { Header } from './PathScreen';

// Every reward in course order: the apartment fills up as lessons are finished.
const ROOM_ITEMS = allLessons.flatMap((l) => (l.reward ? [l.reward] : []));

export function CompleteScreen({
  title,
  xp,
  reward,
  onContinue,
}: {
  title: string;
  xp: number;
  reward?: { id: string; name: string } | null;
  onContinue: () => void;
}) {
  const p = useProgress();
  return (
    <div className="screen complete">
      <div className="complete-top">
        <div className="medal">
          <Chair id={reward?.id ?? 'klismos'} size={88} stroke={6} />
        </div>
        <h1 className="h-card center">Lesson complete!</h1>
        <div className="muted center">{title}</div>
      </div>
      <div className="grid2">
        <div className="stat-card stat-blue">
          <div className="overline">XP EARNED</div>
          <div className="stat-num">+{xp}</div>
        </div>
        <div className="stat-card stat-yellow">
          <div className="overline">STREAK</div>
          <div className="stat-num">
            {liveStreak(p)} {liveStreak(p) === 1 ? 'day' : 'days'}
          </div>
        </div>
      </div>
      {reward && (
        <div className="card">
          <div className="overline accent">NEW FOR YOUR APARTMENT</div>
          <div className="start-title">{reward.name}</div>
          <div className="room-mini">
            <Chair id={reward.id} size={96} color="var(--cobalt)" stroke={5} />
          </div>
        </div>
      )}
      <div className="spacer" />
      <button className="btn btn-primary" onClick={onContinue}>
        CONTINUE
      </button>
    </div>
  );
}

export function ApartmentScreen() {
  const p = useProgress();
  const owned = ROOM_ITEMS.filter((r) => p.rewards.includes(r.id)).map((r) => r.id);
  return (
    <div className="screen">
      <Header />
      <div className="scroll pad">
        <h1 className="h-card">Your apartment</h1>
        <p className="muted">Finished lessons add furniture to your room.</p>
        <div className="room" aria-label={`Room with ${owned.length} chairs`}>
          <div className="room-window" />
          <div className="room-floor" />
          <div className="room-chairs">
            {owned.length === 0 ? (
              <span className="muted small">Empty for now</span>
            ) : (
              owned.map((c) => <Chair key={c} id={c} size={58} color="var(--cobalt)" />)
            )}
          </div>
        </div>
        <div className="grid2">
          {ROOM_ITEMS.map((r) => {
            const has = p.rewards.includes(r.id);
            return (
              <div key={r.id} className={has ? 'card collect' : 'card collect collect-locked'}>
                <Chair id={r.id} size={56} color={has ? 'var(--ink)' : '#CFCAC0'} />
                <span className="small">{has ? r.name : 'Locked'}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ReviewScreen({ onStart }: { onStart: () => void }) {
  const p = useProgress();
  const doneLessons = allLessons.filter((l) => p.completed.includes(l.id) && l.practice.length > 0);
  const weak = Object.values(p.misses).reduce((a, b) => a + b, 0);
  return (
    <div className="screen">
      <Header />
      <div className="scroll pad">
        <h1 className="h-card">Review</h1>
        {doneLessons.length === 0 ? (
          <p className="muted">Finish your first lesson to unlock review.</p>
        ) : (
          <>
            <p className="muted">
              8 exercises from lessons you have finished. Questions you got wrong before come up more often
              {weak > 0 ? ` (${weak} to work on).` : '.'}
            </p>
            <button className="btn btn-primary" onClick={onStart}>
              START REVIEW · +10 XP
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function ProfileScreen() {
  const p = useProgress();
  const [note, setNote] = useState('');
  const copyCode = async () => {
    const code = exportProgress();
    try {
      await navigator.clipboard.writeText(code);
      setNote('Progress code copied. Keep it somewhere safe, for example in your notes.');
    } catch {
      window.prompt('Copy this progress code:', code);
    }
  };
  const restore = () => {
    const code = window.prompt('Paste your progress code:');
    if (!code) return;
    setNote(importProgress(code) ? 'Progress restored.' : 'That code did not work. Check that it was copied whole.');
  };
  const lessons = allLessons.length;
  return (
    <div className="screen">
      <Header />
      <div className="scroll pad">
        <h1 className="h-card">Profile</h1>
        <div className="grid2">
          <div className="stat-card stat-blue">
            <div className="overline">TOTAL XP</div>
            <div className="stat-num">{p.xp}</div>
          </div>
          <div className="stat-card stat-yellow">
            <div className="overline">STREAK</div>
            <div className="stat-num">{liveStreak(p)}</div>
          </div>
          <div className="stat-card">
            <div className="overline">LESSONS</div>
            <div className="stat-num">
              {p.completed.length}/{lessons}
            </div>
          </div>
          <div className="stat-card">
            <div className="overline">CHAIRS</div>
            <div className="stat-num">{p.rewards.length}</div>
          </div>
        </div>
        <div className="card">
          <div className="start-title">Back up your progress</div>
          <p className="muted small" style={{ margin: 0 }}>
            Copy a code before reinstalling the app or switching phones, then restore it in the new app.
          </p>
          <div className="grid2">
            <button className="btn btn-primary btn-small" onClick={copyCode}>
              COPY CODE
            </button>
            <button className="btn btn-ghost btn-small" onClick={restore}>
              RESTORE
            </button>
          </div>
          {note && <p className="small" role="status" style={{ margin: 0 }}>{note}</p>}
        </div>
        <button
          className="btn btn-ghost"
          onClick={() => {
            if (window.confirm('Reset all progress?')) resetProgress();
          }}
        >
          RESET PROGRESS
        </button>
        <p className="muted small">Progress is saved on this device.</p>
      </div>
    </div>
  );
}
