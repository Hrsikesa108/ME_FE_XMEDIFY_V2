import { useState } from "react";

function SmsForm() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();

    if (!phone.trim()) {
      return;
    }

    setSubmitted(true);
  };

  return (
    <form className="sms-form" onSubmit={submit}>
      <input
        type="tel"
        placeholder="Enter phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button type="submit">Send App Link</button>

      {submitted && (
        <p className="sms-form__note">Download link prepared for {phone}.</p>
      )}
    </form>
  );
}

export default SmsForm;
