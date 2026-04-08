import "../../styles/hero.css";
import heroImage from "../../assets/hero.jpg";

function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
      aria-label="Imagen principal del portafolio"
    >
      <div className="hero__overlay"></div>
    </section>
  );
}

export default Hero;
