import Dots from "../Dots/Dots";

const Hero = () => (
  <section className="hero" id="top">
    <Dots />
    <div className="hero-text">
      <h1>
        Jack
        <br />
        Dzialo
      </h1>
      <p className="hero-school">Rice University</p>
      <div className="hero-intro">
        <p>
          Senior in computer science, focused on distributed and high
          performance computing.
        </p>
        <div className="hero-links">
          <a className="button" href="#projects">
            See my projects
          </a>
          <a className="text-link" href="https://github.com/jackdzi">
            GitHub
          </a>
        </div>
      </div>
    </div>
    <img
      className="hero-photo"
      src="/portrait.webp"
      width="1300"
      height="1625"
      alt="Jack Dzialo"
      fetchPriority="high"
    />
  </section>
);

export default Hero;
