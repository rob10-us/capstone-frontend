import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext";

const API = import.meta.env.VITE_API;

/** Lists the logged-in player's saved caravans */
export default function LoadCaravans() {
  const { token } = useAuth();

  const [caravans, setCaravans] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setCaravans(null);
    setError(null);

    if (!token) return;

    async function fetchCaravans() {
      try {
        const response = await fetch(API + "/caravans", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(await response.text());
        }

        const savedCaravans = await response.json();
        setCaravans(savedCaravans);
      } catch (e) {
        setError(e.message);
      }
    }

    fetchCaravans();
  }, [token]);

  return (
    <section>
      <h1>Load a Caravan</h1>

      {!token ? (
        <p>
          <Link to="/login">Log In</Link> to see your saved caravans.
        </p>
      ) : error ? (
        <output>{error}</output>
      ) : caravans === null ? (
        <p>Loading your caravans...</p>
      ) : caravans.length === 0 ? (
        <p>You haven't started a caravan yet.</p>
      ) : (
        <ul>
          {caravans.map((caravan) => (
            <li key={caravan.id}>
              <h2>{caravan.name}</h2>
              <p>Days Elapsed: {caravan.days_elapsed}</p>
              <p>Status: {caravan.status}</p>
              <p>Location: {caravan.current_scene.replaceAll("_", " ")}</p>

              <Link to={"/journey/" + caravan.id}>
                {caravan.status === "active"
                  ? "Continue Journey"
                  : "View Journey Results"}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div>
        {token && <Link to="/setup">Start a New Caravan</Link>}
        <Link to="/">Back to Title Screen</Link>
      </div>
    </section>
  );
}
