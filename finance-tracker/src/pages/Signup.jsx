import { useState } from "react";
import {
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { useNavigate, Link } from "react-router-dom";
import { Button, Input, message } from "antd";

import { auth } from "../firebase";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!email || !password) {
      message.error("Please enter email and password.");
      return;
    }

    if (password.length < 6) {
      message.error(
        "Password must be at least 6 characters."
      );
      return;
    }

    try {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      message.success("Account created!");

      navigate("/dashboard");

    } catch (error) {
      message.error(error.message);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Sign Up</h1>

        <Input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input.Password
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          type="primary"
          block
          onClick={handleSignup}
        >
          Sign Up
        </Button>

        <p>
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Signup;