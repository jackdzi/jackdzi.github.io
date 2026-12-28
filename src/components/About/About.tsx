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
        types of software, such as LaTeX, Neovim, Linux, and React. In my free
        time, I like to read, solve puzzles, and play electric guitar.
      </p>
      <dl>
        <div>
          <dt>Languages</dt>
          <dd>C++, Go, Python, TypeScript/JavaScript, R, SQL</dd>
        </div>
        <div>
          <dt>Reading</dt>
          <dd>
            <cite>Stoner</cite> by John Williams
          </dd>
        </div>
        <div>
          <dt>Learning on guitar</dt>
          <dd>“Angeles” by Elliott Smith</dd>
        </div>
      </dl>
    </div>
  </section>
);

export default About;
