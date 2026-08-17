import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo">Header</div>

      <nav>
        <Link to="/signup">Signup</Link>
        <Link to="/profile">Profile</Link>
      </nav>
    </header>
  );
}

export default Header;