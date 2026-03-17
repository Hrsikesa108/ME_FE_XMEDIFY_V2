import IconCard from "../IconCard/IconCard";

import doctor from "../../assets/Doctor.jpg";
import hospital from "../../assets/Hospital.jpg";
import capsule from "../../assets/Capsule.jpg";
import drugstore from "../../assets/Drugstore.jpg";
import ambulance from "../../assets/Ambulance.jpg";

function HeroServices() {
  const services = [
    {
      icon: doctor,
      label: "Doctors",
      description: "Consult specialists online."
    },
    {
      icon: hospital,
      label: "Hospitals",
      description: "Compare trusted medical centers.",
      featured: true
    },
    {
      icon: capsule,
      label: "Medicines",
      description: "Stay ready with follow-up care."
    },
    {
      icon: drugstore,
      label: "Pharmacy",
      description: "Pick nearby pharmacy partners."
    },
    {
      icon: ambulance,
      label: "Emergency",
      description: "Coordinate urgent support faster."
    }
  ];

  return (
    <div className="hero-services">
      {services.map((s) => (
        <IconCard key={s.label} {...s} />
      ))}
    </div>
  );
}

export default HeroServices;
