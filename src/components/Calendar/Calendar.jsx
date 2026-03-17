import { addDays, format, isSameDay, isToday, isTomorrow } from "date-fns";
import { useState } from "react";
import TimeSlotPicker from "./TimeSlotPicker/TimeSlotPicker";

const MOCK_SLOTS = [11, 17, 58, 34, 22, 9, 45];

function getDayLabel(day, index) {
  if (isToday(day)) return "Today";
  if (isTomorrow(day)) return "Tomorrow";
  return format(day, "EEE, d MMM");
}

function Calendar({ hospital }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));
  const [selectedDate, setSelectedDate] = useState(days[0]);
  const [startIndex, setStartIndex] = useState(0);

  const visibleDays = days.slice(startIndex, startIndex + 3);

  return (
    <div className="calendar-slider">
      <div className="calendar-days-nav">
        <button
          type="button"
          className="calendar-nav-btn"
          onClick={() => setStartIndex((i) => Math.max(0, i - 1))}
          disabled={startIndex === 0}
        >
          ‹
        </button>

        <div className="calendar-days">
          {visibleDays.map((day, idx) => {
            const realIndex = startIndex + idx;
            const isActive = isSameDay(day, selectedDate);
            return (
              <button
                key={day.toISOString()}
                type="button"
                className={`calendar-day ${isActive ? "calendar-day--active" : ""}`}
                onClick={() => setSelectedDate(day)}
              >
                <p className="calendar-day__label">{getDayLabel(day, realIndex)}</p>
                <small>{MOCK_SLOTS[realIndex]} Slots Available</small>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="calendar-nav-btn"
          onClick={() => setStartIndex((i) => Math.min(4, i + 1))}
          disabled={startIndex >= 4}
        >
          ›
        </button>
      </div>

      <TimeSlotPicker hospital={hospital} date={selectedDate} />
    </div>
  );
}

export default Calendar;
