import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "1rem", backgroundColor: "#eee" }}>
      <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
      <Link to="/about" style={{ marginRight: "1rem" }}>About</Link>
      <Link to="/properties" style={{ marginRight: "1rem" }}>Properties</Link>
      <Link to="/contact" style={{ marginRight: "1rem" }}>Contact</Link>
    </nav>
  );
}

export default Navbar;