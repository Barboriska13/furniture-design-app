import { useState } from 'react';
import { allLessons } from './content';
import type { Lesson } from './types';
import { finishLesson, useProgress } from './store';
import { LessonScreen, Run } from './screens/LessonScreen';
import { PathScreen } from './screens/PathScreen';
import { ApartmentScreen, CompleteScreen, ProfileScreen, ReviewScreen } from './screens/OtherScreens';
import { IconHome, IconReview, IconSofa, IconUser } from './icons';

type Tab = 'learn' | 'review' | 'apartment' | 'profile';
type View = { kind: 'tabs' } | { kind: 'run'; run: Run } | { kind: 'complete'; run: Run };

function lessonRun(l: Lesson): Run {
  return {
    title: l.title,
    lessonId: l.id,
    reward: l.reward,
    xp: l.checkpoint ? 20 : l.review ? 10 : 15,
    cards: l.learn,
    exercises: l.practice.map((ex, i) => ({ key: `${l.id}:${i}`, ex })),
  };
}

function reviewRun(completed: string[], misses: Record<string, number>): Run {
  const pool = allLessons
    .filter((l) => completed.includes(l.id))
    .flatMap((l) => l.practice.map((ex, i) => ({ key: `${l.id}:${i}`, ex })));
  const picked: typeof pool = [];
  const rest = [...pool];
  while (picked.length < 8 && rest.length > 0) {
    const weights = rest.map((e) => 1 + 2 * (misses[e.key] || 0));
    let r = Math.random() * weights.reduce((a, b) => a + b, 0);
    let i = 0;
    while (r > weights[i]) r -= weights[i++];
    picked.push(rest.splice(i, 1)[0]);
  }
  return { title: 'Review', xp: 10, cards: [], exercises: picked };
}

export default function App() {
  const p = useProgress();
  const [tab, setTab] = useState<Tab>('learn');
  const [view, setView] = useState<View>({ kind: 'tabs' });

  if (view.kind === 'run') {
    return (
      <LessonScreen
        run={view.run}
        onExit={() => setView({ kind: 'tabs' })}
        onDone={({ misses }) => {
          finishLesson({ lessonId: view.run.lessonId, xp: view.run.xp, reward: view.run.reward?.id, misses });
          setView({ kind: 'complete', run: view.run });
        }}
      />
    );
  }
  if (view.kind === 'complete') {
    return (
      <CompleteScreen
        title={view.run.title}
        xp={view.run.xp}
        reward={view.run.reward}
        onContinue={() => setView({ kind: 'tabs' })}
      />
    );
  }

  const tabs: { id: Tab; label: string; icon: JSX.Element }[] = [
    { id: 'learn', label: 'Learn', icon: <IconHome /> },
    { id: 'review', label: 'Review', icon: <IconReview /> },
    { id: 'apartment', label: 'Apartment', icon: <IconSofa /> },
    { id: 'profile', label: 'Profile', icon: <IconUser /> },
  ];

  return (
    <div className="app">
      <main className="main">
        {tab === 'learn' && <PathScreen onStart={(l) => setView({ kind: 'run', run: lessonRun(l) })} />}
        {tab === 'review' && <ReviewScreen onStart={() => setView({ kind: 'run', run: reviewRun(p.completed, p.misses) })} />}
        {tab === 'apartment' && <ApartmentScreen />}
        {tab === 'profile' && <ProfileScreen />}
      </main>
      <nav className="tabbar">
        {tabs.map((t) => (
          <button key={t.id} className={tab === t.id ? 'tab tab-on' : 'tab'} onClick={() => setTab(t.id)} aria-current={tab === t.id ? 'page' : undefined}>
            {t.icon}
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
