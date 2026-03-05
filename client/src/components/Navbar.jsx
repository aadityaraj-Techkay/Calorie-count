import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav>
            <div className="container nav-content">
                <Link to="/" className="logo">
                    CalTracker
                </Link>
                <div className="nav-links">
                    {user ? (
                        <>
                            <Link to="/">Dashboard</Link>
                            <Link to="/analytics">Analytics</Link>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem' }}>
                                <span style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>{user.name}</span>
                                <button onClick={handleLogout} className="secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
