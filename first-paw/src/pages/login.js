import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css';

const URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/auth';

function LoginRegister() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleInputChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [id]: type === 'checkbox' ? checked : value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setError('');

    const url = isLogin ? '/login' : '/register';

    try {
      const response = await fetch(`${URL}${url}`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        credentials: 'include'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      if (isLogin) {
        if (data.access_token) {
          localStorage.setItem('token', data.access_token);
          navigate('/quiz');
        } else {
          throw new Error('Login failed - no token received');
        }
      } else {
        // Registration successful
        setError('');
        setIsLogin(true);
        setFormData({ email: '', password: '' });
        // Show success message briefly
        setError('Registration successful! Please log in.');
        setTimeout(() => setError(''), 3000);
      }
    } catch (error) {
      console.error('Auth error:', error);
      setError(error.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-register-container">
      <div className="form-box">
        <h2>{isLogin ? 'Login' : 'Registration'}</h2>

        {error && (
          <div className={`error-message ${error.includes('successful') ? 'success' : ''}`}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-container">
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
              required
              disabled={loading}
            />
          </div>
          <div className="input-container">
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleInputChange}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Please wait...' : (isLogin ? 'Login' : 'Register')}
          </button>

          <div className="toggle-link">
            {isLogin ? (
              <span>
                Don't have an account?{' '}
                <Link to="/register" onClick={() => setIsLogin(false)}>
                  Register
                </Link>
              </span>
            ) : (
              <span>
                Already have an account?{' '}
                <Link to="/login" onClick={() => setIsLogin(true)}>
                  Login
                </Link>
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginRegister;