import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Navbar() {
  return (
    <nav className="nav-bar">
      <Link className="nav-link nav-link1" to="/">
        <div className="nav-title-icon">
          <i class="fa-regular fa-house"></i>
          <p>Home</p>
        </div>
      </Link>
      <Link className="nav-link nav-link2" to="/completed">
        <div className="nav-title-icon">
          <i class="fa-regular fa-circle-check"></i>
          <p>Completed</p>
        </div>
      </Link>
    </nav>
  );
}
