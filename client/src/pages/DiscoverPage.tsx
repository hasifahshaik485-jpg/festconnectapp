import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowRight, CalendarDays, MapPin, Search, Sparkles, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api';
import type { Event, EventCategory } from '../api';
import { EventCard } from '../components/EventCard';
import { EventEmpty, EventError, EventLoading } from '../components/StateViews';

export function DiscoverPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState(() => searchParams.get('category') ?? '');
  const [events, setEvents] = useState<Event[]>([]);
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setCategory(searchParams.get('category') ?? '');
  }, [searchParams]);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [foundEvents, foundCategories, allEvents] = await Promise.all([
        api.listEvents({ search: query, date, category }),
        api.listCategories(),
        api.listEvents(),
      ]);
      setEvents(foundEvents);
      setCategories(foundCategories);
      setAvailableDates([...new Set(allEvents.map((event) => event.date))]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to load events.');
    } finally {
      setLoading(false);
    }
  }, [query, date, category]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadEvents(), 180);
    return () => window.clearTimeout(timer);
  }, [loadEvents]);

  const dateOptions = useMemo(() => availableDates, [availableDates]);
  function clearFilters() {
    setQuery('');
    setDate('');
    setCategory('');
  }

  return (
    <main className="page-main route-view">
      <section className="hero-panel relative overflow-hidden" aria-labelledby="hero-title">
        <svg className="hero-mesh" aria-hidden="true" viewBox="0 0 800 400" preserveAspectRatio="none">
          <defs>
            <radialGradient id="hero-glow-a" cx="4%" cy="0%" r="80%"><stop offset="0%" stopColor="var(--brand-accent)" stopOpacity=".56" /><stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0" /></radialGradient>
            <radialGradient id="hero-glow-b" cx="100%" cy="100%" r="80%"><stop offset="0%" stopColor="var(--brand-primary)" stopOpacity=".55" /><stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="800" height="400" fill="url(#hero-glow-a)" /><rect width="800" height="400" fill="url(#hero-glow-b)" />
        </svg>
        <div className="hero-content">
          <div className="hero-eyebrow"><span />BENGALURU · DECEMBER 2026 <Sparkles size={14} /></div>
          <h1 id="hero-title">Find something<br /><em>worth leaving home for.</em></h1>
          <p>Good gigs, little discoveries, and very good stories — happening all over our city.</p>
          <div className="hero-actions">
            <a className="button button-cream" href="#events">Find your next plan <ArrowRight size={16} /></a>
            <Link className="button button-ghost-light" to="/submit">Put your event on the map <ArrowDownRight size={16} /></Link>
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>YOUR CITY</span><strong>IS<br />ALIVE</strong><small>12.9716° N</small></div>
        <div className="hero-bottom-note"><span className="live-dot" />CURATED FOR THE CURIOUS <span className="hero-note-line" /></div>
      </section>

      <section className="discover-tools" aria-label="Search and filter events">
        <div className="search-field">
          <Search size={19} aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “live jazz” or “Indiranagar”" aria-label="Search Bengaluru events" />
          {query && <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
        </div>
        <label className="filter-field date-filter"><CalendarDays size={17} aria-hidden="true" />
          <select value={date} onChange={(event) => setDate(event.target.value)} aria-label="Filter by date">
            <option value="">Any date</option>
            {dateOptions.map((option) => <option key={option} value={option}>{new Date(`${option}T12:00:00`).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</option>)}
          </select>
        </label>
        <label className="filter-field category-filter"><span className="category-sun" />
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
            <option value="">All categories</option>
            {categories.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <a className="button button-primary search-submit" href="#events"><Search size={16} />Explore</a>
      </section>

      <section className="events-section" id="events">
        <div className="section-heading">
          <div><div className="section-kicker"><span className="kicker-line" /><CalendarDays size={13} />THE CITY, RIGHT NOW</div><h2>Plans worth <em>making.</em></h2></div>
          <div className="section-heading-right"><span className="event-count">{events.length.toString().padStart(2, '0')} <small>handpicked plans</small></span><span className="section-location"><MapPin size={14} /> Bengaluru</span></div>
        </div>
        {loading ? <EventLoading /> : error ? <EventError retry={() => void loadEvents()} /> :
          events.length === 0 ? <EventEmpty clearFilters={clearFilters} /> :
            <div className="event-grid">
              {events.map((event, index) => <EventCard key={event.id} event={event} index={index} />)}
            </div>}
        <div className="after-grid-note"><span>GOOD THINGS HAPPEN OUT THERE</span><span className="after-grid-rule" /><Link to="/submit">Know something we should add? <ArrowRight size={14} /></Link></div>
      </section>
    </main>
  );
}
