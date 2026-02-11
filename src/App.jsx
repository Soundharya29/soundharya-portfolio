import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";



function App() {
  return (
    <>
      <Navbar />

      {/* This prevents navbar from overlapping content */}
      <div style={{ marginTop: "70px" }}>

        {/* HERO SECTION */}
        <section id="home" style={styles.hero}>
          <h1 style={styles.name}>Soundharya</h1>

          <h2 style={styles.subtitle}>
            Motivated{" "}
            <span style={styles.highlight}>
              AI & Machine Learning
            </span>{" "}
            Student
          </h2>

          <p style={styles.description}>
            Passionate about building intelligent systems and crafting clean,
            intuitive digital experiences that create real impact.
          </p>

          <div style={styles.buttonContainer}>
            <a
              href="#projects"
              style={styles.primaryButton}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-4px)";
                e.target.style.boxShadow =
                  "0 10px 30px rgba(0,242,254,0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0px)";
                e.target.style.boxShadow = "none";
              }}
            >
              View My Work
            </a>

            <a href="#contact" style={styles.secondaryButton}>
              Contact Me
            </a>
          </div>
        </section>

        {/* OTHER SECTIONS */}
        <About />
        <Projects />
        <Skills />
        <Contact />
        
    </div>
    <Footer /> 
    </>
  );
}

const styles = {
  hero: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    color: "white",
    padding: "0 20px",
  },

  name: {
    fontSize: "64px",
    fontWeight: "700",
    marginBottom: "20px",
  },

  subtitle: {
    fontSize: "28px",
    fontWeight: "500",
    marginBottom: "20px",
    color: "#cbd5e1",
  },

  highlight: {
    color: "#38bdf8",
  },

  description: {
    fontSize: "18px",
    maxWidth: "600px",
    lineHeight: "1.8",
    marginBottom: "40px",
    color: "#94a3b8",
  },

  buttonContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },

  primaryButton: {
    padding: "14px 32px",
    background: "linear-gradient(135deg, #38bdf8, #2563eb)",
    borderRadius: "8px",
    color: "white",
    textDecoration: "none",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },

  secondaryButton: {
    padding: "14px 32px",
    border: "2px solid #38bdf8",
    borderRadius: "8px",
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
};

export default App;
