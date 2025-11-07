import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../config";
import LogoutButton from "./LogoutButton";

const Navbar = () => {
  const [user] = useAuthState(auth);
  const location = useLocation();

  const navItems = user
    ? [
        { to: "/dashboard", label: "Dashboard" },
        { to: "/todos", label: "Todos" },
      ]
    : [
        { to: "/signin", label: "Sign In" },
        { to: "/signup", label: "Sign Up" },
      ];

  return (
    <nav
      style={{
        width: "100%",
        minHeight:"10vh",
        background: "#fff",
        padding: "0.75rem 2rem",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          fontSize: "1.5rem",
          fontWeight: "700",
          color: "#6c5ce7",
          fontFamily: '"Plus Jakarta Sans", sans-serif',
        }}
      >
        TodoApp
      </div>

      
      <ul
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1.5rem",
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {navItems.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              style={{
                textDecoration: "none",
                fontWeight: 600,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontSize: "1rem",
                color: location.pathname === item.to ? "#6c5ce7" : "#333",
                backgroundColor:
                  location.pathname === item.to ? "#f0eeff" : "transparent",
                padding: "0.4rem 1rem",
                borderRadius: "12px",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor =
                  location.pathname === item.to ? "#eae7ff" : "#f7f7f7";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor =
                  location.pathname === item.to ? "#f0eeff" : "transparent";
              }}
            >
              {item.label}
            </Link>
          </li>
        ))}

        
          {user && (
          <li>
            <LogoutButton />
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
