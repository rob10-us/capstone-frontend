import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext";
import "./TitleScreen.css";

/** Shows the game intro screen and navigation for starting a new game, or loading a saved game */
export default function TitleScreen() {
  const { token } = useAuth();

  return (
    <section className="title-screen">
      <div className="title-content">
        <p className="title-setting">The Sahara - 1352</p>

        <h1>Saltbound</h1>
        <p className="title-subtitle">Survive the Sahara</p>

        <p className="title-description">
          Lead a merchant caravan across the Sahara. Balance water, cargo, and
          gold as you travel to Taghaza to buy salt, and then trek toward Walata
          to sell it. Log in or create an account to start or load a caravan.
        </p>

        <div className="title-actions">
          {token ? (
            <>
              <Link to="/load" className="title-button">
                Load a Caravan
              </Link>

              <Link to="/setup" className="title-button">
                Start your Journey
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="title-button">
                Log in
              </Link>
              <Link to="/register" className="title-button">
                Create an account
              </Link>{" "}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
