// src/components/PopularMedicines.jsx

import "./PopularMedicines.css";

const PopularMedicines = () => {
  const meds = ["Dolo 650", "Insulin", "Bandages", "ORS", "Antibiotics", "Paracetamol"];

  return (
    <div className="popular-wrapper">
      <h2 className="popular-title">Popular Searches</h2>

      <div className="popular-list">
        {meds.map((item) => (
          <button key={item} className="popular-pill">
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PopularMedicines;
