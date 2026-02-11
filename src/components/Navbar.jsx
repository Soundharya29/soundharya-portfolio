function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <h2 style={styles.logo}>Soundharya</h2>

        <div style={styles.links}>
          <a href="#about" style={styles.link}>About</a>
          <a href="#projects" style={styles.link}>Projects</a>
          <a href="#skills" style={styles.link}>Skills</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "70px",            // ✅ Fixed height
    display: "flex",
    alignItems: "center",
    background: "rgba(15, 23, 42, 0.9)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    zIndex: 1000,
  },

  container: {
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
  },

  logo: {
    color: "white",
    fontSize: "20px",
    fontWeight: "600",
  },

  links: {
    display: "flex",
    gap: "30px",
  },

  link: {
    color: "#cbd5e1",
    textDecoration: "none",
    fontSize: "16px",
  },
};

export default Navbar;
