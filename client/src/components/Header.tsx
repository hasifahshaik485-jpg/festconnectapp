import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Compass, Cpu, LogOut, Moon, Music2, Plus, ShoppingBag, Sprout, Sun, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { label: 'Discover', to: '/', icon: Compass },
];

export function Header() {
  const { user, signOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate('/login');
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="FestConnect home">
            <span className="brand-mark"><span>f</span></span>
            <span>fest<span className="brand-light">connect</span><small>BENGALURU, HAPPENING</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(({ label, to, icon: Icon }) => (
              <NavLink key={to} to={to} end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                <Icon size={16} aria-hidden="true" />{label}
              </NavLink>
            ))}
            <Link to="/?category=Music#events" className="nav-link"><Music2 size={15} />Music</Link>
            <Link to="/?category=Markets#events" className="nav-link"><ShoppingBag size={15} />Markets</Link>
            <Link to="/?category=Wellness#events" className="nav-link"><Sprout size={15} />Wellness</Link>
            <Link to="/?category=Technology#events" className="nav-link"><Cpu size={15} />Technology</Link>
          </nav>
          <div className="header-actions">
            <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {user ? (
              <>
                <Link to="/submit" className="button button-primary header-submit"><Plus size={16} />Host an event</Link>
                <button type="button" className="avatar-button" onClick={handleSignOut} title={`Sign out ${user.name}`}>
                  <span className="avatar"><UserRound size={16} /></span><span className="avatar-name">{user.name.split(' ')[0]}</span><LogOut className="logout-icon" size={14} />
                </button>
              </>
            ) : <Link to="/login" className="button button-primary">Sign in</Link>}
          </div>
        </div>
      </header>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <NavLink to="/" end><Compass size={17} />Discover</NavLink>
        <Link to="/?category=Music#events"><Music2 size={16} />Music</Link>
        <Link to="/?category=Markets#events"><ShoppingBag size={16} />Markets</Link>
        <Link to="/submit"><Plus size={17} />Host</Link>
      </nav>
    </>
  );
}
