import { Button } from "antd";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import { auth } from "../firebase";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);

    navigate("/login");
  };

  return (
    <header className="navbar">

      <h2>Finance Tracker</h2>

      <Button onClick={handleLogout}>
        Logout
      </Button>

    </header>
  );
}

export default Navbar;