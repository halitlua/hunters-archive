
function BossCard({ name, location }) {
  return (
    <article className="boss-card">
      <h2>{name}</h2>
      <p>Location: {location}</p>
    </article>
  );
}

export default BossCard;