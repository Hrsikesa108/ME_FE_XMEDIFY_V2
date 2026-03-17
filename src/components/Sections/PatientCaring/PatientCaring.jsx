import image from "../../../assets/patientcaring.jpg";
import tick from "../../../assets/tick-blue.jpg";

function PatientCaring() {
  const benefits = [
    "Streamlined discovery for the right specialist.",
    "Clear hospital information before you commit.",
    "Free center visit booking with lightweight scheduling."
  ];

  return (
    <section className="home-section container" id="patient-caring">
      <div className="split-panel">
        <div className="split-panel__media">
          <img src={image} alt="Doctor caring for a patient" />
        </div>

        <div className="split-panel__content">
          <p className="section-heading__eyebrow">PATIENT CARING</p>
          <h2 className="section-title">
            We keep the experience calm, simple, and confidence-building.
          </h2>
          <p className="section-copy">
            The content mirrors the reference page's reassuring tone: useful
            proof, quiet gradients, and a steady primary action instead of
            noisy UI.
          </p>

          <div className="benefit-list">
            {benefits.map((benefit) => (
              <div key={benefit} className="benefit-list__item">
                <img src={tick} alt="" aria-hidden="true" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <button type="button" className="primary-btn">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

export default PatientCaring;
