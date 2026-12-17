export type Link = { title: string; site: string; url: string };
export type Source = { book: string; author: string; page?: string };

export type ConceptCard = {
  type: 'concept_card';
  concept: string;
  title: string;
  body: string;
  image?: string;
  labels?: string[];
  tags?: string[];
  sources?: Source[];
  learn_more?: Link[];
};

type Base = { concepts?: string[]; explain?: string; learn_more?: Link[] };

export type ChoiceEx = Base & {
  type: 'choice';
  prompt: string;
  options: string[];
  labels?: string[];
  imageOptions?: boolean;
  answer: number;
};
export type TrueFalseEx = Base & { type: 'true_false'; statement: string; answer: boolean };
export type MatchEx = Base & { type: 'match'; prompt: string; pairs: [string, string][] };
export type TimelineEx = Base & {
  type: 'timeline';
  prompt: string;
  items: { id: string; name: string }[];
  answer: string[];
};

export type LabelEx = Base & { type: 'label'; prompt: string; drawing: string; answer: string };

export type Exercise = ChoiceEx | TrueFalseEx | MatchEx | TimelineEx | LabelEx;

export type Lesson = {
  id: string;
  title: string;
  checkpoint?: boolean;
  review?: boolean;
  reward: { id: string; name: string } | null;
  concepts: string[];
  learn: ConceptCard[];
  practice: Exercise[];
};

export type Unit = { id: string; number: number; title: string; lessons: Lesson[] };
export type Section = { id: string; number: number; title: string; units: Unit[] };
