import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section style={styles.hero}>
      
      {/* Glow Background Element */}
      <div style={styles.glow}></div>

      <motion.div
        style={styles.overlay}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 style={styles.name}>
          Soundharya
        </h1>

        <h2 style={styles.tagline}>
          <span style={styles.highlight}>
            <Typewriter
              words={[
                "Motivated AI & ML Student",
                "Future Machine Learning Engineer",
                "Passionate Tech Innovator",
                "Building Intelligent Systems"
              ]}
              loop
              cursor
              cursorStyle="|"
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </span>
        </h2>

        <p style={styles.subtitle}>
          Passionate about building intelligent systems and crafting
          clean, intuitive digital experiences that create real impact.
        </p>

        <div style={styles.buttonContainer}>
          <motion.button
            whileHover={{ scale: 1.08 }}
            style={styles.primaryButton}
          >
            View My Work
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            style={styles.secondaryButton}
          >
            Contact Me
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: "100vh",
    paddingTop: "100px",
    paddingBottom: "60px",
    background: "radial-gradient(circle at top left, #0f172a, #020617)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
    paddingLeft: "20px",
    paddingRight: "20px"
   
  },

  glow: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(56,189,248,0.3), transparent 70%)",
    top: "-100px",
    left: "-100px",
    filter: "blur(120px)",
    animation: "float 6s ease-in-out infinite"
  },

  overlay: {
    maxWidth: "900px",
    zIndex: 2
  },

  name: {
    fontSize: "72px",
    fontWeight: "700",
    marginBottom: "20px",
    letterSpacing: "2px"
  },

  tagline: {
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "30px",
    minHeight: "40px"
  },

  highlight: {
    color: "#38bdf8",
    textShadow: "0 0 15px rgba(56,189,248,0.5)"
  },

  subtitle: {
    fontSize: "20px",
    color: "#94a3b8",
    marginBottom: "50px",
    lineHeight: "1.6"
  },

  buttonContainer: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap"
  },

  primaryButton: {
    padding: "15px 38px",
    background: "linear-gradient(90deg, #38bdf8, #0ea5e9)",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    color: "#fff"
  },

  secondaryButton: {
    padding: "15px 38px",
    backgroundColor: "transparent",
    border: "2px solid #38bdf8",
    color: "#38bdf8",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer"
  }
};

export default Hero;
