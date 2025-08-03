import React, { useState } from "react";
import "./login.css";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const storage = getStorage();
const db = getFirestore();

const Login = () => {
  const navigate = useNavigate();
  const [avatar, setAvatar] = useState({ file: null, url: "" });
  const [showSignup, setShowSignup] = useState(false);
  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleAvatarChange = (e) => {
    if (e.target.files[0]) {
      setAvatar({
        file: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      });
    }
  };

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const { email, password, username } = signupData;
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      let photoURL = "";
      if (avatar.file) {
        const storageRef = ref(storage, `avatars/${uid}`);
        await uploadBytes(storageRef, avatar.file);
        photoURL = await getDownloadURL(storageRef);
      }

      await setDoc(doc(db, "users", uid), {
        username,
        email,
        photoURL,
      });

      // After successful signup, return to login form
      setShowSignup(false);
    } catch (err) {
      alert("Signup failed: " + err.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = loginData;
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Save profile info for use in index.html
      localStorage.setItem("email", user.email);
      localStorage.setItem("displayName", user.displayName || "Alumni User");
      localStorage.setItem("profilePhoto", user.photoURL || "");

      // Redirect to index.html
      window.location.href = "/index.html";
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  };

  return (
    <div className="login">
      {!showSignup && (
        <div className="item">
          <h2>Welcome Back</h2>
          <form onSubmit={handleLogin}>
            <input type="email" name="email" placeholder="Email" onChange={handleLoginChange} />
            <input type="password" name="password" placeholder="Password" onChange={handleLoginChange} />
            <button type="submit">Log in</button>
          </form>
          <p>
            Don’t have an account?{" "}
            <span style={{ color: "blue", cursor: "pointer" }} onClick={() => setShowSignup(true)}>
              Sign up
            </span>
          </p>
        </div>
      )}

      {showSignup && <div className="seperator"></div>}

      {showSignup && (
        <div className="item">
          <h2>Create Account</h2>
          <form onSubmit={handleSignup}>
            <label htmlFor="file" style={{ cursor: "pointer" }}>
              <img src={avatar.url || "./src/assets/user.png"} alt="" />
              Upload a Profile Picture
            </label>
            <input type="file" id="file" style={{ display: "none" }} onChange={handleAvatarChange} />
            <input type="text" placeholder="Username" name="username" onChange={handleSignupChange} />
            <input type="email" name="email" placeholder="Email" onChange={handleSignupChange} />
            <input type="password" name="password" placeholder="Password" onChange={handleSignupChange} />
            <button type="submit">Sign Up</button>
          </form>
          <p>
            Already have an account?{" "}
            <span style={{ color: "blue", cursor: "pointer" }} onClick={() => setShowSignup(false)}>
              Log in
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default Login;
