import { useState } from "react";

function Accordion({ title, content }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`accordion-item ${open ? "accordion-item--open" : ""}`}>
      <button
        type="button"
        className="accordion-title"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{title}</span>
        <span className="accordion-title__icon">{open ? "-" : "+"}</span>
      </button>

      {open && <div className="accordion-content">{content}</div>}
    </div>
  );
}

export default Accordion;
