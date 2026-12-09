import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext";

/** Shows the game intro screen and navigation for starting a new game, or loading a saved game */
export default function TitleScreen() {
  const { token } = useAuth();

  return (
    <section>
      <h1>Saltbound: Survive the Sahara</h1>
      <p>
        Lead a merchant caravan across the Sahara. Balance water, cargo, and
        gold as you travel to Taghaza to buy salt, and then trek toward Walata
        to sell it.
      </p>

      {token ? (
        <Link to="/setup">New Game</Link>
      ) : (
        <p>
          <Link to="/login">Log in</Link> or{" "}
          <Link to="/register">create an account</Link> to start or load a
          caravan.
        </p>
      )}
    </section>
  );
}
