function Skills() {
  const skills = [
    { name: "Machine Learning", level: 73 },
    { name: "React.js", level: 70 },
    { name: "Java", level: 80 },
    { name: "SQL", level: 75 },
    { name: "HTML", level: 83 },
    { name: "CSS", level: 78 },
    { name: "OpenCV", level: 70 }
  ];

  return (
    <section id="skills" style={styles.section}>
      <h2 style={styles.heading}>Technical Skills</h2>

      <div style={styles.container}>
        {skills.map((skill, index) => (
          <div key={index} style={styles.skillBlock}>
            
            {/* Skill Name + Percentage */}
            <div style={styles.skillHeader}>
              <span style={styles.skillName}>{skill.name}</span>
              <span style={styles.percentage}>{skill.level}%</span>
            </div>

            {/* Progress Bar */}
            <div style={styles.progressBar}>
              <div
                style={{
                  ...styles.progressFill,
                  width: `${skill.level}%`
                }}
              ></div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    maxWidth: "1100px",
    margin: "0 auto"
  },

  heading: {
    textAlign: "center",
    fontSize: "42px",
    marginBottom: "60px",
    color: "#38bdf8"
  },

  container: {
    display: "flex",
    flexDirection: "column",
    gap: "35px"
  },

  skillBlock: {
    width: "100%"
  },

  skillHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px"
  },

  skillName: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#ffffff"   // ✅ WHITE
  },

  percentage: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#ffffff"   // ✅ WHITE
  },

  progressBar: {
    width: "100%",
    height: "10px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "10px",
    overflow: "hidden"
  },

  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #38bdf8, #22d3ee)",
    borderRadius: "10px",
    transition: "width 1s ease"
  }
};

export default Skills;
