// src/Login.jsx
import React, { useEffect } from "react";
import "./Login.css";

function Login({ selectedRole, onBack }) {
  const roleTitle = selectedRole
    ? selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)
    : "User";

  // Decode JWT Token safely
  const parseJwt = (token) => {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error("JWT parsing failed:", error);
      return null;
    }
  };

  useEffect(() => {
    // Load Google script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id:
            "942580676675-migq132789a0sohc12diq8dll9a1lqcr.apps.googleusercontent.com",
          
          // --- THIS IS THE UPDATED CALLBACK FUNCTION ---
          callback: async (response) => {
            const data = parseJwt(response.credential);
            if (!data) {
              alert("⚠️ Failed to verify login. Please try again.");
              return;
            }

            const email = data.email;
            console.log("✅ Google Signed-in email:", email);

            // 1. SEND EMAIL TO YOUR BACKEND TO CHECK ROLE
            try {
              const res = await fetch("http://localhost:5000/api/login", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: email }), // Send the email
              });

              // 2. HANDLE THE RESPONSE FROM YOUR SERVER
              if (res.ok) {
                // User was found in your database
                const { role } = await res.json(); // Get role (e.g., "admin", "parent")

                // --- THIS IS THE LINE YOU ASKED TO ADD ---
                localStorage.setItem('user_email', email); // <-- Saves the parent's email

                alert(`✅ Login successful! Welcome ${data.given_name}. Role: ${role}`);

                // 3. REDIRECT BASED ON THE ROLE
                if (role === "admin") {
                  window.location.href = "/admin-dashboard"; // Or your admin route
                } else if (role === "parent") {
                  window.location.href = "/parent-dashboard"; // Or your parent route
                } else {
                  window.location.href = "/dashboard"; // For "user" or other roles
                }
              } else {
                // User was NOT found in your database (a 404 error)
                const { message } = await res.json();
                alert(`⚠️ Login Failed: ${message}. Please use a registered email.`);
              }
            } catch (error) {
              // Server is down or a network error occurred
              console.error("Error connecting to server:", error);
              alert("⚠️ Could not connect to the server. Please try again later.");
            }
          },
          ux_mode: "popup",
        });

        // Render Google button
        const div = document.getElementById("google-signin");
        if (div) {
          window.google.accounts.id.renderButton(div, {
            theme: "outline",
            size: "large",
            width: "100%",
          });
        }

        // Optional: auto prompt
        // window.google.accounts.id.prompt();
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, [selectedRole, roleTitle]); // Dependencies remain the same

  return (
    <div className="login-body">
      {/* Back button */}
      <button className="global-back-button" onClick={onBack} type="button">
        <span className="back-arrow">←</span> Back
      </button>

      {/* Login Card */}
      <div className="login-card">
        <h2>{roleTitle} Login</h2>

        <form>
          {/* This form is not yet functional */}
          <input type="text" placeholder="Username" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>

        <h3 className="or-text">or</h3>
        <div id="google-signin"></div>
      </div>
    </div>
  );
}

export default Login;
