import { useCallback, useEffect, useState } from 'react';
import { friendly, supabase, type Question } from './supabase';
import { CATEGORIES, SAMPLES, type CategoryId } from './sampleQuestions';

export type CategoryFilter = CategoryId | 'all';

const TRAINING_SAMPLES = new Set(SAMPLES.teacher_training);

/** A question's category: the saved one, else recognised from the ready-made list, else Classroom. */
export function categoryOf(q: Question): CategoryId {
  const saved = CATEGORIES.find((c) => c.id === q.category);
  if (saved) return saved.id;
  return TRAINING_SAMPLES.has(q.text.trim()) ? 'teacher_training' : 'classroom';
}

export const categoryName = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!.name;

export const filterQuestions = (list: Question[], category: CategoryFilter, search: string) => {
  const words = search.trim().toLowerCase();
  return list.filter((q) => (category === 'all' || categoryOf(q) === category) && q.text.toLowerCase().includes(words));
};

// PostgREST's code for "no such column": supabase/004_question_categories.sql hasn't run yet.
const NO_COLUMN = 'PGRST204';

/** The question bank, with the ready-made questions still missing from it. */
export function useQuestions() {
  const [list, setList] = useState<Question[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('questions').select('*').order('created_at');
    if (error) setError(friendly(error));
    else setList((data ?? []) as Question[]);
    setLoaded(true);
  }, []);
  useEffect(() => { load(); }, [load]);

  const missing = (category: CategoryId) => SAMPLES[category].filter((t) => !list.some((q) => q.text.trim() === t));

  /** Saves questions. Without the category column they are saved without one, and `categorySaved` is false. */
  async function add(texts: string[], category: CategoryId): Promise<{ ok: boolean; categorySaved: boolean }> {
    setError('');
    let categorySaved = true;
    let { error } = await supabase.from('questions').insert(texts.map((text) => ({ text, category })));
    if (error?.code === NO_COLUMN) {
      categorySaved = false;
      ({ error } = await supabase.from('questions').insert(texts.map((text) => ({ text }))));
    }
    if (error) { setError(friendly(error)); return { ok: false, categorySaved }; }
    await load();
    return { ok: true, categorySaved };
  }

  async function remove(id: string) {
    setError('');
    const { error } = await supabase.from('questions').delete().eq('id', id);
    if (error) setError(friendly(error));
    await load();
  }

  return { list, loaded, error, missing, add, remove };
}

export type QuestionBank = ReturnType<typeof useQuestions>;
