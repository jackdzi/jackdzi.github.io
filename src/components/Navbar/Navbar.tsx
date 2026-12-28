import { useState } from "react";
import { IoMoon, IoSunny } from "react-icons/io5";

const Navbar = () => {
  // index.html sets the initial class before React loads.
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
    setIsDark(next);
  };

  return (
    <header className="nav">
      <a className="nav-name" href="#top">
        Jack Dzialo
      </a>
      <nav aria-label="Main">
        <a href="#projects">Projects</a>
        <a href="#designs">Designs</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <button
        type="button"
        className="icon-button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      >
        {isDark ? <IoSunny /> : <IoMoon />}
      </button>
    </header>
  );
};

export default Navbar;
