import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, MapPin, Ticket, UsersRound } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import type { Event } from '../api';
import { DetailEmpty, DetailError, DetailLoading } from '../components/StateViews';

export function EventDetailPage() {
  const { id = '' } = useParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadEvent = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setEvent(await api.getEvent(id));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { void loadEvent(); }, [loadEvent]);

  if (loading) return <main className="page-main route-view"><DetailLoading /></main>;
  if (error) return <main className="page-main route-view"><DetailError retry={() => void loadEvent()} /></main>;
  if (!event) return <main className="page-main route-view"><DetailEmpty /></main>;

  const eventDate = new Date(`${event.date}T12:00:00`);
  const timeRange = `${new Date(`2000-01-01T${event.startTime}`).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })} – ${new Date(`2000-01-01T${event.endTime}`).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, Bengaluru`)}`;

  return (
    <main className="page-main route-view detail-page">
      <div className="detail-back-row"><Link to="/"><ArrowLeft size={16} /> Back to discovering</Link><span>EVENT No. FC–{event.id.slice(0, 3).toUpperCase()}</span></div>
      <div className="detail-layout">
        <article className="detail-story">
          <div className="detail-photo-wrap"><img src={event.imageUrl} alt={event.title} className="detail-photo" /><span className="detail-category">{event.category}</span><div className="detail-photo-caption"><span>GOOD THINGS ARE HAPPENING</span><span>01 / BENGALURU</span></div></div>
          <div className="detail-title-block"><div className="section-kicker"><span className="kicker-line" /><CalendarDays size={13} />A CITY GATHERING</div><h1>{event.title}</h1><p className="detail-description">{event.description}</p></div>
          <div className="organizer-note"><span className="organizer-mark"><UsersRound size={18} /></span><span><small>PUT TOGETHER BY</small><strong>{event.organizer}</strong></span><span className="organizer-rule" /><span className="organizer-city">Bengaluru, India</span></div>
        </article>
        <aside className="event-ticket-panel">
          <div className="ticket-top"><span>THE LITTLE DETAILS</span><span className="ticket-circle"><Ticket size={17} /></span></div>
          <div className="ticket-facts">
            <div className="ticket-fact"><span className="fact-icon"><CalendarDays size={17} /></span><div><small>WHEN</small><strong>{eventDate.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</strong></div></div>
            <div className="ticket-fact"><span className="fact-icon"><Clock3 size={17} /></span><div><small>DOORS OPEN</small><strong>{timeRange}</strong></div></div>
            <div className="ticket-fact"><span className="fact-icon"><MapPin size={17} /></span><div><small>WHERE</small><strong>{event.venue}</strong><span>{event.area}, Bengaluru</span></div></div>
          </div>
          <div className="ticket-price"><div><small>YOUR WAY IN</small><strong>{event.price === 0 ? 'Free' : `₹${event.price.toLocaleString('en-IN')}`}<span>{event.price > 0 ? ' onwards' : ' entry'}</span></strong></div><span className="price-scribble">good<br />choice!</span></div>
          <div className="ticket-actions"><a className="button button-primary ticket-book" href={mapsUrl} target="_blank" rel="noreferrer">Find your way there <ArrowUpRight size={16} /></a><button type="button" className="button button-outline" onClick={() => window.alert('Ticket booking will be available from the event organizer.')}>Book passes</button></div>
          <div className="ticket-footnote">A good day out, right around the corner.</div>
        </aside>
      </div>
      <div className="detail-footer-line"><span>FESTCONNECT FIELD NOTES</span><span>MADE WITH LOVE IN BENGALURU</span></div>
    </main>
  );
}
