function Projects() {
  return (
    <section id="projects" style={styles.section}>
      <h2 style={styles.heading}>Projects</h2>

      <div style={styles.cardContainer}>
        {/* Project 1 */}
        <div style={styles.card}>
          <h3 style={styles.title}>Human Stress Detection System</h3>
          <p style={styles.description}>
            Built a machine learning system that detects human stress levels
            using facial expression analysis.
          </p>
          <p style={styles.tech}>Python • OpenCV • SVM</p>
        </div>

        {/* Project 2 */}
        <div style={styles.card}>
          <h3 style={styles.title}>Generative AI Chatbot</h3>
          <p style={styles.description}>
            Developed an intelligent chatbot capable of contextual
            conversations and dynamic responses.
          </p>
          <p style={styles.tech}>Python • OpenAI API • NLP</p>
        </div>

        {/* Project 3 */}
        <div style={styles.card}>
          <h3 style={styles.title}>Robotic Arm (4 DOF)</h3>
          <p style={styles.description}>
            Designed and implemented a robotic arm capable of precise
            motion control and object handling.
          </p>
          <p style={styles.tech}>Arduino • C++ • Servo Motors</p>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    textAlign: "center",
  },

  heading: {
    fontSize: "42px",
    color: "#38bdf8",
    marginBottom: "60px",
  },

  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap",
  },

  card: {
    width: "320px",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    transition: "all 0.3s ease",
  },

  title: {
    color: "#ffffff",   // ✅ WHITE TITLE
    fontSize: "22px",
    marginBottom: "15px",
  },

  description: {
    color: "#e2e8f0",   // ✅ SOFT WHITE DESCRIPTION
    fontSize: "15px",
    lineHeight: "1.6",
    marginBottom: "15px",
  },

  tech: {
    color: "#38bdf8",
    fontWeight: "600",
    fontSize: "14px",
  },
};

export default Projects;
