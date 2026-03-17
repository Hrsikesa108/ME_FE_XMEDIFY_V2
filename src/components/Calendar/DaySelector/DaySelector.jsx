import styles from "./DaySelector.module.css";

function DaySelector({ day, date, onClick }) {

  return (
    <div
      className={styles.day}
      onClick={onClick}
    >

      <p>{day}</p>
      <h4>{date}</h4>

    </div>
  );
}

export default DaySelector;