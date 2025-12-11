import "./HomePage.css";
import SearchBar from "../components/SearchBar";
import PopularMedicines from "../components/PopularMedicines";
import heroImg from "../assets/hero-illustration.png";

const HomePage = () => {
  return (
    <div className="home-wrapper">

      {/* FULL SCREEN HERO */}
      <section className="hero-section">

        {/* LEFT CONTENT */}
        <div className="hero-left">
          <h1 className="hero-title">
            Find Medicines <br />
            <span className="highlight">Fast & Easy</span>
          </h1>

          <p className="hero-sub">
            Check real-time medicine availability, locate nearby pharmacies,
            compare prices, and get emergency assistance instantly.
          </p>

          <SearchBar />
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-right">
          <img src={heroImg} className="hero-img" alt="Medical illustration" />
        </div>

      </section>

      {/* POPULAR SEARCHES */}
      <section className="container mt-5">
        <PopularMedicines />
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section container mt-5">
        <h2 className="text-center mb-4 fw-bold">How It Works</h2>

        <div className="row text-center g-4">
          <div className="col-md-4">
            <div className="how-box glass-card">
              <span className="how-number">1</span>
              <h5>Search Medicine</h5>
              <p>Enter any medicine name to check availability around you.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="how-box glass-card">
              <span className="how-number">2</span>
              <h5>View Nearby Pharmacies</h5>
              <p>Filtered results show stock, distance, price, and expiry.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="how-box glass-card">
              <span className="how-number">3</span>
              <h5>Get Route Directions</h5>
              <p>Open map view and navigate to the nearest pharmacy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MAP PREVIEW */}
      <section className="map-preview container mt-5 mb-5">
        <h2 className="text-center fw-bold">Map Preview</h2>
        <p className="text-center mb-4">
          See pharmacies near you on an interactive map.
        </p>

        <div className="map-box">
          <div className="map-text">Map will appear here when backend is ready</div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
