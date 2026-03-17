import Accordion from "../../Accordion/Accordion";
import banner from "../../../assets/faqs-banner.jpg";

function FAQs() {
  return (
    <section className="home-section container" id="faqs">
      <div className="faq-layout">
        <div className="faq-layout__media">
          <img src={banner} alt="Doctor supporting a patient" />
        </div>

        <div className="faq-layout__content">
          <p className="section-heading__eyebrow">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="section-title">
            Everything patients need before they confirm a visit.
          </h2>

          <Accordion
            title="How do I book an appointment?"
            content="Choose a state and city, browse the available medical centers, then open the booking panel and pick a date and time."
          />

          <Accordion
            title="Are consultations free?"
            content="The booking flow highlights free center visits where available, so the offer is obvious before you commit."
          />

          <Accordion
            title="Can I manage my saved bookings later?"
            content="Yes. Every booked slot is stored locally and surfaced again on the My Bookings page after a refresh."
          />
        </div>
      </div>
    </section>
  );
}

export default FAQs;
