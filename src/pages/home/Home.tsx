import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Projects from "../../components/Projects/Projects";
import Designs from "../../components/Designs/Designs";
import About from "../../components/About/About";
import Footer from "../../components/Footer/Footer";

const Home = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <Projects />
      <Designs />
      <About />
    </main>
    <Footer />
  </>
);

export default Home;
