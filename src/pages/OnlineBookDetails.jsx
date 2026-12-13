import { useEffect, useState } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import { fetchWorkDetails } from '../utils/bookLookup';
import { getOnlineCache, rememberOnlineBook } from '../utils/onlineCache';
import BookDetails from './BookDetails';
function Work({ workId }) {
  const location = useLocation();
  const [snapshot] = useState(() => location.state?.book?.id === `/works/${workId}` ? location.state.book : getOnlineCache().find(book => book.id === `/works/${workId}`));
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetchWorkDetails(workId, controller.signal, snapshot).then(book => {
      if (!controller.signal.aborted) { rememberOnlineBook(book); setResult(book); }
    }).catch(error => { if (!controller.signal.aborted) setError(error.message); });
    return () => controller.abort();
  }, [workId, snapshot, attempt]);
  if (error && snapshot) return <><section className="container"><p role="alert">Live details unavailable. Showing saved book information.</p><button className="btn btn-outline" onClick={() => { setError(''); setAttempt(n => n + 1); }}>Try Again</button></section><BookDetails onlineBook={{ ...snapshot, description: snapshot.description || 'Description unavailable while offline.' }} /></>;
  if (error) return <section className="container"><p role="alert">{error}</p><button className="btn btn-primary" onClick={() => { setError(''); setAttempt(n => n + 1); }}>Try Again</button> <Link to="/catalogue">Back to Catalogue</Link></section>;
  if (!result) return <p className="container" role="status">Loading book details…</p>;
  return <BookDetails onlineBook={result} />;
}
export default function OnlineBookDetails() { const { workId } = useParams(); return <Work key={workId} workId={workId} />; }
