import mobile from "../../../assets/mobile.jpg";
import playstore from "../../../assets/playstore.jpg";
import apple from "../../../assets/apple-logo.jpg";
import SmsForm from "./SmsForm";

function DownloadApp() {
  return (
    <section className="download-section" id="download-app">
      <div className="container download-section__inner">
        <div className="download-section__visual">
          <img src={mobile} alt="Medify mobile experience" />
        </div>

        <div className="download-section__content">
          <p className="section-heading__eyebrow">DOWNLOAD THE APP</p>
          <h2 className="section-title">
            Manage appointments on mobile with the same calm layout.
          </h2>
          <p className="section-copy">
            Send yourself a link, then switch from desktop discovery to mobile
            reminders without losing context.
          </p>

          <SmsForm />

          <div className="store-buttons">
            <button type="button" className="store-button">
              <img src={playstore} alt="" aria-hidden="true" />
              <span>Google Play</span>
            </button>
            <button type="button" className="store-button">
              <img src={apple} alt="" aria-hidden="true" />
              <span>App Store</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DownloadApp;
