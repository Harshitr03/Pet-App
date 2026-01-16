import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

export default function PetQuiz() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [weatherInfo, setWeatherInfo] = useState(null);
    const [formData, setFormData] = useState({
        location: '',
        livingArea: 'apartment',
        homeSize: 500,
        freeTime: 'medium',
        activityLevel: 5
    });

    const navigate = useNavigate();

    // Fetch weather when location changes
    useEffect(() => {
        const fetchWeather = async () => {
            if (formData.location && formData.location.length > 2) {
                try {
                    const response = await fetch(`${API_URL}/pets/weather?location=${encodeURIComponent(formData.location)}`);
                    if (response.ok) {
                        const data = await response.json();
                        setWeatherInfo(data);
                    }
                } catch (err) {
                    console.log('Weather fetch failed, will use default');
                }
            }
        };

        const debounce = setTimeout(() => {
            fetchWeather();
        }, 500);

        return () => clearTimeout(debounce);
    }, [formData.location]);

    const handleNext = () => {
        // Validate current step
        if (step === 1) {
            if (!formData.location.trim()) {
                setError('Please enter your location');
                return;
            }
            if (!formData.livingArea) {
                setError('Please select your living environment');
                return;
            }
        }

        setError('');
        setStep(step + 1);
    };

    const handleBack = () => {
        setError('');
        setStep(step - 1);
    };

    const handleSubmit = async () => {
        // Final validation
        if (!formData.location.trim()) {
            setError('Please complete all steps of the quiz');
            setStep(1);
            return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await fetch(`${API_URL}/pets/recommendation`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                if (response.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                    return;
                }
                throw new Error('Failed to get recommendations');
            }

            const recommendedPets = await response.json();

            if (!recommendedPets || recommendedPets.length === 0) {
                setError('No pets found matching your criteria. Try adjusting your preferences.');
                return;
            }

            navigate('/results', {
                state: {
                    pets: recommendedPets,
                    location: formData.location,
                    weather: weatherInfo
                }
            });

        } catch (err) {
            console.error("Quiz submission failed", err);
            setError('Failed to get recommendations. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="quiz-container">
            <div className="quiz-box">
                <div className="progress-container">
                    <div
                        className="progress-bar"
                        style={{ width: `${(step / 3) * 100}%` }}
                    ></div>
                </div>
                <h2>Find Your Pet</h2>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {weatherInfo && step === 1 && (
                    <div className="weather-info">
                        <span>🌤️ {weatherInfo.location}: {weatherInfo.temperature}°F, {weatherInfo.condition}</span>
                    </div>
                )}

                {step === 1 && (
                    <div>
                        <div className="input-container">
                            <div>
                                <label className="quiz-text"> City / Location</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Mumbai, Delhi, Bangalore"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                        <div className="input-container">
                            <label className="quiz-text"> Living Environment</label>
                            <select
                                className="quiz-select"
                                value={formData.livingArea}
                                onChange={(e) => setFormData({ ...formData, livingArea: e.target.value })}
                            >
                                <option value="apartment">Apartment</option>
                                <option value="house">House with Yard</option>
                                <option value="studio">Studio</option>
                            </select>
                        </div>
                        <button onClick={handleNext} className="submit-btn">Next</button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-4">
                        <div className="slider-container">
                            <label className="quiz-text"> Home Size: {formData.homeSize} sq ft</label>
                            <div className="slider-wrapper">
                                <input
                                    type="range"
                                    min="200"
                                    max="5000"
                                    step="100"
                                    value={formData.homeSize}
                                    className="custom-slider"
                                    style={{ '--value': ((formData.homeSize - 200) / (5000 - 200)) * 100 }}
                                    onChange={(e) => setFormData({ ...formData, homeSize: parseInt(e.target.value) })}
                                />
                                <div className="slider-labels">
                                    <span>200</span>
                                    <span>2600</span>
                                    <span>5000</span>
                                </div>
                            </div>
                            <div className="size-indicator">
                                {formData.homeSize < 800 && <span className="size-badge small"> Compact</span>}
                                {formData.homeSize >= 800 && formData.homeSize < 2000 && <span className="size-badge medium"> Medium</span>}
                                {formData.homeSize >= 2000 && <span className="size-badge large"> Spacious</span>}
                            </div>
                        </div>
                        <div>
                            <label className="quiz-text"> Daily Time for Pet</label>
                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { value: 'low', label: ' Low', emoji: '' },
                                    { value: 'medium', label: ' Medium', emoji: '' },
                                    { value: 'high', label: ' High', emoji: '' }
                                ].map((level) => (
                                    <button
                                        key={level.value}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, freeTime: level.value })}
                                        className={`${formData.freeTime === level.value ? 'quiz-selected-btn' : 'quiz-btn'}`}
                                    >
                                        {level.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="flex gap-4 mt-4">
                            <button onClick={handleBack} className="submit-btn quiz-secondary-btn">← Back</button>
                            <button onClick={handleNext} className="submit-btn">Next →</button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="input-container">
                        <p className="quiz-text"> How active are you on a scale of 1-10?</p>
                        <input
                            type="number"
                            min="1"
                            max="10"
                            value={formData.activityLevel}
                            className="w-full p-3 rounded-xl border dark:bg-slate-700 dark:text-white"
                            onChange={(e) => setFormData({ ...formData, activityLevel: parseInt(e.target.value) || 1 })}
                        />
                        <div className='y-4'></div>
                        <div className="flex gap-4 mt-4">
                            <button onClick={handleBack} className="submit-btn quiz-secondary-btn">Back</button>
                            <button
                                onClick={handleSubmit}
                                className="submit-btn"
                                disabled={loading}
                            >
                                {loading ? 'Finding Pets...' : '🐾 Find My Pet!!'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
