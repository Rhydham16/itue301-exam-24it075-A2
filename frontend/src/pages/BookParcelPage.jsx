import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const ORIGIN_HUBS = [
  'Ahmedabad Central Hub',
  'Mumbai Western Hub',
  'Delhi NCR Hub',
  'Bengaluru Tech Hub',
  'Pune Logistics Hub',
];

export default function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [originHubId, setOriginHubId] = useState(ORIGIN_HUBS[0]);
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookingResult, setBookingResult] = useState(null);

  const numericWeight = Math.max(0, Number.parseFloat(weightKg) || 0);
  const baseCharge = 50 + 20 * numericWeight;
  const estimatedCharge = Math.round(
    serviceType === 'express' ? baseCharge * 1.5 : baseCharge
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!destinationCity.trim() || numericWeight <= 0) return;

    setLoading(true);
    setError('');
    setBookingResult(null);

    try {
      const res = await fetch(`${API_URL}/api/v1/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity: destinationCity.trim(),
          weightKg: numericWeight,
          serviceType,
        }),
      });

      if (res.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }

      if (!res.ok) {
        throw new Error('Booking failed');
      }

      const data = await res.json();
      const trackingId = data.trackingId || data.parcel?.trackingId;
      setBookingResult({ trackingId });
    } catch {
      setError('Unable to book parcel. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>Book a Parcel</h1>
          <p className="page-subtitle">
            Schedule a pickup and get an instant shipping estimate.
          </p>
        </div>
      </div>

      <div className="book-layout">
        <form onSubmit={handleSubmit} className="card form-stack">
          <div className="form-group">
            <label htmlFor="originHubId">Origin Hub</label>
            <select
              id="originHubId"
              value={originHubId}
              onChange={(e) => setOriginHubId(e.target.value)}
            >
              {ORIGIN_HUBS.map((hub) => (
                <option key={hub} value={hub}>
                  {hub}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="destinationCity">Destination City</label>
            <input
              id="destinationCity"
              type="text"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              placeholder="e.g. Jaipur, Hyderabad, Surat"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="weightKg">Weight (kg)</label>
              <input
                id="weightKg"
                type="number"
                min="0.1"
                step="0.1"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="serviceType">Service Type</label>
              <select
                id="serviceType"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                <option value="standard">Standard</option>
                <option value="express">Express (1.5x)</option>
              </select>
            </div>
          </div>

          {error && (
            <p style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>{error}</p>
          )}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Booking…' : 'Confirm Booking'}
          </button>
        </form>

        <aside className="card estimate-card">
          <h2>Fare Estimate</h2>
          <div className="estimate-amount">₹{estimatedCharge}</div>
          <p className="estimate-note">
            {serviceType === 'express'
              ? 'Express: (50 + 20 × weight) × 1.5'
              : 'Standard: 50 + (20 × weight)'}
          </p>

          <dl className="estimate-breakdown">
            <div>
              <dt>Origin</dt>
              <dd>{originHubId}</dd>
            </div>
            <div>
              <dt>Destination</dt>
              <dd>{destinationCity || '—'}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>{numericWeight} kg</dd>
            </div>
            <div>
              <dt>Service</dt>
              <dd className="capitalize">{serviceType}</dd>
            </div>
          </dl>

          {bookingResult && (
            <div className="booking-success">
              <strong>Booking Confirmed!</strong>
              <p>
                Tracking ID: <code>{bookingResult.trackingId}</code>
              </p>
              <Link to="/my-parcels" className="inline-link">
                View in My Parcels →
              </Link>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
