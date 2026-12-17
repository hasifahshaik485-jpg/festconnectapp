import { Link, Outlet } from 'react-router-dom';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { Header } from './Header';

export function Layout() {
  return (
    <div className="app-shell min-h-screen flex flex-col">
      <Header />
      <Outlet />
      <footer className="site-footer">
        <Link className="footer-brand" to="/"><span className="brand-mark"><span>f</span></span>FestConnect</Link>
        <span className="footer-city"><MapPin size={14} />Made for Bengaluru</span>
        <div className="footer-links"><Link to="/">Discover</Link><Link to="/submit">Host an event</Link><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12} /></a><Instagram className="footer-instagram" size={15} /></div>
      </footer>
    </div>
  );
}
