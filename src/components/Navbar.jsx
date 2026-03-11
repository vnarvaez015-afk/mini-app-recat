import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Mi App React</h2>

      <ul>
        <li>
          <Link to="/">Login</Link>
        </li>

        <li>
          <Link to="/register">Register</Link>
        </li>

        <li>
          <Link to="/users">Usuarios</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;