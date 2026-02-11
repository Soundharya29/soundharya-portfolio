function Footer() {
  return (
    <footer
      style={{
        padding: "40px 20px",
        textAlign: "center",
        marginTop: "100px",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        background: "rgba(255,255,255,0.03)"
      }}
    >
      <p style={{ color: "#94a3b8" }}>
        © {new Date().getFullYear()} Soundharya. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
