import { ArrowRight, CalendarDays, CircleAlert, LoaderCircle, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EventLoading() {
  return (
    <div className="event-grid skeleton-grid" aria-label="Loading events" role="status">
      {[0, 1, 2, 3].map((item) => <div className="skeleton-card" key={item}><div className="skeleton-image" /><div className="skeleton-lines"><i /><i /><i /></div></div>)}
    </div>
  );
}

export function EventError({ retry }: { retry: () => void }) {
  return (
    <div className="state-card error-state" role="alert">
      <span className="state-icon"><CircleAlert size={32} /></span><h3>Something got in the way</h3>
      <p>We couldn’t load the events just now. Give it another try.</p>
      <button type="button" className="button button-primary" onClick={retry}>Try loading events again</button>
    </div>
  );
}

export function EventEmpty({ clearFilters }: { clearFilters: () => void }) {
  return (
    <div className="state-card">
      <span className="state-icon"><SearchX size={34} /></span><h3>No plans found (yet)</h3>
      <p>Try a different search, or clear the filters and see what’s happening around the city.</p>
      <button type="button" className="button button-primary" onClick={clearFilters}>Show all events <ArrowRight size={16} /></button>
      <span className="state-footnote"><CalendarDays size={14} /> New Bengaluru happenings added every week</span>
    </div>
  );
}

export function DetailLoading() {
  return <div className="detail-skeleton" role="status" aria-label="Loading event details"><LoaderCircle size={26} className="spin" /><span>Gathering the details…</span></div>;
}

export function DetailEmpty() {
  return (
    <div className="state-card detail-empty">
      <span className="state-icon"><CalendarDays size={34} /></span><h3>This event has moved on</h3>
      <p>It may have wrapped up, or the link might be a little off.</p><Link className="button button-primary" to="/">Explore upcoming events <ArrowRight size={16} /></Link>
    </div>
  );
}

export function DetailError({ retry }: { retry: () => void }) {
  return <div className="state-card error-state detail-empty" role="alert"><span className="state-icon"><CircleAlert size={32} /></span><h3>We couldn’t find that event</h3><p>Check your connection and try again.</p><button className="button button-primary" onClick={retry}>Retry loading event</button></div>;
}
