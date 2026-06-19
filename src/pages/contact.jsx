import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />
      <h1 className="page">Contact Us</h1>

      <form className="form">
        <input placeholder="Name" />
        <input placeholder="Email" />
        <textarea placeholder="Message"></textarea>
        <button className="sendbt" >Send</button>
      </form>

      <Footer />
    </>
  );
}

export default Contact;