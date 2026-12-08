export default function AgentPanel() {
  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>Agent Operations Panel</h1>
          <p className="page-subtitle">
            Hub dispatch console for authorized agents.
          </p>
        </div>
      </div>

      <div className="card">
        <h2>Parcel Status Updates</h2>
        <p className="page-subtitle">
          Status update controls will be connected once the backend agent
          endpoints are ready.
        </p>
      </div>
    </section>
  );
}
