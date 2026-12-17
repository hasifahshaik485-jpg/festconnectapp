import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Event } from '../api';

const dateFormatter = new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric' });

export function EventCard({ event, index = 0 }: { event: Event; index?: number }) {
  const date = new Date(`${event.date}T12:00:00`);
  const day = date.toLocaleDateString('en-IN', { day: '2-digit' });
  const month = date.toLocaleDateString('en-IN', { month: 'short' }).toUpperCase();
  return (
    <Link to={`/events/${event.id}`} className={`event-card event-card-${index % 4}`} aria-label={`View ${event.title}`}>
      <div className="event-photo-wrap">
        <img className="event-photo" src={event.imageUrl} alt={event.title} loading="lazy" />
        <span className="photo-shade" />
        <span className="date-ticket"><strong>{day}</strong><small>{month}</small></span>
        <span className="event-category">{event.category}</span>
        <span className="card-open"><ArrowUpRight size={17} /></span>
      </div>
      <div className="event-card-copy">
        <div className="event-card-topline"><span><CalendarDays size={14} />{dateFormatter.format(date)}</span><span>{event.price === 0 ? 'Free entry' : `₹${event.price.toLocaleString('en-IN')}`}</span></div>
        <h3>{event.title}</h3>
        <p><MapPin size={14} />{event.area}</p>
      </div>
    </Link>
  );
}
