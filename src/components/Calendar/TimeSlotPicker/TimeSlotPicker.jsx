import { format, isToday } from "date-fns";

function TimeSlotPicker({ hospital, date }) {
  const slotGroups = [
    { label: "Morning", times: ["11:30 AM"] },
    {
      label: "Afternoon",
      times: ["12:00 PM", "12:30 PM", "01:30 PM", "02:00 PM", "02:30 PM"]
    },
    {
      label: "Evening",
      times: ["06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"]
    }
  ];

  const book = (time) => {
    const booking = {
      hospital: hospital["Hospital Name"],
      date: format(date, "EEE, dd MMM yyyy"),
      time,
      city: hospital.City,
      state: hospital.State,
      bookingDate: format(date, "yyyy-MM-dd"),
      bookingTime: time,
      "Hospital Name": hospital["Hospital Name"],
      City: hospital.City,
      State: hospital.State
    };

    const existing = JSON.parse(localStorage.getItem("bookings")) || [];
    existing.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existing));
  };

  return (
    <div className="slot-picker">
      <div className="slot-picker__header">
        <p>{isToday(date) ? "Today" : format(date, "EEEE")}</p>
        <span>{format(date, "dd MMMM yyyy")}</span>
      </div>

      {slotGroups.map((group) => (
        <div key={group.label} className="slot-group">
          <p>{group.label}</p>
          <div className="slot-group__buttons">
            {group.times.map((time) => (
              <button key={time} type="button" onClick={() => book(time)}>
                {time}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TimeSlotPicker;
