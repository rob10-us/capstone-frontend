import { NavLink, useLocation } from "react-router";
import { useAuth } from "../auth/AuthContext";
import JourneyProgress from "../journey/components/JourneyProgress";
import "./Navbar.css";

export default function Navbar({ navbarProgressScene }) {
  const { token, logout } = useAuth();
  const { pathname } = useLocation();

  const isJourney = pathname.startsWith("/journey/");
  const isSetup = pathname === "/setup";

  return (
    <header id="navbar">
      {pathname !== "/" && (
        <NavLink id="main-menu" to="/">
          Main Menu
        </NavLink>
      )}

      {(isJourney || isSetup) && (
        <JourneyProgress scene={isSetup ? "setup" : navbarProgressScene} />
      )}

      {!isJourney && (
        <nav>
          {token ? (
            <button type="button" onClick={logout}>
              Log out
            </button>
          ) : (
            <NavLink to="/login">Log in</NavLink>
          )}
        </nav>
      )}
    </header>
  );
}
