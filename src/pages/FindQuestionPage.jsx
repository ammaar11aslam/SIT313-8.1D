import { useState } from 'react';
import Filters from '../components/Filters';
import QuestionCard from '../components/QuestionCard';
import PostCard from '../components/PostCard';
import usePosts from '../hooks/usePosts';

export default function FindQuestionPage() {
  const [filters, setFilters] = useState({});
  const { posts } = usePosts(filters);

  return (
    <div className="row" style={{ gap: 16 }}>
      <h2 style={{ margin: '0 0 8px 0' }}>Find Question</h2>
      <Filters value={filters} onChange={setFilters} />

      <div className="row" style={{ gap: 12 }}>
        {posts.map((p) =>
          p.type === 'question' ? (
            <QuestionCard key={p.id} post={p} />
          ) : (
            <PostCard key={p.id} post={p} />
          )
        )}

        {posts.length === 0 && (
          <div className="card small">No results match your filters yet.</div>
        )}
      </div>
    </div>
  );
}
