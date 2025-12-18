function Footer() {
  return (
    <footer
      style={{
        background: "#222",
        color: "#fff",
        textAlign: "center",
        padding: "10px",
        marginTop: "30px",
      }}
    >
      <p>© {new Date().getFullYear()} MyStore | Built with MERN</p>
    </footer>
  );
}

export default Footer;
