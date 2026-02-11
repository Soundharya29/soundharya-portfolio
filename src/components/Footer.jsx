function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p style={styles.text}>
          © {new Date().getFullYear()} Soundharya. All Rights Reserved.
        </p>

        <div style={styles.links}>
          <a href="#home" style={styles.link}>Home</a>
          <a href="#projects" style={styles.link}>Projects</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    padding: "30px 20px",
    marginTop: "80px",
    borderTop: "1px solid rgba(255,255,255,0.1)"
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    textAlign: "center"
  },

  text: {
    color: "#cbd5e1",
    marginBottom: "15px",
    fontSize: "14px"
  },

  links: {
    display: "flex",
    justifyContent: "center",
    gap: "25px"
  },

  link: {
    color: "#38bdf8",
    textDecoration: "none",
    fontSize: "14px",
    transition: "0.3s"
  }
};

export default Footer;
