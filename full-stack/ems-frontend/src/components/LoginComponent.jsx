import React, { useState } from "react";
import { login } from "../services/AuthService";
import { useNavigate } from "react-router-dom";

const LoginComponent = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const validateForm = () => {
    let valid = true;
    const errs = { username: "", password: "" };

    if (!username.trim()) {
      errs.username = "Username is required";
      valid = false;
    }

    if (!password.trim()) {
      errs.password = "Password is required";
      valid = false;
    }

    setErrors(errs);
    return valid;
  };

  const handleLogin = () => {
    if (!validateForm()) return;

    login({ username, password })
      .then((res) => {
        // Optional: save token/session here if backend returns JWT
        navigate("/employees"); // redirect to employee list after login
      })
      .catch(() => alert("Invalid credentials"));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="container" style={{ maxWidth: "400px", marginTop: "50px" }}>
      <h2 className="text-center mb-4">HR Login</h2>

      <div className="mb-3">
        <input
          type="text"
          className={`form-control ${errors.username ? "is-invalid" : ""}`}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        {errors.username && <div className="invalid-feedback">{errors.username}</div>}
      </div>

      <div className="mb-3">
        <input
          type="password"
          className={`form-control ${errors.password ? "is-invalid" : ""}`}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
      </div>

      <button className="btn btn-primary w-100" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
};

export default LoginComponent;




// import React, { useState } from "react";
// import { login } from "../services/AuthService";
// import { useNavigate } from "react-router-dom";

// const LoginComponent = () => {

//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");
//     const navigate = useNavigate();

//     const handleLogin = () => {
//         login({ username, password })
//             .then(res => {
//                 navigate("/employees");
//             })
//             .catch(() => alert("Invalid credentials"));
//     };

//     return (
//         <div className="container">
//             <h2>HR Login</h2>

//             <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
//             <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

//             <button onClick={handleLogin}>Login</button>
//         </div>
//     );
// };

// export default LoginComponent;