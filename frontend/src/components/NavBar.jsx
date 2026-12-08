import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { customer, token, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => (location.pathname === path ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={token ? '/my-parcels' : '/'} className="navbar-brand">
          <span className="brand-icon">SP</span>
          <span className="brand-text">SwiftParcel</span>
        </Link>

        {token ? (
          <nav className="navbar-links">
            <Link to="/book" className={isActive('/book')}>
              Book Parcel
            </Link>
            <Link to="/my-parcels" className={isActive('/my-parcels')}>
              My Parcels
            </Link>
            {role === 'agent' && (
              <Link to="/agent" className={isActive('/agent')}>
                Agent Panel
              </Link>
            )}
          </nav>
        ) : (
          <nav className="navbar-links">
            <Link to="/" className={isActive('/')}>
              Login
            </Link>
          </nav>
        )}

        {token && (
          <div className="navbar-user">
            <div className="user-pill">
              <span className="user-name">{customer?.name || 'User'}</span>
              <span className={`role-badge role-${role}`}>{role}</span>
            </div>
            <button type="button" className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
