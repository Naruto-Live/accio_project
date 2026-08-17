import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/authSlice";

function Profile() {
  const [profile, setProfile] = useState(null);

  const { user, accessToken } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!accessToken) {
      navigate("/signup");
      return;
    }

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setProfile(JSON.parse(storedUser));
    }
  }, [accessToken, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");

    dispatch(logout());

    navigate("/signup");
  };

  if (!profile && !user) {
    return null;
  }

  const userData = profile || user;

  return (
    <div className="page">
      <div className="profile-container">
        <h1>Profile</h1>

        <div className="profile-info">
          <p>
            <strong>Full Name :</strong> {userData.fullName}
          </p>

          <p>
            <strong>Email :</strong> {userData.email}
          </p>

          <p>
            <strong>Password :</strong> {userData.password}
          </p>
        </div>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Profile;