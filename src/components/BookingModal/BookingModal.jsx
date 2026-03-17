import { useState } from "react";
import Calendar from "../Calendar/Calendar";

function BookingModal({ hospital }) {
  const [show, setShow] = useState(false);

  return (
    <div className="booking-modal">
      <button
        type="button"
        className="primary-btn booking-modal__button"
        onClick={() => setShow((prev) => !prev)}
      >
        Book FREE Center Visit
      </button>

      {show && (
        <div className="booking-modal__panel">
          <Calendar hospital={hospital} />
        </div>
      )}
    </div>
  );
}

export default BookingModal;
