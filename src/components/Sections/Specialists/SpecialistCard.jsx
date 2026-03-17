function SpecialistCard({ doctor }) {
  return (
    <article className="doctor-card">
      <div className="doctor-card__image">
        <img src={doctor.img} alt={doctor.name} />
      </div>
      <span className="doctor-card__specialty">{doctor.specialty}</span>
      <h3>{doctor.name}</h3>
      <p>{doctor.details}</p>
    </article>
  );
}

export default SpecialistCard;
