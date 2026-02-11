function About() {
  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>About Me</h2>

        <p style={styles.description}>
          I am a highly motivated Artificial Intelligence and Machine Learning
          student with a strong foundation in programming, data structures,
          and intelligent system design.
        </p>

        <p style={styles.description}>
          I am passionate about solving real-world problems using AI,
          building scalable solutions, and continuously improving my
          technical expertise.
        </p>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    maxWidth: "1000px",
    width: "100%",
    margin: "0 auto",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(12px)",
    borderRadius: "20px",
    padding: "60px",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    textAlign: "center",
  },

  title: {
    fontSize: "36px",
    marginBottom: "30px",
    color: "#38bdf8",
    fontWeight: "600",
  },

  description: {
    fontSize: "18px",
    lineHeight: "1.8",
    color: "#cbd5e1",
    marginBottom: "20px",
  },
};

export default About;
