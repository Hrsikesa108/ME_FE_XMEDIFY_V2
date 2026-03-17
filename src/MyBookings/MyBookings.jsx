import { useEffect, useState } from "react";
import hospitalIcon from "../assets/hospitalicon.jpg";
import thumbsUp from "../assets/thumbsup.jpg";
import cta from "../assets/cta.jpg";
import DownloadApp from "../components/Sections/DownloadApp/DownloadApp";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(stored);
  }, []);

  const filtered = search.trim()
    ? bookings.filter((b) => {
        const name =
          b.hospital || b["Hospital Name"] || "";
        return name.toLowerCase().includes(search.toLowerCase());
      })
    : bookings;

  return (
    <>
      <section className="my-bookings-page">
        <div className="my-bookings-hero">
          <div className="container my-bookings-hero__inner">
            <h1>My Bookings</h1>
            <form
              className="my-bookings-search"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Search By Hospital"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="my-bookings-search__input"
              />
              <button type="submit" className="my-bookings-search__btn">
                🔍 Search
              </button>
            </form>
          </div>
        </div>

        <div className="container my-bookings-layout">
          <div className="my-bookings-results">
            {filtered.length === 0 ? (
              <div className="empty-state">
                {bookings.length === 0
                  ? "No bookings saved yet. Reserve a free center visit to see it here."
                  : "No bookings match your search."}
              </div>
            ) : (
              filtered.map((booking, index) => {
                const hospitalName =
                  booking.hospital ||
                  booking["Hospital Name"] ||
                  "Medical Center";
                const city = booking.city || booking.City || "City";
                const state = booking.state || booking.State || "State";
                const time = booking.time || booking.bookingTime || "";
                const date = booking.date || booking.bookingDate || "";

                return (
                  <article
                    key={`${hospitalName}-${index}`}
                    className="booking-card"
                  >
                    <div className="booking-card__left">
                      <img
                        src={hospitalIcon}
                        alt={hospitalName}
                        className="booking-card__icon"
                      />
                    </div>

                    <div className="booking-card__info">
                      <h3 className="booking-card__name">{hospitalName}</h3>
                      <p className="booking-card__location">
                        {city}, {state}
                      </p>
                      <p className="booking-card__sub">
                        Smilessence Center for Advanced Dentistry + 1 more
                      </p>
                      <div className="booking-card__rating">
                        <img
                          src={thumbsUp}
                          alt="thumbs up"
                          className="booking-card__thumbs"
                        />
                        <span>0</span>
                      </div>
                    </div>

                    <div className="booking-card__slot">
                      {time && (
                        <span className="booking-slot-badge booking-slot-badge--time">
                          {time}
                        </span>
                      )}
                      {date && (
                        <span className="booking-slot-badge booking-slot-badge--date">
                          {date}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>

          <aside className="ad-banner">
            <div className="ad-banner__card">
              <img src={cta} alt="Free appointment offer" />
              <div className="ad-banner__content">
                <p className="ad-banner__tag">This World Oral Health Day,</p>
                <strong>
                  Get a <span className="ad-banner__free">FREE</span>{" "}
                  Appointment*
                </strong>
                <span>with Top Dentists.</span>
                <span className="ad-banner__badge">LIMITED PERIOD OFFER</span>
                <small>#BeSensitiveToOralHealth</small>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <DownloadApp />
    </>
  );
}

export default MyBookings;
