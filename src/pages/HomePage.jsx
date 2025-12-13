import "./HomePage.css";
import SearchBar from "../components/SearchBar";
import PopularMedicines from "../components/PopularMedicines";
import heroImg from "../assets/hero-illustration.png";

const HomePage = () => {
  return (
    <div className="home-wrapper">

      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-left">
          <h1 className="hero-title">
            Find Medicines <br />
            <span className="highlight">Fast & Easy</span>
          </h1>

          <p className="hero-sub">
            Search real-time medicine availability, compare pharmacies, and get quick
            route directions — all in one place.
          </p>

          <SearchBar />
        </div>

        <div className="hero-right">
          <img src={heroImg} className="hero-img" alt="Medical Illustration" />
        </div>
      </section>

      {/* POPULAR SEARCHES */}
      <section className="popular-container">
        <PopularMedicines />
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section container">
        <h2 className="section-title">How It Works</h2>

        <div className="how-grid">
          <div className="how-card">
            <span className="how-number">1</span>
            <h4>Search Medicine</h4>
            <p>Type a medicine name and instantly check availability near you.</p>
          </div>

          <div className="how-card">
            <span className="how-number">2</span>
            <h4>View Nearby Pharmacies</h4>
            <p>Compare stock, distance, price, and expiry information.</p>
          </div>

          <div className="how-card">
            <span className="how-number">3</span>
            <h4>Get Route Directions</h4>
            <p>Open map view and navigate to the nearest pharmacy.</p>
          </div>
        </div>
      </section>

      {/* MAP PREVIEW */}
      <section className="map-section">
        <h2 className="section-title">Map Preview</h2>
        <p className="map-sub">
          See pharmacies near you on an interactive map.
        </p>

        <div className="map-box">
          Map will appear here once backend is ready.
        </div>
      </section>
    </div>
  );
};

export default HomePage;
