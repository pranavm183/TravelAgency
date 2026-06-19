import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <h1>Explore The World</h1>
      <p>Find Your Dream Destination</p>

      <button onClick={() => navigate("/packages")} style={{width:"90px", marginLeft:"40%"}}>
        Book Now
      </button>

      
    </div>
  );
}

export default Hero;