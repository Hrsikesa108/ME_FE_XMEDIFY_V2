import offer1 from "../../../assets/offer1.jpg";
import offer2 from "../../../assets/offer2.jpg";

function Offers() {
  return (
    <section className="home-section container" id="offers">
      <div className="section-heading">
        <div>
          <p className="section-heading__eyebrow">CARE PACKAGES</p>
          <h2 className="section-title">
            Special offers built around faster consultations.
          </h2>
        </div>
        <p className="section-copy section-copy--narrow">
          Bright promotional cards, soft corners, and generous spacing mirror
          the visual hierarchy in the shared Figma direction.
        </p>
      </div>

      <div className="offer-grid">
        <article className="offer-card">
          <img src={offer1} alt="Offer for discounted doctor consultation" />
        </article>

        <article className="offer-card">
          <img src={offer2} alt="Offer for health package consultation" />
        </article>
      </div>
    </section>
  );
}

export default Offers;
