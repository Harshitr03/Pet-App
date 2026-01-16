import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('pets');
    const [pets, setPets] = useState([]);
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPetForm, setShowPetForm] = useState(false);
    const [showStoreForm, setShowStoreForm] = useState(false);
    const [editingPet, setEditingPet] = useState(null);
    const [editingStore, setEditingStore] = useState(null);

    const [petForm, setPetForm] = useState({
        name: '',
        species: '',
        breed: '',
        age: 1,
        energyLevel: 5,
        spaceRequired: 500,
        maintenanceLevel: 2,
        image: '',
        climatePreference: 'moderate',
        minTemperatureTolerance: 30,
        maxTemperatureTolerance: 90,
        humidityTolerant: true,
        petStore: ''
    });

    const [storeForm, setStoreForm] = useState({
        name: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        phone: '',
        email: '',
        website: '',
        operatingHours: []
    });

    useEffect(() => {
        checkAdminAccess();
        if (activeTab === 'pets') {
            fetchPets();
            fetchStores();
        } else {
            fetchStores();
        }
    }, [activeTab]);

    const checkAdminAccess = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/auth/check-admin`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Not authorized');
            }

            const data = await response.json();
            if (!data.isAdmin) {
                alert('Access denied. Admin privileges required.');
                navigate('/');
            }
        } catch (err) {
            console.error('Admin check failed:', err);
            alert('Access denied. Admin privileges required.');
            navigate('/');
        }
    };

    const fetchPets = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/pets/all`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) throw new Error('Failed to fetch pets');
            const data = await response.json();
            setPets(data);
        } catch (err) {
            setError('Failed to load pets');
        } finally {
            setLoading(false);
        }
    };

    const fetchStores = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/pets/stores`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) throw new Error('Failed to fetch stores');
            const data = await response.json();
            setStores(data);
        } catch (err) {
            setError('Failed to load stores');
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePet = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const url = editingPet
                ? `${API_URL}/pets/${editingPet._id}`
                : `${API_URL}/pets/create`;

            const method = editingPet ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(petForm)
            });

            if (!response.ok) throw new Error('Failed to save pet');

            alert(editingPet ? 'Pet updated successfully!' : 'Pet created successfully!');
            setShowPetForm(false);
            setEditingPet(null);
            resetPetForm();
            fetchPets();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateStore = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const url = editingStore
                ? `${API_URL}/pets/stores/${editingStore._id}`
                : `${API_URL}/pets/stores`;

            const method = editingStore ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(storeForm)
            });

            if (!response.ok) throw new Error('Failed to save store');

            alert(editingStore ? 'Store updated successfully!' : 'Store created successfully!');
            setShowStoreForm(false);
            setEditingStore(null);
            resetStoreForm();
            fetchStores();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDeletePet = async (id) => {
        if (!window.confirm('Are you sure you want to delete this pet?')) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/pets/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) throw new Error('Failed to delete pet');
            alert('Pet deleted successfully!');
            fetchPets();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteStore = async (id) => {
        if (!window.confirm('Are you sure you want to delete this store?')) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/pets/stores/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) throw new Error('Failed to delete store');
            alert('Store deleted successfully!');
            fetchStores();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEditPet = (pet) => {
        setEditingPet(pet);
        setPetForm({
            name: pet.name,
            species: pet.species,
            breed: pet.breed,
            age: pet.age,
            energyLevel: pet.energyLevel,
            spaceRequired: pet.spaceRequired,
            maintenanceLevel: pet.maintenanceLevel,
            image: pet.image,
            climatePreference: pet.climatePreference || 'moderate',
            minTemperatureTolerance: pet.minTemperatureTolerance || 30,
            maxTemperatureTolerance: pet.maxTemperatureTolerance || 90,
            humidityTolerant: pet.humidityTolerant !== false,
            petStore: pet.petStore?._id || ''
        });
        setShowPetForm(true);
    };

    const handleEditStore = (store) => {
        setEditingStore(store);
        setStoreForm({
            name: store.name,
            address: store.address,
            city: store.city,
            state: store.state,
            zipCode: store.zipCode,
            phone: store.phone,
            email: store.email || '',
            website: store.website || '',
            operatingHours: store.operatingHours || []
        });
        setShowStoreForm(true);
    };

    const resetPetForm = () => {
        setPetForm({
            name: '',
            species: '',
            breed: '',
            age: 1,
            energyLevel: 5,
            spaceRequired: 500,
            maintenanceLevel: 2,
            image: '',
            climatePreference: 'moderate',
            minTemperatureTolerance: 30,
            maxTemperatureTolerance: 90,
            humidityTolerant: true,
            petStore: ''
        });
    };

    const resetStoreForm = () => {
        setStoreForm({
            name: '',
            address: '',
            city: '',
            state: '',
            zipCode: '',
            phone: '',
            email: '',
            website: '',
            operatingHours: []
        });
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <h1> Admin Dashboard</h1>
                <button onClick={() => navigate('/')} className="btn-secondary">
                    ← Back to Home
                </button>
            </div>

            <div className="admin-tabs">
                <button
                    className={`tab-btn ${activeTab === 'pets' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pets')}
                >
                    🐾 Manage Pets
                </button>
                <button
                    className={`tab-btn ${activeTab === 'stores' ? 'active' : ''}`}
                    onClick={() => setActiveTab('stores')}
                >
                    Manage Stores
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}

            {activeTab === 'pets' && (
                <div className="admin-content">
                    <div className="admin-actions">
                        <button
                            onClick={() => {
                                resetPetForm();
                                setEditingPet(null);
                                setShowPetForm(!showPetForm);
                            }}
                            className="btn-primary"
                        >
                            {showPetForm ? '✖ Cancel' : '➕ Add New Pet'}
                        </button>
                    </div>

                    {showPetForm && (
                        <form onSubmit={handleCreatePet} className="admin-form">
                            <h3>{editingPet ? 'Edit Pet' : 'Add New Pet'}</h3>
                            <div className="form-grid">
                                <input
                                    type="text"
                                    placeholder="Pet Name"
                                    value={petForm.name}
                                    onChange={(e) => setPetForm({ ...petForm, name: e.target.value })}
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Species (e.g., Dog, Cat)"
                                    value={petForm.species}
                                    onChange={(e) => setPetForm({ ...petForm, species: e.target.value })}
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Breed"
                                    value={petForm.breed}
                                    onChange={(e) => setPetForm({ ...petForm, breed: e.target.value })}
                                    required
                                />
                                <input
                                    type="number"
                                    placeholder="Age"
                                    min="0"
                                    max="12"
                                    value={petForm.age}
                                    onChange={(e) => setPetForm({ ...petForm, age: parseInt(e.target.value) })}
                                    required
                                />
                                <input
                                    type="number"
                                    placeholder="Energy Level (1-10)"
                                    min="1"
                                    max="10"
                                    value={petForm.energyLevel}
                                    onChange={(e) => setPetForm({ ...petForm, energyLevel: parseInt(e.target.value) })}
                                    required
                                />
                                <input
                                    type="number"
                                    placeholder="Space Required (sq ft)"
                                    min="100"
                                    value={petForm.spaceRequired}
                                    onChange={(e) => setPetForm({ ...petForm, spaceRequired: parseInt(e.target.value) })}
                                    required
                                />
                                <select
                                    value={petForm.maintenanceLevel}
                                    onChange={(e) => setPetForm({ ...petForm, maintenanceLevel: parseInt(e.target.value) })}
                                    required
                                >
                                    <option value="1">Low Maintenance</option>
                                    <option value="2">Medium Maintenance</option>
                                    <option value="3">High Maintenance</option>
                                </select>
                                <select
                                    value={petForm.climatePreference}
                                    onChange={(e) => setPetForm({ ...petForm, climatePreference: e.target.value })}
                                >
                                    <option value="cold">Cold Climate</option>
                                    <option value="moderate">Moderate Climate</option>
                                    <option value="hot">Hot Climate</option>
                                    <option value="any">Any Climate</option>
                                </select>
                                <input
                                    type="number"
                                    placeholder="Min Temperature (°F)"
                                    value={petForm.minTemperatureTolerance}
                                    onChange={(e) => setPetForm({ ...petForm, minTemperatureTolerance: parseInt(e.target.value) })}
                                />
                                <input
                                    type="number"
                                    placeholder="Max Temperature (°F)"
                                    value={petForm.maxTemperatureTolerance}
                                    onChange={(e) => setPetForm({ ...petForm, maxTemperatureTolerance: parseInt(e.target.value) })}
                                />
                                <select
                                    value={petForm.petStore}
                                    onChange={(e) => setPetForm({ ...petForm, petStore: e.target.value })}
                                >
                                    <option value="">No Store</option>
                                    {stores.map(store => (
                                        <option key={store._id} value={store._id}>
                                            {store.name} - {store.city}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="url"
                                    placeholder="Image URL"
                                    value={petForm.image}
                                    onChange={(e) => setPetForm({ ...petForm, image: e.target.value })}
                                    required
                                    style={{ gridColumn: '1 / -1' }}
                                />
                                <label style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input
                                        type="checkbox"
                                        checked={petForm.humidityTolerant}
                                        onChange={(e) => setPetForm({ ...petForm, humidityTolerant: e.target.checked })}
                                    />
                                    Humidity Tolerant
                                </label>
                            </div>
                            <button type="submit" className="submit-btn" disabled={loading}>
                                {loading ? 'Saving...' : (editingPet ? 'Update Pet' : 'Create Pet')}
                            </button>
                        </form>
                    )}

                    <div className="admin-table">
                        <h3>All Pets ({pets.length})</h3>
                        {loading ? (
                            <p>Loading...</p>
                        ) : (
                            <table>
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Species</th>
                                        <th>Breed</th>
                                        <th>Age</th>
                                        <th>Energy</th>
                                        <th>Store</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pets.map(pet => (
                                        <tr key={pet._id}>
                                            <td>
                                                <img src={pet.image} alt={pet.name} className="table-img" />
                                            </td>
                                            <td>{pet.name}</td>
                                            <td>{pet.species}</td>
                                            <td>{pet.breed}</td>
                                            <td>{pet.age}</td>
                                            <td>{pet.energyLevel}/10</td>
                                            <td>{pet.petStore?.name || 'N/A'}</td>
                                            <td>
                                                <button onClick={() => handleEditPet(pet)} className="btn-edit">
                                                    Edit
                                                </button>
                                                <button onClick={() => handleDeletePet(pet._id)} className="btn-delete">
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'stores' && (
                <div className="admin-content">
                    <div className="admin-actions">
                        <button
                            onClick={() => {
                                resetStoreForm();
                                setEditingStore(null);
                                setShowStoreForm(!showStoreForm);
                            }}
                            className="btn-primary"
                        >
                            {showStoreForm ? '✖ Cancel' : ' Add New Store'}
                        </button>
                    </div>

                    {showStoreForm && (
                        <form onSubmit={handleCreateStore} className="admin-form">
                            <h3>{editingStore ? 'Edit Store' : 'Add New Store'}</h3>
                            <div className="form-grid">
                                <input
                                    type="text"
                                    placeholder="Store Name"
                                    value={storeForm.name}
                                    onChange={(e) => setStoreForm({ ...storeForm, name: e.target.value })}
                                    required
                                    style={{ gridColumn: '1 / -1' }}
                                />
                                <input
                                    type="text"
                                    placeholder="Address"
                                    value={storeForm.address}
                                    onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })}
                                    required
                                    style={{ gridColumn: '1 / -1' }}
                                />
                                <input
                                    type="text"
                                    placeholder="City"
                                    value={storeForm.city}
                                    onChange={(e) => setStoreForm({ ...storeForm, city: e.target.value })}
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="State"
                                    value={storeForm.state}
                                    onChange={(e) => setStoreForm({ ...storeForm, state: e.target.value })}
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Zip Code"
                                    value={storeForm.zipCode}
                                    onChange={(e) => setStoreForm({ ...storeForm, zipCode: e.target.value })}
                                    required
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone"
                                    value={storeForm.phone}
                                    onChange={(e) => setStoreForm({ ...storeForm, phone: e.target.value })}
                                    required
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={storeForm.email}
                                    onChange={(e) => setStoreForm({ ...storeForm, email: e.target.value })}
                                />
                                <input
                                    type="url"
                                    placeholder="Website"
                                    value={storeForm.website}
                                    onChange={(e) => setStoreForm({ ...storeForm, website: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="submit-btn" disabled={loading}>
                                {loading ? 'Saving...' : (editingStore ? 'Update Store' : 'Create Store')}
                            </button>
                        </form>
                    )}

                    <div className="admin-table">
                        <h3>All Stores ({stores.length})</h3>
                        {loading ? (
                            <p>Loading...</p>
                        ) : (
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>City</th>
                                        <th>State</th>
                                        <th>Phone</th>
                                        <th>Email</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stores.map(store => (
                                        <tr key={store._id}>
                                            <td>{store.name}</td>
                                            <td>{store.city}</td>
                                            <td>{store.state}</td>
                                            <td>{store.phone}</td>
                                            <td>{store.email || 'N/A'}</td>
                                            <td>
                                                <button onClick={() => handleEditStore(store)} className="btn-edit">
                                                    Edit
                                                </button>
                                                <button onClick={() => handleDeleteStore(store._id)} className="btn-delete">
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
