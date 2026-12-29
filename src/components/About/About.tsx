const About = () => (
  <section className="band about" id="about">
    <figure>
      <img src="/amp.webp" alt="The inside of a hand-wired guitar amp" width="480" height="640" loading="lazy" />
      <figcaption>An amp I built, a Fender Tweed Deluxe</figcaption>
    </figure>
    <div>
      <h2>About me</h2>
      <p className="about-lead">
        I'm a student at Rice University with a focus on distributed and high
        performance computing, looking to gain experience building fast,
        scalable systems for real life, impactful projects.
      </p>
      <p>
        I love anything technology, and I enjoy learning and using different
        types of software. Recently I've been interested in deploying local models on my own computer, using llama.cpp and vLLM. In my free
        time I like to read, play electric guitar, and check out cool places to eat.
      </p>
      <dl>
        <div>
          <dt>Reading</dt>
          <dd>
            <cite>Madness and Civilization</cite> by Michel Foucault
          </dd>
        </div>
        <div>
          <dt>Listening to</dt>
          <dd>Rainbow in the Sky by Paul Elstak</dd>
        </div>
      </dl>
    </div>
  </section>
);

export default About;
