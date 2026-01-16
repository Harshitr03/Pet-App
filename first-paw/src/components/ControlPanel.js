import { useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

export default function ControlPanel() {
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem('token');
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        checkAdminStatus();
    }, [isLoggedIn]);

    const checkAdminStatus = async () => {
        if (!isLoggedIn) {
            setIsAdmin(false);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/auth/check-admin`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setIsAdmin(data.isAdmin);
            }
        } catch (err) {
            console.error('Failed to check admin status:', err);
        }
    };

    const handleLogin = () => {
        navigate('/login');
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsAdmin(false);
        navigate('/login');
    };

    return (
        <nav className="control-panel">
            <div className="control-panel-content">
                <Link to="/" className="brand-logo">
                    <span className="logo-icon">🐾</span>
                    <span className="logo-text">FirstPaw</span>
                </Link>

                <div className="nav-actions">
                    {isLoggedIn ? (
                        <>
                            <Link to="/quiz" className="nav-link">
                                Find Pets
                            </Link>
                            {isAdmin && (
                                <Link to="/admin" className="nav-link admin-link">
                                    Admin
                                </Link>
                            )}
                            <button onClick={handleLogout} className="nav-button logout">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">
                                About
                            </Link>
                            <button onClick={handleLogin} className="nav-button login">
                                Login
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
