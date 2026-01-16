import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function Home() {
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem('token');

    const handleGetStarted = () => {
        if (isLoggedIn) {
            navigate('/quiz');
        } else {
            navigate('/login');
        }
    };

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-badge">Pet Matching</div>
                    <h1 className="hero-title">Find Your Perfect Pet Match</h1>
                    <p className="hero-subtitle">
                        Discover the ideal furry companion based on your lifestyle, living space, and local climate.
                        Our smart matching system ensures you find pets that will thrive in your home.
                    </p>
                    <button onClick={handleGetStarted} className="cta-button">
                        {isLoggedIn ? ' Take the Quiz' : ' Get Started'}
                    </button>
                    <div className="hero-stats">
                        <div className="stat-mini">
                            <span className="stat-mini-number">1000+</span>
                            <span className="stat-mini-label">Happy Matches</span>
                        </div>
                        <div className="stat-mini">
                            <span className="stat-mini-number">500+</span>
                            <span className="stat-mini-label">Available Pets</span>
                        </div>
                        <div className="stat-mini">
                            <span className="stat-mini-number">95%</span>
                            <span className="stat-mini-label">Success Rate</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="pet-images-grid">
                        <img
                            src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=200&h=200&fit=crop&crop=face"
                            alt="Happy dog"
                            className="hero-pet-image"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&h=200&fit=crop&crop=face"
                            alt="Cute cat"
                            className="hero-pet-image"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=200&h=200&fit=crop&crop=face"
                            alt="Adorable rabbit"
                            className="hero-pet-image"
                        />
                    </div>
                </div>
            </section >

            {/* Features Section */}
            < section className="features-section" >
                <h2 className="section-title">How It Works</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">
                            <img
                                src="https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?w=80&h=80&fit=crop"
                                alt="Quiz icon"
                                className="feature-icon-image"
                            />
                        </div>
                        <h3>Take Our Quiz</h3>
                        <p>Answer questions about your living situation, activity level, and preferences in just 3 simple steps</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <img
                                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=80&h=80&fit=crop"
                                alt="Matching icon"
                                className="feature-icon-image"
                            />
                        </div>
                        <h3>Get Matched</h3>
                        <p>Our AI algorithm finds pets that perfectly match your lifestyle, space, and local climate</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <img
                                src="https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?w=80&h=80&fit=crop"
                                alt="Love icon"
                                className="feature-icon-image"
                            />
                        </div>
                        <h3>Adopt & Love</h3>
                        <p>Connect with your perfect pet and start your journey together with confidence</p>
                    </div>
                </div>
            </section >

            {/* CTA Section */}
            < section className="cta-section" >
                <div className="cta-content">
                    <h2>Ready to Find Your New Best Friend?</h2>
                    <p>Join thousands of happy pet parents who found their perfect match</p>
                    <button onClick={handleGetStarted} className="cta-button secondary">
                        Start Your Journey
                    </button>
                </div>
            </section >
        </div >
    );
}
