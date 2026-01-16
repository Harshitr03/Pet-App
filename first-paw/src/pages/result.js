import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../App.css';

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const pets = location.state?.pets || [];
  const weatherInfo = location.state?.weather;
  const userLocation = location.state?.location;
  const [selectedPet, setSelectedPet] = useState(null);

  useEffect(() => {
    if (!location.state?.pets) {
      navigate('/quiz');
    }
  }, [location.state, navigate]);

  const getClimateCategory = (temp) => {
    if (!temp) return 'moderate';
    if (temp < 50) return 'cold';
    if (temp > 80) return 'hot';
    return 'moderate';
  };

  const handleAdoptionClick = (pet) => {
    setSelectedPet(pet);
  };

  const handleConfirmAdoption = () => {
    alert(`Adoption application sent for ${selectedPet.name}! We'll be in touch soon.`);
    setSelectedPet(null);
  };

  if (pets.length === 0) {
    return (
      <div className="results-container">
        <div className="no-results">
          <h1>No Matches Found</h1>
          <p>We couldn't find any pets that match your criteria. Try adjusting your preferences and taking the quiz again.</p>
          <button
            className="submit-btn"
            onClick={() => navigate('/quiz')}
            style={{ marginTop: '2rem' }}
          >
            Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <h1 className="results-title">Your Top Matches ({pets.length} found)</h1>

      {weatherInfo && userLocation && (
        <div className="weather-info" style={{ maxWidth: '1200px', margin: '0 auto 2rem' }}>
          <span>
            Showing pets suitable for {userLocation}: {weatherInfo.temperature}°F, {weatherInfo.condition}
            <span className={`climate-badge ${getClimateCategory(weatherInfo.temperature)}`}>
              {getClimateCategory(weatherInfo.temperature)} climate
            </span>
          </span>
        </div>
      )}

      <div className="pet-grid">
        {pets.map((pet) => (
          <div key={pet._id} className="pet-card">
            <img
              src={pet.image || 'https://via.placeholder.com/400x500?text=Pet+Photo'}
              alt={pet.name}
              className="pet-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x500?text=Pet+Photo';
              }}
            />
            <div className="pet-info">
              <div className="pet-header">
                <span className="pet-name">{pet.name}</span>
                <span className="pet-breed-tag">{pet.breed}</span>
              </div>
              <div className="pet-stats">
                <p><strong>Age:</strong> {pet.age || '*'} years old</p>
                <p><strong>Energy Level:</strong> {pet.energyLevel}/10</p>
                <p><strong>Space Needed:</strong> {pet.spaceRequired} sq ft</p>
              </div>
              <button
                className="btn"
                onClick={() => handleAdoptionClick(pet)}
              >
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedPet && (
        <div className="modal-overlay" onClick={() => setSelectedPet(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedPet(null)}>×</button>

            <img
              src={selectedPet.image || 'https://via.placeholder.com/600x400?text=Pet+Photo'}
              alt={selectedPet.name}
              className="pet-image"
              style={{ height: '400px' }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400?text=Pet+Photo';
              }}
            />

            <div className="modal-details">
              <h2 className="pet-name" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{selectedPet.name}</h2>
              <p style={{ color: 'var(--dark)', marginBottom: '1.5rem', fontWeight: '600' }}>
                {selectedPet.breed} • {selectedPet.age || 'Unknown'} years old
              </p>

              <div className="detail-row">
                <span className="detail-label">Species</span>
                <span className="detail-value">{selectedPet.species}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Energy Level</span>
                <span className="detail-value">{selectedPet.energyLevel} / 10</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Space Required</span>
                <span className="detail-value">{selectedPet.spaceRequired} sq ft</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Maintenance</span>
                <span className="detail-value">
                  {selectedPet.maintenanceLevel === 3 ? 'High' :
                    selectedPet.maintenanceLevel === 2 ? 'Medium' : 'Low'}
                </span>
              </div>

              <button
                className="btn"
                style={{ marginTop: '2rem', width: '100%' }}
                onClick={handleConfirmAdoption}
              >
                Send Adoption Application
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <button
          className="submit-btn"
          onClick={() => navigate('/quiz')}
        >
          Take Quiz Again
        </button>
      </div>
    </div>
  );
}