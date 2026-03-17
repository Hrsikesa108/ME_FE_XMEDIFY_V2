import SpecialistCard from "./SpecialistCard";
import doctor1 from "../../../assets/ahmad.jpg";
import doctor2 from "../../../assets/heena.jpg";
import doctor3 from "../../../assets/ankur.jpg";
import doctor4 from "../../../assets/lesley.jpg";

function Specialists() {
  const doctors = [
    {
      img: doctor1,
      name: "Dr Ahmad",
      specialty: "Neurology",
      details: "12+ years in tele-consult care"
    },
    {
      img: doctor2,
      name: "Dr Heena",
      specialty: "Dermatology",
      details: "Trusted for rapid follow-ups"
    },
    {
      img: doctor3,
      name: "Dr Ankur",
      specialty: "Orthopedics",
      details: "Focused on recovery planning"
    },
    {
      img: doctor4,
      name: "Dr Lesley",
      specialty: "Pediatrics",
      details: "Family-first consultation style"
    }
  ];

  return (
    <section className="home-section home-section--tinted">
      <div className="container">
        <div className="section-heading section-heading--centered">
          <p className="section-heading__eyebrow">TOP SPECIALISTS</p>
          <h2 className="section-title">
            Meet the doctors patients come back to.
          </h2>
          <p className="section-copy">
            The card treatment follows the design's airy spacing and rounded
            image frames without introducing unnecessary complexity.
          </p>
        </div>

        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <SpecialistCard key={doctor.name} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specialists;
