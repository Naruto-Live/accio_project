import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const id = localStorage.getItem("id");

    if (token && id) {
      getProfile(id, token);
    }
  }, []);

  // Get profile data
  const getProfile = async (id, token) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://dummyjson.com/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch profile.");
      }

      setUser(data);
    } catch (error) {
      setError(error.message);

      localStorage.removeItem("token");
      localStorage.removeItem("id");
    } finally {
      setLoading(false);
    }
  };

  // Login
  const handleLogin = async () => {
    if (!username || !password) {
      setError("Username and password are required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://dummyjson.com/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username,
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid username or password.");
        return;
      }

      // Save authentication data
      localStorage.setItem("token", data.token);
      localStorage.setItem("id", data.id);

      // Fetch profile
      await getProfile(data.id, data.token);
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id");

    setUser(null);
    setUsername("");
    setPassword("");
    setError("");
  };

  // Loading
  if (loading && !user) {
    return (
      <div className="app">
        <Header />
        <div className="loading">Loading...</div>
      </div>
    );
  }

  // Profile page
  if (user) {
    return (
      <div className="app">
        <Header />

        <div className="profile-container">
          <h1>Profile</h1>

          <div className="profile-info">

            <p>
              <span>Full Name :</span>
              {user.firstName} {user.lastName}
            </p>

            <p>
              <span>Username :</span>
              {user.username}
            </p>

            <p>
              <span>Email :</span>
              {user.email}
            </p>

            <p>
              <span>Password :</span>
              {user.password}
            </p>

            <p>
              <span>Age :</span>
              {user.age}
            </p>

            <p>
              <span>Gender :</span>
              {user.gender}
            </p>

            <p>
              <span>Phone :</span>
              {user.phone}
            </p>

            <p>
              <span>Birth Date :</span>
              {user.birthDate}
            </p>

            <p>
              <span>Blood Group :</span>
              {user.bloodGroup}
            </p>

            <p>
              <span>Eye Color :</span>
              {user.eyeColor}
            </p>

            <p>
              <span>Height :</span>
              {user.height}
            </p>

            <p>
              <span>Weight :</span>
              {user.weight}
            </p>

            <p>
              <span>University :</span>
              {user.university}
            </p>

            <p>
              <span>Company :</span>
              {user.company?.name}
            </p>

            <p>
              <span>Job Title :</span>
              {user.company?.title}
            </p>

            <p>
              <span>Department :</span>
              {user.company?.department}
            </p>

            <p>
              <span>Address :</span>
              {user.address?.address}
            </p>

            <p>
              <span>City :</span>
              {user.address?.city}
            </p>

            <p>
              <span>State :</span>
              {user.address?.state}
            </p>

            <p>
              <span>Country :</span>
              {user.address?.country}
            </p>

            <p>
              <span>Postal Code :</span>
              {user.address?.postalCode}
            </p>

          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  // Login page
  return (
    <div className="app">
      <Header />

      <div className="login-container">

        <h1>Login</h1>

        <label>Username</label>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Loading..." : "Login"}
        </button>

      </div>
    </div>
  );
}


// Header component
function Header() {
  return (
    <header>
      <span>Header</span>

      <div>
        <span>Signup</span>
        <span>Profile</span>
      </div>
    </header>
  );
}

export default App;