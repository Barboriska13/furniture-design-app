import { section } from '../content';
import type { Lesson } from '../types';
import { liveStreak, useProgress } from '../store';
import { IconBolt, IconCheck, IconFlame, IconLock, IconReview, IconTrophy } from '../icons';
import { Chair } from '../Chair';

const OFFSETS = [0, -56, -84, -56, 0, 56, 84, 56];

export function Header() {
  const p = useProgress();
  return (
    <div className="header">
      <div className="brand">
        <Chair id="klismos" size={26} color="var(--cobalt)" stroke={9} />
        Furniture Design
      </div>
      <div className="stats">
        <span className="stat" aria-label={`${liveStreak(p)} day streak`}>
          <IconFlame />
          {liveStreak(p)}
        </span>
        <span className="stat" aria-label={`${p.xp} XP`}>
          <IconBolt />
          {p.xp} XP
        </span>
      </div>
    </div>
  );
}

export function PathScreen({ onStart }: { onStart: (lesson: Lesson) => void }) {
  const p = useProgress();
  const all = section.units.flatMap((u) => u.lessons);
  const currentId = all.find((l) => !p.completed.includes(l.id))?.id;

  return (
    <div className="screen">
      <Header />
      <div className="scroll">
        {section.units.map((u) => {
          if (u.lessons.length === 0) {
            return (
              <div key={u.id} className="unit-soon">
                <div className="overline muted">UNIT {u.number}</div>
                <div className="unit-soon-title">{u.title}</div>
                <div className="muted small">Coming soon</div>
              </div>
            );
          }
          return (
            <div key={u.id} className="unit">
              <div className="banner">
                <div>
                  <div className="overline banner-over">
                    SECTION {section.number} · UNIT {u.number}
                  </div>
                  <div className="banner-title">{u.title}</div>
                </div>
              </div>
              <div className="path">
                {u.lessons.map((l, i) => {
                  const done = p.completed.includes(l.id);
                  const current = l.id === currentId;
                  const offset = OFFSETS[i % OFFSETS.length];
                  const cls = done ? 'node node-done' : current ? 'node node-current' : 'node node-locked';
                  return (
                    <div key={l.id} className="path-item">
                    <div className="path-row" style={{ transform: `translateX(${offset}px)` }}>
                      <button
                        className={cls + (l.checkpoint ? ' node-check' : '')}
                        disabled={!done && !current}
                        onClick={() => onStart(l)}
                        aria-label={`${l.title}${done ? ', completed' : current ? ', current lesson' : ', locked'}`}
                      >
                        {l.review && !done ? (
                          <IconReview size={28} color={current ? '#fff' : '#8A867F'} />
                        ) : l.checkpoint ? (
                          <IconTrophy size={28} color={done || current ? '#fff' : '#8A867F'} />
                        ) : done ? (
                          <IconCheck size={28} color="#fff" />
                        ) : current ? (
                          <Chair id="klismos" size={40} color="#fff" stroke={9} />
                        ) : (
                          <IconLock size={24} color="#8A867F" />
                        )}
                      </button>
                    </div>
                      {current && (
                        <div className="start-card">
                          <div className="start-title">{l.title}</div>
                          <div className="muted small">
                            {l.checkpoint
                              ? 'Checkpoint'
                              : l.review
                                ? 'Review lesson'
                                : `Lesson ${u.lessons.slice(0, i + 1).filter((x) => !x.checkpoint && !x.review).length} of ${
                                    u.lessons.filter((x) => !x.checkpoint && !x.review).length
                                  }`}
                          </div>
                          <button className="btn btn-yellow btn-small" onClick={() => onStart(l)}>
                            START · +{l.checkpoint ? 20 : l.review ? 10 : 15} XP
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
