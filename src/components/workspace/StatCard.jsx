export default function StatCard({ label, value, danger = false }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong className={danger ? 'danger-text' : ''}>{value}</strong>
    </div>
  )
}
