import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useAuth } from "../auth/AuthContext";

const API = import.meta.env.VITE_API;

/** displays a caravan's journey using the ID from the URL */
export default function Journey() {
  const { id } = useParams();
  const { token } = useAuth();

  const [caravan, setCaravan] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignoreResponse = false;

    setCaravan(null);
    setError(null);

    if (!token) return;

    async function loadCaravan() {
      try {
        const response = await fetch(API + "/caravans/" + id, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(await response.text());
        }

        const savedCaravan = await response.json();

        if (!ignoreResponse) {
          setCaravan(savedCaravan);
        }
      } catch (e) {
        if (!ignoreResponse) {
          setError(e.message);
        }
      }
    }

    loadCaravan();

    return () => {
      ignoreResponse = true;
    };
  }, [id, token]);

  return (
    <section>
      <h1>Caravan Journey</h1>

      {!token ? (
        <p>You need to log in to load your caravan</p>
      ) : error ? (
        <output>{error}</output>
      ) : !caravan ? (
        <p>Loading your caravan...</p>
      ) : (
        <div>
          <h2>{caravan.name}</h2>
          <p>Current scene: {caravan.current_scene}</p>
          <p>Days elapsed: {caravan.days_elapsed}</p>
          <p>Water: {caravan.water}</p>
          <p>Salt: {caravan.salt}</p>
          <p>Gold: {caravan.gold}</p>
          <p>Camels: {caravan.camels}</p>
          <p>Guide: {caravan.has_guide ? "Yes" : "No"}</p>
          <p>Status: {caravan.status}</p>
        </div>
      )}
    </section>
  );
}
