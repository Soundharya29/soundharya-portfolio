function Contact() {
  return (
    <section id="contact" style={styles.section}>
      <div style={styles.card}>
        
        <h2 style={styles.title}>Let's Connect</h2>

        <p style={styles.subtitle}>
          I’m always open to discussing new opportunities,
          collaborations, or innovative AI & ML projects.
          Feel free to reach out.
        </p>

        {/* Email */}
        <div style={styles.block}>
          <p style={styles.label}>Email</p>
          <a
            href="mailto:soundharya292k4@gmail.com"
            style={styles.link}
          >
            soundharya292k4@gmail.com
          </a>
        </div>

        {/* Phone */}
        <div style={styles.block}>
          <p style={styles.label}>Phone</p>
          <p style={styles.text}>+91 9789756686</p>
        </div>

        {/* Social Links */}
        <div style={styles.socials}>
          <a
            href="https://www.linkedin.com/in/soundharya29/"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialLink}
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Soundharya29"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.socialLink}
          >
            GitHub
          </a>
        </div>

      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "120px 20px",
    display: "flex",
    justifyContent: "center"
  },

  card: {
    maxWidth: "700px",
    width: "100%",
    padding: "60px 40px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
    textAlign: "center"
  },

  title: {
    fontSize: "38px",
    marginBottom: "20px",
    color: "#38bdf8"
  },

  subtitle: {
    color: "#cbd5e1",
    marginBottom: "40px",
    lineHeight: "1.7"
  },

  block: {
    marginBottom: "25px"
  },

  label: {
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: "5px"
  },

  text: {
    color: "#cbd5e1"
  },

  link: {
    color: "#38bdf8",
    textDecoration: "none"
  },

  socials: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    marginTop: "30px"
  },

  socialLink: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "600",
    transition: "0.3s"
  }
};

export default Contact;
