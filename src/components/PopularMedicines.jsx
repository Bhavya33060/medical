import "./PopularMedicines.css";

const PopularMedicines = () => {
  const meds = ["Dolo 650", "Insulin", "Bandages", "ORS", "Antibiotics", "Paracetamol"];

  return (
    <>
      <h2 className="text-center mb-4">Popular Searches</h2>

      <div className="row g-3">
        {meds.map((med, idx) => (
          <div className="col-6 col-md-4 col-lg-2" key={idx}>
            <div className="med-box">{med}</div>
          </div>
        ))}
      </div>
    </>
  );
};

export default PopularMedicines;
