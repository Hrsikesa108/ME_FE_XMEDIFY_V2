import { useState } from "react";
import Calendar from "../Calendar/Calendar";
import hospitalIcon from "../../assets/hospitalicon.jpg";
import thumbsUp from "../../assets/thumbsup.jpg";

function HospitalCard({ hospital }) {
  const [showCalendar, setShowCalendar] = useState(false);

  const hospitalName = hospital["Hospital Name"] || hospital.hospital;
  const city = hospital.City || hospital.city || "City";
  const state = hospital.State || hospital.state || "State";
  const rating = hospital["Hospital overall rating"] || "N/A";
  const hospitalOwnership =
    hospital["Hospital Ownership"] ||
    "Smilessence Center for Advanced Dentistry + 1 more";

  const feeMap = { 1: "300", 2: "400", 3: "500", 4: "660", 5: "800" };
  const fee = feeMap[parseInt(rating)] || "500";

  return (
    <article className="hospital-card">
      <div className="hospital-card__row">
        <div className="hospital-card__icon-wrap">
          <img src={hospitalIcon} alt={hospitalName} className="hospital-card__icon" />
        </div>

        <div className="hospital-card__info">
          <h3 className="hospital-card__name">{hospitalName}</h3>
          <p className="hospital-card__location">
            {city}, {state}
          </p>
          <p className="hospital-card__ownership">{hospitalOwnership}</p>
          <p className="hospital-card__fee">
            <span className="hospital-card__free">FREE</span>{" "}
            <span className="hospital-card__fee-strike">&#8377;{fee}</span>{" "}
            Consultation fee at clinic
          </p>
          <div className="hospital-card__rating">
            <img src={thumbsUp} alt="thumbs up" className="hospital-card__thumbs" />
            <span>0</span>
          </div>
        </div>

        <div className="hospital-card__actions">
          <p className="hospital-card__available">Available Today</p>
          <button
            type="button"
            className="primary-btn hospital-card__book-btn"
            onClick={() => setShowCalendar((v) => !v)}
          >
            Book FREE Center Visit
          </button>
        </div>
      </div>

      {showCalendar && (
        <div className="hospital-card__calendar">
          <Calendar hospital={hospital} />
        </div>
      )}
    </article>
  );
}

export default HospitalCard;
