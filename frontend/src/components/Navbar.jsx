import { Link, useNavigate, NavLink } from "react-router-dom";
import { HeartPulse, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? "#ec4899" : "#475569",
    fontWeight: "500",
    transition: "0.3s",
  });

  return (
    <nav style={styles.nav}>
      
      {/* Logo */}
      <Link to="/" style={styles.logo}>
        <HeartPulse size={26} />
        <span>MomsMagic</span>
      </Link>

      {/* Desktop Links */}
      <div style={styles.links} className="desktop-menu">
        <NavLink to="/features" style={navLinkStyle}>Features</NavLink>
        <NavLink to="/how-it-works" style={navLinkStyle}>How it Works</NavLink>
        <NavLink to="/mission" style={navLinkStyle}>Our Mission</NavLink>

        {role === "ASHA" && (
          <Link to="/asha-dashboard" style={styles.link}>Dashboard</Link>
        )}

        {role === "Doctor" && (
          <Link to="/doctor-dashboard" style={styles.link}>Dashboard</Link>
        )}
      </div>

      {/* Right Section */}
      <div style={styles.right}>
        {!userName ? (
          <>
            <Link to="/login" style={styles.login}>Login</Link>
            <Link to="/signup" style={styles.signup}>Signup</Link>
          </>
        ) : (
          <>
            <span style={styles.username}>Hi, {userName}</span>
            <button onClick={handleLogout} style={styles.logout}>
              <LogOut size={18} />
            </button>
          </>
        )}

        {/* Hamburger */}
        <div style={styles.menuIcon} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          <NavLink to="/features" onClick={() => setMenuOpen(false)}>Features</NavLink>
          <NavLink to="/how-it-works" onClick={() => setMenuOpen(false)}>How it Works</NavLink>
          <NavLink to="/mission" onClick={() => setMenuOpen(false)}>Our Mission</NavLink>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    backdropFilter: "blur(10px)",
    background: "rgba(255,255,255,0.8)",
    borderBottom: "1px solid #eee",
    padding: "12px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontWeight: "bold",
    fontSize: "18px",
    color: "#ec4899",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    gap: "25px",
  },
  link: {
    textDecoration: "none",
    color: "#475569",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  login: {
    textDecoration: "none",
    color: "#ec4899",
    fontWeight: "500",
  },
  signup: {
    background: "#ec4899",
    color: "#fff",
    padding: "6px 14px",
    borderRadius: "8px",
    textDecoration: "none",
  },
  logout: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },
  username: {
    color: "#475569",
  },
  menuIcon: {
    display: "none",
    cursor: "pointer",
  },
  mobileMenu: {
    position: "absolute",
    top: "60px",
    right: "20px",
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};