export function SectionTitle({ title, actionLabel = null }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {actionLabel && (
        <a href="#" onClick={(event) => event.preventDefault()}>
          {actionLabel}
        </a>
      )}
    </div>
  );
}