export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const normalizedStatus = (status || '').toLowerCase();
  const isExpress = (serviceType || '').toLowerCase() === 'express';
  const isBooked = normalizedStatus === 'booked';

  const statusLabel = status
    ? status.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : 'Unknown';

  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div>
          <span className="tracking-label">Tracking ID</span>
          <h3 className="tracking-id">{trackingId}</h3>
        </div>
        <div className="badge-group">
          {isExpress && <span className="express-tag">EXPRESS</span>}
          <span className={`status-badge status-${normalizedStatus}`}>
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="parcel-details-grid">
        <div className="detail-item">
          <span className="detail-label">Destination</span>
          <span className="detail-value">{destinationCity}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Weight</span>
          <span className="detail-value">{weightKg} kg</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Service</span>
          <span className="detail-value service-text">
            {isExpress ? 'Express' : 'Standard'}
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Charge</span>
          <span className="detail-value charge-value">₹{charge}</span>
        </div>
      </div>

      {isBooked && (
        <div className="parcel-card-footer">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => onCancel(trackingId)}
          >
            Cancel Booking
          </button>
        </div>
      )}
    </article>
  );
}
