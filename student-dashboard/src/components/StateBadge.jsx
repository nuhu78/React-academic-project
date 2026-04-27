function StatBadge({ label, value }) {
  return (
    <div className="stat-badge">
      <strong>{label}:</strong> {value}
    </div>
  );
}

export default StatBadge;