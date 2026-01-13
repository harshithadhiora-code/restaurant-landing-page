import heroImg from "../assets/hero.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          Welcome to <br />
          <span>Foodies</span>
        </h1>
        <p>Hot, fresh, and tasty meals prepared just the way you love them.</p>

        <button className="order-btn">Order Now</button>
      </div>

      
      <div className="hero-right">
  <img src={heroImg} alt="Hero Food" />
</div>

    </section>
  );
}

export default Hero;
