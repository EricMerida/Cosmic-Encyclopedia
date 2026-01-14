import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/planets/earth">Planets</Link> |{" "}
      <Link to="/stars/sun">Stars</Link> |{" "}
      <Link to="/galaxies/milky-way">Galaxies</Link>
    </nav>
  );
}

export default NavBar;
