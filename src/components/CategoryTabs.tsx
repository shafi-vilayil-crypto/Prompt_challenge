import type { Question } from '../lib/supabase';
import { CATEGORIES } from '../lib/sampleQuestions';
import { categoryOf, type CategoryFilter } from '../lib/questions';

/** "All 72 · Classroom 48 · Teacher training 24" filter above a question list. */
export function CategoryTabs({ list, value, onChange }: { list: Question[]; value: CategoryFilter; onChange: (c: CategoryFilter) => void }) {
  const options: { id: CategoryFilter; name: string }[] = [{ id: 'all', name: 'All' }, ...CATEGORIES];
  return (
    <div className="filters" role="group" aria-label="Question category">
      {options.map((c) => (
        <button key={c.id} type="button" className={`filter${value === c.id ? ' on' : ''}`} aria-pressed={value === c.id} onClick={() => onChange(c.id)}>
          {c.name}
          <span className="count">{c.id === 'all' ? list.length : list.filter((q) => categoryOf(q) === c.id).length}</span>
        </button>
      ))}
    </div>
  );
}
