import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DestinationCard from "../components/DestinationCard";
import Footer from "../components/Footer";

import paris from "../assets/paris.jpg";
import dubai from "../assets/dubai.jpg";
import tokyo from "../assets/tokyo.jpg";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <h2 className="title">Popular Destinations</h2>
      <div> We are a full-service travel management agency dedicated to providing exceptional leisure and 
        corporate travel solutions. By combining industry expertise with cutting-edge booking technology,
         we ensure maximum value, safety, and comfort for every traveler. Our mission is to deliver reliable, 
         high-quality service from the moment you pack your bags until you return home safely.</div>
      <div className="card-container">
        <DestinationCard image={paris} name="Paris" />
        <DestinationCard image={dubai} name="Dubai" />
        <DestinationCard image={tokyo} name="Tokyo" />
      </div>

      <Footer />
    </>
  );
}

export default Home;