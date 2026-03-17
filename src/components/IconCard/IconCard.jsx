function IconCard({ icon, label, description, featured }) {
  return (
    <article className={`icon-card ${featured ? "icon-card--featured" : ""}`}>
      <div className="icon-card__image">
        <img src={icon} alt={label} />
      </div>
      <h3>{label}</h3>
      <p>{description}</p>
    </article>
  );
}

export default IconCard;
