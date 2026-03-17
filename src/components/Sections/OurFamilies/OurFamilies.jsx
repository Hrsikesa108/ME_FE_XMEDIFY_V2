function OurFamilies() {
  const stats = [
    { number: "5000+", label: "Happy Patients" },
    { number: "200+", label: "Hospitals" },
    { number: "1000+", label: "Laboratories" },
    { number: "700+", label: "Expert Doctors" }
  ];

  return (
    <section className="family-section">
      <div className="container family-section__inner">
        <div className="family-section__copy">
          <p className="section-heading__eyebrow">OUR FAMILIES</p>
          <h2 className="section-title">
            Care backed by a wider medical community.
          </h2>
          <p className="section-copy">
            This section picks up the spacious stat-card treatment from the
            design and turns it into a clearer trust signal for the product.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <strong>{stat.number}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurFamilies;
