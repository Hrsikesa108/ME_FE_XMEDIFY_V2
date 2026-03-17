import cardiology from "../../../assets/cardiology.jpg";
import mri from "../../../assets/mri.jpg";
import blood from "../../../assets/blood-test.jpg";
import doctor from "../../../assets/Doctor.jpg";
import hospital from "../../../assets/Hospital.jpg";
import capsule from "../../../assets/Capsule.jpg";
import drugstore from "../../../assets/Drugstore.jpg";
import ambulance from "../../../assets/Ambulance.jpg";
import xray from "../../../assets/X-Ray.jpg";

function Specialization() {
  const items = [
    { img: doctor, title: "General Physician" },
    { img: cardiology, title: "Cardiology" },
    { img: mri, title: "MRI Scan" },
    { img: blood, title: "Blood Test" },
    { img: xray, title: "Radiology" },
    { img: hospital, title: "Hospital Visit" },
    { img: capsule, title: "Medicines" },
    { img: drugstore, title: "Pharmacy" },
    { img: ambulance, title: "Emergency Support" }
  ];

  return (
    <section className="home-section container" id="specialization">
      <div className="section-heading section-heading--centered">
        <p className="section-heading__eyebrow">FIND BY SPECIALIZATION</p>
        <h2 className="section-title">
          A clear specialty grid for the most common consultation journeys.
        </h2>
        <p className="section-copy">
          Soft blue cards and centered iconography keep the section close to
          the reference layout while still using the assets already in the repo.
        </p>
      </div>

      <div className="specialization-grid">
        {items.map((item) => (
          <article key={item.title} className="specialization-card">
            <div className="specialization-card__image">
              <img src={item.img} alt={item.title} />
            </div>
            <h3>{item.title}</h3>
          </article>
        ))}
      </div>

      <div className="section-action">
        <button type="button" className="secondary-btn">
          View all specialities
        </button>
      </div>
    </section>
  );
}

export default Specialization;
