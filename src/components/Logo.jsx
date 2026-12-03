export default function Logo({ compact = false }) {
  return (
    <div className="brand">
      <div className="brand-mark">
        <img src="/nagar-drishti-logo.png" alt="Nagar Drishti logo" />
      </div>
      {!compact && (
        <div>
          <div className="brand-name">NAGAR DRISHTI</div>
          <div className="brand-sub">THE CITY'S EYE</div>
        </div>
      )}
    </div>
  )
}
