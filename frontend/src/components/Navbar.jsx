import { Link } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand landing-brand-link">
          <span className="brand-dot brand-dot-lg" />
          <div>
            <span className="brand-title">SYRA-SEC</span>
            <span className="brand-sub">Laboratoire CIFAR-10</span>
          </div>
        </Link>

        <div className="navbar-actions">
          <div className="user-pill">
            <span className="user-avatar">
              {user?.username?.charAt(0)?.toUpperCase() || 'U'}
            </span>
            <span className="user-name">{user?.username}</span>
            <span className="role-tag">{user?.role}</span>
          </div>
          <button onClick={logout} className="btn btn-secondary btn-sm">
            <LogOut size={15} />
            Déconnexion
          </button>
        </div>
      </div>
    </header>
  );
}